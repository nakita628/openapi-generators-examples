import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(type({ 'results?': type(ArticleSchema).array() })),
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
    type({
      section: type.enumerated(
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
      ),
      format: "'json' | 'jsonp'",
    }),
  ),
  validator('query', type({ 'callback?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
