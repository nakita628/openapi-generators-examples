import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ReplaceDocumentRequestSchema,
  ErrorResponseSchema,
  UpdateResponseSchema,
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

export const tableHandler = new Hono().post(
  '/:table/_update/:id',
  describeRoute({
    summary: 'Partially replaces a document in a table',
    operationId: 'partial_replace',
    description:
      "Partially replaces a document with given id in a table\nResponds with an object of the following format: \n\n  ```\n  {'table':'products','updated':1}\n  ```\n",
    tags: ['Index'],
    externalDocs: {
      url: 'https://manual.manticoresearch.com/Updating_documents/REPLACE#JSON-REPLACE',
    },
    responses: {
      '200': {
        description: 'item updated',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UpdateResponseSchema)) },
        },
      },
      default: {
        description: 'error',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        table: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ReplaceDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
