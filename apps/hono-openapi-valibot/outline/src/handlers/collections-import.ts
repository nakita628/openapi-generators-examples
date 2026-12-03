import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({ data: v.partial(v.object({ fileOperation: FileOperationSchema })) }),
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
    v.object({
      attachmentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the attachment that contains the file to import.'),
      ),
      format: v.pipe(
        v.optional(v.picklist(['outline-markdown', 'json']), 'outline-markdown'),
        v.description('The format of the file being imported.'),
      ),
      permission: v.optional(PermissionSchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
