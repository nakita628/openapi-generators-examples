import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ArticleWithCountTypeSchema } from '../components'

export const mostemailedHandler = new Hono().get(
  '/mostemailed/:section/:time-period.json',
  describeRoute({
    description: '',
    operationId: 'GET_mostemailed-section-time-period-json',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                copyright: z.string().exactOptional(),
                num_results: z.int().exactOptional(),
                results: z.array(ArticleWithCountTypeSchema).exactOptional(),
                status: z.string().exactOptional(),
              }),
            ),
          },
          'application/xml': {
            schema: resolver(
              z.object({
                copyright: z.string().exactOptional(),
                num_results: z.int().exactOptional(),
                results: z.array(ArticleWithCountTypeSchema).exactOptional(),
                status: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'An array of Articles',
      },
      '400': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  copyright: 'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                  errors: ["Param 'period' is invalid."],
                  results: [],
                  status: 'ERROR',
                },
              },
            },
            schema: resolver(
              z.object({
                copyright: z.string().exactOptional(),
                errors: z.array(z.string()).exactOptional(),
                results: z.array(z.any()).exactOptional(),
                status: z.string().exactOptional(),
              }),
            ),
          },
          'application/xml': {
            schema: resolver(
              z.object({
                copyright: z.string().exactOptional(),
                errors: z.array(z.string()).exactOptional(),
                results: z.array(z.any()).exactOptional(),
                status: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: '',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(z.object({})) },
          'application/xml': {
            examples: { response: { value: '<h1>Developer Over Qps</h1>' } },
            schema: resolver(z.object({})),
          },
        },
        description: '',
      },
    },
    security: [{ 'api-key': [] }],
    summary: 'Most Emailed by Section & Time Period',
  }),
  validator(
    'param',
    z.object({
      section: z.enum([
        'Arts',
        'Automobiles',
        'Blogs',
        'Books',
        'Business Day',
        'Education',
        'Fashion & Style',
        'Food',
        'Health',
        'Job Market',
        'Magazine',
        'membercenter',
        'Movies',
        'Multimedia',
        'N.Y.%20%2F%20Region',
        'NYT Now',
        'Obituaries',
        'Open',
        'Opinion',
        'Public Editor',
        'Real Estate',
        'Science',
        'Sports',
        'Style',
        'Sunday Review',
        'T Magazine',
        'Technology',
        'The Upshot',
        'Theater',
        'Times Insider',
        'Today’s Paper',
        'Travel',
        'U.S.',
        'World',
        'Your Money',
        'all-sections',
      ]),
      'time-period': z.enum(['1', '7', '30']),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
