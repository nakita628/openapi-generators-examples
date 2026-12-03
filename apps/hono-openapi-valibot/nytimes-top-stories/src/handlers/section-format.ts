import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.partial(v.object({ results: v.array(ArticleSchema) }))),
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
    v.object({
      section: v.picklist([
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
      format: v.picklist(['json', 'jsonp']),
    }),
  ),
  validator('query', v.partial(v.object({ callback: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
