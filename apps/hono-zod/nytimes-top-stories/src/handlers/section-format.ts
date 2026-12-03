import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sectionFormatHandler = new Hono().get(
  '/:section.:format',
  sValidator(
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
  sValidator('query', z.object({ callback: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
