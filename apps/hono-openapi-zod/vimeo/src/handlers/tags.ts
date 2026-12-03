import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ word: z.string().meta({ examples: ['awesome'] }) })),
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
            'application/vnd.vimeo.video+json': { schema: resolver(z.array(VideoSchema)) },
          },
        },
        '404': {
          description: 'No such tag exists.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ word: z.string().meta({ examples: ['awesome'] }) })),
    validator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z.enum(['created_time', 'duration', 'name']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
