import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: z
                  .object({ fileOperation: FileOperationSchema.exactOptional() })
                  .exactOptional(),
              }),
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
    z.object({
      format: z.enum(['outline-markdown', 'json', 'html', 'okf']).exactOptional(),
      includeAttachments: z
        .boolean()
        .default(true)
        .meta({ description: 'Whether to include attachments in the export.' })
        .exactOptional(),
      includePrivate: z
        .boolean()
        .default(true)
        .meta({ description: 'Whether to include private collections in the export.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
