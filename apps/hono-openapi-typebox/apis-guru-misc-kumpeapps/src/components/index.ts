import { Type, type Static } from 'typebox'

export const _403Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ examples: ['Access Denied'] })),
    success: Type.Optional(Type.Boolean({ examples: [false] })),
  },
  { ref: '403', description: 'Access Denied' },
)

export type _403 = Static<typeof _403Schema>

export const _405Schema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        examples: ['API Access Denied! Your API account does not have access to this Verb Method!'],
      }),
    ),
    success: Type.Optional(Type.Integer({ examples: [0] })),
  },
  { ref: '405', description: 'API Access Denied' },
)

export type _405 = Static<typeof _405Schema>

export const _412Schema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ examples: ['API Access Denied! Your API key is invalid or has expired!'] }),
    ),
    success: Type.Optional(Type.Integer({ examples: [0] })),
  },
  { ref: '412', description: 'API Key invalid' },
)

export type _412 = Static<typeof _412Schema>

export const _449Schema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ examples: ['OTP Required is configured for this User. Retry login with OTP'] }),
    ),
    success: Type.Optional(Type.Boolean({ examples: [false] })),
  },
  { ref: '449', description: 'OTP Required is configured for this User. Retry login with OTP' },
)

export type _449 = Static<typeof _449Schema>

export const _201ShareSchema = Type.Object(
  {
    auth_link: Type.Optional(
      Type.String({
        examples: ['https://khome.kumpeapps.com/portal/wish-list.php?token=8ou7jyubj878h7iunk'],
      }),
    ),
    success: Type.Optional(Type.Boolean({ examples: [true] })),
  },
  {
    ref: '201_share',
    examples: [
      {
        auth_link: 'https://khome.kumpeapps.com/portal/wish-list.php?token=8ou7jyubj878h7iunk',
        success: true,
      },
    ],
  },
)

export type _201Share = Static<typeof _201ShareSchema>

export const AddUserResponseSchema = Type.Object(
  {
    added: Type.Optional(Type.String({ examples: ['{}'] })),
    aff_added: Type.Optional(Type.String()),
    aff_id: Type.Optional(Type.String()),
    aff_payout_type: Type.Optional(Type.String()),
    avatar: Type.Optional(Type.String()),
    city: Type.Optional(Type.String()),
    comment: Type.Optional(Type.String({ examples: ['Added Via KKids API'] })),
    country: Type.Optional(Type.String()),
    disable_lock_until: Type.Optional(Type.String()),
    email: Type.Optional(Type.String({ examples: ['jane@doe.com'] })),
    i_agree: Type.Optional(Type.String({ examples: ['0'] })),
    is_affiliate: Type.Optional(Type.String()),
    is_locked: Type.Optional(Type.String({ examples: ['0'] })),
    lang: Type.Optional(Type.String()),
    last_login: Type.Optional(Type.String()),
    login: Type.Optional(Type.String({ examples: ['janedoe'] })),
    name_f: Type.Optional(Type.String({ examples: ['Jane'] })),
    name_l: Type.Optional(Type.String({ examples: ['Doe'] })),
    pass: Type.Optional(Type.String()),
    pass_dattm: Type.Optional(Type.String({ examples: ['{}'] })),
    phone: Type.Optional(Type.String()),
    pin: Type.Optional(Type.String({ examples: ['0'] })),
    plain_password: Type.Optional(Type.String()),
    remember_key: Type.Optional(Type.String()),
    remote_addr: Type.Optional(Type.String({ examples: ['104.237.5.109'] })),
    require_consent: Type.Optional(Type.String()),
    reseller_id: Type.Optional(Type.String()),
    saved_form_id: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    status: Type.Optional(Type.String({ examples: ['0'] })),
    street: Type.Optional(Type.String()),
    street2: Type.Optional(Type.String()),
    subusers_parent_id: Type.Optional(Type.String({ examples: ['0'] })),
    tax_id: Type.Optional(Type.String()),
    unsubscribed: Type.Optional(Type.String({ examples: ['0'] })),
    user_agent: Type.Optional(Type.String()),
    user_id: Type.Optional(Type.Integer({ examples: [1] })),
    zip: Type.Optional(Type.String()),
  },
  {
    ref: 'addUserResponse',
    description: 'add user',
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
  },
)

export type AddUserResponse = Static<typeof AddUserResponseSchema>

export const AllowanceAllowanceTransactionSchema = Type.Object(
  {
    amount: Type.Optional(Type.Integer({ examples: [10] })),
    date: Type.Optional(Type.String({ examples: ['{}'] })),
    transactionDescription: Type.Optional(
      Type.String({ examples: ['Weekly Allowance for Chores'] }),
    ),
    transactionId: Type.Optional(Type.Integer({ examples: [85] })),
    transactionType: Type.Optional(Type.String({ examples: ['Add'] })),
    userId: Type.Optional(Type.Integer({ examples: [1] })),
  },
  {
    ref: 'allowance_allowanceTransaction',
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
  },
)

export type AllowanceAllowanceTransaction = Static<typeof AllowanceAllowanceTransactionSchema>

export const AllowanceSchema = Type.Object(
  {
    allowanceTransaction: Type.Optional(Type.Array(AllowanceAllowanceTransactionSchema)),
    balance: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer({ examples: [24] })),
    lastUpdated: Type.Optional(Type.String({ examples: ['{}'] })),
    success: Type.Optional(Type.Integer({ examples: [1] })),
  },
  {
    ref: 'allowance',
    description: 'Allowance',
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
  },
)

export type Allowance = Static<typeof AllowanceSchema>

export const UserSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ examples: ['jane@doe.com'] })),
    emoji: Type.Optional(Type.String({ examples: ['🤗'] })),
    enableAllowance: Type.Optional(Type.Boolean({ examples: [true] })),
    enableBehaviorChart: Type.Optional(Type.Boolean({ examples: [false] })),
    enableChores: Type.Optional(Type.Boolean({ examples: [true] })),
    enableNoAds: Type.Optional(Type.Boolean({ examples: [false] })),
    enableObjectDetection: Type.Optional(Type.Boolean({ examples: [false] })),
    enableTmdb: Type.Optional(Type.Boolean({ examples: [true] })),
    firstName: Type.Optional(Type.String({ examples: ['Jane'] })),
    homeId: Type.Optional(Type.Integer({ examples: [1] })),
    isActive: Type.Optional(Type.Boolean({ examples: [true] })),
    isAdmin: Type.Optional(Type.Boolean({ examples: [false] })),
    isBanned: Type.Optional(Type.Boolean({ examples: [false] })),
    isChild: Type.Optional(Type.Boolean({ examples: [true] })),
    isDisabled: Type.Optional(Type.Boolean({ examples: [false] })),
    isLocked: Type.Optional(Type.Boolean({ examples: [false] })),
    isMaster: Type.Optional(Type.Boolean({ examples: [false] })),
    lastName: Type.Optional(Type.String({ examples: ['Doe'] })),
    masterId: Type.Optional(Type.Integer({ examples: [1] })),
    pushAllowance: Type.Optional(Type.Boolean({ examples: [true] })),
    pushAllowanceNew: Type.Optional(Type.Boolean({ examples: [true] })),
    pushChores: Type.Optional(Type.Boolean({ examples: [true] })),
    pushChoresNew: Type.Optional(Type.Boolean({ examples: [true] })),
    pushChoresReminders: Type.Optional(Type.Boolean({ examples: [true] })),
    tmdbKey: Type.Optional(Type.String({ examples: ['9a87huiufe94r8'] })),
    userId: Type.Optional(Type.Integer({ examples: [10] })),
    username: Type.Optional(Type.String({ examples: ['janedoe'] })),
    weeklyAllowance: Type.Optional(Type.Integer({ examples: [5] })),
  },
  {
    ref: 'user',
    description: 'user',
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
  },
)

export type User = Static<typeof UserSchema>

export const AuthenticationSchema = Type.Object(
  {
    apiKey: Type.Optional(Type.String({ examples: ['67utyuvb7i6ugy9p843erwt3g'] })),
    success: Type.Optional(Type.Integer({ examples: [1] })),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'authentication',
    description: 'authentication',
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
  },
)

export type Authentication = Static<typeof AuthenticationSchema>

export const ChoreSchema = Type.Object(
  {
    aiIcon: Type.Optional(Type.String({ examples: ['n'] })),
    altitude: Type.Optional(Type.Integer()),
    blockDash: Type.Optional(Type.Boolean({ examples: [false] })),
    choreDescription: Type.Optional(
      Type.String({ examples: ['Wash dishes and clean off counter'] }),
    ),
    choreName: Type.Optional(Type.String({ examples: ['Wash Dishes'] })),
    choreNumber: Type.Optional(Type.Integer({ examples: [1] })),
    day: Type.Optional(Type.String({ examples: ['Monday'] })),
    extraAllowance: Type.Optional(Type.Integer({ examples: [5] })),
    idChoreList: Type.Optional(Type.Integer({ examples: [1] })),
    isCalendar: Type.Optional(Type.Boolean({ examples: [false] })),
    kid: Type.Optional(Type.String({ examples: ['jane'] })),
    latitude: Type.Optional(Type.Integer()),
    longitude: Type.Optional(Type.Integer()),
    nfcTag: Type.Optional(Type.String({ examples: ['kkids//Chores?washdishestag'] })),
    notes: Type.Optional(Type.String()),
    oneTime: Type.Optional(Type.Boolean({ examples: [false] })),
    optional: Type.Optional(Type.Boolean({ examples: [false] })),
    reassignable: Type.Optional(Type.Boolean({ examples: [true] })),
    reassigned: Type.Optional(Type.Boolean({ examples: [false] })),
    requireObjectDetection: Type.Optional(Type.String({ examples: ['bed'] })),
    startDate: Type.Optional(Type.String({ examples: ['{}'] })),
    status: Type.Optional(Type.String({ examples: ['todo'] })),
    stolen: Type.Optional(Type.Boolean({ examples: [false] })),
    stolenBy: Type.Optional(Type.String()),
    updated: Type.Optional(Type.String({ examples: ['{}'] })),
    updatedBy: Type.Optional(Type.String({ examples: ['janedoe'] })),
  },
  {
    ref: 'chore',
    description: 'chore',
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
  },
)

export type Chore = Static<typeof ChoreSchema>

export const ChorelistSchema = Type.Object(
  {
    chore: Type.Optional(Type.Array(ChoreSchema)),
    success: Type.Optional(Type.Integer({ examples: [1] })),
  },
  {
    ref: 'chorelist',
    description: 'chorelist',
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
  },
)

export type Chorelist = Static<typeof ChorelistSchema>

export const InlineResponse201Schema = Type.Object(
  {
    app_key: Type.String({ examples: ['8765futybkunj98ho7gi6tybkuhj'] }),
    success: Type.Optional(Type.Boolean({ examples: [true] })),
  },
  {
    ref: 'inline_response_201',
    examples: [{ app_key: '8765futybkunj98ho7gi6tybkuhj', success: true }],
  },
)

export type InlineResponse201 = Static<typeof InlineResponse201Schema>

export const InlineResponse2011Schema = Type.Object(
  {
    auth_key: Type.Optional(Type.String({ examples: ['8ou7jyubj878h7iunk'] })),
    success: Type.Optional(Type.Boolean({ examples: [true] })),
  },
  { ref: 'inline_response_201_1', examples: [{ auth_key: '8ou7jyubj878h7iunk', success: true }] },
)

export type InlineResponse2011 = Static<typeof InlineResponse2011Schema>

export const InlineResponse202Schema = Type.Object(
  { success: Type.Optional(Type.Boolean({ examples: [true] })) },
  { ref: 'inline_response_202', examples: [{ success: true }] },
)

export type InlineResponse202 = Static<typeof InlineResponse202Schema>

export const InvalidateApiKeySchema = Type.Object(
  {
    message: Type.Optional(Type.String({ examples: ['API Key Set to Expire Immediately'] })),
    success: Type.Optional(Type.Integer({ examples: [1] })),
  },
  {
    ref: 'invalidateApiKey',
    description: 'invalidate api key',
    examples: [{ message: 'API Key Set to Expire Immediately', success: 1 }],
  },
)

export type InvalidateApiKey = Static<typeof InvalidateApiKeySchema>

export const NodataSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ examples: ['No Data Found'] })),
    status: Type.Optional(Type.Integer({ examples: [0] })),
  },
  { ref: 'nodata', description: 'nodata' },
)

export type Nodata = Static<typeof NodataSchema>

export const SuccessSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ examples: ['success'] })),
    success: Type.Optional(Type.Boolean({ examples: [true] })),
  },
  { ref: 'success', description: 'Success', examples: [{ message: 'success', success: true }] },
)

export type Success = Static<typeof SuccessSchema>

export const UserlistSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean({ examples: [true] })),
    user: Type.Optional(Type.Array(UserSchema)),
  },
  {
    ref: 'userlist',
    description: 'userlist',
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
  },
)

export type Userlist = Static<typeof UserlistSchema>

export const WishSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ examples: ['Pokemon trading cards'] })),
    id: Type.Optional(Type.Integer({ examples: [1] })),
    link: Type.Optional(Type.String({ examples: ['https://www.google.com'] })),
    master_id: Type.Optional(Type.Integer({ examples: [1] })),
    priority: Type.Optional(Type.Integer({ examples: [1] })),
    title: Type.Optional(Type.String({ examples: ['Pokemon Cards'] })),
    user_id: Type.Optional(Type.Integer({ examples: [1] })),
  },
  {
    ref: 'wish',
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
  },
)

export type Wish = Static<typeof WishSchema>

export const WishlistSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean({ examples: [true] })),
    wish: Type.Optional(Type.Array(WishSchema)),
  },
  {
    ref: 'wishlist',
    description: 'Allowance',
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
  },
)

export type Wishlist = Static<typeof WishlistSchema>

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
