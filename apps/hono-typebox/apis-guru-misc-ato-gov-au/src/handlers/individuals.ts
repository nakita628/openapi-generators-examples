import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        dateOfBirth: Type.Optional(Type.String()),
        placeOfBirth: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals',
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', IndividualSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', IndividualSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/addresses',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/addresses',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/addresses/:addressId',
    tbValidator('param', Type.Object({ partyId: Type.String(), addressId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/addresses/:addressId',
    tbValidator('param', Type.Object({ partyId: Type.String(), addressId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/addresses/:addressId',
    tbValidator('param', Type.Object({ partyId: Type.String(), addressId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/business-names',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/business-names',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/business-names/:productId',
    tbValidator('param', Type.Object({ partyId: Type.String(), productId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/business-names/:productId',
    tbValidator('param', Type.Object({ partyId: Type.String(), productId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/business-names/:productId',
    tbValidator('param', Type.Object({ partyId: Type.String(), productId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/electronic-addresses',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/electronic-addresses',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/electronic-addresses/:addressId',
    tbValidator('param', Type.Object({ partyId: Type.String(), addressId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/electronic-addresses/:addressId',
    tbValidator('param', Type.Object({ partyId: Type.String(), addressId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/electronic-addresses/:addressId',
    tbValidator('param', Type.Object({ partyId: Type.String(), addressId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/licenses',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/licenses',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/licenses/:productId',
    tbValidator('param', Type.Object({ partyId: Type.String(), productId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/licenses/:productId',
    tbValidator('param', Type.Object({ partyId: Type.String(), productId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/licenses/:productId',
    tbValidator('param', Type.Object({ partyId: Type.String(), productId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/roles',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/roles',
    tbValidator('param', Type.Object({ partyId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/roles/:roleId',
    tbValidator('param', Type.Object({ partyId: Type.String(), roleId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/roles/:roleId',
    tbValidator('param', Type.Object({ partyId: Type.String(), roleId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    tbValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/roles/:roleId',
    tbValidator('param', Type.Object({ partyId: Type.String(), roleId: Type.String() })),
    tbValidator('header', Type.Object({ apikey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
