import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ArticleSchema } from '../components'

export const mostviewedHandler = new Hono().get(
  '/mostviewed/:section/:time-period.json',
  describeRoute({
    description: '',
    operationId: 'GET_mostviewed-section-time-period-json',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  copyright: 'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                  num_results: 121,
                  results: [
                    {
                      abstract:
                        'Republicans have parked themselves so far to the right for so many years that it’s not clear if they can hear how deranged they sound.',
                      adx_keywords:
                        'Supreme Court (US);McConnell, Mitch;Scalia, Antonin;Obama, Barack;Kirk, Mark Steven;Republican Party;Senate;Cornyn, John;Collins, Susan M',
                      asset_id: 100000004229487,
                      byline: 'By THE EDITORIAL BOARD',
                      column: 'Editorial',
                      des_facet: '',
                      geo_facet: '',
                      id: 100000004229487,
                      media: '',
                      org_facet: ['SUPREME COURT (US)'],
                      per_facet: ['MCCONNELL, MITCH'],
                      published_date: '2016-02-25',
                      section: 'Opinion',
                      source: 'The New York Times',
                      title: 'Senate Republicans Lose Their Minds on a Supreme Court Seat',
                      type: 'Article',
                      url: 'http://www.nytimes.com/2016/02/25/opinion/senate-republicans-lose-their-minds-on-a-supreme-court-seat.html',
                      views: 1,
                    },
                  ],
                  status: 'OK',
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  copyright: Schema.optionalKey(Schema.String),
                  num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  results: Schema.optionalKey(Schema.Array(ArticleSchema)),
                  status: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'An array of Articles',
      },
    },
    security: [{ 'api-key': [] }],
    summary: 'Most Viewed by Section & Time Period',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        section: Schema.Literals([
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
        'time-period': Schema.Literals(['1', '7', '30']),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
