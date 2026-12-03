import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/json': { schema: resolver(ApiCoreDtoAccountingUserSchema) },
            'application/xml': { schema: resolver(ApiCoreDtoAccountingUserSchema) },
            'text/json': { schema: resolver(ApiCoreDtoAccountingUserSchema) },
            'text/xml': { schema: resolver(ApiCoreDtoAccountingUserSchema) },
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
            'application/json': { schema: resolver(ApiCoreDtoAccountingUserSchema) },
            'application/xml': { schema: resolver(ApiCoreDtoAccountingUserSchema) },
            'text/json': { schema: resolver(ApiCoreDtoAccountingUserSchema) },
            'text/xml': { schema: resolver(ApiCoreDtoAccountingUserSchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Update current account data',
      tags: ['Account'],
    }),
    validator('json', ApiCoreDtoAccountingUserSchema),
    validator(
      'form',
      type({
        'boGoVal?': 'string',
        'bonusClicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'companyName?': 'string',
        'companyRole?': 'string',
        'email?': 'string',
        'firstName?': 'string',
        'lastName?': 'string',
        'phone?': 'string',
        'redirectOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'registrationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'timeframeMinDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'timezone?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'timezonename?': 'string',
      }),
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
                ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema,
              ),
            },
            'text/json': {
              schema: resolver(
                ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema,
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
              schema: resolver(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
            },
            'application/xml': { schema: resolver(ApiCoreDtoAccountingDomainWhitelistEntrySchema) },
            'text/json': { schema: resolver(ApiCoreDtoAccountingDomainWhitelistEntrySchema) },
            'text/xml': { schema: resolver(ApiCoreDtoAccountingDomainWhitelistEntrySchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Create an domain entry',
      tags: ['Account'],
    }),
    validator('json', ApiCoreDtoAccountingDomainWhitelistEntrySchema),
    validator('form', ApiCoreDtoAccountingDomainWhitelistEntrySchema),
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
              schema: resolver(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
            },
            'application/xml': { schema: resolver(ApiCoreDtoAccountingDomainWhitelistEntrySchema) },
            'text/json': { schema: resolver(ApiCoreDtoAccountingDomainWhitelistEntrySchema) },
            'text/xml': { schema: resolver(ApiCoreDtoAccountingDomainWhitelistEntrySchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Delete an domain entry',
      tags: ['Account'],
    }),
    validator('param', type({ whitelistId: 'string' })),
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
                ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
              ),
            },
            'text/json': {
              schema: resolver(
                ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortBy?': 'string',
        'sortDirection?': "'asc' | 'desc'",
        'textSearch?': 'string',
      }),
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
            'application/json': { schema: resolver(ApiCoreDtoAccountingGuestSchema) },
            'application/xml': { schema: resolver(ApiCoreDtoAccountingGuestSchema) },
            'text/json': { schema: resolver(ApiCoreDtoAccountingGuestSchema) },
            'text/xml': { schema: resolver(ApiCoreDtoAccountingGuestSchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Create a guest',
      tags: ['Account'],
    }),
    validator('json', ApiCoreDtoAccountingGuestSchema),
    validator(
      'form',
      type({
        'apiKey?': 'string',
        'conversionOptions?': type({
          'hideComCost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'hideCost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'hideCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'hideParams?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'hideValue?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'percentCommission?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'percentValue?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        }),
        'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'currentGrant?': type({
          'DatapointType?': 'string',
          'Entity?': type({
            'id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'uri?': 'string',
          }),
          'EntityName?': 'string',
          'EntityType?': 'string',
          'Type?': 'string',
        }),
        'dateFormat?': 'string',
        'decimalSeparator?': 'string',
        'email?': 'string',
        'extendedGrants?': type({
          'allowAllGrants?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'allowGroupCreation?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        }),
        'groupGrants?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'hitOptions?': type({
          'hideReferrer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        }),
        'id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'key?': 'string',
        'language?': 'string',
        'loginCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'notes?': 'string',
        'numberGroupSeparator?': 'string',
        'password?': 'string',
        'timeFormat?': "'AmPm' | 'H24'",
        'timeZone?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'timeframeMinDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'timezonename?': 'string',
        'tlGrants?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tpGrants?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'userName?': 'string',
      }),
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
            'application/json': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
            'application/xml': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
            'text/json': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
            'text/xml': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve count of guests',
      tags: ['Account'],
    }),
    validator('query', type({ 'textSearch?': 'string' })),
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
            'application/json': { schema: resolver(ApiCoreDtoAccountingGuestSchema) },
            'application/xml': { schema: resolver(ApiCoreDtoAccountingGuestSchema) },
            'text/json': { schema: resolver(ApiCoreDtoAccountingGuestSchema) },
            'text/xml': { schema: resolver(ApiCoreDtoAccountingGuestSchema) },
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
      type({
        guestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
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
            'application/json': { schema: resolver(ApiCoreDtoAccountingGuestSchema) },
            'application/xml': { schema: resolver(ApiCoreDtoAccountingGuestSchema) },
            'text/json': { schema: resolver(ApiCoreDtoAccountingGuestSchema) },
            'text/xml': { schema: resolver(ApiCoreDtoAccountingGuestSchema) },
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
      type({
        guestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', ApiCoreDtoAccountingGuestSchema),
    validator(
      'form',
      type({
        'apiKey?': 'string',
        'conversionOptions?': type({
          'hideComCost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'hideCost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'hideCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'hideParams?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'hideValue?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'percentCommission?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'percentValue?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        }),
        'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'currentGrant?': type({
          'DatapointType?': 'string',
          'Entity?': type({
            'id?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'uri?': 'string',
          }),
          'EntityName?': 'string',
          'EntityType?': 'string',
          'Type?': 'string',
        }),
        'dateFormat?': 'string',
        'decimalSeparator?': 'string',
        'email?': 'string',
        'extendedGrants?': type({
          'allowAllGrants?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'allowGroupCreation?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        }),
        'groupGrants?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'hitOptions?': type({
          'hideReferrer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        }),
        'id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'key?': 'string',
        'language?': 'string',
        'loginCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'notes?': 'string',
        'numberGroupSeparator?': 'string',
        'password?': 'string',
        'timeFormat?': "'AmPm' | 'H24'",
        'timeZone?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'timeframeMinDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'timezonename?': 'string',
        'tlGrants?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tpGrants?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'userName?': 'string',
      }),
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
            'application/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'application/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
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
      type({
        guestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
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
              schema: resolver(ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema),
            },
            'text/json': {
              schema: resolver(ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema),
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
      type({
        guestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'entityType?': "'datapoint' | 'group'",
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'type?': "'r' | 'w'",
        'entityId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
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
            'application/json': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
            'application/xml': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
            'text/json': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
            'text/xml': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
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
      type({
        guestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'entityType?': "'datapoint' | 'group'",
        'type?': "'r' | 'w'",
        'entityId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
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
            'application/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'application/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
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
      type({
        guestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        type: "'datapoint' | 'group'",
      }),
    ),
    validator('json', ApiCoreRequestsPermissionPatchRequestSchema),
    validator(
      'form',
      type({
        'Action?': 'string',
        'Id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Verb?': 'string',
      }),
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
            'application/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'application/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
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
      type({
        guestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        type: "'datapoint' | 'group'",
      }),
    ),
    validator('json', ApiCoreRequestsPermissionPatchRequestSchema),
    validator(
      'form',
      type({
        'Action?': 'string',
        'Id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Verb?': 'string',
      }),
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
                ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema,
              ),
            },
            'text/json': {
              schema: resolver(
                ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema,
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
            'application/json': { schema: resolver(ApiCoreDtoAccountingIpBlacklistEntrySchema) },
            'application/xml': { schema: resolver(ApiCoreDtoAccountingIpBlacklistEntrySchema) },
            'text/json': { schema: resolver(ApiCoreDtoAccountingIpBlacklistEntrySchema) },
            'text/xml': { schema: resolver(ApiCoreDtoAccountingIpBlacklistEntrySchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Create an ip blacklist entry',
      tags: ['Account'],
    }),
    validator('json', ApiCoreDtoAccountingIpBlacklistEntrySchema),
    validator('form', ApiCoreDtoAccountingIpBlacklistEntrySchema),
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
            'application/json': { schema: resolver(ApiCoreDtoAccountingIpBlacklistEntrySchema) },
            'application/xml': { schema: resolver(ApiCoreDtoAccountingIpBlacklistEntrySchema) },
            'text/json': { schema: resolver(ApiCoreDtoAccountingIpBlacklistEntrySchema) },
            'text/xml': { schema: resolver(ApiCoreDtoAccountingIpBlacklistEntrySchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Delete an ip blacklist entry',
      tags: ['Account'],
    }),
    validator('param', type({ blacklistId: 'string' })),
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
            'application/json': { schema: resolver(ApiCoreDtoAccountingPlanSchema) },
            'application/xml': { schema: resolver(ApiCoreDtoAccountingPlanSchema) },
            'text/json': { schema: resolver(ApiCoreDtoAccountingPlanSchema) },
            'text/xml': { schema: resolver(ApiCoreDtoAccountingPlanSchema) },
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
