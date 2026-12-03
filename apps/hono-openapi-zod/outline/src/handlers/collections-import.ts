import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    operationId: 'collectionsImport',
  }),
  validator(
    'json',
    z.object({
      attachmentId: z
        .uuid()
        .meta({ description: 'Identifier for the attachment that contains the file to import.' }),
      format: z
        .enum(['outline-markdown', 'json'])
        .default('outline-markdown')
        .meta({ description: 'The format of the file being imported.' })
        .exactOptional(),
      permission: PermissionSchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
