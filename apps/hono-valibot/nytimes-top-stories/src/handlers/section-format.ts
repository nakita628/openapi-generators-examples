import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sectionFormatHandler = new Hono().get(
  '/:section.:format',
  sValidator(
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
  sValidator('query', v.partial(v.object({ callback: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
