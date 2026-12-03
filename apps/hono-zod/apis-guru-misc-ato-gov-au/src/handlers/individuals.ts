import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        dateOfBirth: z.string().exactOptional(),
        placeOfBirth: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals',
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', IndividualSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', IndividualSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/addresses',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/addresses',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/addresses/:addressId',
    sValidator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/addresses/:addressId',
    sValidator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/addresses/:addressId',
    sValidator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/business-names',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/business-names',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/business-names/:productId',
    sValidator('param', z.object({ partyId: z.string(), productId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/business-names/:productId',
    sValidator('param', z.object({ partyId: z.string(), productId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/business-names/:productId',
    sValidator('param', z.object({ partyId: z.string(), productId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/electronic-addresses',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/electronic-addresses',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/electronic-addresses/:addressId',
    sValidator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/electronic-addresses/:addressId',
    sValidator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/electronic-addresses/:addressId',
    sValidator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/licenses',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/licenses',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/licenses/:productId',
    sValidator('param', z.object({ partyId: z.string(), productId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/licenses/:productId',
    sValidator('param', z.object({ partyId: z.string(), productId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/licenses/:productId',
    sValidator('param', z.object({ partyId: z.string(), productId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/roles',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/roles',
    sValidator('param', z.object({ partyId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/roles/:roleId',
    sValidator('param', z.object({ partyId: z.string(), roleId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/roles/:roleId',
    sValidator('param', z.object({ partyId: z.string(), roleId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    sValidator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/roles/:roleId',
    sValidator('param', z.object({ partyId: z.string(), roleId: z.string() })),
    sValidator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
