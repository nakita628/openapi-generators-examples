import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const districtHandler = new Hono()
  .get(
    '/district/:district_key/events',
    sValidator('param', v.object({ district_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/events/keys',
    sValidator('param', v.object({ district_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/events/simple',
    sValidator('param', v.object({ district_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/rankings',
    sValidator('param', v.object({ district_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/teams',
    sValidator('param', v.object({ district_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/teams/keys',
    sValidator('param', v.object({ district_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/teams/simple',
    sValidator('param', v.object({ district_key: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
