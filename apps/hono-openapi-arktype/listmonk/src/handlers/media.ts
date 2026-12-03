import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type({ 'data?': type(MediaFileObjectSchema).array() })),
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
            'application/json': { schema: resolver(type({ 'data?': MediaFileObjectSchema })) },
          },
        },
      },
    }),
    validator('form', type('File')),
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
            'application/json': { schema: resolver(type({ 'data?': MediaFileObjectSchema })) },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
