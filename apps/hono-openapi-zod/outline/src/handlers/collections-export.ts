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

export const collectionsExportHandler = new Hono().post(
  '/collections.export',
  describeRoute({
    tags: ['Collections'],
    summary: 'Export a collection',
    description:
      'Triggers a bulk export of the collection in markdown format and their attachments. If documents are nested then they will be nested in folders inside the zip file. The endpoint returns a `FileOperation` that can be queried to track the progress of the export and get the url for the final file.',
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
    operationId: 'collectionsExport',
  }),
  validator(
    'json',
    z.object({
      format: z.enum(['outline-markdown', 'json', 'html', 'okf']).exactOptional(),
      id: z.uuid(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
