import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  FireteamFireteamResponseSchema,
  SearchResultOfFireteamResponseSchema,
  SearchResultOfFireteamSummarySchema,
} from '../components'

export const fireteamHandler = new Hono()
  .get(
    '/Fireteam/Clan/:groupId/ActiveCount/',
    describeRoute({
      deprecated: false,
      description:
        'Gets a count of all active non-public fireteams for the specified clan. Maximum value returned is 25.',
      operationId: 'Fireteam.GetActivePrivateClanFireteamCount',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadGroups'] }],
      tags: ['Fireteam'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.BigIntFromString.check(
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
    '/Fireteam/Clan/:groupId/Available/:platform/:activityType/:dateRange/:slotFilter/:publicOnly/:page/',
    describeRoute({
      deprecated: false,
      description:
        "Gets a listing of all of this clan's fireteams that are have available slots. Caller is not checked for join criteria so caching is maximized.",
      operationId: 'Fireteam.GetAvailableClanFireteams',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(SearchResultOfFireteamSummarySchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadGroups'] }],
      tags: ['Fireteam'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          dateRange: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          groupId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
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
            .check(Schema.isInt32()),
          platform: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          publicOnly: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          slotFilter: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          excludeImmediate: Schema.optionalKey(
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
          langFilter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Fireteam/Clan/:groupId/My/:platform/:includeClosed/:page/',
    describeRoute({
      deprecated: false,
      description:
        'Gets a listing of all fireteams that caller is an applicant, a member, or an alternate of.',
      operationId: 'Fireteam.GetMyClanFireteams',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(SearchResultOfFireteamResponseSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadGroups'] }],
      tags: ['Fireteam'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          includeClosed: Schema.String.check(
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
            .check(Schema.isInt32()),
          platform: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupFilter: Schema.optionalKey(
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
          langFilter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Fireteam/Clan/:groupId/Summary/:fireteamId/',
    describeRoute({
      deprecated: false,
      description: 'Gets a specific fireteam.',
      operationId: 'Fireteam.GetClanFireteam',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(FireteamFireteamResponseSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadGroups'] }],
      tags: ['Fireteam'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fireteamId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          groupId: Schema.BigIntFromString.check(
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
    '/Fireteam/Search/Available/:platform/:activityType/:dateRange/:slotFilter/:page/',
    describeRoute({
      deprecated: false,
      description:
        'Gets a listing of all public fireteams starting now with open slots. Caller is not checked for join criteria so caching is maximized.',
      operationId: 'Fireteam.SearchPublicAvailableClanFireteams',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(SearchResultOfFireteamSummarySchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadGroups'] }],
      tags: ['Fireteam'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          dateRange: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .check(Schema.isInt32()),
          platform: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          slotFilter: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          excludeImmediate: Schema.optionalKey(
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
          langFilter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
