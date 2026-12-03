import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ScrapeOptionsSchema,
  ExtractResponseSchema,
  ExtractStatusResponseSchema,
  ThreatProtectionOverrideSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const extractHandler = new Hono()
  .post(
    '/extract',
    describeRoute({
      summary: 'Extract structured data from pages using LLMs',
      operationId: 'extractData',
      tags: ['Extraction'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful extraction',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExtractResponseSchema)) },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['Invalid input data.'] })),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['An unexpected error occurred on the server.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          urls: Type.Array(
            Type.String({
              format: 'uri',
              description: 'The URLs to extract data from. URLs should be in glob format.',
            }),
          ),
          prompt: Type.Optional(
            Type.String({ description: 'Prompt to guide the extraction process' }),
          ),
          schema: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'Schema to define the structure of the extracted data. Must conform to [JSON Schema](https://json-schema.org/).',
              },
            ),
          ),
          enableWebSearch: Type.Optional(
            Type.Boolean({
              description: 'When true, the extraction will use web search to find additional data',
              default: false,
            }),
          ),
          ignoreSitemap: Type.Optional(
            Type.Boolean({
              description: 'When true, sitemap.xml files will be ignored during website scanning',
              default: false,
            }),
          ),
          includeSubdomains: Type.Optional(
            Type.Boolean({
              description: 'When true, subdomains of the provided URLs will also be scanned',
              default: true,
            }),
          ),
          showSources: Type.Optional(
            Type.Boolean({
              description:
                'When true, the sources used to extract the data will be included in the response as `sources` key',
              default: false,
            }),
          ),
          scrapeOptions: Type.Optional(ScrapeOptionsSchema),
          ignoreInvalidURLs: Type.Optional(
            Type.Boolean({
              description:
                'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, an extract using the remaining valid URLs will be performed, and the invalid URLs will be returned in the invalidURLs field of the response.',
              default: true,
            }),
          ),
          threatProtection: Type.Optional(ThreatProtectionOverrideSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extract/:id',
    describeRoute({
      summary: 'Get the status of an extract job',
      operationId: 'getExtractStatus',
      tags: ['Extraction'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExtractStatusResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
