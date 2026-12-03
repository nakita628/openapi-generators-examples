import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PermissionSchema,
  FileOperationSchema,
  NotFoundResponse,
  ValidationResponse,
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

export const collectionsImportHandler = new Hono().post(
  '/collections.import',
  describeRoute({
    tags: ['Collections'],
    summary: 'Import documents into a new collection',
    description:
      'Import a file that was previously uploaded through `attachments.create` and create a new collection from its contents. The endpoint returns a `FileOperation` that can be queried to track the progress of the import.',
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
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'collectionsImport',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        attachmentId: Type.String({
          format: 'uuid',
          description: 'Identifier for the attachment that contains the file to import.',
        }),
        format: Type.Optional(
          Type.Union([Type.Literal('outline-markdown'), Type.Literal('json')], {
            description: 'The format of the file being imported.',
            default: 'outline-markdown',
          }),
        ),
        permission: Type.Optional(PermissionSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
