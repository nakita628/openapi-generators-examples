import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { MovieSchema } from '../components'

export const reviewsHandler = new Hono()
  .get(
    '/reviews/search.json',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    copyright: v.string(),
                    num_results: v.pipe(v.number(), v.integer()),
                    results: v.array(MovieSchema),
                    status: v.string(),
                  }),
                ),
              ),
            },
          },
          description: 'An array of Movies',
        },
      },
    }),
    validator(
      'query',
      v.object({
        query: v.optional(v.string()),
        'critics-pick': v.optional(v.picklist(['Y', 'N'])),
        reviewer: v.optional(v.string()),
        'publication-date': v.optional(v.string()),
        'opening-date': v.optional(v.string()),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        order: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reviews/:resource-type.json',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    copyright: v.string(),
                    num_results: v.pipe(v.number(), v.integer()),
                    results: v.array(MovieSchema),
                    status: v.string(),
                  }),
                ),
              ),
            },
          },
          description: 'An array of Movies',
        },
      },
    }),
    validator('param', v.object({ 'resource-type': v.picklist(['all', 'picks']) })),
    validator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        order: v.optional(
          v.picklist(['by-title', 'by-publication-date', 'by-opening-date']),
          'by-publication-date',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
