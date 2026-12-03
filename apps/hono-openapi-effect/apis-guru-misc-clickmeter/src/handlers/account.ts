import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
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
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Update current account data',
      tags: ['Account'],
    }),
    validator('json', Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          boGoVal: Schema.optionalKey(Schema.String),
          bonusClicks: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          companyName: Schema.optionalKey(Schema.String),
          companyRole: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          firstName: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          phone: Schema.optionalKey(Schema.String),
          redirectOnly: Schema.optionalKey(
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
          registrationDate: Schema.optionalKey(
            Schema.String.annotate({
              description: ' (A date in "YmdHis" format)',
              jsonSchemaExamples: ['20120203120530'],
            }),
          ),
          timeframeMinDate: Schema.optionalKey(
            Schema.String.annotate({
              description: ' (A date in "YmdHis" format)',
              jsonSchemaExamples: ['20120203120530'],
            }),
          ),
          timezone: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          timezonename: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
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
              .check(Schema.isInt32()),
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
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
              ),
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
    validator('json', Schema.toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema)),
    validator('form', Schema.toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
              ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ whitelistId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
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
              .check(Schema.isInt32()),
          ),
          sortBy: Schema.optionalKey(Schema.String),
          sortDirection: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          textSearch: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Create a guest',
      tags: ['Account'],
    }),
    validator('json', Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.optionalKey(Schema.String),
          conversionOptions: Schema.optionalKey(
            Schema.Struct({
              hideComCost: Schema.optionalKey(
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
              hideCost: Schema.optionalKey(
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
              hideCount: Schema.optionalKey(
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
              hideParams: Schema.optionalKey(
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
              hideValue: Schema.optionalKey(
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
              percentCommission: Schema.optionalKey(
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
                  .check(Schema.isInt32()),
              ),
              percentValue: Schema.optionalKey(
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
                  .check(Schema.isInt32()),
              ),
            }),
          ),
          creationDate: Schema.optionalKey(
            Schema.String.annotate({
              description: ' (A date in "YmdHis" format)',
              jsonSchemaExamples: ['20120203120530'],
            }),
          ),
          currentGrant: Schema.optionalKey(
            Schema.Struct({
              DatapointType: Schema.optionalKey(Schema.String),
              Entity: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ),
                  ),
                  uri: Schema.optionalKey(Schema.String),
                }),
              ),
              EntityName: Schema.optionalKey(Schema.String),
              EntityType: Schema.optionalKey(Schema.String),
              Type: Schema.optionalKey(Schema.String),
            }),
          ),
          dateFormat: Schema.optionalKey(Schema.String),
          decimalSeparator: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          extendedGrants: Schema.optionalKey(
            Schema.Struct({
              allowAllGrants: Schema.optionalKey(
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
              allowGroupCreation: Schema.optionalKey(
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
          groupGrants: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          hitOptions: Schema.optionalKey(
            Schema.Struct({
              hideReferrer: Schema.optionalKey(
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
          id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          key: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          loginCount: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          name: Schema.optionalKey(Schema.String),
          notes: Schema.optionalKey(Schema.String),
          numberGroupSeparator: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          timeFormat: Schema.optionalKey(Schema.Literals(['AmPm', 'H24'])),
          timeZone: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          timeframeMinDate: Schema.optionalKey(
            Schema.String.annotate({
              description: ' (A date in "YmdHis" format)',
              jsonSchemaExamples: ['20120203120530'],
            }),
          ),
          timezonename: Schema.optionalKey(Schema.String),
          tlGrants: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          tpGrants: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          userName: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ textSearch: Schema.optionalKey(Schema.String) })),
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
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guestId: Schema.BigIntFromString.check(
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
  .post(
    '/account/guests/:guestId',
    describeRoute({
      deprecated: false,
      operationId: 'Account_PostGuest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guestId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiCoreDtoAccountingGuestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.optionalKey(Schema.String),
          conversionOptions: Schema.optionalKey(
            Schema.Struct({
              hideComCost: Schema.optionalKey(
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
              hideCost: Schema.optionalKey(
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
              hideCount: Schema.optionalKey(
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
              hideParams: Schema.optionalKey(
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
              hideValue: Schema.optionalKey(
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
              percentCommission: Schema.optionalKey(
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
                  .check(Schema.isInt32()),
              ),
              percentValue: Schema.optionalKey(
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
                  .check(Schema.isInt32()),
              ),
            }),
          ),
          creationDate: Schema.optionalKey(
            Schema.String.annotate({
              description: ' (A date in "YmdHis" format)',
              jsonSchemaExamples: ['20120203120530'],
            }),
          ),
          currentGrant: Schema.optionalKey(
            Schema.Struct({
              DatapointType: Schema.optionalKey(Schema.String),
              Entity: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ),
                  ),
                  uri: Schema.optionalKey(Schema.String),
                }),
              ),
              EntityName: Schema.optionalKey(Schema.String),
              EntityType: Schema.optionalKey(Schema.String),
              Type: Schema.optionalKey(Schema.String),
            }),
          ),
          dateFormat: Schema.optionalKey(Schema.String),
          decimalSeparator: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          extendedGrants: Schema.optionalKey(
            Schema.Struct({
              allowAllGrants: Schema.optionalKey(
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
              allowGroupCreation: Schema.optionalKey(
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
          groupGrants: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          hitOptions: Schema.optionalKey(
            Schema.Struct({
              hideReferrer: Schema.optionalKey(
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
          id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          key: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          loginCount: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          name: Schema.optionalKey(Schema.String),
          notes: Schema.optionalKey(Schema.String),
          numberGroupSeparator: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          timeFormat: Schema.optionalKey(Schema.Literals(['AmPm', 'H24'])),
          timeZone: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          timeframeMinDate: Schema.optionalKey(
            Schema.String.annotate({
              description: ' (A date in "YmdHis" format)',
              jsonSchemaExamples: ['20120203120530'],
            }),
          ),
          timezonename: Schema.optionalKey(Schema.String),
          tlGrants: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          tpGrants: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          userName: Schema.optionalKey(Schema.String),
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
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guestId: Schema.BigIntFromString.check(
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
    '/account/guests/:guestId/permissions',
    describeRoute({
      deprecated: false,
      operationId: 'Account_GetPermissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema,
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guestId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityType: Schema.optionalKey(Schema.Literals(['datapoint', 'group'])),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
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
              .check(Schema.isInt32()),
          ),
          type: Schema.optionalKey(Schema.Literals(['r', 'w'])),
          entityId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guestId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityType: Schema.optionalKey(Schema.Literals(['datapoint', 'group'])),
          type: Schema.optionalKey(Schema.Literals(['r', 'w'])),
          entityId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guestId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          type: Schema.Literals(['datapoint', 'group']),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiCoreRequestsPermissionPatchRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.optionalKey(Schema.String),
          Id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          Verb: Schema.optionalKey(Schema.String),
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
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guestId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          type: Schema.Literals(['datapoint', 'group']),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiCoreRequestsPermissionPatchRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.optionalKey(Schema.String),
          Id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          Verb: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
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
              .check(Schema.isInt32()),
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
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema),
              ),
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
    validator('json', Schema.toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema)),
    validator('form', Schema.toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAccountingIpBlacklistEntrySchema),
              ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ blacklistId: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)),
            },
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
