import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        description: z
          .string()
          .meta({
            description: 'A description of the media file.',
            examples: ['This is a very important recording. Do not delete.'],
          })
          .exactOptional(),
        max_downloads_allowed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'The maximum number of times the file may be downloaded. Unlimited when not provided.',
            examples: [100],
          })
          .exactOptional(),
        metadata_primary: z
          .string()
          .meta({
            description: 'A string containing metadata about the media file.',
            examples: ['foo,bar'],
          })
          .exactOptional(),
        metadata_secondary: z
          .string()
          .meta({
            description: 'A string containing further metadata about the media file.',
            examples: ['123'],
          })
          .exactOptional(),
        mime_type: z
          .string()
          .meta({ description: 'The MIME type of the media file.', examples: ['audio/vnd.wave'] })
          .exactOptional(),
        public: z
          .stringbool()
          .meta({
            description: 'Whether the item is publicly available without authentication.',
            examples: [true],
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description: 'A string containing a title for the media file.',
            examples: ['Very important recording'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
