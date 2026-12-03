import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const _403Schema = type({ 'error?': 'string', 'success?': 'boolean' }).describe(
  'Access Denied',
)

export type _403 = typeof _403Schema.infer

export const _405Schema = type({ 'error?': 'string', 'success?': 'number.integer' }).describe(
  'API Access Denied',
)

export type _405 = typeof _405Schema.infer

export const _412Schema = type({ 'error?': 'string', 'success?': 'number.integer' }).describe(
  'API Key invalid',
)

export type _412 = typeof _412Schema.infer

export const _449Schema = type({ 'message?': 'string', 'success?': 'boolean' }).describe(
  'OTP Required is configured for this User. Retry login with OTP',
)

export type _449 = typeof _449Schema.infer

export const _201ShareSchema = type({ 'auth_link?': 'string', 'success?': 'boolean' })

export type _201Share = typeof _201ShareSchema.infer

export const AddUserResponseSchema = type({
  'added?': 'string',
  'aff_added?': 'string',
  'aff_id?': 'string',
  'aff_payout_type?': 'string',
  'avatar?': 'string',
  'city?': 'string',
  'comment?': 'string',
  'country?': 'string',
  'disable_lock_until?': 'string',
  'email?': 'string',
  'i_agree?': 'string',
  'is_affiliate?': 'string',
  'is_locked?': 'string',
  'lang?': 'string',
  'last_login?': 'string',
  'login?': 'string',
  'name_f?': 'string',
  'name_l?': 'string',
  'pass?': 'string',
  'pass_dattm?': 'string',
  'phone?': 'string',
  'pin?': 'string',
  'plain_password?': 'string',
  'remember_key?': 'string',
  'remote_addr?': 'string',
  'require_consent?': 'string',
  'reseller_id?': 'string',
  'saved_form_id?': 'string',
  'state?': 'string',
  'status?': 'string',
  'street?': 'string',
  'street2?': 'string',
  'subusers_parent_id?': 'string',
  'tax_id?': 'string',
  'unsubscribed?': 'string',
  'user_agent?': 'string',
  'user_id?': 'number.integer',
  'zip?': 'string',
}).describe('add user')

export type AddUserResponse = typeof AddUserResponseSchema.infer

export const AllowanceAllowanceTransactionSchema = type({
  'amount?': 'number.integer',
  'date?': 'string',
  'transactionDescription?': 'string',
  'transactionId?': 'number.integer',
  'transactionType?': 'string',
  'userId?': 'number.integer',
})

export type AllowanceAllowanceTransaction = typeof AllowanceAllowanceTransactionSchema.infer

export const AllowanceSchema = type({
  'allowanceTransaction?': type(AllowanceAllowanceTransactionSchema).array(),
  'balance?': 'number.integer',
  'id?': 'number.integer',
  'lastUpdated?': 'string',
  'success?': 'number.integer',
}).describe('Allowance')

export type Allowance = typeof AllowanceSchema.infer

export const UserSchema = type({
  'email?': 'string',
  'emoji?': 'string',
  'enableAllowance?': 'boolean',
  'enableBehaviorChart?': 'boolean',
  'enableChores?': 'boolean',
  'enableNoAds?': 'boolean',
  'enableObjectDetection?': 'boolean',
  'enableTmdb?': 'boolean',
  'firstName?': 'string',
  'homeId?': 'number.integer',
  'isActive?': 'boolean',
  'isAdmin?': 'boolean',
  'isBanned?': 'boolean',
  'isChild?': 'boolean',
  'isDisabled?': 'boolean',
  'isLocked?': 'boolean',
  'isMaster?': 'boolean',
  'lastName?': 'string',
  'masterId?': 'number.integer',
  'pushAllowance?': 'boolean',
  'pushAllowanceNew?': 'boolean',
  'pushChores?': 'boolean',
  'pushChoresNew?': 'boolean',
  'pushChoresReminders?': 'boolean',
  'tmdbKey?': 'string',
  'userId?': 'number.integer',
  'username?': 'string',
  'weeklyAllowance?': 'number.integer',
}).describe('user')

export type User = typeof UserSchema.infer

export const AuthenticationSchema = type({
  'apiKey?': 'string',
  'success?': 'number.integer',
  'user?': UserSchema,
}).describe('authentication')

export type Authentication = typeof AuthenticationSchema.infer

export const ChoreSchema = type({
  'aiIcon?': 'string',
  'altitude?': 'number.integer',
  'blockDash?': 'boolean',
  'choreDescription?': 'string',
  'choreName?': 'string',
  'choreNumber?': 'number.integer',
  'day?': 'string',
  'extraAllowance?': 'number.integer',
  'idChoreList?': 'number.integer',
  'isCalendar?': 'boolean',
  'kid?': 'string',
  'latitude?': 'number.integer',
  'longitude?': 'number.integer',
  'nfcTag?': 'string',
  'notes?': 'string',
  'oneTime?': 'boolean',
  'optional?': 'boolean',
  'reassignable?': 'boolean',
  'reassigned?': 'boolean',
  'requireObjectDetection?': 'string',
  'startDate?': 'string',
  'status?': 'string',
  'stolen?': 'boolean',
  'stolenBy?': 'string',
  'updated?': 'string',
  'updatedBy?': 'string',
}).describe('chore')

export type Chore = typeof ChoreSchema.infer

export const ChorelistSchema = type({
  'chore?': type(ChoreSchema).array(),
  'success?': 'number.integer',
}).describe('chorelist')

export type Chorelist = typeof ChorelistSchema.infer

export const InlineResponse201Schema = type({ app_key: 'string', 'success?': 'boolean' })

export type InlineResponse201 = typeof InlineResponse201Schema.infer

export const InlineResponse2011Schema = type({ 'auth_key?': 'string', 'success?': 'boolean' })

export type InlineResponse2011 = typeof InlineResponse2011Schema.infer

export const InlineResponse202Schema = type({ 'success?': 'boolean' })

export type InlineResponse202 = typeof InlineResponse202Schema.infer

export const InvalidateApiKeySchema = type({
  'message?': 'string',
  'success?': 'number.integer',
}).describe('invalidate api key')

export type InvalidateApiKey = typeof InvalidateApiKeySchema.infer

export const NodataSchema = type({ 'error?': 'string', 'status?': 'number.integer' }).describe(
  'nodata',
)

export type Nodata = typeof NodataSchema.infer

export const SuccessSchema = type({ 'message?': 'string', 'success?': 'boolean' }).describe(
  'Success',
)

export type Success = typeof SuccessSchema.infer

export const UserlistSchema = type({
  'success?': 'boolean',
  'user?': type(UserSchema).array(),
}).describe('userlist')

export type Userlist = typeof UserlistSchema.infer

export const WishSchema = type({
  'description?': 'string',
  'id?': 'number.integer',
  'link?': 'string',
  'master_id?': 'number.integer',
  'priority?': 'number.integer',
  'title?': 'string',
  'user_id?': 'number.integer',
})

export type Wish = typeof WishSchema.infer

export const WishlistSchema = type({
  'success?': 'boolean',
  'wish?': type(WishSchema).array(),
}).describe('Allowance')

export type Wishlist = typeof WishlistSchema.infer

export const AppKeySecurityScheme = {
  in: 'header',
  name: 'X-Auth',
  type: 'apiKey',
  'x-apikeyInfoFunc': 'controllers.authorization_controller.check_app_key',
}
export const AuthKeySecurityScheme = {
  in: 'header',
  name: 'X-Auth',
  type: 'apiKey',
  'x-apikeyInfoFunc': 'controllers.authorization_controller.check_auth_key',
}

export const putAppkeyHandler = defineHandler({
  query: { '~standard': type({ app_key: 'string' })['~standard'] },
  response: { '~standard': InlineResponse202Schema['~standard'] },
})

export const postAppkeyHandler = defineHandler({
  query: {
    '~standard': type({
      username: 'string',
      password: 'string',
      supportsYubikey: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': InlineResponse201Schema['~standard'] },
})

export const patchAppkeyHandler = defineHandler({
  query: { '~standard': type({ app_key: 'string', 'comments?': 'string' })['~standard'] },
  response: { '~standard': InlineResponse202Schema['~standard'] },
})

export const putAuthenticationAppkeyHandler = defineHandler({
  query: { '~standard': type({ app_key: 'string' })['~standard'] },
  response: { '~standard': InlineResponse202Schema['~standard'] },
})

export const postAuthenticationAppkeyHandler = defineHandler({
  query: {
    '~standard': type({
      username: 'string',
      password: 'string',
      supportsYubikey: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': InlineResponse201Schema['~standard'] },
})

export const patchAuthenticationAppkeyHandler = defineHandler({
  query: { '~standard': type({ app_key: 'string', 'comments?': 'string' })['~standard'] },
  response: { '~standard': InlineResponse202Schema['~standard'] },
})

export const getAuthenticationAuthkeyHandler = defineHandler({
  query: {
    '~standard': type({
      username: 'string',
      password: 'string',
      'otp?': 'string',
      'deviceName?': 'string',
      'identifierForVendor?': 'string',
    })['~standard'],
  },
  response: { '~standard': InlineResponse2011Schema['~standard'] },
})

export const putAuthenticationAuthkeyHandler = defineHandler({
  query: { '~standard': type({ auth_key: 'string' })['~standard'] },
  response: { '~standard': InlineResponse202Schema['~standard'] },
})

export const postAuthenticationAuthkeyHandler = defineHandler({
  query: {
    '~standard': type({ username: 'string', password: 'string', 'otp?': 'string' })['~standard'],
  },
  response: { '~standard': InlineResponse2011Schema['~standard'] },
})

export const patchAuthenticationAuthkeyHandler = defineHandler({
  query: { '~standard': type({ auth_key: 'string', 'comments?': 'string' })['~standard'] },
  response: { '~standard': InlineResponse202Schema['~standard'] },
})

export const getAuthenticationVerifyotpHandler = defineHandler({
  query: { '~standard': type({ otp: 'string' })['~standard'] },
})

export const getAuthkeyHandler = defineHandler({
  query: {
    '~standard': type({ username: 'string', password: 'string', 'otp?': 'string' })['~standard'],
  },
  response: { '~standard': InlineResponse2011Schema['~standard'] },
})

export const putAuthkeyHandler = defineHandler({
  query: { '~standard': type({ auth_key: 'string' })['~standard'] },
  response: { '~standard': InlineResponse202Schema['~standard'] },
})

export const postAuthkeyHandler = defineHandler({
  query: {
    '~standard': type({ username: 'string', password: 'string', 'otp?': 'string' })['~standard'],
  },
  response: { '~standard': InlineResponse2011Schema['~standard'] },
})

export const patchAuthkeyHandler = defineHandler({
  query: { '~standard': type({ auth_key: 'string', 'comments?': 'string' })['~standard'] },
  response: { '~standard': InlineResponse202Schema['~standard'] },
})

export const getKkidAllowanceHandler = defineHandler({
  query: {
    '~standard': type({
      kidUserId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'transactionDays?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(AllowanceSchema).or(NodataSchema)['~standard'] },
})

export const postKkidAllowanceHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type(SuccessSchema).or(NodataSchema)['~standard'] },
})

export const postKkidApnsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type(SuccessSchema).or(NodataSchema)['~standard'] },
})

export const getKkidChorelistHandler = defineHandler({
  query: {
    '~standard': type({
      'kidUsername?': 'string',
      'day?':
        "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Weekly'",
      'status?': 'string',
      'blockDash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    })['~standard'],
  },
  response: { '~standard': type(ChorelistSchema).or(NodataSchema)['~standard'] },
})

export const putKkidChorelistHandler = defineHandler({
  query: {
    '~standard': type({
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
      'updatedByAutomation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'whereDay?':
        "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Weekly' | 'Today'",
      'whereStatus?': 'string',
      'whereName?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(SuccessSchema).or(NodataSchema)['~standard'] },
})

export const postKkidChorelistHandler = defineHandler({
  query: {
    '~standard': type({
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
      'blockDash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      'updatedByAutomation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'aiIcon?': 'string',
      'isCalendar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(SuccessSchema).or(NodataSchema)['~standard'] },
})

export const deleteKkidChorelistHandler = defineHandler({
  query: {
    '~standard': type({
      idChoreList: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(SuccessSchema).or(NodataSchema)['~standard'] },
})

export const postKkidMasteruserHandler = defineHandler({
  query: {
    '~standard': type({
      username: 'string',
      password: 'string',
      email: 'string',
      firstName: 'string',
      lastName: 'string',
    })['~standard'],
  },
  response: { '~standard': AddUserResponseSchema['~standard'] },
})

export const getKkidShareHandler = defineHandler({
  query: {
    '~standard': type({
      linkUserId: 'string',
      link: "'https://khome.kumpeapps.com/portal/wish-list.php' | 'https://khome.kumpeapps.com/portal/chores-today.php'",
      scope: "'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'",
      'scope2?': "'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'",
      'scope3?': "'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'",
      'scope4?': "'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'",
    })['~standard'],
  },
  response: { '~standard': _201ShareSchema['~standard'] },
})

export const getKkidUserHandler = defineHandler({
  query: {
    '~standard': type({
      'enableBool?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': UserlistSchema['~standard'] },
})

export const getKkidUserlistHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type(UserlistSchema).or(NodataSchema)['~standard'] },
})

export const putKkidUserlistHandler = defineHandler({
  query: {
    '~standard': type({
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
      'enableTmdb?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enableObjectDetection?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': AddUserResponseSchema['~standard'] },
})

export const postKkidUserlistHandler = defineHandler({
  query: {
    '~standard': type({
      username: 'string',
      password: 'string',
      email: 'string',
      firstName: 'string',
      lastName: 'string',
    })['~standard'],
  },
  response: { '~standard': AddUserResponseSchema['~standard'] },
})

export const deleteKkidUserlistHandler = defineHandler({
  query: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getKkidWishlistHandler = defineHandler({
  query: {
    '~standard': type({
      'kidUserId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WishlistSchema['~standard'] },
})

export const putKkidWishlistHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': SuccessSchema['~standard'] },
})

export const postKkidWishlistHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': SuccessSchema['~standard'] },
})

export const deleteKkidWishlistHandler = defineHandler({
  query: {
    '~standard': type({
      wishId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SuccessSchema['~standard'] },
})
