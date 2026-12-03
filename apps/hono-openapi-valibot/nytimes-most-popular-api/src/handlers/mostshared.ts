import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ArticleSchema } from '../components'

export const mostsharedHandler = new Hono().get(
  '/mostshared/:section/:time-period.json',
  describeRoute({
    description: '',
    operationId: 'GET_mostshared-section-time-period-json',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  copyright: 'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                  num_results: 24,
                  results: [
                    {
                      abstract:
                        'Timothy D. Cook, Apple’s chief, said the government’s request to bypass security on the phone used by Syed Rizwan Farook had “chilling” implications.',
                      asset_id: 100000004214575,
                      byline: 'By ERIC LICHTBLAU and KATIE BENNER',
                      column: '',
                      des_facet: ['IPHONE'],
                      geo_facet: '',
                      media: [
                        {
                          caption:
                            'Timothy D. Cook, the chief executive of Apple, released a letter to customers several hours after a California judge ordered the company to unlock an iPhone used by one of the shooters in a recent attack that killed 14 people in San Bernardino.',
                          copyright: 'Jeff Chiu/Associated Press',
                          'media-metadata': [
                            {
                              format: 'Standard Thumbnail',
                              height: 75,
                              url: 'http://static01.nyt.com/images/2016/02/18/world/18Appleletter-web/18Appleletter-web-thumbStandard.jpg',
                              width: 75,
                            },
                          ],
                          subtype: 'photo',
                          type: 'image',
                        },
                      ],
                      org_facet: ['APPLE INC'],
                      per_facet: ['COOK, TIMOTHY D'],
                      published_date: '2016-02-18',
                      section: 'Technology',
                      source: 'The New York Times',
                      title: 'Apple Fights Order to Unlock San Bernardino Gunman’s iPhone',
                      total_shares: 1,
                      url: 'http://www.nytimes.com/2016/02/18/technology/apple-timothy-cook-fbi-san-bernardino.html',
                    },
                  ],
                  status: 'OK',
                },
              },
            },
            schema: resolver(
              v.partial(
                v.object({
                  copyright: v.string(),
                  num_results: v.pipe(v.number(), v.integer()),
                  results: v.array(ArticleSchema),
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
                  errors: ['Please specify a supported period, options are: 1,7,30'],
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
        },
        description: '',
      },
    },
    security: [{ 'api-key': [] }],
    summary: 'Most Shared by Section & Time Period',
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
