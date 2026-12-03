import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiCoreDtoAccountingDomainWhitelistEntrySchema,
  ApiCoreDtoAccountingGuestSchema,
  ApiCoreDtoAccountingIpBlacklistEntrySchema,
  ApiCoreDtoAccountingPlanSchema,
  ApiCoreDtoAccountingUserSchema,
  ApiCoreRequestsPermissionPatchRequestSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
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

export const accountHandler = new Hono()
  .get(
    '/account',
    describeRoute({
      deprecated: false,
      operationId: 'Account_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve current account data',
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account',
    describeRoute({
      deprecated: false,
      operationId: 'Account_Post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Update current account data',
      tags: ['Account'],
    }),
    validator('json', toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          boGoVal: Type.Optional(Type.String()),
          bonusClicks: Type.Optional(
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
          companyName: Type.Optional(Type.String()),
          companyRole: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          firstName: Type.Optional(Type.String()),
          lastName: Type.Optional(Type.String()),
          phone: Type.Optional(Type.String()),
          redirectOnly: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          registrationDate: Type.Optional(
            Type.String({
              description: ' (A date in "YmdHis" format)',
              examples: ['20120203120530'],
            }),
          ),
          timeframeMinDate: Type.Optional(
            Type.String({
              description: ' (A date in "YmdHis" format)',
              examples: ['20120203120530'],
            }),
          ),
          timezone: Type.Optional(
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
          timezonename: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/domainwhitelist',
    describeRoute({
      deprecated: false,
      operationId: 'Account_GetDomainWhitelist',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema,
                ),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve list of a domains allowed to redirect in DDU mode',
      tags: ['Account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    '/account/domainwhitelist',
    describeRoute({
      deprecated: false,
      operationId: 'Account_PutDomainWhitelist',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Create an domain entry',
      tags: ['Account'],
    }),
    validator('json', toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema)),
    validator('form', toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/domainwhitelist/:whitelistId',
    describeRoute({
      deprecated: false,
      operationId: 'Account_DeleteDomainWhitelist',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Delete an domain entry',
      tags: ['Account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ whitelistId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/guests',
    describeRoute({
      deprecated: false,
      operationId: 'Account_GetGuests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
                ),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve list of a guest',
      tags: ['Account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          limit: Type.Optional(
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
          sortBy: Type.Optional(Type.String()),
          sortDirection: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          textSearch: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/guests',
    describeRoute({
      deprecated: false,
      operationId: 'Account_PutGuest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Create a guest',
      tags: ['Account'],
    }),
    validator('json', toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          apiKey: Type.Optional(Type.String()),
          conversionOptions: Type.Optional(
            Type.Object({
              hideComCost: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              hideCost: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              hideCount: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              hideParams: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              hideValue: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              percentCommission: Type.Optional(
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
              percentValue: Type.Optional(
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
          creationDate: Type.Optional(
            Type.String({
              description: ' (A date in "YmdHis" format)',
              examples: ['20120203120530'],
            }),
          ),
          currentGrant: Type.Optional(
            Type.Object({
              DatapointType: Type.Optional(Type.String()),
              Entity: Type.Optional(
                Type.Object({
                  id: Type.Optional(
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
                  uri: Type.Optional(Type.String()),
                }),
              ),
              EntityName: Type.Optional(Type.String()),
              EntityType: Type.Optional(Type.String()),
              Type: Type.Optional(Type.String()),
            }),
          ),
          dateFormat: Type.Optional(Type.String()),
          decimalSeparator: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          extendedGrants: Type.Optional(
            Type.Object({
              allowAllGrants: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              allowGroupCreation: Type.Optional(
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
          groupGrants: Type.Optional(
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
          hitOptions: Type.Optional(
            Type.Object({
              hideReferrer: Type.Optional(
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
          id: Type.Optional(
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
          key: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
          loginCount: Type.Optional(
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
          name: Type.Optional(Type.String()),
          notes: Type.Optional(Type.String()),
          numberGroupSeparator: Type.Optional(Type.String()),
          password: Type.Optional(Type.String()),
          timeFormat: Type.Optional(Type.Union([Type.Literal('AmPm'), Type.Literal('H24')])),
          timeZone: Type.Optional(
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
          timeframeMinDate: Type.Optional(
            Type.String({
              description: ' (A date in "YmdHis" format)',
              examples: ['20120203120530'],
            }),
          ),
          timezonename: Type.Optional(Type.String()),
          tlGrants: Type.Optional(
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
          tpGrants: Type.Optional(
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
          userName: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/guests/count',
    describeRoute({
      deprecated: false,
      operationId: 'Account_GetGuestsCount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve count of guests',
      tags: ['Account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ textSearch: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/guests/:guestId',
    describeRoute({
      deprecated: false,
      operationId: 'Account_GetGuest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve a guest',
      tags: ['Account'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          guestId: Codec(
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
    '/account/guests/:guestId',
    describeRoute({
      deprecated: false,
      operationId: 'Account_PostGuest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Update a guest',
      tags: ['Account'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          guestId: Codec(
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
    validator('json', toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          apiKey: Type.Optional(Type.String()),
          conversionOptions: Type.Optional(
            Type.Object({
              hideComCost: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              hideCost: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              hideCount: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              hideParams: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              hideValue: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              percentCommission: Type.Optional(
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
              percentValue: Type.Optional(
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
          creationDate: Type.Optional(
            Type.String({
              description: ' (A date in "YmdHis" format)',
              examples: ['20120203120530'],
            }),
          ),
          currentGrant: Type.Optional(
            Type.Object({
              DatapointType: Type.Optional(Type.String()),
              Entity: Type.Optional(
                Type.Object({
                  id: Type.Optional(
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
                  uri: Type.Optional(Type.String()),
                }),
              ),
              EntityName: Type.Optional(Type.String()),
              EntityType: Type.Optional(Type.String()),
              Type: Type.Optional(Type.String()),
            }),
          ),
          dateFormat: Type.Optional(Type.String()),
          decimalSeparator: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          extendedGrants: Type.Optional(
            Type.Object({
              allowAllGrants: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              allowGroupCreation: Type.Optional(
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
          groupGrants: Type.Optional(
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
          hitOptions: Type.Optional(
            Type.Object({
              hideReferrer: Type.Optional(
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
          id: Type.Optional(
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
          key: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
          loginCount: Type.Optional(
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
          name: Type.Optional(Type.String()),
          notes: Type.Optional(Type.String()),
          numberGroupSeparator: Type.Optional(Type.String()),
          password: Type.Optional(Type.String()),
          timeFormat: Type.Optional(Type.Union([Type.Literal('AmPm'), Type.Literal('H24')])),
          timeZone: Type.Optional(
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
          timeframeMinDate: Type.Optional(
            Type.String({
              description: ' (A date in "YmdHis" format)',
              examples: ['20120203120530'],
            }),
          ),
          timezonename: Type.Optional(Type.String()),
          tlGrants: Type.Optional(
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
          tpGrants: Type.Optional(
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
          userName: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/guests/:guestId',
    describeRoute({
      deprecated: false,
      operationId: 'Account_DeleteGuest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Delete a guest',
      tags: ['Account'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          guestId: Codec(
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
    '/account/guests/:guestId/permissions',
    describeRoute({
      deprecated: false,
      operationId: 'Account_GetPermissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve permissions for a guest',
      tags: ['Account'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          guestId: Codec(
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          entityType: Type.Optional(Type.Union([Type.Literal('datapoint'), Type.Literal('group')])),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
          type: Type.Optional(Type.Union([Type.Literal('r'), Type.Literal('w')])),
          entityId: Type.Optional(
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
  .get(
    '/account/guests/:guestId/permissions/count',
    describeRoute({
      deprecated: false,
      operationId: 'Account_GetPermissionsCount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve count of the permissions for a guest',
      tags: ['Account'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          guestId: Codec(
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          entityType: Type.Optional(Type.Union([Type.Literal('datapoint'), Type.Literal('group')])),
          type: Type.Optional(Type.Union([Type.Literal('r'), Type.Literal('w')])),
          entityId: Type.Optional(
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
    '/account/guests/:guestId/:type/permissions/patch',
    describeRoute({
      deprecated: false,
      operationId: 'Account_PatchPermissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Change the permission on a shared object',
      tags: ['Account'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          guestId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          type: Type.Union([Type.Literal('datapoint'), Type.Literal('group')]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApiCoreRequestsPermissionPatchRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Optional(Type.String()),
          Id: Type.Optional(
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
          Verb: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/guests/:guestId/:type/permissions/patch',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Change the permission on a shared object',
      tags: ['Account'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          guestId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          type: Type.Union([Type.Literal('datapoint'), Type.Literal('group')]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApiCoreRequestsPermissionPatchRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Optional(Type.String()),
          Id: Type.Optional(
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
          Verb: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/ipblacklist',
    describeRoute({
      deprecated: false,
      operationId: 'Account_GetIpBlacklist',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema,
                ),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve list of a ip to exclude from event tracking',
      tags: ['Account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    '/account/ipblacklist',
    describeRoute({
      deprecated: false,
      operationId: 'Account_PutIpBlacklist',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Create an ip blacklist entry',
      tags: ['Account'],
    }),
    validator('json', toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema)),
    validator('form', toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/ipblacklist/:blacklistId',
    describeRoute({
      deprecated: false,
      operationId: 'Account_DeleteIpBlacklist',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Delete an ip blacklist entry',
      tags: ['Account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ blacklistId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/plan',
    describeRoute({
      deprecated: false,
      operationId: 'Account_GetPlan',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve current account plan',
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
