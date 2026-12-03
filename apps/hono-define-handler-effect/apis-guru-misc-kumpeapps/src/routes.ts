import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const _403Schema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Access Denied'] })),
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
}).annotate({ description: 'Access Denied' })

export type _403 = Schema.Schema.Type<typeof _403Schema>

export const _405Schema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'API Access Denied! Your API account does not have access to this Verb Method!',
      ],
    }),
  ),
  success: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
}).annotate({ description: 'API Access Denied' })

export type _405 = Schema.Schema.Type<typeof _405Schema>

export const _412Schema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['API Access Denied! Your API key is invalid or has expired!'],
    }),
  ),
  success: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
}).annotate({ description: 'API Key invalid' })

export type _412 = Schema.Schema.Type<typeof _412Schema>

export const _449Schema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['OTP Required is configured for this User. Retry login with OTP'],
    }),
  ),
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
}).annotate({ description: 'OTP Required is configured for this User. Retry login with OTP' })

export type _449 = Schema.Schema.Type<typeof _449Schema>

export const _201ShareSchema = Schema.Struct({
  auth_link: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'https://khome.kumpeapps.com/portal/wish-list.php?token=8ou7jyubj878h7iunk',
      ],
    }),
  ),
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
}).annotate({
  jsonSchemaExamples: [
    {
      auth_link: 'https://khome.kumpeapps.com/portal/wish-list.php?token=8ou7jyubj878h7iunk',
      success: true,
    },
  ],
})

export type _201Share = Schema.Schema.Type<typeof _201ShareSchema>

export const AddUserResponseSchema = Schema.Struct({
  added: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{}'] })),
  aff_added: Schema.optionalKey(Schema.String),
  aff_id: Schema.optionalKey(Schema.String),
  aff_payout_type: Schema.optionalKey(Schema.String),
  avatar: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  comment: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Added Via KKids API'] }),
  ),
  country: Schema.optionalKey(Schema.String),
  disable_lock_until: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['jane@doe.com'] })),
  i_agree: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
  is_affiliate: Schema.optionalKey(Schema.String),
  is_locked: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
  lang: Schema.optionalKey(Schema.String),
  last_login: Schema.optionalKey(Schema.String),
  login: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['janedoe'] })),
  name_f: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Jane'] })),
  name_l: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Doe'] })),
  pass: Schema.optionalKey(Schema.String),
  pass_dattm: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{}'] })),
  phone: Schema.optionalKey(Schema.String),
  pin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
  plain_password: Schema.optionalKey(Schema.String),
  remember_key: Schema.optionalKey(Schema.String),
  remote_addr: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['104.237.5.109'] }),
  ),
  require_consent: Schema.optionalKey(Schema.String),
  reseller_id: Schema.optionalKey(Schema.String),
  saved_form_id: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
  street: Schema.optionalKey(Schema.String),
  street2: Schema.optionalKey(Schema.String),
  subusers_parent_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
  tax_id: Schema.optionalKey(Schema.String),
  unsubscribed: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
  user_agent: Schema.optionalKey(Schema.String),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  zip: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'add user',
  jsonSchemaExamples: [
    {
      added: {},
      aff_added: 'aff_added',
      aff_id: 'aff_id',
      aff_payout_type: 'aff_payout_type',
      avatar: 'avatar',
      city: 'city',
      comment: 'Added Via KKids API',
      country: 'country',
      disable_lock_until: 'disable_lock_until',
      email: 'jane@doe.com',
      i_agree: '0',
      is_affiliate: 'is_affiliate',
      is_locked: '0',
      lang: 'lang',
      last_login: 'last_login',
      login: 'janedoe',
      name_f: 'Jane',
      name_l: 'Doe',
      pass: 'pass',
      pass_dattm: {},
      phone: 'phone',
      pin: '0',
      plain_password: 'plain_password',
      remember_key: 'remember_key',
      remote_addr: '104.237.5.109',
      require_consent: 'require_consent',
      reseller_id: 'reseller_id',
      saved_form_id: 'saved_form_id',
      state: 'state',
      status: '0',
      street: 'street',
      street2: 'street2',
      subusers_parent_id: '0',
      tax_id: 'tax_id',
      unsubscribed: '0',
      user_agent: 'user_agent',
      user_id: 1,
      zip: 'zip',
    },
  ],
})

export type AddUserResponse = Schema.Schema.Type<typeof AddUserResponseSchema>

export const AllowanceAllowanceTransactionSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
  date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{}'] })),
  transactionDescription: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Weekly Allowance for Chores'] }),
  ),
  transactionId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [85] }),
  ),
  transactionType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Add'] })),
  userId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      amount: 10,
      date: {},
      transactionDescription: 'Weekly Allowance for Chores',
      transactionId: 85,
      transactionType: 'Add',
      userId: 1,
    },
  ],
})

export type AllowanceAllowanceTransaction = Schema.Schema.Type<
  typeof AllowanceAllowanceTransactionSchema
>

export const AllowanceSchema = Schema.Struct({
  allowanceTransaction: Schema.optionalKey(Schema.Array(AllowanceAllowanceTransactionSchema)),
  balance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [24] }),
  ),
  lastUpdated: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{}'] })),
  success: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({
  description: 'Allowance',
  jsonSchemaExamples: [
    {
      allowanceTransaction: [
        {
          amount: 10,
          date: {},
          transactionDescription: 'Weekly Allowance for Chores',
          transactionId: 85,
          transactionType: 'Add',
          userId: 1,
        },
        {
          amount: 10,
          date: {},
          transactionDescription: 'Weekly Allowance for Chores',
          transactionId: 85,
          transactionType: 'Add',
          userId: 1,
        },
      ],
      balance: 0,
      id: 24,
      lastUpdated: '{}',
      success: 1,
    },
  ],
})

export type Allowance = Schema.Schema.Type<typeof AllowanceSchema>

export const UserSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['jane@doe.com'] })),
  emoji: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['🤗'] })),
  enableAllowance: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  enableBehaviorChart: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  enableChores: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  enableNoAds: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  enableObjectDetection: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
  enableTmdb: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  firstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Jane'] })),
  homeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  isActive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  isAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  isBanned: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  isChild: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  isDisabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  isLocked: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  isMaster: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  lastName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Doe'] })),
  masterId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  pushAllowance: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  pushAllowanceNew: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  pushChores: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  pushChoresNew: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  pushChoresReminders: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  tmdbKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['9a87huiufe94r8'] })),
  userId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['janedoe'] })),
  weeklyAllowance: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
  ),
}).annotate({
  description: 'user',
  jsonSchemaExamples: [
    {
      email: 'jane@doe.com',
      emoji: '🤗',
      enableAllowance: true,
      enableBehaviorChart: false,
      enableChores: true,
      enableNoAds: false,
      enableObjectDetection: false,
      enableTmdb: true,
      firstName: 'Jane',
      homeId: 1,
      isActive: true,
      isAdmin: false,
      isBanned: false,
      isChild: true,
      isDisabled: false,
      isLocked: false,
      isMaster: false,
      lastName: 'Doe',
      masterId: 1,
      pushAllowance: true,
      pushAllowanceNew: true,
      pushChores: true,
      pushChoresNew: true,
      pushChoresReminders: true,
      tmdbKey: '9a87huiufe94r8',
      userId: 10,
      username: 'janedoe',
      weeklyAllowance: 5,
    },
  ],
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const AuthenticationSchema = Schema.Struct({
  apiKey: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['67utyuvb7i6ugy9p843erwt3g'] }),
  ),
  success: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description: 'authentication',
  jsonSchemaExamples: [
    {
      apiKey: '67utyuvb7i6ugy9p843erwt3g',
      success: 1,
      user: {
        email: 'jane@doe.com',
        emoji: '🤗',
        enableAllowance: true,
        enableBehaviorChart: false,
        enableChores: true,
        enableNoAds: false,
        enableObjectDetection: false,
        enableTmdb: true,
        firstName: 'Jane',
        homeId: 1,
        isActive: true,
        isAdmin: false,
        isBanned: false,
        isChild: true,
        isDisabled: false,
        isLocked: false,
        isMaster: false,
        lastName: 'Doe',
        masterId: 1,
        pushAllowance: true,
        pushAllowanceNew: true,
        pushChores: true,
        pushChoresNew: true,
        pushChoresReminders: true,
        tmdbKey: '9a87huiufe94r8',
        userId: 10,
        username: 'janedoe',
        weeklyAllowance: 5,
      },
    },
  ],
})

export type Authentication = Schema.Schema.Type<typeof AuthenticationSchema>

export const ChoreSchema = Schema.Struct({
  aiIcon: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['n'] })),
  altitude: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  blockDash: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  choreDescription: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Wash dishes and clean off counter'] }),
  ),
  choreName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Wash Dishes'] })),
  choreNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  day: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Monday'] })),
  extraAllowance: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
  ),
  idChoreList: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  isCalendar: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  kid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['jane'] })),
  latitude: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  longitude: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  nfcTag: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['kkids//Chores?washdishestag'] }),
  ),
  notes: Schema.optionalKey(Schema.String),
  oneTime: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  optional: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  reassignable: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  reassigned: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  requireObjectDetection: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['bed'] }),
  ),
  startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{}'] })),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['todo'] })),
  stolen: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  stolenBy: Schema.optionalKey(Schema.String),
  updated: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{}'] })),
  updatedBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['janedoe'] })),
}).annotate({
  description: 'chore',
  jsonSchemaExamples: [
    {
      aiIcon: 'n',
      altitude: 1,
      blockDash: false,
      choreDescription: 'Wash dishes and clean off counter',
      choreName: 'Wash Dishes',
      choreNumber: 1,
      day: 'Monday',
      extraAllowance: 5,
      idChoreList: 1,
      isCalendar: false,
      kid: 'jane',
      latitude: 0,
      longitude: 6,
      nfcTag: 'kkids//Chores?washdishestag',
      notes: 'notes',
      oneTime: false,
      optional: false,
      reassignable: true,
      reassigned: false,
      requireObjectDetection: 'bed',
      startDate: {},
      status: 'todo',
      stolen: false,
      stolenBy: 'stolenBy',
      updated: {},
      updatedBy: 'janedoe',
    },
  ],
})

export type Chore = Schema.Schema.Type<typeof ChoreSchema>

export const ChorelistSchema = Schema.Struct({
  chore: Schema.optionalKey(Schema.Array(ChoreSchema)),
  success: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({
  description: 'chorelist',
  jsonSchemaExamples: [
    {
      chore: [
        {
          aiIcon: 'n',
          altitude: 1,
          blockDash: false,
          choreDescription: 'Wash dishes and clean off counter',
          choreName: 'Wash Dishes',
          choreNumber: 1,
          day: 'Monday',
          extraAllowance: 5,
          idChoreList: 1,
          isCalendar: false,
          kid: 'jane',
          latitude: 0,
          longitude: 6,
          nfcTag: 'kkids//Chores?washdishestag',
          notes: 'notes',
          oneTime: false,
          optional: false,
          reassignable: true,
          reassigned: false,
          requireObjectDetection: 'bed',
          startDate: {},
          status: 'todo',
          stolen: false,
          stolenBy: 'stolenBy',
          updated: {},
          updatedBy: 'janedoe',
        },
        {
          aiIcon: 'n',
          altitude: 1,
          blockDash: false,
          choreDescription: 'Wash dishes and clean off counter',
          choreName: 'Wash Dishes',
          choreNumber: 1,
          day: 'Monday',
          extraAllowance: 5,
          idChoreList: 1,
          isCalendar: false,
          kid: 'jane',
          latitude: 0,
          longitude: 6,
          nfcTag: 'kkids//Chores?washdishestag',
          notes: 'notes',
          oneTime: false,
          optional: false,
          reassignable: true,
          reassigned: false,
          requireObjectDetection: 'bed',
          startDate: {},
          status: 'todo',
          stolen: false,
          stolenBy: 'stolenBy',
          updated: {},
          updatedBy: 'janedoe',
        },
      ],
      success: 1,
    },
  ],
})

export type Chorelist = Schema.Schema.Type<typeof ChorelistSchema>

export const InlineResponse201Schema = Schema.Struct({
  app_key: Schema.String.annotate({ jsonSchemaExamples: ['8765futybkunj98ho7gi6tybkuhj'] }),
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
}).annotate({ jsonSchemaExamples: [{ app_key: '8765futybkunj98ho7gi6tybkuhj', success: true }] })

export type InlineResponse201 = Schema.Schema.Type<typeof InlineResponse201Schema>

export const InlineResponse2011Schema = Schema.Struct({
  auth_key: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['8ou7jyubj878h7iunk'] }),
  ),
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
}).annotate({ jsonSchemaExamples: [{ auth_key: '8ou7jyubj878h7iunk', success: true }] })

export type InlineResponse2011 = Schema.Schema.Type<typeof InlineResponse2011Schema>

export const InlineResponse202Schema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
}).annotate({ jsonSchemaExamples: [{ success: true }] })

export type InlineResponse202 = Schema.Schema.Type<typeof InlineResponse202Schema>

export const InvalidateApiKeySchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['API Key Set to Expire Immediately'] }),
  ),
  success: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({
  description: 'invalidate api key',
  jsonSchemaExamples: [{ message: 'API Key Set to Expire Immediately', success: 1 }],
})

export type InvalidateApiKey = Schema.Schema.Type<typeof InvalidateApiKeySchema>

export const NodataSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['No Data Found'] })),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
}).annotate({ description: 'nodata' })

export type Nodata = Schema.Schema.Type<typeof NodataSchema>

export const SuccessSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['success'] })),
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
}).annotate({ description: 'Success', jsonSchemaExamples: [{ message: 'success', success: true }] })

export type Success = Schema.Schema.Type<typeof SuccessSchema>

export const UserlistSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  user: Schema.optionalKey(Schema.Array(UserSchema)),
}).annotate({
  description: 'userlist',
  jsonSchemaExamples: [
    {
      success: true,
      user: [
        {
          email: 'jane@doe.com',
          emoji: '🤗',
          enableAllowance: true,
          enableBehaviorChart: false,
          enableChores: true,
          enableNoAds: false,
          enableObjectDetection: false,
          enableTmdb: true,
          firstName: 'Jane',
          homeId: 1,
          isActive: true,
          isAdmin: false,
          isBanned: false,
          isChild: true,
          isDisabled: false,
          isLocked: false,
          isMaster: false,
          lastName: 'Doe',
          masterId: 1,
          pushAllowance: true,
          pushAllowanceNew: true,
          pushChores: true,
          pushChoresNew: true,
          pushChoresReminders: true,
          tmdbKey: '9a87huiufe94r8',
          userId: 10,
          username: 'janedoe',
          weeklyAllowance: 5,
        },
        {
          email: 'jane@doe.com',
          emoji: '🤗',
          enableAllowance: true,
          enableBehaviorChart: false,
          enableChores: true,
          enableNoAds: false,
          enableObjectDetection: false,
          enableTmdb: true,
          firstName: 'Jane',
          homeId: 1,
          isActive: true,
          isAdmin: false,
          isBanned: false,
          isChild: true,
          isDisabled: false,
          isLocked: false,
          isMaster: false,
          lastName: 'Doe',
          masterId: 1,
          pushAllowance: true,
          pushAllowanceNew: true,
          pushChores: true,
          pushChoresNew: true,
          pushChoresReminders: true,
          tmdbKey: '9a87huiufe94r8',
          userId: 10,
          username: 'janedoe',
          weeklyAllowance: 5,
        },
      ],
    },
  ],
})

export type Userlist = Schema.Schema.Type<typeof UserlistSchema>

export const WishSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Pokemon trading cards'] }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] })),
  link: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://www.google.com'] }),
  ),
  master_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Pokemon Cards'] })),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      description: 'Pokemon trading cards',
      id: 1,
      link: 'https://www.google.com',
      master_id: 1,
      priority: 1,
      title: 'Pokemon Cards',
      user_id: 1,
    },
  ],
})

export type Wish = Schema.Schema.Type<typeof WishSchema>

export const WishlistSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  wish: Schema.optionalKey(Schema.Array(WishSchema)),
}).annotate({
  description: 'Allowance',
  jsonSchemaExamples: [
    {
      success: true,
      wish: [
        {
          description: 'Pokemon trading cards',
          id: 1,
          link: 'https://www.google.com',
          master_id: 1,
          priority: 1,
          title: 'Pokemon Cards',
          user_id: 1,
        },
        {
          description: 'Pokemon trading cards',
          id: 1,
          link: 'https://www.google.com',
          master_id: 1,
          priority: 1,
          title: 'Pokemon Cards',
          user_id: 1,
        },
      ],
    },
  ],
})

export type Wishlist = Schema.Schema.Type<typeof WishlistSchema>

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
  query: Schema.toStandardSchemaV1(Schema.Struct({ app_key: Schema.String })),
  response: Schema.toStandardSchemaV1(InlineResponse202Schema),
})

export const postAppkeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      password: Schema.String,
      supportsYubikey: Schema.String.check(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(InlineResponse201Schema),
})

export const patchAppkeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ app_key: Schema.String, comments: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(InlineResponse202Schema),
})

export const putAuthenticationAppkeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ app_key: Schema.String })),
  response: Schema.toStandardSchemaV1(InlineResponse202Schema),
})

export const postAuthenticationAppkeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      password: Schema.String,
      supportsYubikey: Schema.String.check(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(InlineResponse201Schema),
})

export const patchAuthenticationAppkeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ app_key: Schema.String, comments: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(InlineResponse202Schema),
})

export const getAuthenticationAuthkeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      password: Schema.String,
      otp: Schema.optionalKey(Schema.String),
      deviceName: Schema.optionalKey(Schema.String),
      identifierForVendor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InlineResponse2011Schema),
})

export const putAuthenticationAuthkeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ auth_key: Schema.String })),
  response: Schema.toStandardSchemaV1(InlineResponse202Schema),
})

export const postAuthenticationAuthkeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      password: Schema.String,
      otp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InlineResponse2011Schema),
})

export const patchAuthenticationAuthkeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ auth_key: Schema.String, comments: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(InlineResponse202Schema),
})

export const getAuthenticationVerifyotpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ otp: Schema.String })),
})

export const getAuthkeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      password: Schema.String,
      otp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InlineResponse2011Schema),
})

export const putAuthkeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ auth_key: Schema.String })),
  response: Schema.toStandardSchemaV1(InlineResponse202Schema),
})

export const postAuthkeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      password: Schema.String,
      otp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InlineResponse2011Schema),
})

export const patchAuthkeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ auth_key: Schema.String, comments: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(InlineResponse202Schema),
})

export const getKkidAllowanceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      kidUserId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      transactionDays: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([AllowanceSchema, NodataSchema])),
})

export const postKkidAllowanceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      kidUserId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      amount: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      description: Schema.String,
      transactionType: Schema.Literals(['Add', 'Subtract']).annotate({
        description: 'Sort order:\n * `Add` - Add Allowance\n * `Subtract` - Subtract Allowance\n',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([SuccessSchema, NodataSchema])),
})

export const postKkidApnsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      kidUserId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      tool: Schema.Literals(['register', 'subscribe', 'unsubscribe', 'send']),
      token: Schema.optionalKey(Schema.String),
      devicename: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
      message: Schema.optionalKey(Schema.String),
      badge: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      sound: Schema.optionalKey(Schema.String),
      section: Schema.optionalKey(
        Schema.Literals([
          'Chores',
          'Chores-New',
          'Chores-Reminders',
          'Allowance',
          'Allowance-New',
          'WishList',
        ]),
      ),
      priority: Schema.optionalKey(
        Schema.Literals(['passive', 'active', 'time-sensitive', 'critical']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([SuccessSchema, NodataSchema])),
})

export const getKkidChorelistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      kidUsername: Schema.optionalKey(Schema.String),
      day: Schema.optionalKey(
        Schema.Literals([
          'Sunday',
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Weekly',
        ]),
      ),
      status: Schema.optionalKey(Schema.String),
      blockDash: Schema.optionalKey(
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
      optional: Schema.optionalKey(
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
      canSteal: Schema.optionalKey(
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
      includeCalendar: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Union([ChorelistSchema, NodataSchema])),
})

export const putKkidChorelistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idChoreList: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      status: Schema.optionalKey(Schema.String),
      stolen: Schema.optionalKey(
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
      stolenBy: Schema.optionalKey(Schema.String),
      nfcTag: Schema.optionalKey(Schema.String),
      notes: Schema.optionalKey(Schema.String),
      latitude: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      longitude: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      altitude: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      updatedByAutomation: Schema.optionalKey(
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
      whereDay: Schema.optionalKey(
        Schema.Literals([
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
      whereStatus: Schema.optionalKey(Schema.String),
      whereName: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([SuccessSchema, NodataSchema])),
})

export const postKkidChorelistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      kidUsername: Schema.String,
      day: Schema.optionalKey(
        Schema.Literals([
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
      nfcTag: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      choreName: Schema.String,
      choreDescription: Schema.optionalKey(Schema.String),
      choreNumber: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      blockDash: Schema.optionalKey(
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
      oneTime: Schema.optionalKey(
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
      extraAllowance: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      optional: Schema.optionalKey(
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
      reassignable: Schema.optionalKey(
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
      canSteal: Schema.optionalKey(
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
      startDate: Schema.optionalKey(Schema.String),
      notes: Schema.optionalKey(Schema.String),
      requireObjectDetection: Schema.optionalKey(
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
      objectDetectionTag: Schema.optionalKey(Schema.String),
      updatedByAutomation: Schema.optionalKey(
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
      aiIcon: Schema.optionalKey(Schema.String),
      isCalendar: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Union([SuccessSchema, NodataSchema])),
})

export const deleteKkidChorelistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idChoreList: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([SuccessSchema, NodataSchema])),
})

export const postKkidMasteruserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      password: Schema.String,
      email: Schema.String,
      firstName: Schema.String,
      lastName: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(AddUserResponseSchema),
})

export const getKkidShareHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      linkUserId: Schema.String,
      link: Schema.Literals([
        'https://khome.kumpeapps.com/portal/wish-list.php',
        'https://khome.kumpeapps.com/portal/chores-today.php',
      ]),
      scope: Schema.Literals(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
      scope2: Schema.optionalKey(
        Schema.Literals(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
      ),
      scope3: Schema.optionalKey(
        Schema.Literals(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
      ),
      scope4: Schema.optionalKey(
        Schema.Literals(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(_201ShareSchema),
})

export const getKkidUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      enableBool: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(UserlistSchema),
})

export const getKkidUserlistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      isChild: Schema.optionalKey(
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
      isActive: Schema.optionalKey(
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
      isAdmin: Schema.optionalKey(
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
      enableAllowance: Schema.optionalKey(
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
      enableChores: Schema.optionalKey(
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
      userID: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      username: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([UserlistSchema, NodataSchema])),
})

export const putKkidUserlistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      username: Schema.String,
      email: Schema.String,
      firstName: Schema.String,
      lastName: Schema.String,
      emoji: Schema.optionalKey(Schema.String),
      tmdbKey: Schema.optionalKey(Schema.String),
      enableWishList: Schema.optionalKey(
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
      enableChores: Schema.optionalKey(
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
      enableAllowance: Schema.optionalKey(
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
      enableAdmin: Schema.optionalKey(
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
      enableTmdb: Schema.optionalKey(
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
      enableObjectDetection: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(AddUserResponseSchema),
})

export const postKkidUserlistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      password: Schema.String,
      email: Schema.String,
      firstName: Schema.String,
      lastName: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(AddUserResponseSchema),
})

export const deleteKkidUserlistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getKkidWishlistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      kidUserId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WishlistSchema),
})

export const putKkidWishlistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wishId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      title: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      priority: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      link: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SuccessSchema),
})

export const postKkidWishlistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      kidUserId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      title: Schema.String,
      description: Schema.optionalKey(Schema.String),
      priority: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      link: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SuccessSchema),
})

export const deleteKkidWishlistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wishId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SuccessSchema),
})
