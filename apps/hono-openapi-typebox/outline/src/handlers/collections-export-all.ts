import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FileOperationSchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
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

export const collectionsExportAllHandler = new Hono().post(
  '/collections.export_all',
  describeRoute({
    tags: ['Collections'],
    summary: 'Export all collections',
    description:
      'Triggers a bulk export of multiple collections and their documents. The endpoint returns a `FileOperation` that can be queried through the fileOperations endpoint to track the progress of the export and get the url for the final file.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(
                    Type.Object({ fileOperation: Type.Optional(FileOperationSchema) }),
                  ),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'collectionsExportAll',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('outline-markdown'),
            Type.Literal('json'),
            Type.Literal('html'),
            Type.Literal('okf'),
          ]),
        ),
        includeAttachments: Type.Optional(
          Type.Boolean({
            description: 'Whether to include attachments in the export.',
            default: true,
          }),
        ),
        includePrivate: Type.Optional(
          Type.Boolean({
            description: 'Whether to include private collections in the export.',
            default: true,
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
