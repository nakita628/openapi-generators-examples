import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const classificationsHandler = new Hono()
  .get(
    '/classifications/address-types',
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/business-name-lifecycle-states',
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/electronic-address-types',
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/genders',
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/legal-entity-types',
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/license-lifecycle-states',
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/license-types',
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/name-directions',
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/name-prefixes',
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/name-types',
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/registered-identifier-types',
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/classifications/roles', sValidator('header', z.object({ apikey: z.string() })), (c) => { throw new Error('Not implemented') })
