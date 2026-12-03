import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { DashboardElementSchema } from '../components'

export const dashboardsHandler = new Hono()
  .get(
    '/dashboards',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards',
    sValidator('json', Schema.toStandardSchemaV1(DashboardElementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dashboards/:dashboardId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DashboardElementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
