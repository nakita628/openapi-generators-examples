import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  DocGenBatchBaseSchema,
  DocGenBatchCreateRequestSchema,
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

export const docgenBatchesHandler = new Hono().post(
  '/docgen_batches',
  describeRoute({
    operationId: 'post_docgen_batches_v2025.0',
    summary: 'Generate document using Box Doc Gen template',
    description: 'Generates a document using a Box Doc Gen template.',
    responses: {
      '202': {
        description: 'The created Batch ID.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DocGenBatchBaseSchema)) },
        },
      },
      '403': {
        description: 'The client does not have access rights to the content or resource requested.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '413': {
        description: 'The request payload exceeds the maximum allowed size.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '429': {
        description: 'The user has sent too many requests in a given amount of time.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected condition was encountered on the server.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Box Doc Gen'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
  validator('json', toStandardSchemaV1(DocGenBatchCreateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
