import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dateOfBirth: Schema.optionalKey(Schema.String),
          placeOfBirth: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals',
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(IndividualSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(IndividualSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/addresses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/addresses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/addresses/:addressId',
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
    '/individuals/:partyId/addresses/:addressId',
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
    '/individuals/:partyId/addresses/:addressId',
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
    '/individuals/:partyId/business-names',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/business-names',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BusinessNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/business-names/:productId',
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
    '/individuals/:partyId/business-names/:productId',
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
    '/individuals/:partyId/business-names/:productId',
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
    '/individuals/:partyId/electronic-addresses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/electronic-addresses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ElectronicAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/electronic-addresses/:addressId',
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
    '/individuals/:partyId/electronic-addresses/:addressId',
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
    '/individuals/:partyId/electronic-addresses/:addressId',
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
    '/individuals/:partyId/licenses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/licenses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(LicenseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/licenses/:productId',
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
    '/individuals/:partyId/licenses/:productId',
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
    '/individuals/:partyId/licenses/:productId',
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
    '/individuals/:partyId/roles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/roles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PartyRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/roles/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String, roleId: Schema.String })),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/roles/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String, roleId: Schema.String })),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PartyRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/roles/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String, roleId: Schema.String })),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
