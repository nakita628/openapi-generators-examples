import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CarrierSchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  network_code: Schema.optionalKey(Schema.String),
  network_type: Schema.optionalKey(
    Schema.Literals([
      'fixed_line',
      'fixed_line_or_mobile',
      'mobile',
      'pager',
      'personal_number',
      'premium_rate',
      'shared_cost',
      'toll_free',
      'uan',
      'unknown',
      'voicemail',
      'voip',
    ]),
  ),
})

export type Carrier = Schema.Schema.Type<typeof CarrierSchema>

export const MnpSchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String),
  international_formatted: Schema.optionalKey(Schema.String),
  isPorted: Schema.optionalKey(Schema.Boolean),
  mccmnc: Schema.optionalKey(Schema.String),
  national_format: Schema.optionalKey(Schema.String),
  network: Schema.optionalKey(Schema.String),
  number: Schema.optionalKey(Schema.String),
})

export type Mnp = Schema.Schema.Type<typeof MnpSchema>

export const RoamingSchema = Schema.Struct({
  roaming_country_code: Schema.optionalKey(Schema.String),
  roaming_network_code: Schema.optionalKey(Schema.String),
  roaming_network_name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['unknown', 'roaming', 'not_roaming'])),
})

export type Roaming = Schema.Schema.Type<typeof RoamingSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }

export const getAnalyticsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(Schema.String),
      end: Schema.optionalKey(Schema.String),
      label: Schema.optionalKey(Schema.String),
      subaccounts: Schema.optionalKey(Schema.String),
      group_by: Schema.optionalKey(Schema.Literals(['date', 'label', 'subaccount', 'country'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(Schema.String),
      direct: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      economy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      hlr: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      inbound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      mnp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      usage_eur: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
      voice: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export const getBalanceHandler = defineHandler({})

export const getContactsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('read'),
      json: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['"1";"Tommy Tester";"0049179876543210"'] }),
  ),
})

export const postContactsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literals(['del', 'write']),
      json: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      id: Schema.optionalKey(Schema.String),
      nick: Schema.optionalKey(Schema.String),
      empfaenger: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: [152] })),
})

export const getHooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.Literal('read') })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      hooks: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            created: Schema.optionalKey(Schema.String),
            event_type: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            request_method: Schema.optionalKey(Schema.String),
            target_url: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postHooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literals(['subscribe', 'unsubscribe']),
      id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      target_url: Schema.optionalKey(Schema.String),
      event_type: Schema.optionalKey(Schema.Literals(['all', 'sms_mo', 'dlr', 'voice_status'])),
      request_method: Schema.Literals(['POST', 'JSON', 'GET']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('POST')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postLookupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String,
      number: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      json: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postLookupCnamHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
})

export const postLookupFormatHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
})

export const postLookupHlrHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
})

export const postLookupMnpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      json: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPricingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postSmsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.String,
      to: Schema.String,
      from: Schema.optionalKey(Schema.String),
      foreign_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[A-Z|a-z|0-9|.|\-|_|@]+/)),
      ),
      label: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-Z|a-z|0-9|.|\-|_|@]+/))),
      udh: Schema.optionalKey(Schema.String),
      delay: Schema.optionalKey(Schema.String),
      debug: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      no_reload: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      unicode: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      flash: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      utf8: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      details: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      return_msg_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      json: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      performance_tracking: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 0])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      balance: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
      debug: Schema.optionalKey(Schema.String),
      messages: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            encoding: Schema.optionalKey(Schema.String),
            error: Schema.optionalKey(Schema.String),
            error_text: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            messages: Schema.optionalKey(Schema.Array(Schema.String)),
            parts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            recipient: Schema.optionalKey(Schema.String),
            sender: Schema.optionalKey(Schema.String),
            success: Schema.optionalKey(Schema.Boolean),
            text: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      sms_type: Schema.optionalKey(Schema.Literals(['economy', 'direct'])),
      success: Schema.optionalKey(Schema.String),
      total_price: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    }),
  ),
})

export const getStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ msg_id: Schema.String })),
})

export const postValidateForVoiceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.String,
      callback: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postVoiceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      to: Schema.String,
      text: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10000, {
          expected: 'a string of at most 10000 characters',
        }),
      ),
      xml: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([1, 0]))),
      ),
      from: Schema.optionalKey(Schema.String),
    }),
  ),
})
