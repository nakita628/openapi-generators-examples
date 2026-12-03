import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const formatHandler = new Hono()
  .get(
    '/:format/DfsSlatesByDate/:date',
    sValidator('param', type({ format: "'json' | 'xml'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByDate/:date',
    sValidator('param', type({ format: "'xml' | 'json'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayerGameProjectionStatsByPlayer/:date/:playerid',
    sValidator('param', type({ format: "'xml' | 'json'", date: 'string', playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
