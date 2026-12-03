import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ArticleSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  copyright: Type.Optional(Type.String()),
                  num_results: Type.Optional(Type.Integer()),
                  results: Type.Optional(Type.Array(ArticleSchema)),
                  status: Type.Optional(Type.String()),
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
    toStandardSchemaV1(
      Type.Object({
        section: Type.Union([
          Type.Literal('Arts'),
          Type.Literal('Automobiles'),
          Type.Literal('Blogs'),
          Type.Literal('Books'),
          Type.Literal('Business Day'),
          Type.Literal('Education'),
          Type.Literal('Fashion & Style'),
          Type.Literal('Food'),
          Type.Literal('Health'),
          Type.Literal('Job Market'),
          Type.Literal('Magazine'),
          Type.Literal('membercenter'),
          Type.Literal('Movies'),
          Type.Literal('Multimedia'),
          Type.Literal('N.Y.%20%2F%20Region'),
          Type.Literal('NYT Now'),
          Type.Literal('Obituaries'),
          Type.Literal('Open'),
          Type.Literal('Opinion'),
          Type.Literal('Public Editor'),
          Type.Literal('Real Estate'),
          Type.Literal('Science'),
          Type.Literal('Sports'),
          Type.Literal('Style'),
          Type.Literal('Sunday Review'),
          Type.Literal('T Magazine'),
          Type.Literal('Technology'),
          Type.Literal('The Upshot'),
          Type.Literal('Theater'),
          Type.Literal('Times Insider'),
          Type.Literal('Today’s Paper'),
          Type.Literal('Travel'),
          Type.Literal('U.S.'),
          Type.Literal('World'),
          Type.Literal('Your Money'),
          Type.Literal('all-sections'),
        ]),
        'time-period': Type.Union([Type.Literal('1'), Type.Literal('7'), Type.Literal('30')]),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
