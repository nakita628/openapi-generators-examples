import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  _405Schema,
  _412Schema,
  _201ShareSchema,
  AddUserResponseSchema,
  AllowanceSchema,
  ChorelistSchema,
  NodataSchema,
  SuccessSchema,
  UserlistSchema,
  WishlistSchema,
} from '../components'

export const kkidHandler = new Hono()
  .get(
    '/kkid/allowance',
    describeRoute({
      description:
        'By passing in the appropriate options, you can view allowance balance and allowance transactions for a given user provided that they are within the masterID account of the authenticated user.\n',
      operationId: 'kkid_allowance_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AllowanceSchema)) },
          },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NodataSchema)) },
          },
          description: 'No Data Returned',
        },
        '400': { content: {}, description: 'bad input parameter' },
        '401': {
          content: {},
          description:
            'Unauthorized- API credentials not supplied. Ensure you have passed proper Username and Password parameters',
        },
        '403': {
          content: {},
          description:
            'Forbidden- User access is denied. API user either does not have access or has been banned/locked.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_412Schema)) },
          },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'returns allowance balance and allowance transactions',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kidUserId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          transactionDays: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kkid/allowance',
    describeRoute({
      description:
        'By passing in the appropriate options, you can add an allowance transaction to a given user.\n',
      operationId: 'kkid_allowance_post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SuccessSchema)) },
          },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NodataSchema)) },
          },
          description: 'No Data Returned',
        },
        '400': { content: {}, description: 'bad input parameter' },
        '401': {
          content: {},
          description:
            'Unauthorized- API credentials not supplied. Ensure you have passed proper Username and Password parameters',
        },
        '403': {
          content: {},
          description:
            'Forbidden- User access is denied. API user either does not have access or has been banned/locked.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_412Schema)) },
          },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'adds new allowance transaction to kidUserID',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kidUserId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          amount: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          description: Schema.String,
          transactionType: Schema.Literals(['Add', 'Subtract']).annotate({
            description:
              'Sort order:\n * `Add` - Add Allowance\n * `Subtract` - Subtract Allowance\n',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kkid/apns',
    describeRoute({
      operationId: 'kkid_apns_post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SuccessSchema)) },
          },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NodataSchema)) },
          },
          description: 'No Data Returned',
        },
        '400': { content: {}, description: 'bad input parameter' },
        '401': {
          content: {},
          description:
            'Unauthorized- API credentials not supplied. Ensure you have passed proper Username and Password parameters',
        },
        '403': {
          content: {},
          description:
            'Forbidden- User access is denied. API user either does not have access or has been banned/locked.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_412Schema)) },
          },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'subscribes/unsubscribes/registers for apns push notifications',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kidUserId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          tool: Schema.Literals(['register', 'subscribe', 'unsubscribe', 'send']),
          token: Schema.optionalKey(Schema.String),
          devicename: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(Schema.String),
          badge: Schema.optionalKey(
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
          sound: Schema.optionalKey(Schema.String),
          section: Schema.optionalKey(
            Schema.Literals([
              'Chores',
              'Chores-New',
              'Chores-Reminders',
              'Allowance',
              'Allowance-New',
              'WishList',
            ]),
          ),
          priority: Schema.optionalKey(
            Schema.Literals(['passive', 'active', 'time-sensitive', 'critical']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kkid/chorelist',
    describeRoute({
      description:
        "By passing in the appropriate options, you can search for\nchores assigned to a given user within the authenticated user's master account\n",
      operationId: 'kkid_chorelist_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChorelistSchema)) },
          },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NodataSchema)) },
          },
          description: 'No Data Found.',
        },
        '400': { content: {}, description: 'bad input parameter' },
        '401': {
          content: {},
          description:
            'Unauthorized- API credentials not supplied. Ensure you have passed proper Username and Password parameters',
        },
        '403': {
          content: {},
          description:
            'Forbidden- User access is denied. API user either does not have access or has been banned/locked.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_412Schema)) },
          },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'returns list of chores for given user',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kidUsername: Schema.optionalKey(Schema.String),
          day: Schema.optionalKey(
            Schema.Literals([
              'Sunday',
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Weekly',
            ]),
          ),
          status: Schema.optionalKey(Schema.String),
          blockDash: Schema.optionalKey(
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
          optional: Schema.optionalKey(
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
          canSteal: Schema.optionalKey(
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
          includeCalendar: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kkid/chorelist',
    describeRoute({
      description:
        "By passing in the appropriate options, you can update the fields of a specific core within the authenticated user's master account\n",
      operationId: 'kkid_chorelist_put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SuccessSchema)) },
          },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NodataSchema)) },
          },
          description: 'No Data Found.',
        },
        '400': { content: {}, description: 'bad input parameter' },
        '401': {
          content: {},
          description:
            'Unauthorized- API credentials not supplied. Ensure you have passed proper Username and Password parameters',
        },
        '403': {
          content: {},
          description:
            'Forbidden- User access is denied. API user either does not have access or has been banned/locked.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_412Schema)) },
          },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'updates chore for given chore id',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChoreList: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          status: Schema.optionalKey(Schema.String),
          stolen: Schema.optionalKey(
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
          stolenBy: Schema.optionalKey(Schema.String),
          nfcTag: Schema.optionalKey(Schema.String),
          notes: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(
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
          longitude: Schema.optionalKey(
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
          altitude: Schema.optionalKey(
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
          updatedByAutomation: Schema.optionalKey(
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
          whereDay: Schema.optionalKey(
            Schema.Literals([
              'Sunday',
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Weekly',
              'Today',
            ]),
          ),
          whereStatus: Schema.optionalKey(Schema.String),
          whereName: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kkid/chorelist',
    describeRoute({
      description:
        "By passing in the appropriate options, you can add a chore to given kid username under authenticated user's master account\n",
      operationId: 'kkid_chorelist_post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SuccessSchema)) },
          },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NodataSchema)) },
          },
          description: 'No Data Found.',
        },
        '400': { content: {}, description: 'bad input parameter' },
        '401': {
          content: {},
          description:
            'Unauthorized- API credentials not supplied. Ensure you have passed proper Username and Password parameters',
        },
        '403': {
          content: {},
          description:
            'Forbidden- User access is denied. API user either does not have access or has been banned/locked.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description: 'Conflict- idChoreList parameter was not supplied or is blank',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_412Schema)) },
          },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'adds chore for given user',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kidUsername: Schema.String,
          day: Schema.optionalKey(
            Schema.Literals([
              'Sunday',
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Weekly',
              'Today',
            ]),
          ),
          nfcTag: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          choreName: Schema.String,
          choreDescription: Schema.optionalKey(Schema.String),
          choreNumber: Schema.optionalKey(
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
          blockDash: Schema.optionalKey(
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
          oneTime: Schema.optionalKey(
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
          extraAllowance: Schema.optionalKey(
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
          optional: Schema.optionalKey(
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
          reassignable: Schema.optionalKey(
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
          canSteal: Schema.optionalKey(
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
          startDate: Schema.optionalKey(Schema.String),
          notes: Schema.optionalKey(Schema.String),
          requireObjectDetection: Schema.optionalKey(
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
          objectDetectionTag: Schema.optionalKey(Schema.String),
          updatedByAutomation: Schema.optionalKey(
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
          aiIcon: Schema.optionalKey(Schema.String),
          isCalendar: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/kkid/chorelist',
    describeRoute({
      description:
        "By passing in the appropriate options, you can delete a chore for the given chore id under authenticated user's master account\n",
      operationId: 'kkid_chorelist_delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SuccessSchema)) },
          },
          description: 'deletion successful',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NodataSchema)) },
          },
          description: 'No Data Found.',
        },
        '400': { content: {}, description: 'bad input parameter' },
        '401': {
          content: {},
          description:
            'Unauthorized- API credentials not supplied. Ensure you have passed proper Username and Password parameters',
        },
        '403': {
          content: {},
          description:
            'Forbidden- User access is denied. API user either does not have access or has been banned/locked.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description: 'Conflict- idChoreList parameter was not supplied or is blank',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_412Schema)) },
          },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'deletes chore for given chore id',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChoreList: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kkid/masteruser',
    describeRoute({
      description:
        'By passing in the appropriate variables this method creates a new user with master account access. (The use of this method is restricted to Superusers ONLY)\n',
      operationId: 'kkid_masteruser_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddUserResponseSchema)),
            },
          },
          description: 'User Added',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description:
            'Create user unsuccessful! This is normally because the username or password already exists in the KumpeApps system.',
        },
      },
      security: [{ app_key: [] }],
      summary: 'adds new master user account',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          password: Schema.String,
          email: Schema.String,
          firstName: Schema.String,
          lastName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kkid/share',
    describeRoute({
      description: 'Create share link',
      operationId: 'kkid_share_get',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_201ShareSchema)) },
          },
          description: 'authenticated link created',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'Create Share Link',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          linkUserId: Schema.String,
          link: Schema.Literals([
            'https://khome.kumpeapps.com/portal/wish-list.php',
            'https://khome.kumpeapps.com/portal/chores-today.php',
          ]),
          scope: Schema.Literals(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
          scope2: Schema.optionalKey(
            Schema.Literals(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
          ),
          scope3: Schema.optionalKey(
            Schema.Literals(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
          ),
          scope4: Schema.optionalKey(
            Schema.Literals(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kkid/user',
    describeRoute({
      description: 'Gets user info for authenticated user',
      operationId: 'kkid_user_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserlistSchema)) },
          },
          description: 'search results matching criteria',
        },
      },
      summary: 'Gets user info',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enableBool: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kkid/userlist',
    describeRoute({
      description:
        "By passing in the appropriate options, you can search for\nusers within the authenticated user's master account\n",
      operationId: 'kkid_userlist_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserlistSchema)) },
          },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NodataSchema)) },
          },
          description: 'No Data Returned',
        },
        '400': { content: {}, description: 'bad input parameter' },
        '401': {
          content: {},
          description:
            'Unauthorized- API credentials not supplied. Ensure you have passed proper Username and Password parameters',
        },
        '403': {
          content: {},
          description:
            'Forbidden- User access is denied. API user either does not have access or has been banned/locked.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_412Schema)) },
          },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      summary: 'returns list of users',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isChild: Schema.optionalKey(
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
          isActive: Schema.optionalKey(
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
          isAdmin: Schema.optionalKey(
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
          enableAllowance: Schema.optionalKey(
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
          enableChores: Schema.optionalKey(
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
          userID: Schema.optionalKey(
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
          username: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kkid/userlist',
    describeRoute({
      description:
        "By passing in the appropriate variables this method updates the user's profile\n",
      operationId: 'kkid_userlist_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddUserResponseSchema)),
            },
          },
          description: 'User Updated',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description:
            'Update user unsuccessful. This could be due to invalid userID, new username already exists, new email already exists, or an unknown error.',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_412Schema)) },
          },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      summary: 'updates user',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          username: Schema.String,
          email: Schema.String,
          firstName: Schema.String,
          lastName: Schema.String,
          emoji: Schema.optionalKey(Schema.String),
          tmdbKey: Schema.optionalKey(Schema.String),
          enableWishList: Schema.optionalKey(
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
          enableChores: Schema.optionalKey(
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
          enableAllowance: Schema.optionalKey(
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
          enableAdmin: Schema.optionalKey(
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
          enableTmdb: Schema.optionalKey(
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
          enableObjectDetection: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kkid/userlist',
    describeRoute({
      description:
        'By passing in the appropriate variables this method creates a new user and assigns it to the master account of the authenticated user. By default this user will have chores and allowance access.\n',
      operationId: 'kkid_userlist_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddUserResponseSchema)),
            },
          },
          description: 'User Added',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description:
            'Create user unsuccessful! This is normally because the username or password already exists in the KumpeApps system.',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_412Schema)) },
          },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'adds new child user',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          password: Schema.String,
          email: Schema.String,
          firstName: Schema.String,
          lastName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/kkid/userlist',
    describeRoute({
      description:
        'By passing in the appropriate variables this method deletes the specified user. (This function is restricted to Superusers ONLY)\n',
      operationId: 'kkid_userlist_delete',
      responses: {
        '200': { content: {}, description: 'User Deleted' },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description:
            'Create user unsuccessful! This is normally because the username or password already exists in the KumpeApps system.',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_412Schema)) },
          },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'deletes user',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kkid/wishlist',
    describeRoute({
      operationId: 'kkid_wishlist_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WishlistSchema)) },
          },
          description: 'search results matching criteria',
        },
      },
      summary: 'Get list of wishlist items',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kidUserId: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kkid/wishlist',
    describeRoute({
      operationId: 'kkid_wishlist_put',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SuccessSchema)) },
          },
          description: 'search results matching criteria',
        },
      },
      summary: "Update item on kid's wishlist",
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wishId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          title: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(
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
          link: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kkid/wishlist',
    describeRoute({
      operationId: 'kkid_wishlist_post',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SuccessSchema)) },
          },
          description: 'search results matching criteria',
        },
      },
      summary: "Add item to kid's wishlist",
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kidUserId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          title: Schema.String,
          description: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(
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
          link: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/kkid/wishlist',
    describeRoute({
      operationId: 'kkid_wishlist_delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SuccessSchema)) },
          },
          description: 'search results matching criteria',
        },
      },
      summary: 'Delete item from wishlist',
      tags: ['KKid'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wishId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    (c) => { throw new Error('Not implemented') },
  )
