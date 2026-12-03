import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  PermissionSchema,
  FileOperationSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.Struct({ fileOperation: Schema.optionalKey(FileOperationSchema) }),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        attachmentId: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the attachment that contains the file to import.',
        }),
        format: Schema.Literals(['outline-markdown', 'json'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('outline-markdown')))
          .annotate({ description: 'The format of the file being imported.' }),
        permission: Schema.optionalKey(PermissionSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
