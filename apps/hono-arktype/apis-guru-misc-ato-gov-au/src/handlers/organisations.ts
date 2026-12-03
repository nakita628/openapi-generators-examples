import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('query', type({ 'registeredIdentifier?': 'string', 'identifier?': 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations',
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', OrganisationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', OrganisationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/addresses',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/addresses',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/addresses/:addressId',
    sValidator('param', type({ partyId: 'string', addressId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/addresses/:addressId',
    sValidator('param', type({ partyId: 'string', addressId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/addresses/:addressId',
    sValidator('param', type({ partyId: 'string', addressId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/business-names',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/business-names',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/business-names/:productId',
    sValidator('param', type({ partyId: 'string', productId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/business-names/:productId',
    sValidator('param', type({ partyId: 'string', productId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/business-names/:productId',
    sValidator('param', type({ partyId: 'string', productId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/electronic-addresses',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/electronic-addresses',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/electronic-addresses/:addressId',
    sValidator('param', type({ partyId: 'string', addressId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/electronic-addresses/:addressId',
    sValidator('param', type({ partyId: 'string', addressId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/electronic-addresses/:addressId',
    sValidator('param', type({ partyId: 'string', addressId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/licenses',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/licenses',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/licenses/:productId',
    sValidator('param', type({ partyId: 'string', productId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/licenses/:productId',
    sValidator('param', type({ partyId: 'string', productId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/licenses/:productId',
    sValidator('param', type({ partyId: 'string', productId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/roles',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/roles',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/roles/:roleId',
    sValidator('param', type({ partyId: 'string', roleId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/roles/:roleId',
    sValidator('param', type({ partyId: 'string', roleId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/roles/:roleId',
    sValidator('param', type({ partyId: 'string', roleId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
