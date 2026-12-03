import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('query', type({ 'dateOfBirth?': 'string', 'placeOfBirth?': 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals',
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', IndividualSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', IndividualSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/addresses',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/addresses',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/addresses/:addressId',
    sValidator('param', type({ partyId: 'string', addressId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/addresses/:addressId',
    sValidator('param', type({ partyId: 'string', addressId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/addresses/:addressId',
    sValidator('param', type({ partyId: 'string', addressId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/business-names',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/business-names',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/business-names/:productId',
    sValidator('param', type({ partyId: 'string', productId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/business-names/:productId',
    sValidator('param', type({ partyId: 'string', productId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/business-names/:productId',
    sValidator('param', type({ partyId: 'string', productId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/electronic-addresses',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/electronic-addresses',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/electronic-addresses/:addressId',
    sValidator('param', type({ partyId: 'string', addressId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/electronic-addresses/:addressId',
    sValidator('param', type({ partyId: 'string', addressId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/electronic-addresses/:addressId',
    sValidator('param', type({ partyId: 'string', addressId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/licenses',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/licenses',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/licenses/:productId',
    sValidator('param', type({ partyId: 'string', productId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/licenses/:productId',
    sValidator('param', type({ partyId: 'string', productId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/licenses/:productId',
    sValidator('param', type({ partyId: 'string', productId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/roles',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/roles',
    sValidator('param', type({ partyId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/roles/:roleId',
    sValidator('param', type({ partyId: 'string', roleId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/roles/:roleId',
    sValidator('param', type({ partyId: 'string', roleId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    sValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/roles/:roleId',
    sValidator('param', type({ partyId: 'string', roleId: 'string' })),
    sValidator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
