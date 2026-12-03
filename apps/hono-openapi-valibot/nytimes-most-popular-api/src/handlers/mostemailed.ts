import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  copyright: v.string(),
                  num_results: v.pipe(v.number(), v.integer()),
                  results: v.array(ArticleWithCountTypeSchema),
                  status: v.string(),
                }),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              v.partial(
                v.object({
                  copyright: v.string(),
                  num_results: v.pipe(v.number(), v.integer()),
                  results: v.array(ArticleWithCountTypeSchema),
                  status: v.string(),
                }),
              ),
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
              v.partial(
                v.object({
                  copyright: v.string(),
                  errors: v.array(v.string()),
                  results: v.array(v.any()),
                  status: v.string(),
                }),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              v.partial(
                v.object({
                  copyright: v.string(),
                  errors: v.array(v.string()),
                  results: v.array(v.any()),
                  status: v.string(),
                }),
              ),
            ),
          },
        },
        description: '',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(v.object({})) },
          'application/xml': {
            examples: { response: { value: '<h1>Developer Over Qps</h1>' } },
            schema: resolver(v.object({})),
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
    v.object({
      section: v.picklist([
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
      'time-period': v.picklist(['1', '7', '30']),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
