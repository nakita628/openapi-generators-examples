import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'param',
      v.object({ word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:word/videos',
    describeRoute({
      operationId: 'get_videos_with_tag',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': { schema: resolver(v.array(VideoSchema)) },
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
    validator(
      'param',
      v.object({ word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
          sort: v.picklist(['created_time', 'duration', 'name']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
