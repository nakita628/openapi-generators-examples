import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AddressDTOSchema,
  CategoriesDTOSchema,
  ContactDTOSchema,
  CustomFieldDTOSchema,
  CustomFieldsDTOSchema,
  CustomerDTOSchema,
} from '../components'

export const customersHandler = new Hono()
  .get(
    '/customers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedSince: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/customers', sValidator('json', Schema.toStandardSchemaV1(CustomerDTOSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/ids',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedSince: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          nameEquals: Schema.optionalKey(Schema.String),
          emailEquals: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/customers/persons', (c) => { throw new Error('Not implemented') })
  .post('/customers/persons/accessToken', (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/persons/ids',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedSince: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/persons/:personId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/persons/:personId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/persons/:personId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/persons/:personId/contact',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/persons/:personId/contact',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/persons/:personId/customFields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/persons/:personId/customFields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/priceLists/:priceListId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceListId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ embed: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomerDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:customerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddressDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/categories',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/categories',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CategoriesDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/contact',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/contact',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ContactDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/correspondenceAddress',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/correspondenceAddress',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddressDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/customFields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/customFields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomFieldsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/customFields/:customFieldKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          customFieldKey: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/customFields/:customFieldKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          customFieldKey: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomFieldDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/industries',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/industries',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CategoriesDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
