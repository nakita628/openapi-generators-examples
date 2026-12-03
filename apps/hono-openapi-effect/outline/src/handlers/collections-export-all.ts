import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  FileOperationSchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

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
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'collectionsExportAll',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.optionalKey(Schema.Literals(['outline-markdown', 'json', 'html', 'okf'])),
        includeAttachments: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(true)),
        ).annotate({ description: 'Whether to include attachments in the export.' }),
        includePrivate: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(true)),
        ).annotate({ description: 'Whether to include private collections in the export.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
