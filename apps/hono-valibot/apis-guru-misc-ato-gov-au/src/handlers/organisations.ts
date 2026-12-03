import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AddressSchema,
  BusinessNameSchema,
  ElectronicAddressSchema,
  LicenseSchema,
  OrganisationSchema,
  PartyRoleSchema,
} from '../components'

export const organisationsHandler = new Hono()
  .get(
    '/organisations',
    sValidator(
      'query',
      v.partial(v.object({ registeredIdentifier: v.string(), identifier: v.string() })),
    ),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations',
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', OrganisationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', OrganisationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/addresses',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/addresses',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/addresses/:addressId',
    sValidator('param', v.object({ partyId: v.string(), addressId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/addresses/:addressId',
    sValidator('param', v.object({ partyId: v.string(), addressId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/addresses/:addressId',
    sValidator('param', v.object({ partyId: v.string(), addressId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/business-names',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/business-names',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/business-names/:productId',
    sValidator('param', v.object({ partyId: v.string(), productId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/business-names/:productId',
    sValidator('param', v.object({ partyId: v.string(), productId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/business-names/:productId',
    sValidator('param', v.object({ partyId: v.string(), productId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/electronic-addresses',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/electronic-addresses',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/electronic-addresses/:addressId',
    sValidator('param', v.object({ partyId: v.string(), addressId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/electronic-addresses/:addressId',
    sValidator('param', v.object({ partyId: v.string(), addressId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/electronic-addresses/:addressId',
    sValidator('param', v.object({ partyId: v.string(), addressId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/licenses',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/licenses',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/licenses/:productId',
    sValidator('param', v.object({ partyId: v.string(), productId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/licenses/:productId',
    sValidator('param', v.object({ partyId: v.string(), productId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/licenses/:productId',
    sValidator('param', v.object({ partyId: v.string(), productId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/roles',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/roles',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/roles/:roleId',
    sValidator('param', v.object({ partyId: v.string(), roleId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/roles/:roleId',
    sValidator('param', v.object({ partyId: v.string(), roleId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/roles/:roleId',
    sValidator('param', v.object({ partyId: v.string(), roleId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
