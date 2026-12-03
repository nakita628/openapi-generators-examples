import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'device_pixel_ratio?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Client device pixel ratio used to determine thumbnail size (default 1.0).'),
        photo: type('File').describe('Photo to upload.'),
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
          content: { 'application/json': { schema: resolver(type(PhotoResultSchema).array()) } },
          description: 'The photos.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      summary: 'Retrieve multiple photos',
      tags: ['photos'],
    }),
    validator(
      'query',
      type({
        photo_ids: 'string',
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
    validator('param', type({ photo_id: 'string' })),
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
    validator('param', type({ photo_id: 'string' })),
    validator(
      'query',
      type({
        degrees: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
