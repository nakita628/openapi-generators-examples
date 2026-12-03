import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const districtHandler = new Hono()
  .get(
    '/district/:district_key/events',
    sValidator('param', z.object({ district_key: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/events/keys',
    sValidator('param', z.object({ district_key: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/events/simple',
    sValidator('param', z.object({ district_key: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/rankings',
    sValidator('param', z.object({ district_key: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/teams',
    sValidator('param', z.object({ district_key: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/teams/keys',
    sValidator('param', z.object({ district_key: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/teams/simple',
    sValidator('param', z.object({ district_key: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
