import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  copyright: z.string().exactOptional(),
                  num_results: z.int().exactOptional(),
                  results: z.array(MovieSchema).exactOptional(),
                  status: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'An array of Movies',
        },
      },
    }),
    validator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        'critics-pick': z.enum(['Y', 'N']).exactOptional(),
        reviewer: z.string().exactOptional(),
        'publication-date': z.string().exactOptional(),
        'opening-date': z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        order: z.string().exactOptional(),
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
                z.object({
                  copyright: z.string().exactOptional(),
                  num_results: z.int().exactOptional(),
                  results: z.array(MovieSchema).exactOptional(),
                  status: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'An array of Movies',
        },
      },
    }),
    validator('param', z.object({ 'resource-type': z.enum(['all', 'picks']) })),
    validator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        order: z
          .enum(['by-title', 'by-publication-date', 'by-opening-date'])
          .default('by-publication-date')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
