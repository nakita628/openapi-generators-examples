import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ScrapeOptionsSchema,
  ExtractResponseSchema,
  ExtractStatusResponseSchema,
  ThreatProtectionOverrideSchema,
} from '../components'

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
          content: { 'application/json': { schema: resolver(ExtractResponseSchema) } },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Invalid input data.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['An unexpected error occurred on the server.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
        urls: z.array(
          z
            .url()
            .meta({ description: 'The URLs to extract data from. URLs should be in glob format.' }),
        ),
        prompt: z
          .string()
          .meta({ description: 'Prompt to guide the extraction process' })
          .exactOptional(),
        schema: z
          .object({})
          .meta({
            description:
              'Schema to define the structure of the extracted data. Must conform to [JSON Schema](https://json-schema.org/).',
          })
          .exactOptional(),
        enableWebSearch: z
          .boolean()
          .default(false)
          .meta({
            description: 'When true, the extraction will use web search to find additional data',
          })
          .exactOptional(),
        ignoreSitemap: z
          .boolean()
          .default(false)
          .meta({
            description: 'When true, sitemap.xml files will be ignored during website scanning',
          })
          .exactOptional(),
        includeSubdomains: z
          .boolean()
          .default(true)
          .meta({ description: 'When true, subdomains of the provided URLs will also be scanned' })
          .exactOptional(),
        showSources: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, the sources used to extract the data will be included in the response as `sources` key',
          })
          .exactOptional(),
        scrapeOptions: ScrapeOptionsSchema.exactOptional(),
        ignoreInvalidURLs: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, an extract using the remaining valid URLs will be performed, and the invalid URLs will be returned in the invalidURLs field of the response.',
          })
          .exactOptional(),
        threatProtection: ThreatProtectionOverrideSchema.exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ExtractStatusResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
