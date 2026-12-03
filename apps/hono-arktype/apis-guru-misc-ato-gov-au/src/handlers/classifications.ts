import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const classificationsHandler = new Hono()
  .get(
    '/classifications/address-types',
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/business-name-lifecycle-states',
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/electronic-address-types',
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/classifications/genders', sValidator('header', type({ apikey: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/classifications/legal-entity-types',
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/license-lifecycle-states',
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/license-types',
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/name-directions',
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/name-prefixes',
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/classifications/name-types', sValidator('header', type({ apikey: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/classifications/registered-identifier-types',
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/classifications/roles', sValidator('header', type({ apikey: 'string' })), (c) => { throw new Error('Not implemented') })
