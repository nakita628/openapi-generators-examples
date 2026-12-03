import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sectionFormatHandler = new Hono().get(
  '/:section.:format',
  sValidator(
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
  sValidator('query', type({ 'callback?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
