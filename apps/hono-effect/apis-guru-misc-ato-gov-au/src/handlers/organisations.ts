import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registeredIdentifier: Schema.optionalKey(Schema.String),
          identifier: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations',
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(OrganisationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(OrganisationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/addresses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/addresses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/addresses/:addressId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/addresses/:addressId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/addresses/:addressId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/business-names',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/business-names',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BusinessNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/business-names/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/business-names/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BusinessNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/business-names/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/electronic-addresses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/electronic-addresses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ElectronicAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/electronic-addresses/:addressId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/electronic-addresses/:addressId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ElectronicAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/electronic-addresses/:addressId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/licenses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/licenses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(LicenseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/licenses/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/licenses/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(LicenseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/licenses/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/roles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/roles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PartyRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/roles/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String, roleId: Schema.String })),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/roles/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String, roleId: Schema.String })),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PartyRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/roles/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String, roleId: Schema.String })),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
