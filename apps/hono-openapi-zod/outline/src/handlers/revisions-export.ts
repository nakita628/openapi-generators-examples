import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  FileOperationSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const revisionsExportHandler = new Hono().post(
  '/revisions.export',
  describeRoute({
    tags: ['Revisions'],
    summary: 'Export a revision',
    description:
      'Triggers an export of a single revision to a file. The endpoint returns a `FileOperation` that can be queried to track the progress of the export and get the url for the final file.',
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
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'revisionsExport',
  }),
  validator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the revision.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
