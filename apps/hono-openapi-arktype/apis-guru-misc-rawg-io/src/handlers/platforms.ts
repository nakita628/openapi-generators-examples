import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PlatformSchema, PlatformParentSingleSchema, PlatformSingleSchema } from '../components'

export const platformsHandler = new Hono()
  .get(
    '/platforms',
    describeRoute({
      description: '',
      operationId: 'platforms_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(PlatformSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get a list of video game platforms.',
      tags: ['platforms'],
    }),
    validator(
      'query',
      type({
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platforms/lists/parents',
    describeRoute({
      description: 'For instance, for PS2 and PS4 the “parent platform” is PlayStation.',
      operationId: 'platforms_lists_parents_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(PlatformParentSingleSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get a list of parent platforms.',
      tags: ['platforms'],
    }),
    validator(
      'query',
      type({
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platforms/:id',
    describeRoute({
      description: '',
      operationId: 'platforms_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlatformSingleSchema) } },
          description: '',
        },
      },
      summary: 'Get details of the platform.',
      tags: ['platforms'],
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
