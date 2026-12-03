import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { LegacyErrorSchema, TagSchema, VideoSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags/:word',
    describeRoute({
      summary: 'Get a specific tag',
      description: 'This method gets a specific tag from all available tags.',
      operationId: 'get_tag',
      tags: ['Tags\\Essentials'],
      responses: {
        '200': {
          description: 'The tag was returned.',
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(TagSchema) } },
        },
      },
    }),
    validator('param', type({ word: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:word/videos',
    describeRoute({
      summary: 'Get all the videos with a specific tag',
      description: 'This method returns all the videos associated with the specified tag.',
      operationId: 'get_videos_with_tag',
      tags: ['Videos\\Tags'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': { schema: resolver(type(VideoSchema).array()) },
          },
        },
        '404': {
          description: 'No such tag exists.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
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
