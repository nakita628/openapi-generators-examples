import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { ISO8601DurationSchema, ISO8601IntervalSchema } from '../components'

export const radarHandler = new Hono()
  .get(
    '/radar/servers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ reportingHost: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/servers/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ reportingHost: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/spgds',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ published: Schema.optionalKey(ISO8601IntervalSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stationType: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-]+$/))),
              ),
            ),
          ),
          reportingHost: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations/:stationId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ stationId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reportingHost: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations/:stationId/alarms',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ stationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/queues/:host',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ host: Schema.Literals(['rds', 'tds']) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
                Schema.isLessThanOrEqualTo(50000),
              ),
          ),
          arrived: Schema.optionalKey(ISO8601IntervalSchema),
          created: Schema.optionalKey(ISO8601IntervalSchema),
          published: Schema.optionalKey(ISO8601IntervalSchema),
          station: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          feed: Schema.optionalKey(Schema.String),
          resolution: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/profilers/:stationId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ stationId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time: Schema.optionalKey(ISO8601IntervalSchema),
          interval: Schema.optionalKey(ISO8601DurationSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
