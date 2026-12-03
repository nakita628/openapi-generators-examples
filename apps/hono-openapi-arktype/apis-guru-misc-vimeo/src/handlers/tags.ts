import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { LegacyErrorSchema, TagSchema, VideoSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags/:word',
    describeRoute({
      operationId: 'get_tag',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(TagSchema) } },
          description: 'The tag was returned.',
        },
      },
      summary: 'Get a specific tag',
      tags: ['Tags\\Essentials'],
    }),
    validator('param', type({ word: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:word/videos',
    describeRoute({
      operationId: 'get_videos_with_tag',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': { schema: resolver(type(VideoSchema).array()) },
          },
          description: 'The videos were returned.',
        },
        '404': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No such tag exists.',
        },
      },
      summary: 'Get all the videos with a specific tag',
      tags: ['Videos\\Tags'],
    }),
    validator('param', type({ word: 'string' })),
    validator(
      'query',
      type({
        'direction?': "'asc' | 'desc'",
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': "'created_time' | 'duration' | 'name'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
