import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const badWordsHandler = new Hono().get(
  '/badWords',
  sValidator(
    'query',
    type({
      key: 'string',
      text: 'string',
      'listBadWords?': 'string',
      'scoreOnly?': 'string',
      'format?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
