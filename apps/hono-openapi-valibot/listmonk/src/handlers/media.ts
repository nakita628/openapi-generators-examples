import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.partial(v.object({ data: v.array(MediaFileObjectSchema) }))),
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
              schema: resolver(v.partial(v.object({ data: MediaFileObjectSchema }))),
            },
          },
        },
      },
    }),
    validator('form', v.file()),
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
              schema: resolver(v.partial(v.object({ data: MediaFileObjectSchema }))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
