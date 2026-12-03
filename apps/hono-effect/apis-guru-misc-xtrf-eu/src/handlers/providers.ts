import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const providersHandler = new Hono()
  .get(
    '/providers/ids',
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
    '/providers/persons/ids',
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
    '/providers/persons/:personId',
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
    '/providers/persons/:personId',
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
    '/providers/persons/:personId/contact',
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
    '/providers/persons/:personId/customFields',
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
  .post(
    '/providers/persons/:personId/notification/invitation',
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
    '/providers/priceLists/:priceListId',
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
    '/providers/:providerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.BigIntFromString.check(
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
  .delete(
    '/providers/:providerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.BigIntFromString.check(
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
    '/providers/:providerId/address',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.BigIntFromString.check(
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
    '/providers/:providerId/competencies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.BigIntFromString.check(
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
    '/providers/:providerId/contact',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.BigIntFromString.check(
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
    '/providers/:providerId/correspondenceAddress',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.BigIntFromString.check(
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
    '/providers/:providerId/customFields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.BigIntFromString.check(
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
  .post(
    '/providers/:providerId/notification/invitation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.BigIntFromString.check(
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
