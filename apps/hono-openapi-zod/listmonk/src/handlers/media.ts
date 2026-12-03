import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { MediaFileObjectSchema } from '../components'

export const mediaHandler = new Hono()
  .get(
    '/media',
    describeRoute({
      description: 'handles retrieval of uploaded media.',
      operationId: 'getMedia',
      tags: ['Media'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(MediaFileObjectSchema).exactOptional() })),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media',
    describeRoute({
      description: 'handles media file uploads.',
      operationId: 'uploadMedia',
      tags: ['Media'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: MediaFileObjectSchema.exactOptional() })),
            },
          },
        },
      },
    }),
    validator('form', z.file()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:id',
    describeRoute({
      description: 'handles retrieval of uploaded media.',
      operationId: 'getMediaById',
      tags: ['Media'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: MediaFileObjectSchema.exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media/:id',
    describeRoute({
      description: 'handles deletion of uploaded media.',
      operationId: 'deleteMediaById',
      tags: ['Media'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
