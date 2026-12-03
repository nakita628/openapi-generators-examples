import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const _403Schema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(v.string(), v.metadata({ examples: ['Access Denied'] })),
      success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    }),
  ),
  v.description('Access Denied'),
)

export type _403 = v.InferOutput<typeof _403Schema>

export const _405Schema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'API Access Denied! Your API account does not have access to this Verb Method!',
          ],
        }),
      ),
      success: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
    }),
  ),
  v.description('API Access Denied'),
)

export type _405 = v.InferOutput<typeof _405Schema>

export const _412Schema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.metadata({ examples: ['API Access Denied! Your API key is invalid or has expired!'] }),
      ),
      success: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
    }),
  ),
  v.description('API Key invalid'),
)

export type _412 = v.InferOutput<typeof _412Schema>

export const _449Schema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.metadata({
          examples: ['OTP Required is configured for this User. Retry login with OTP'],
        }),
      ),
      success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    }),
  ),
  v.description('OTP Required is configured for this User. Retry login with OTP'),
)

export type _449 = v.InferOutput<typeof _449Schema>

export const _201ShareSchema = v.pipe(
  v.partial(
    v.object({
      auth_link: v.pipe(
        v.string(),
        v.metadata({
          examples: ['https://khome.kumpeapps.com/portal/wish-list.php?token=8ou7jyubj878h7iunk'],
        }),
      ),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  ),
  v.metadata({
    examples: [
      {
        auth_link: 'https://khome.kumpeapps.com/portal/wish-list.php?token=8ou7jyubj878h7iunk',
        success: true,
      },
    ],
  }),
)

export type _201Share = v.InferOutput<typeof _201ShareSchema>

export const AddUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      added: v.pipe(v.string(), v.metadata({ examples: ['{}'] })),
      aff_added: v.string(),
      aff_id: v.string(),
      aff_payout_type: v.string(),
      avatar: v.string(),
      city: v.string(),
      comment: v.pipe(v.string(), v.metadata({ examples: ['Added Via KKids API'] })),
      country: v.string(),
      disable_lock_until: v.string(),
      email: v.pipe(v.string(), v.metadata({ examples: ['jane@doe.com'] })),
      i_agree: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      is_affiliate: v.string(),
      is_locked: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      lang: v.string(),
      last_login: v.string(),
      login: v.pipe(v.string(), v.metadata({ examples: ['janedoe'] })),
      name_f: v.pipe(v.string(), v.metadata({ examples: ['Jane'] })),
      name_l: v.pipe(v.string(), v.metadata({ examples: ['Doe'] })),
      pass: v.string(),
      pass_dattm: v.pipe(v.string(), v.metadata({ examples: ['{}'] })),
      phone: v.string(),
      pin: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      plain_password: v.string(),
      remember_key: v.string(),
      remote_addr: v.pipe(v.string(), v.metadata({ examples: ['104.237.5.109'] })),
      require_consent: v.string(),
      reseller_id: v.string(),
      saved_form_id: v.string(),
      state: v.string(),
      status: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      street: v.string(),
      street2: v.string(),
      subusers_parent_id: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      tax_id: v.string(),
      unsubscribed: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      user_agent: v.string(),
      user_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      zip: v.string(),
    }),
  ),
  v.description('add user'),
  v.metadata({
    examples: [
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
  }),
)

export type AddUserResponse = v.InferOutput<typeof AddUserResponseSchema>

export const AllowanceAllowanceTransactionSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      date: v.pipe(v.string(), v.metadata({ examples: ['{}'] })),
      transactionDescription: v.pipe(
        v.string(),
        v.metadata({ examples: ['Weekly Allowance for Chores'] }),
      ),
      transactionId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [85] })),
      transactionType: v.pipe(v.string(), v.metadata({ examples: ['Add'] })),
      userId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({
    examples: [
      {
        amount: 10,
        date: {},
        transactionDescription: 'Weekly Allowance for Chores',
        transactionId: 85,
        transactionType: 'Add',
        userId: 1,
      },
    ],
  }),
)

export type AllowanceAllowanceTransaction = v.InferOutput<
  typeof AllowanceAllowanceTransactionSchema
>

export const AllowanceSchema = v.pipe(
  v.partial(
    v.object({
      allowanceTransaction: v.array(AllowanceAllowanceTransactionSchema),
      balance: v.pipe(v.number(), v.integer()),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [24] })),
      lastUpdated: v.pipe(v.string(), v.metadata({ examples: ['{}'] })),
      success: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.description('Allowance'),
  v.metadata({
    examples: [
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
  }),
)

export type Allowance = v.InferOutput<typeof AllowanceSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['jane@doe.com'] })),
      emoji: v.pipe(v.string(), v.metadata({ examples: ['🤗'] })),
      enableAllowance: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      enableBehaviorChart: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      enableChores: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      enableNoAds: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      enableObjectDetection: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      enableTmdb: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      firstName: v.pipe(v.string(), v.metadata({ examples: ['Jane'] })),
      homeId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      isActive: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      isAdmin: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      isBanned: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      isChild: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      isDisabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      isLocked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      isMaster: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      lastName: v.pipe(v.string(), v.metadata({ examples: ['Doe'] })),
      masterId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      pushAllowance: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      pushAllowanceNew: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      pushChores: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      pushChoresNew: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      pushChoresReminders: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      tmdbKey: v.pipe(v.string(), v.metadata({ examples: ['9a87huiufe94r8'] })),
      userId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      username: v.pipe(v.string(), v.metadata({ examples: ['janedoe'] })),
      weeklyAllowance: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
    }),
  ),
  v.description('user'),
  v.metadata({
    examples: [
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
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const AuthenticationSchema = v.pipe(
  v.partial(
    v.object({
      apiKey: v.pipe(v.string(), v.metadata({ examples: ['67utyuvb7i6ugy9p843erwt3g'] })),
      success: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      user: UserSchema,
    }),
  ),
  v.description('authentication'),
  v.metadata({
    examples: [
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
  }),
)

export type Authentication = v.InferOutput<typeof AuthenticationSchema>

export const ChoreSchema = v.pipe(
  v.partial(
    v.object({
      aiIcon: v.pipe(v.string(), v.metadata({ examples: ['n'] })),
      altitude: v.pipe(v.number(), v.integer()),
      blockDash: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      choreDescription: v.pipe(
        v.string(),
        v.metadata({ examples: ['Wash dishes and clean off counter'] }),
      ),
      choreName: v.pipe(v.string(), v.metadata({ examples: ['Wash Dishes'] })),
      choreNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      day: v.pipe(v.string(), v.metadata({ examples: ['Monday'] })),
      extraAllowance: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
      idChoreList: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      isCalendar: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      kid: v.pipe(v.string(), v.metadata({ examples: ['jane'] })),
      latitude: v.pipe(v.number(), v.integer()),
      longitude: v.pipe(v.number(), v.integer()),
      nfcTag: v.pipe(v.string(), v.metadata({ examples: ['kkids//Chores?washdishestag'] })),
      notes: v.string(),
      oneTime: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      optional: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      reassignable: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      reassigned: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      requireObjectDetection: v.pipe(v.string(), v.metadata({ examples: ['bed'] })),
      startDate: v.pipe(v.string(), v.metadata({ examples: ['{}'] })),
      status: v.pipe(v.string(), v.metadata({ examples: ['todo'] })),
      stolen: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      stolenBy: v.string(),
      updated: v.pipe(v.string(), v.metadata({ examples: ['{}'] })),
      updatedBy: v.pipe(v.string(), v.metadata({ examples: ['janedoe'] })),
    }),
  ),
  v.description('chore'),
  v.metadata({
    examples: [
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
  }),
)

export type Chore = v.InferOutput<typeof ChoreSchema>

export const ChorelistSchema = v.pipe(
  v.partial(
    v.object({
      chore: v.array(ChoreSchema),
      success: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.description('chorelist'),
  v.metadata({
    examples: [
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
  }),
)

export type Chorelist = v.InferOutput<typeof ChorelistSchema>

export const InlineResponse201Schema = v.pipe(
  v.object({
    app_key: v.pipe(v.string(), v.metadata({ examples: ['8765futybkunj98ho7gi6tybkuhj'] })),
    success: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  }),
  v.metadata({ examples: [{ app_key: '8765futybkunj98ho7gi6tybkuhj', success: true }] }),
)

export type InlineResponse201 = v.InferOutput<typeof InlineResponse201Schema>

export const InlineResponse2011Schema = v.pipe(
  v.partial(
    v.object({
      auth_key: v.pipe(v.string(), v.metadata({ examples: ['8ou7jyubj878h7iunk'] })),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  ),
  v.metadata({ examples: [{ auth_key: '8ou7jyubj878h7iunk', success: true }] }),
)

export type InlineResponse2011 = v.InferOutput<typeof InlineResponse2011Schema>

export const InlineResponse202Schema = v.pipe(
  v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
  v.metadata({ examples: [{ success: true }] }),
)

export type InlineResponse202 = v.InferOutput<typeof InlineResponse202Schema>

export const InvalidateApiKeySchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.metadata({ examples: ['API Key Set to Expire Immediately'] })),
      success: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.description('invalidate api key'),
  v.metadata({ examples: [{ message: 'API Key Set to Expire Immediately', success: 1 }] }),
)

export type InvalidateApiKey = v.InferOutput<typeof InvalidateApiKeySchema>

export const NodataSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(v.string(), v.metadata({ examples: ['No Data Found'] })),
      status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
    }),
  ),
  v.description('nodata'),
)

export type Nodata = v.InferOutput<typeof NodataSchema>

export const SuccessSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  ),
  v.description('Success'),
  v.metadata({ examples: [{ message: 'success', success: true }] }),
)

export type Success = v.InferOutput<typeof SuccessSchema>

export const UserlistSchema = v.pipe(
  v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      user: v.array(UserSchema),
    }),
  ),
  v.description('userlist'),
  v.metadata({
    examples: [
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
  }),
)

export type Userlist = v.InferOutput<typeof UserlistSchema>

export const WishSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.metadata({ examples: ['Pokemon trading cards'] })),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      link: v.pipe(v.string(), v.metadata({ examples: ['https://www.google.com'] })),
      master_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      priority: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      title: v.pipe(v.string(), v.metadata({ examples: ['Pokemon Cards'] })),
      user_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type Wish = v.InferOutput<typeof WishSchema>

export const WishlistSchema = v.pipe(
  v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      wish: v.array(WishSchema),
    }),
  ),
  v.description('Allowance'),
  v.metadata({
    examples: [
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
  }),
)

export type Wishlist = v.InferOutput<typeof WishlistSchema>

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
  query: v.object({ app_key: v.string() }),
  response: InlineResponse202Schema,
})

export const postAppkeyHandler = defineHandler({
  query: v.object({
    username: v.string(),
    password: v.string(),
    supportsYubikey: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
  response: InlineResponse201Schema,
})

export const patchAppkeyHandler = defineHandler({
  query: v.object({ app_key: v.string(), comments: v.optional(v.string()) }),
  response: InlineResponse202Schema,
})

export const putAuthenticationAppkeyHandler = defineHandler({
  query: v.object({ app_key: v.string() }),
  response: InlineResponse202Schema,
})

export const postAuthenticationAppkeyHandler = defineHandler({
  query: v.object({
    username: v.string(),
    password: v.string(),
    supportsYubikey: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
  response: InlineResponse201Schema,
})

export const patchAuthenticationAppkeyHandler = defineHandler({
  query: v.object({ app_key: v.string(), comments: v.optional(v.string()) }),
  response: InlineResponse202Schema,
})

export const getAuthenticationAuthkeyHandler = defineHandler({
  query: v.object({
    username: v.string(),
    password: v.string(),
    otp: v.optional(v.string()),
    deviceName: v.optional(v.string()),
    identifierForVendor: v.optional(v.string()),
  }),
  response: InlineResponse2011Schema,
})

export const putAuthenticationAuthkeyHandler = defineHandler({
  query: v.object({ auth_key: v.string() }),
  response: InlineResponse202Schema,
})

export const postAuthenticationAuthkeyHandler = defineHandler({
  query: v.object({ username: v.string(), password: v.string(), otp: v.optional(v.string()) }),
  response: InlineResponse2011Schema,
})

export const patchAuthenticationAuthkeyHandler = defineHandler({
  query: v.object({ auth_key: v.string(), comments: v.optional(v.string()) }),
  response: InlineResponse202Schema,
})

export const getAuthenticationVerifyotpHandler = defineHandler({
  query: v.object({ otp: v.string() }),
})

export const getAuthkeyHandler = defineHandler({
  query: v.object({ username: v.string(), password: v.string(), otp: v.optional(v.string()) }),
  response: InlineResponse2011Schema,
})

export const putAuthkeyHandler = defineHandler({
  query: v.object({ auth_key: v.string() }),
  response: InlineResponse202Schema,
})

export const postAuthkeyHandler = defineHandler({
  query: v.object({ username: v.string(), password: v.string(), otp: v.optional(v.string()) }),
  response: InlineResponse2011Schema,
})

export const patchAuthkeyHandler = defineHandler({
  query: v.object({ auth_key: v.string(), comments: v.optional(v.string()) }),
  response: InlineResponse202Schema,
})

export const getKkidAllowanceHandler = defineHandler({
  query: v.object({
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
  response: v.union([AllowanceSchema, NodataSchema]),
})

export const postKkidAllowanceHandler = defineHandler({
  query: v.object({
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
      v.description('Sort order:\n * `Add` - Add Allowance\n * `Subtract` - Subtract Allowance\n'),
    ),
  }),
  response: v.union([SuccessSchema, NodataSchema]),
})

export const postKkidApnsHandler = defineHandler({
  query: v.object({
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
  response: v.union([SuccessSchema, NodataSchema]),
})

export const getKkidChorelistHandler = defineHandler({
  query: v.partial(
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
  response: v.union([ChorelistSchema, NodataSchema]),
})

export const putKkidChorelistHandler = defineHandler({
  query: v.object({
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
  response: v.union([SuccessSchema, NodataSchema]),
})

export const postKkidChorelistHandler = defineHandler({
  query: v.object({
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
  response: v.union([SuccessSchema, NodataSchema]),
})

export const deleteKkidChorelistHandler = defineHandler({
  query: v.object({
    idChoreList: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.union([SuccessSchema, NodataSchema]),
})

export const postKkidMasteruserHandler = defineHandler({
  query: v.object({
    username: v.string(),
    password: v.string(),
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
  }),
  response: AddUserResponseSchema,
})

export const getKkidShareHandler = defineHandler({
  query: v.object({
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
  response: _201ShareSchema,
})

export const getKkidUserHandler = defineHandler({
  query: v.partial(
    v.object({
      enableBool: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: UserlistSchema,
})

export const getKkidUserlistHandler = defineHandler({
  query: v.partial(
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
  response: v.union([UserlistSchema, NodataSchema]),
})

export const putKkidUserlistHandler = defineHandler({
  query: v.object({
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
  response: AddUserResponseSchema,
})

export const postKkidUserlistHandler = defineHandler({
  query: v.object({
    username: v.string(),
    password: v.string(),
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
  }),
  response: AddUserResponseSchema,
})

export const deleteKkidUserlistHandler = defineHandler({
  query: v.object({
    userID: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getKkidWishlistHandler = defineHandler({
  query: v.partial(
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
  response: WishlistSchema,
})

export const putKkidWishlistHandler = defineHandler({
  query: v.object({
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
  response: SuccessSchema,
})

export const postKkidWishlistHandler = defineHandler({
  query: v.object({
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
  response: SuccessSchema,
})

export const deleteKkidWishlistHandler = defineHandler({
  query: v.object({
    wishId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SuccessSchema,
})
