import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const classificationsHandler = new Hono()
  .get(
    '/classifications/address-types',
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/business-name-lifecycle-states',
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/electronic-address-types',
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/genders',
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/legal-entity-types',
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/license-lifecycle-states',
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/license-types',
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/name-directions',
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/name-prefixes',
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/name-types',
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/registered-identifier-types',
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/roles',
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
