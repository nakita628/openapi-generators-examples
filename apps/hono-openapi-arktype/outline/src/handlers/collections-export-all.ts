import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(type({ 'data?': type({ 'fileOperation?': FileOperationSchema }) })),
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
    type({
      'format?': "'outline-markdown' | 'json' | 'html' | 'okf'",
      'includeAttachments?': type('boolean').describe(
        'Whether to include attachments in the export.',
      ),
      'includePrivate?': type('boolean').describe(
        'Whether to include private collections in the export.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
