import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const operationsHandler = new Hono()
  .get(
    '/operations/flightstatus/arrivals/:airportCode/:fromDateTime',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ airportCode: Schema.String, fromDateTime: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/departures/:airportCode/:fromDateTime',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ airportCode: Schema.String, fromDateTime: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/route/:origin/:destination/:date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ origin: Schema.String, destination: Schema.String, date: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/flightstatus/:flightNumber/:date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ flightNumber: Schema.String, date: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operations/schedules/:origin/:destination/:fromDateTime',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          origin: Schema.String,
          destination: Schema.String,
          fromDateTime: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directFlights: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
