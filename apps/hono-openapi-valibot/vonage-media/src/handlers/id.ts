import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { MediaSchema } from '../components'

export const idHandler = new Hono()
  .delete(
    '/:id',
    describeRoute({
      description: 'Delete a previously created media item by ID.',
      operationId: 'delete-a-media-item',
      responses: { '204': { description: 'Successfully deleted' } },
      summary: 'Delete a media item',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/info',
    describeRoute({
      description: 'Retrieve information about a single media item',
      operationId: 'retrieve-a-media-item',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MediaSchema) } },
          description: 'Successfully retrieved',
        },
      },
      summary: 'Retrieve a media item',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:id/info',
    describeRoute({
      description: 'Update a previously created media item by ID.',
      operationId: 'update-a-media-item',
      responses: { '204': { description: 'Successfully updated' } },
      summary: 'Update a media item',
    }),
    validator(
      'form',
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('A description of the media file.'),
            v.metadata({ examples: ['This is a very important recording. Do not delete.'] }),
          ),
          max_downloads_allowed: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'The maximum number of times the file may be downloaded. Unlimited when not provided.',
            ),
            v.metadata({ examples: [100] }),
          ),
          metadata_primary: v.pipe(
            v.string(),
            v.description('A string containing metadata about the media file.'),
            v.metadata({ examples: ['foo,bar'] }),
          ),
          metadata_secondary: v.pipe(
            v.string(),
            v.description('A string containing further metadata about the media file.'),
            v.metadata({ examples: ['123'] }),
          ),
          mime_type: v.pipe(
            v.string(),
            v.description('The MIME type of the media file.'),
            v.metadata({ examples: ['audio/vnd.wave'] }),
          ),
          public: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether the item is publicly available without authentication.'),
            v.metadata({ examples: [true] }),
          ),
          title: v.pipe(
            v.string(),
            v.description('A string containing a title for the media file.'),
            v.metadata({ examples: ['Very important recording'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
