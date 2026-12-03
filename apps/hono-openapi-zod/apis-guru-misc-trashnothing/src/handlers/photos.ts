import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PhotoResultSchema } from '../components'

export const photosHandler = new Hono()
  .post(
    '/photos',
    describeRoute({
      operationId: 'upload_photo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PhotoResultSchema) } },
          description: 'Photo created.',
        },
        '400': { description: 'Invalid photo.' },
      },
      summary: 'Create a photo',
      tags: ['photos'],
    }),
    validator(
      'form',
      z.object({
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({
            description:
              'Client device pixel ratio used to determine thumbnail size (default 1.0).',
          })
          .exactOptional(),
        photo: z.file().meta({ description: 'Photo to upload.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/photos/multiple',
    describeRoute({
      operationId: 'get_photos_by_ids',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PhotoResultSchema)) } },
          description: 'The photos.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      summary: 'Retrieve multiple photos',
      tags: ['photos'],
    }),
    validator(
      'query',
      z.object({
        photo_ids: z.string(),
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/photos/:photo_id',
    describeRoute({
      operationId: 'delete_photo',
      responses: {
        '200': { description: 'Photo deleted.' },
        '400': { description: 'Invalid photo.' },
        '403': { description: "The user doesn't have permission to delete the photo." },
        '404': { description: 'Photo not found.' },
      },
      summary: 'Delete a photo',
      tags: ['photos'],
    }),
    validator('param', z.object({ photo_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/photos/:photo_id/rotate',
    describeRoute({
      operationId: 'rotate_photo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PhotoResultSchema) } },
          description: 'Photo rotated.',
        },
        '400': { description: 'Invalid photo.' },
        '403': { description: "The user doesn't have permission to rotate the photo." },
        '404': { description: 'Photo not found.' },
      },
      summary: 'Rotate a photo',
      tags: ['photos'],
    }),
    validator('param', z.object({ photo_id: z.string() })),
    validator(
      'query',
      z.object({
        degrees: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
