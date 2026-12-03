import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AddressSchema,
  BusinessNameSchema,
  ElectronicAddressSchema,
  IndividualSchema,
  LicenseSchema,
  PartyRoleSchema,
} from '../components'

export const individualsHandler = new Hono()
  .get(
    '/individuals',
    sValidator('query', v.partial(v.object({ dateOfBirth: v.string(), placeOfBirth: v.string() }))),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals',
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', IndividualSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', IndividualSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/addresses',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/addresses',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/addresses/:addressId',
    sValidator('param', v.object({ partyId: v.string(), addressId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/addresses/:addressId',
    sValidator('param', v.object({ partyId: v.string(), addressId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/addresses/:addressId',
    sValidator('param', v.object({ partyId: v.string(), addressId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/business-names',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/business-names',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/business-names/:productId',
    sValidator('param', v.object({ partyId: v.string(), productId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/business-names/:productId',
    sValidator('param', v.object({ partyId: v.string(), productId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/business-names/:productId',
    sValidator('param', v.object({ partyId: v.string(), productId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/electronic-addresses',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/electronic-addresses',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/electronic-addresses/:addressId',
    sValidator('param', v.object({ partyId: v.string(), addressId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/electronic-addresses/:addressId',
    sValidator('param', v.object({ partyId: v.string(), addressId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/electronic-addresses/:addressId',
    sValidator('param', v.object({ partyId: v.string(), addressId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/licenses',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/licenses',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/licenses/:productId',
    sValidator('param', v.object({ partyId: v.string(), productId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/licenses/:productId',
    sValidator('param', v.object({ partyId: v.string(), productId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/licenses/:productId',
    sValidator('param', v.object({ partyId: v.string(), productId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/roles',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/roles',
    sValidator('param', v.object({ partyId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/roles/:roleId',
    sValidator('param', v.object({ partyId: v.string(), roleId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/roles/:roleId',
    sValidator('param', v.object({ partyId: v.string(), roleId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    sValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/roles/:roleId',
    sValidator('param', v.object({ partyId: v.string(), roleId: v.string() })),
    sValidator('header', v.object({ apikey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
