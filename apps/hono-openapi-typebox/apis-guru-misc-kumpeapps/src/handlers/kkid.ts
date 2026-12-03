import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(AllowanceSchema)) },
          },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NodataSchema)) } },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_412Schema)) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'returns allowance balance and allowance transactions',
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          kidUserId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          transactionDays: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SuccessSchema)) } },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NodataSchema)) } },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_412Schema)) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'adds new allowance transaction to kidUserID',
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          kidUserId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          amount: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          description: Type.String(),
          transactionType: Type.Union([Type.Literal('Add'), Type.Literal('Subtract')], {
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SuccessSchema)) } },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NodataSchema)) } },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_412Schema)) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'subscribes/unsubscribes/registers for apns push notifications',
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          kidUserId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          tool: Type.Union([
            Type.Literal('register'),
            Type.Literal('subscribe'),
            Type.Literal('unsubscribe'),
            Type.Literal('send'),
          ]),
          token: Type.Optional(Type.String()),
          devicename: Type.Optional(Type.String()),
          title: Type.Optional(Type.String()),
          message: Type.Optional(Type.String()),
          badge: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sound: Type.Optional(Type.String()),
          section: Type.Optional(
            Type.Union([
              Type.Literal('Chores'),
              Type.Literal('Chores-New'),
              Type.Literal('Chores-Reminders'),
              Type.Literal('Allowance'),
              Type.Literal('Allowance-New'),
              Type.Literal('WishList'),
            ]),
          ),
          priority: Type.Optional(
            Type.Union([
              Type.Literal('passive'),
              Type.Literal('active'),
              Type.Literal('time-sensitive'),
              Type.Literal('critical'),
            ]),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ChorelistSchema)) },
          },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NodataSchema)) } },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_412Schema)) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'returns list of chores for given user',
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          kidUsername: Type.Optional(Type.String()),
          day: Type.Optional(
            Type.Union([
              Type.Literal('Sunday'),
              Type.Literal('Monday'),
              Type.Literal('Tuesday'),
              Type.Literal('Wednesday'),
              Type.Literal('Thursday'),
              Type.Literal('Friday'),
              Type.Literal('Saturday'),
              Type.Literal('Weekly'),
            ]),
          ),
          status: Type.Optional(Type.String()),
          blockDash: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          optional: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          canSteal: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeCalendar: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SuccessSchema)) } },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NodataSchema)) } },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_412Schema)) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'updates chore for given chore id',
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          idChoreList: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          status: Type.Optional(Type.String()),
          stolen: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stolenBy: Type.Optional(Type.String()),
          nfcTag: Type.Optional(Type.String()),
          notes: Type.Optional(Type.String()),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          altitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          updatedByAutomation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          whereDay: Type.Optional(
            Type.Union([
              Type.Literal('Sunday'),
              Type.Literal('Monday'),
              Type.Literal('Tuesday'),
              Type.Literal('Wednesday'),
              Type.Literal('Thursday'),
              Type.Literal('Friday'),
              Type.Literal('Saturday'),
              Type.Literal('Weekly'),
              Type.Literal('Today'),
            ]),
          ),
          whereStatus: Type.Optional(Type.String()),
          whereName: Type.Optional(Type.String()),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SuccessSchema)) } },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NodataSchema)) } },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description: 'Conflict- idChoreList parameter was not supplied or is blank',
        },
        '412': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_412Schema)) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'adds chore for given user',
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          kidUsername: Type.String(),
          day: Type.Optional(
            Type.Union([
              Type.Literal('Sunday'),
              Type.Literal('Monday'),
              Type.Literal('Tuesday'),
              Type.Literal('Wednesday'),
              Type.Literal('Thursday'),
              Type.Literal('Friday'),
              Type.Literal('Saturday'),
              Type.Literal('Weekly'),
              Type.Literal('Today'),
            ]),
          ),
          nfcTag: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          choreName: Type.String(),
          choreDescription: Type.Optional(Type.String()),
          choreNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          blockDash: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          oneTime: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          extraAllowance: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          optional: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          reassignable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          canSteal: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          startDate: Type.Optional(Type.String()),
          notes: Type.Optional(Type.String()),
          requireObjectDetection: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          objectDetectionTag: Type.Optional(Type.String()),
          updatedByAutomation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          aiIcon: Type.Optional(Type.String()),
          isCalendar: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SuccessSchema)) } },
          description: 'deletion successful',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NodataSchema)) } },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description: 'Conflict- idChoreList parameter was not supplied or is blank',
        },
        '412': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_412Schema)) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'deletes chore for given chore id',
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          idChoreList: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AddUserResponseSchema)) },
          },
          description: 'User Added',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '405': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          password: Type.String(),
          email: Type.String(),
          firstName: Type.String(),
          lastName: Type.String(),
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
            'application/json': { schema: resolver(toStandardSchemaV1(_201ShareSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          linkUserId: Type.String(),
          link: Type.Union([
            Type.Literal('https://khome.kumpeapps.com/portal/wish-list.php'),
            Type.Literal('https://khome.kumpeapps.com/portal/chores-today.php'),
          ]),
          scope: Type.Union([
            Type.Literal('WishList'),
            Type.Literal('WishListAdmin'),
            Type.Literal('Chores'),
            Type.Literal('ChoresAdmin'),
          ]),
          scope2: Type.Optional(
            Type.Union([
              Type.Literal('WishList'),
              Type.Literal('WishListAdmin'),
              Type.Literal('Chores'),
              Type.Literal('ChoresAdmin'),
            ]),
          ),
          scope3: Type.Optional(
            Type.Union([
              Type.Literal('WishList'),
              Type.Literal('WishListAdmin'),
              Type.Literal('Chores'),
              Type.Literal('ChoresAdmin'),
            ]),
          ),
          scope4: Type.Optional(
            Type.Union([
              Type.Literal('WishList'),
              Type.Literal('WishListAdmin'),
              Type.Literal('Chores'),
              Type.Literal('ChoresAdmin'),
            ]),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserlistSchema)) } },
          description: 'search results matching criteria',
        },
      },
      summary: 'Gets user info',
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          enableBool: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserlistSchema)) } },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '204': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NodataSchema)) } },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_412Schema)) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      summary: 'returns list of users',
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          isChild: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          isActive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          isAdmin: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          enableAllowance: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          enableChores: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          userID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          username: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AddUserResponseSchema)) },
          },
          description: 'User Updated',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '405': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description:
            'Update user unsuccessful. This could be due to invalid userID, new username already exists, new email already exists, or an unknown error.',
        },
        '412': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_412Schema)) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      summary: 'updates user',
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          username: Type.String(),
          email: Type.String(),
          firstName: Type.String(),
          lastName: Type.String(),
          emoji: Type.Optional(Type.String()),
          tmdbKey: Type.Optional(Type.String()),
          enableWishList: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          enableChores: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          enableAllowance: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          enableAdmin: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          enableTmdb: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          enableObjectDetection: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AddUserResponseSchema)) },
          },
          description: 'User Added',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '405': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description:
            'Create user unsuccessful! This is normally because the username or password already exists in the KumpeApps system.',
        },
        '412': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_412Schema)) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'adds new child user',
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          password: Type.String(),
          email: Type.String(),
          firstName: Type.String(),
          lastName: Type.String(),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description:
            'Create user unsuccessful! This is normally because the username or password already exists in the KumpeApps system.',
        },
        '412': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_412Schema)) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'deletes user',
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WishlistSchema)) } },
          description: 'search results matching criteria',
        },
      },
      summary: 'Get list of wishlist items',
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          kidUserId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SuccessSchema)) } },
          description: 'search results matching criteria',
        },
      },
      summary: "Update item on kid's wishlist",
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wishId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          title: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          priority: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          link: Type.Optional(Type.String()),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SuccessSchema)) } },
          description: 'search results matching criteria',
        },
      },
      summary: "Add item to kid's wishlist",
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          kidUserId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          title: Type.String(),
          description: Type.Optional(Type.String()),
          priority: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          link: Type.Optional(Type.String()),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SuccessSchema)) } },
          description: 'search results matching criteria',
        },
      },
      summary: 'Delete item from wishlist',
      tags: ['KKid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wishId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
