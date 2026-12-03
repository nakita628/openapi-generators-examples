import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          boGoVal: v.string(),
          bonusClicks: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          companyName: v.string(),
          companyRole: v.string(),
          email: v.string(),
          firstName: v.string(),
          lastName: v.string(),
          phone: v.string(),
          redirectOnly: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          registrationDate: v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
          timeframeMinDate: v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
          timezone: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          timezonename: v.string(),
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
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
    validator('param', v.object({ whitelistId: v.string() })),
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
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sortBy: v.string(),
          sortDirection: v.picklist(['asc', 'desc']),
          textSearch: v.string(),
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
      v.partial(
        v.object({
          apiKey: v.string(),
          conversionOptions: v.partial(
            v.object({
              hideComCost: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              hideCost: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              hideCount: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              hideParams: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              hideValue: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              percentCommission: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              percentValue: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
          ),
          creationDate: v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
          currentGrant: v.partial(
            v.object({
              DatapointType: v.string(),
              Entity: v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  uri: v.string(),
                }),
              ),
              EntityName: v.string(),
              EntityType: v.string(),
              Type: v.string(),
            }),
          ),
          dateFormat: v.string(),
          decimalSeparator: v.string(),
          email: v.string(),
          extendedGrants: v.partial(
            v.object({
              allowAllGrants: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              allowGroupCreation: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            }),
          ),
          groupGrants: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          hitOptions: v.partial(
            v.object({
              hideReferrer: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            }),
          ),
          id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          key: v.string(),
          language: v.string(),
          loginCount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          name: v.string(),
          notes: v.string(),
          numberGroupSeparator: v.string(),
          password: v.string(),
          timeFormat: v.picklist(['AmPm', 'H24']),
          timeZone: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          timeframeMinDate: v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
          timezonename: v.string(),
          tlGrants: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          tpGrants: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          userName: v.string(),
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
    validator('query', v.partial(v.object({ textSearch: v.string() }))),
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
      v.object({
        guestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
      v.object({
        guestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('json', ApiCoreDtoAccountingGuestSchema),
    validator(
      'form',
      v.partial(
        v.object({
          apiKey: v.string(),
          conversionOptions: v.partial(
            v.object({
              hideComCost: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              hideCost: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              hideCount: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              hideParams: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              hideValue: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              percentCommission: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              percentValue: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
          ),
          creationDate: v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
          currentGrant: v.partial(
            v.object({
              DatapointType: v.string(),
              Entity: v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  uri: v.string(),
                }),
              ),
              EntityName: v.string(),
              EntityType: v.string(),
              Type: v.string(),
            }),
          ),
          dateFormat: v.string(),
          decimalSeparator: v.string(),
          email: v.string(),
          extendedGrants: v.partial(
            v.object({
              allowAllGrants: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              allowGroupCreation: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            }),
          ),
          groupGrants: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          hitOptions: v.partial(
            v.object({
              hideReferrer: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            }),
          ),
          id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          key: v.string(),
          language: v.string(),
          loginCount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          name: v.string(),
          notes: v.string(),
          numberGroupSeparator: v.string(),
          password: v.string(),
          timeFormat: v.picklist(['AmPm', 'H24']),
          timeZone: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          timeframeMinDate: v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
          timezonename: v.string(),
          tlGrants: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          tpGrants: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          userName: v.string(),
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
      v.object({
        guestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
      v.object({
        guestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          entityType: v.picklist(['datapoint', 'group']),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          type: v.picklist(['r', 'w']),
          entityId: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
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
      v.object({
        guestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          entityType: v.picklist(['datapoint', 'group']),
          type: v.picklist(['r', 'w']),
          entityId: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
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
      v.object({
        guestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        type: v.picklist(['datapoint', 'group']),
      }),
    ),
    validator('json', ApiCoreRequestsPermissionPatchRequestSchema),
    validator(
      'form',
      v.partial(
        v.object({
          Action: v.string(),
          Id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          Verb: v.string(),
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
      v.object({
        guestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        type: v.picklist(['datapoint', 'group']),
      }),
    ),
    validator('json', ApiCoreRequestsPermissionPatchRequestSchema),
    validator(
      'form',
      v.partial(
        v.object({
          Action: v.string(),
          Id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          Verb: v.string(),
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
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
    validator('param', v.object({ blacklistId: v.string() })),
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
