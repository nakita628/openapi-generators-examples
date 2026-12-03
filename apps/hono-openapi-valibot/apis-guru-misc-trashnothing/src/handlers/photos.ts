import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        device_pixel_ratio: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.description(
            'Client device pixel ratio used to determine thumbnail size (default 1.0).',
          ),
          v.metadata({ default: 1 }),
        ),
        photo: v.pipe(v.file(), v.description('Photo to upload.')),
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
          content: { 'application/json': { schema: resolver(v.array(PhotoResultSchema)) } },
          description: 'The photos.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      summary: 'Retrieve multiple photos',
      tags: ['photos'],
    }),
    validator(
      'query',
      v.object({
        photo_ids: v.string(),
        device_pixel_ratio: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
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
    validator('param', v.object({ photo_id: v.string() })),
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
    validator('param', v.object({ photo_id: v.string() })),
    validator(
      'query',
      v.object({
        degrees: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        device_pixel_ratio: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
