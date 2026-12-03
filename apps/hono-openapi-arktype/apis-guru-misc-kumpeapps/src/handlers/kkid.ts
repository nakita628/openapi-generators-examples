import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(AllowanceSchema) } },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: { 'application/json': { schema: resolver(NodataSchema) } },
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
          content: { 'application/json': { schema: resolver(_405Schema) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: { 'application/json': { schema: resolver(_412Schema) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'returns allowance balance and allowance transactions',
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        kidUserId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transactionDays?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/json': { schema: resolver(SuccessSchema) } },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: { 'application/json': { schema: resolver(NodataSchema) } },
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
          content: { 'application/json': { schema: resolver(_405Schema) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: { 'application/json': { schema: resolver(_412Schema) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'adds new allowance transaction to kidUserID',
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        kidUserId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        description: 'string',
        transactionType: type("'Add' | 'Subtract'").describe(
          'Sort order:\n * `Add` - Add Allowance\n * `Subtract` - Subtract Allowance\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kkid/apns',
    describeRoute({
      operationId: 'kkid_apns_post',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SuccessSchema) } },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: { 'application/json': { schema: resolver(NodataSchema) } },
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
          content: { 'application/json': { schema: resolver(_405Schema) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: { 'application/json': { schema: resolver(_412Schema) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'subscribes/unsubscribes/registers for apns push notifications',
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        kidUserId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        tool: "'register' | 'subscribe' | 'unsubscribe' | 'send'",
        'token?': 'string',
        'devicename?': 'string',
        'title?': 'string',
        'message?': 'string',
        'badge?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sound?': 'string',
        'section?':
          "'Chores' | 'Chores-New' | 'Chores-Reminders' | 'Allowance' | 'Allowance-New' | 'WishList'",
        'priority?': "'passive' | 'active' | 'time-sensitive' | 'critical'",
      }),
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
          content: { 'application/json': { schema: resolver(ChorelistSchema) } },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: { 'application/json': { schema: resolver(NodataSchema) } },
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
          content: { 'application/json': { schema: resolver(_405Schema) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: { 'application/json': { schema: resolver(_412Schema) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'returns list of chores for given user',
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        'kidUsername?': 'string',
        'day?':
          "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Weekly'",
        'status?': 'string',
        'blockDash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'optional?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'canSteal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeCalendar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(SuccessSchema) } },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: { 'application/json': { schema: resolver(NodataSchema) } },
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
          content: { 'application/json': { schema: resolver(_405Schema) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: { 'application/json': { schema: resolver(_412Schema) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'updates chore for given chore id',
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        idChoreList: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': 'string',
        'stolen?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'stolenBy?': 'string',
        'nfcTag?': 'string',
        'notes?': 'string',
        'latitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'longitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'altitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'updatedByAutomation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'whereDay?':
          "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Weekly' | 'Today'",
        'whereStatus?': 'string',
        'whereName?': 'string',
      }),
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
          content: { 'application/json': { schema: resolver(SuccessSchema) } },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: { 'application/json': { schema: resolver(NodataSchema) } },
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
          content: { 'application/json': { schema: resolver(_405Schema) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description: 'Conflict- idChoreList parameter was not supplied or is blank',
        },
        '412': {
          content: { 'application/json': { schema: resolver(_412Schema) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'adds chore for given user',
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        kidUsername: 'string',
        'day?':
          "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Weekly' | 'Today'",
        'nfcTag?': 'string',
        'status?': 'string',
        choreName: 'string',
        'choreDescription?': 'string',
        'choreNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'blockDash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'oneTime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'extraAllowance?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'optional?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'reassignable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'canSteal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'startDate?': 'string',
        'notes?': 'string',
        'requireObjectDetection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'objectDetectionTag?': 'string',
        'updatedByAutomation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'aiIcon?': 'string',
        'isCalendar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(SuccessSchema) } },
          description: 'deletion successful',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '206': {
          content: { 'application/json': { schema: resolver(NodataSchema) } },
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
          content: { 'application/json': { schema: resolver(_405Schema) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description: 'Conflict- idChoreList parameter was not supplied or is blank',
        },
        '412': {
          content: { 'application/json': { schema: resolver(_412Schema) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'deletes chore for given chore id',
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        idChoreList: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/json': { schema: resolver(AddUserResponseSchema) } },
          description: 'User Added',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '405': {
          content: { 'application/json': { schema: resolver(_405Schema) } },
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
      type({
        username: 'string',
        password: 'string',
        email: 'string',
        firstName: 'string',
        lastName: 'string',
      }),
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
          content: { 'application/json': { schema: resolver(_201ShareSchema) } },
          description: 'authenticated link created',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'Create Share Link',
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        linkUserId: 'string',
        link: "'https://khome.kumpeapps.com/portal/wish-list.php' | 'https://khome.kumpeapps.com/portal/chores-today.php'",
        scope: "'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'",
        'scope2?': "'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'",
        'scope3?': "'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'",
        'scope4?': "'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'",
      }),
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
          content: { 'application/json': { schema: resolver(UserlistSchema) } },
          description: 'search results matching criteria',
        },
      },
      summary: 'Gets user info',
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        'enableBool?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(UserlistSchema) } },
          description: 'search results matching criteria',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '204': {
          content: { 'application/json': { schema: resolver(NodataSchema) } },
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
          content: { 'application/json': { schema: resolver(_405Schema) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '412': {
          content: { 'application/json': { schema: resolver(_412Schema) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      summary: 'returns list of users',
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        'isChild?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isAdmin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableAllowance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableChores?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userID?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'username?': 'string',
        'email?': 'string',
      }),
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
          content: { 'application/json': { schema: resolver(AddUserResponseSchema) } },
          description: 'User Updated',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '405': {
          content: { 'application/json': { schema: resolver(_405Schema) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description:
            'Update user unsuccessful. This could be due to invalid userID, new username already exists, new email already exists, or an unknown error.',
        },
        '412': {
          content: { 'application/json': { schema: resolver(_412Schema) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      summary: 'updates user',
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        username: 'string',
        email: 'string',
        firstName: 'string',
        lastName: 'string',
        'emoji?': 'string',
        'tmdbKey?': 'string',
        'enableWishList?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableChores?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableAllowance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableAdmin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableTmdb?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableObjectDetection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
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
          content: { 'application/json': { schema: resolver(AddUserResponseSchema) } },
          description: 'User Added',
        },
        '202': {
          content: {},
          description:
            'Accepted- Access Granted but data flow did not complete due to an unknown error.',
        },
        '405': {
          content: { 'application/json': { schema: resolver(_405Schema) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description:
            'Create user unsuccessful! This is normally because the username or password already exists in the KumpeApps system.',
        },
        '412': {
          content: { 'application/json': { schema: resolver(_412Schema) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'adds new child user',
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        username: 'string',
        password: 'string',
        email: 'string',
        firstName: 'string',
        lastName: 'string',
      }),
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
          content: { 'application/json': { schema: resolver(_405Schema) } },
          description: 'Method Not Allowed- API user does not have access to use this method',
        },
        '409': {
          content: {},
          description:
            'Create user unsuccessful! This is normally because the username or password already exists in the KumpeApps system.',
        },
        '412': {
          content: { 'application/json': { schema: resolver(_412Schema) } },
          description: 'API Access Denied! Your API key is invalid, expired, or not supplied!',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'deletes user',
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kkid/wishlist',
    describeRoute({
      operationId: 'kkid_wishlist_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WishlistSchema) } },
          description: 'search results matching criteria',
        },
      },
      summary: 'Get list of wishlist items',
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        'kidUserId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kkid/wishlist',
    describeRoute({
      operationId: 'kkid_wishlist_put',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SuccessSchema) } },
          description: 'search results matching criteria',
        },
      },
      summary: "Update item on kid's wishlist",
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        wishId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'title?': 'string',
        'description?': 'string',
        'priority?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'link?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kkid/wishlist',
    describeRoute({
      operationId: 'kkid_wishlist_post',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SuccessSchema) } },
          description: 'search results matching criteria',
        },
      },
      summary: "Add item to kid's wishlist",
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        kidUserId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        title: 'string',
        'description?': 'string',
        'priority?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'link?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/kkid/wishlist',
    describeRoute({
      operationId: 'kkid_wishlist_delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SuccessSchema) } },
          description: 'search results matching criteria',
        },
      },
      summary: 'Delete item from wishlist',
      tags: ['KKid'],
    }),
    validator(
      'query',
      type({
        wishId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
