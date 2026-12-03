import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiResponseFailureSchema,
  ApiResponseSuccessSchema,
  MergeRequestSchema,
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

export const mergeHandler = new Hono().post(
  '/merge',
  describeRoute({
    description:
      'Merge two or more PDFs together on AWS Lambda.\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
    operationId: 'mergePost',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSuccessSchema)) },
        },
        description: 'A JSON object containing the url to the PDF and other meta data',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseFailureSchema)) },
        },
        description: 'Failed to generate PDF',
      },
    },
    summary: 'Merge multiple PDFs together',
    tags: ['Merge / Combine Pdfs'],
  }),
  validator('json', toStandardSchemaV1(MergeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
