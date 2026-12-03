import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const matchHandler = new Hono()
  .get(
    '/match/:match_key',
    sValidator('param', z.object({ match_key: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/simple',
    sValidator('param', z.object({ match_key: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/timeseries',
    sValidator('param', z.object({ match_key: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/zebra_motionworks',
    sValidator('param', z.object({ match_key: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
