import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        registeredIdentifier: Type.Optional(Type.String()),
        identifier: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations',
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', OrganisationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', OrganisationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/addresses',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/addresses',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/addresses/:addressId',
    tbValidator('param', Type.Object({ partyId: Type.String(), addressId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/addresses/:addressId',
    tbValidator('param', Type.Object({ partyId: Type.String(), addressId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/addresses/:addressId',
    tbValidator('param', Type.Object({ partyId: Type.String(), addressId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/business-names',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/business-names',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/business-names/:productId',
    tbValidator('param', Type.Object({ partyId: Type.String(), productId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/business-names/:productId',
    tbValidator('param', Type.Object({ partyId: Type.String(), productId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/business-names/:productId',
    tbValidator('param', Type.Object({ partyId: Type.String(), productId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/electronic-addresses',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/electronic-addresses',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/electronic-addresses/:addressId',
    tbValidator('param', Type.Object({ partyId: Type.String(), addressId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/electronic-addresses/:addressId',
    tbValidator('param', Type.Object({ partyId: Type.String(), addressId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/electronic-addresses/:addressId',
    tbValidator('param', Type.Object({ partyId: Type.String(), addressId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/licenses',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/licenses',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/licenses/:productId',
    tbValidator('param', Type.Object({ partyId: Type.String(), productId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/licenses/:productId',
    tbValidator('param', Type.Object({ partyId: Type.String(), productId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/licenses/:productId',
    tbValidator('param', Type.Object({ partyId: Type.String(), productId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/roles',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/roles',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/roles/:roleId',
    tbValidator('param', Type.Object({ partyId: Type.String(), roleId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/roles/:roleId',
    tbValidator('param', Type.Object({ partyId: Type.String(), roleId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/roles/:roleId',
    tbValidator('param', Type.Object({ partyId: Type.String(), roleId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
