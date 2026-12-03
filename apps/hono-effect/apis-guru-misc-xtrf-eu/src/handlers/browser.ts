import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  FilterPropertyDTOSchema,
  LocalSettingsDTOSchema,
  PermissionsDTOSchema,
  SettingsDTOSchema,
} from '../components'

export const browserHandler = new Hono()
  .get(
    '/browser',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          additionalOrder: Schema.optionalKey(Schema.String),
          useDeferredColumns: Schema.optionalKey(Schema.String),
          maxRows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/csv',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          separator: Schema.optionalKey(Schema.String),
          secondarySeparator: Schema.optionalKey(Schema.String),
          additionalOrder: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/details/for/:className',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ className: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          placeName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/details/for/:className/:viewId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          className: Schema.String,
          viewId: Schema.BigIntFromString.check(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          placeName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/browser/views/details/for/:className/:viewId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          className: Schema.String,
          viewId: Schema.BigIntFromString.check(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'place name (denotes specific place in system with the table)': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/for/:className',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ className: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          placeName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/browser/views/for/:className',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ className: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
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
    '/browser/views/:viewId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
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
    '/browser/views/:viewId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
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
    '/browser/views/:viewId/columns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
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
    '/browser/views/:viewId/columns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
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
    '/browser/views/:viewId/columns/:columnName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          columnName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/columns/:columnName/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          columnName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/columns/:columnName/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          columnName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/filter',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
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
    '/browser/views/:viewId/filter',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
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
    '/browser/views/:viewId/filter/:filterProperty',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          filterProperty: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FilterPropertyDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/order',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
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
    '/browser/views/:viewId/order',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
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
    '/browser/views/:viewId/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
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
    '/browser/views/:viewId/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PermissionsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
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
    '/browser/views/:viewId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SettingsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/settings/local',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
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
    '/browser/views/:viewId/settings/local',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          viewId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LocalSettingsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
