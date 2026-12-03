import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'description?': type('string').describe('A description of the media file.'),
        'max_downloads_allowed?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'The maximum number of times the file may be downloaded. Unlimited when not provided.',
          ),
        'metadata_primary?': type('string').describe(
          'A string containing metadata about the media file.',
        ),
        'metadata_secondary?': type('string').describe(
          'A string containing further metadata about the media file.',
        ),
        'mime_type?': type('string').describe('The MIME type of the media file.'),
        'public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether the item is publicly available without authentication.'),
        'title?': type('string').describe('A string containing a title for the media file.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
