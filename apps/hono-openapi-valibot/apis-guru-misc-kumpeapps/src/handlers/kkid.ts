import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        kidUserId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        transactionDays: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        kidUserId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        amount: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        description: v.string(),
        transactionType: v.pipe(
          v.picklist(['Add', 'Subtract']),
          v.description(
            'Sort order:\n * `Add` - Add Allowance\n * `Subtract` - Subtract Allowance\n',
          ),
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
      v.object({
        kidUserId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        tool: v.picklist(['register', 'subscribe', 'unsubscribe', 'send']),
        token: v.optional(v.string()),
        devicename: v.optional(v.string()),
        title: v.optional(v.string()),
        message: v.optional(v.string()),
        badge: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sound: v.optional(v.string()),
        section: v.optional(
          v.picklist([
            'Chores',
            'Chores-New',
            'Chores-Reminders',
            'Allowance',
            'Allowance-New',
            'WishList',
          ]),
        ),
        priority: v.optional(v.picklist(['passive', 'active', 'time-sensitive', 'critical'])),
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
      v.partial(
        v.object({
          kidUsername: v.string(),
          day: v.picklist([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Weekly',
          ]),
          status: v.string(),
          blockDash: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          optional: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          canSteal: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includeCalendar: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
      v.object({
        idChoreList: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        status: v.optional(v.string()),
        stolen: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stolenBy: v.optional(v.string()),
        nfcTag: v.optional(v.string()),
        notes: v.optional(v.string()),
        latitude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        longitude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        altitude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        updatedByAutomation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        whereDay: v.optional(
          v.picklist([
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
        whereStatus: v.optional(v.string()),
        whereName: v.optional(v.string()),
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
      v.object({
        kidUsername: v.string(),
        day: v.optional(
          v.picklist([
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
        nfcTag: v.optional(v.string()),
        status: v.optional(v.string()),
        choreName: v.string(),
        choreDescription: v.optional(v.string()),
        choreNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        blockDash: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        oneTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        extraAllowance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        optional: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        reassignable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        canSteal: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        startDate: v.optional(v.string()),
        notes: v.optional(v.string()),
        requireObjectDetection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        objectDetectionTag: v.optional(v.string()),
        updatedByAutomation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        aiIcon: v.optional(v.string()),
        isCalendar: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        idChoreList: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        username: v.string(),
        password: v.string(),
        email: v.string(),
        firstName: v.string(),
        lastName: v.string(),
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
      v.object({
        linkUserId: v.string(),
        link: v.picklist([
          'https://khome.kumpeapps.com/portal/wish-list.php',
          'https://khome.kumpeapps.com/portal/chores-today.php',
        ]),
        scope: v.picklist(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
        scope2: v.optional(v.picklist(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin'])),
        scope3: v.optional(v.picklist(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin'])),
        scope4: v.optional(v.picklist(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin'])),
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
      v.partial(
        v.object({
          enableBool: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
      v.partial(
        v.object({
          isChild: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          isActive: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          isAdmin: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          enableAllowance: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          enableChores: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          username: v.string(),
          email: v.string(),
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
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        username: v.string(),
        email: v.string(),
        firstName: v.string(),
        lastName: v.string(),
        emoji: v.optional(v.string()),
        tmdbKey: v.optional(v.string()),
        enableWishList: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        enableChores: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        enableAllowance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        enableAdmin: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        enableTmdb: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        enableObjectDetection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        username: v.string(),
        password: v.string(),
        email: v.string(),
        firstName: v.string(),
        lastName: v.string(),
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
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.partial(
        v.object({
          kidUserId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
          content: { 'application/json': { schema: resolver(SuccessSchema) } },
          description: 'search results matching criteria',
        },
      },
      summary: "Update item on kid's wishlist",
      tags: ['KKid'],
    }),
    validator(
      'query',
      v.object({
        wishId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        title: v.optional(v.string()),
        description: v.optional(v.string()),
        priority: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        link: v.optional(v.string()),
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
      v.object({
        kidUserId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        title: v.string(),
        description: v.optional(v.string()),
        priority: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        link: v.optional(v.string()),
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
      v.object({
        wishId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
