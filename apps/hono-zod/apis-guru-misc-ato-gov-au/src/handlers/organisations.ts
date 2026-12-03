import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        registeredIdentifier: z.string().exactOptional(),
        identifier: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations',
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', OrganisationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', OrganisationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/addresses',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/addresses',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/addresses/:addressId',
    sValidator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/addresses/:addressId',
    sValidator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/addresses/:addressId',
    sValidator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/business-names',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/business-names',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/business-names/:productId',
    sValidator('param', z.object({ partyId: z.string(), productId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/business-names/:productId',
    sValidator('param', z.object({ partyId: z.string(), productId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/business-names/:productId',
    sValidator('param', z.object({ partyId: z.string(), productId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/electronic-addresses',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/electronic-addresses',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/electronic-addresses/:addressId',
    sValidator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/electronic-addresses/:addressId',
    sValidator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/electronic-addresses/:addressId',
    sValidator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/licenses',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/licenses',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/licenses/:productId',
    sValidator('param', z.object({ partyId: z.string(), productId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/licenses/:productId',
    sValidator('param', z.object({ partyId: z.string(), productId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/licenses/:productId',
    sValidator('param', z.object({ partyId: z.string(), productId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/roles',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/roles',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/roles/:roleId',
    sValidator('param', z.object({ partyId: z.string(), roleId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/roles/:roleId',
    sValidator('param', z.object({ partyId: z.string(), roleId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/roles/:roleId',
    sValidator('param', z.object({ partyId: z.string(), roleId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
