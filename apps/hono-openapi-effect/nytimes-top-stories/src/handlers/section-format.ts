import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ArticleSchema } from '../components'

export const sectionFormatHandler = new Hono().get(
  '/:section.:format',
  describeRoute({
    description:
      'The Top Stories API returns a list of articles and associated images currently on the specified section.  Support JSON and JSONP.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ results: Schema.optionalKey(Schema.Array(ArticleSchema)) }),
              ),
            ),
          },
        },
        description: 'An array of articles',
      },
    },
    summary: 'Top Stories',
    tags: ['Stories'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        section: Schema.Literals([
          'home',
          'opinion',
          'world',
          'national',
          'politics',
          'upshot',
          'nyregion',
          'business',
          'technology',
          'science',
          'health',
          'sports',
          'arts',
          'books',
          'movies',
          'theater',
          'sundayreview',
          'fashion',
          'tmagazine',
          'food',
          'travel',
          'magazine',
          'realestate',
          'automobiles',
          'obituaries',
          'insider',
        ]),
        format: Schema.Literals(['json', 'jsonp']),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ callback: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
