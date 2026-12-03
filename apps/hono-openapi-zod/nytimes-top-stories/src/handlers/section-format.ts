import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(z.object({ results: z.array(ArticleSchema).exactOptional() })),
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
    z.object({
      section: z.enum([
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
      format: z.enum(['json', 'jsonp']),
    }),
  ),
  validator('query', z.object({ callback: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
