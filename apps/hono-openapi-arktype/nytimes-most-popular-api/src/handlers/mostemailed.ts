import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'copyright?': 'string',
                'num_results?': 'number.integer',
                'results?': type(ArticleWithCountTypeSchema).array(),
                'status?': 'string',
              }),
            ),
          },
          'application/xml': {
            schema: resolver(
              type({
                'copyright?': 'string',
                'num_results?': 'number.integer',
                'results?': type(ArticleWithCountTypeSchema).array(),
                'status?': 'string',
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
              type({
                'copyright?': 'string',
                'errors?': 'string[]',
                'results?': 'unknown[]',
                'status?': 'string',
              }),
            ),
          },
          'application/xml': {
            schema: resolver(
              type({
                'copyright?': 'string',
                'errors?': 'string[]',
                'results?': 'unknown[]',
                'status?': 'string',
              }),
            ),
          },
        },
        description: '',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(type({})) },
          'application/xml': {
            examples: { response: { value: '<h1>Developer Over Qps</h1>' } },
            schema: resolver(type({})),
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
    type({
      section: type.enumerated(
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
      ),
      'time-period': "'1' | '7' | '30'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
