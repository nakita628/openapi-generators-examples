import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountSchema,
  AccountsSchema,
  AdClientSchema,
  AdClientsSchema,
  AdCodeSchema,
  AdUnitSchema,
  AdUnitsSchema,
  ReportSchema,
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

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      description: 'List hosted accounts associated with this AdSense account by ad client id.',
      operationId: 'adsensehost.accounts.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountsSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          filterAdClientId: Type.Array(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId',
    describeRoute({
      description: 'Get information about the selected associated AdSense account.',
      operationId: 'adsensehost.accounts.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/adclients',
    describeRoute({
      description: 'List all hosted ad clients in the specified hosted account.',
      operationId: 'adsensehost.accounts.adclients.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AdClientsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId',
    describeRoute({
      description:
        "Get information about one of the ad clients in the specified publisher's AdSense account.",
      operationId: 'adsensehost.accounts.adclients.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdClientSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), adClientId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/adunits',
    describeRoute({
      description: "List all ad units in the specified publisher's AdSense account.",
      operationId: 'adsensehost.accounts.adunits.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdUnitsSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), adClientId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          includeInactive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/adclients/:adClientId/adunits',
    describeRoute({
      description: 'Update the supplied ad unit in the specified publisher AdSense account.',
      operationId: 'adsensehost.accounts.adunits.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdUnitSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), adClientId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdUnitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/adclients/:adClientId/adunits',
    describeRoute({
      description: 'Insert the supplied ad unit into the specified publisher AdSense account.',
      operationId: 'adsensehost.accounts.adunits.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdUnitSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), adClientId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdUnitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/adclients/:adClientId/adunits',
    describeRoute({
      description:
        'Update the supplied ad unit in the specified publisher AdSense account. This method supports patch semantics.',
      operationId: 'adsensehost.accounts.adunits.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdUnitSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), adClientId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          adUnitId: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdUnitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId',
    describeRoute({
      description: 'Get the specified host ad unit in this AdSense account.',
      operationId: 'adsensehost.accounts.adunits.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdUnitSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          adClientId: Type.String(),
          adUnitId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId',
    describeRoute({
      description: 'Delete the specified ad unit from the specified publisher AdSense account.',
      operationId: 'adsensehost.accounts.adunits.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdUnitSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          adClientId: Type.String(),
          adUnitId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId/adcode',
    describeRoute({
      description:
        'Get ad code for the specified ad unit, attaching the specified host custom channels.',
      operationId: 'adsensehost.accounts.adunits.getAdCode',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdCodeSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          adClientId: Type.String(),
          adUnitId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          hostCustomChannelId: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/reports',
    describeRoute({
      description:
        'Generate an AdSense report based on the report request sent in the query parameters. Returns the result as JSON; to retrieve output in CSV format specify "alt=csv" as a query parameter.',
      operationId: 'adsensehost.accounts.reports.generate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReportSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          startDate: Type.String(),
          endDate: Type.String(),
          dimension: Type.Optional(Type.Array(Type.String())),
          filter: Type.Optional(Type.Array(Type.String())),
          locale: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 50000,
                () => 'must be <= 50000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          metric: Type.Optional(Type.Array(Type.String())),
          sort: Type.Optional(Type.Array(Type.String())),
          startIndex: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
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
