import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const formatHandler = new Hono()
  .get(
    '/:format/RotoBallerArticles',
    sValidator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerArticlesByDate/:date',
    sValidator('param', type({ format: "'xml' | 'json'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerArticlesByPlayerID/:playerid',
    sValidator('param', type({ format: "'xml' | 'json'", playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
