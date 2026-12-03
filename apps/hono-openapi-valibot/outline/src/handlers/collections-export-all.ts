import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({ data: v.partial(v.object({ fileOperation: FileOperationSchema })) }),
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
    v.object({
      format: v.optional(v.picklist(['outline-markdown', 'json', 'html', 'okf'])),
      includeAttachments: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether to include attachments in the export.'),
      ),
      includePrivate: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether to include private collections in the export.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
