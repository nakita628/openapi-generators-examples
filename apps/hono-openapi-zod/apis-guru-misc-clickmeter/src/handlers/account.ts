import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        boGoVal: z.string().exactOptional(),
        bonusClicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        companyName: z.string().exactOptional(),
        companyRole: z.string().exactOptional(),
        email: z.string().exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        redirectOnly: z.stringbool().exactOptional(),
        registrationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        timeframeMinDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        timezone: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timezonename: z.string().exactOptional(),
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
    validator('param', z.object({ whitelistId: z.string() })),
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        textSearch: z.string().exactOptional(),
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
      z.object({
        apiKey: z.string().exactOptional(),
        conversionOptions: z
          .object({
            hideComCost: z.stringbool().exactOptional(),
            hideCost: z.stringbool().exactOptional(),
            hideCount: z.stringbool().exactOptional(),
            hideParams: z.stringbool().exactOptional(),
            hideValue: z.stringbool().exactOptional(),
            percentCommission: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            percentValue: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        creationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        currentGrant: z
          .object({
            DatapointType: z.string().exactOptional(),
            Entity: z
              .object({
                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                uri: z.string().exactOptional(),
              })
              .exactOptional(),
            EntityName: z.string().exactOptional(),
            EntityType: z.string().exactOptional(),
            Type: z.string().exactOptional(),
          })
          .exactOptional(),
        dateFormat: z.string().exactOptional(),
        decimalSeparator: z.string().exactOptional(),
        email: z.string().exactOptional(),
        extendedGrants: z
          .object({
            allowAllGrants: z.stringbool().exactOptional(),
            allowGroupCreation: z.stringbool().exactOptional(),
          })
          .exactOptional(),
        groupGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        hitOptions: z.object({ hideReferrer: z.stringbool().exactOptional() }).exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        key: z.string().exactOptional(),
        language: z.string().exactOptional(),
        loginCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        numberGroupSeparator: z.string().exactOptional(),
        password: z.string().exactOptional(),
        timeFormat: z.enum(['AmPm', 'H24']).exactOptional(),
        timeZone: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeframeMinDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        timezonename: z.string().exactOptional(),
        tlGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        tpGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        userName: z.string().exactOptional(),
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
    validator('query', z.object({ textSearch: z.string().exactOptional() })),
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
    validator('param', z.object({ guestId: z.coerce.bigint().pipe(z.int64()) })),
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
    validator('param', z.object({ guestId: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', ApiCoreDtoAccountingGuestSchema),
    validator(
      'form',
      z.object({
        apiKey: z.string().exactOptional(),
        conversionOptions: z
          .object({
            hideComCost: z.stringbool().exactOptional(),
            hideCost: z.stringbool().exactOptional(),
            hideCount: z.stringbool().exactOptional(),
            hideParams: z.stringbool().exactOptional(),
            hideValue: z.stringbool().exactOptional(),
            percentCommission: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            percentValue: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        creationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        currentGrant: z
          .object({
            DatapointType: z.string().exactOptional(),
            Entity: z
              .object({
                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                uri: z.string().exactOptional(),
              })
              .exactOptional(),
            EntityName: z.string().exactOptional(),
            EntityType: z.string().exactOptional(),
            Type: z.string().exactOptional(),
          })
          .exactOptional(),
        dateFormat: z.string().exactOptional(),
        decimalSeparator: z.string().exactOptional(),
        email: z.string().exactOptional(),
        extendedGrants: z
          .object({
            allowAllGrants: z.stringbool().exactOptional(),
            allowGroupCreation: z.stringbool().exactOptional(),
          })
          .exactOptional(),
        groupGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        hitOptions: z.object({ hideReferrer: z.stringbool().exactOptional() }).exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        key: z.string().exactOptional(),
        language: z.string().exactOptional(),
        loginCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        numberGroupSeparator: z.string().exactOptional(),
        password: z.string().exactOptional(),
        timeFormat: z.enum(['AmPm', 'H24']).exactOptional(),
        timeZone: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeframeMinDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        timezonename: z.string().exactOptional(),
        tlGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        tpGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        userName: z.string().exactOptional(),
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
    validator('param', z.object({ guestId: z.coerce.bigint().pipe(z.int64()) })),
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
    validator('param', z.object({ guestId: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        entityType: z.enum(['datapoint', 'group']).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        type: z.enum(['r', 'w']).exactOptional(),
        entityId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    validator('param', z.object({ guestId: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        entityType: z.enum(['datapoint', 'group']).exactOptional(),
        type: z.enum(['r', 'w']).exactOptional(),
        entityId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
      z.object({
        guestId: z.coerce.bigint().pipe(z.int64()),
        type: z.enum(['datapoint', 'group']),
      }),
    ),
    validator('json', ApiCoreRequestsPermissionPatchRequestSchema),
    validator(
      'form',
      z.object({
        Action: z.string().exactOptional(),
        Id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        Verb: z.string().exactOptional(),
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
      z.object({
        guestId: z.coerce.bigint().pipe(z.int64()),
        type: z.enum(['datapoint', 'group']),
      }),
    ),
    validator('json', ApiCoreRequestsPermissionPatchRequestSchema),
    validator(
      'form',
      z.object({
        Action: z.string().exactOptional(),
        Id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        Verb: z.string().exactOptional(),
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
    validator('param', z.object({ blacklistId: z.string() })),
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
