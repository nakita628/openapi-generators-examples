import { t } from 'elysia'

export const _403Schema = t.Object(
  {
    error: t.Optional(t.String({ example: 'Access Denied' })),
    success: t.Optional(t.Boolean({ example: false })),
  },
  { description: 'Access Denied' },
)

export const _405Schema = t.Object(
  {
    error: t.Optional(
      t.String({
        example: 'API Access Denied! Your API account does not have access to this Verb Method!',
      }),
    ),
    success: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
  },
  { description: 'API Access Denied' },
)

export const _412Schema = t.Object(
  {
    error: t.Optional(
      t.String({ example: 'API Access Denied! Your API key is invalid or has expired!' }),
    ),
    success: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
  },
  { description: 'API Key invalid' },
)

export const _449Schema = t.Object(
  {
    message: t.Optional(
      t.String({ example: 'OTP Required is configured for this User. Retry login with OTP' }),
    ),
    success: t.Optional(t.Boolean({ example: false })),
  },
  { description: 'OTP Required is configured for this User. Retry login with OTP' },
)

export const _201ShareSchema = t.Object(
  {
    auth_link: t.Optional(
      t.String({
        example: 'https://khome.kumpeapps.com/portal/wish-list.php?token=8ou7jyubj878h7iunk',
      }),
    ),
    success: t.Optional(t.Boolean({ example: true })),
  },
  {
    example: {
      auth_link: 'https://khome.kumpeapps.com/portal/wish-list.php?token=8ou7jyubj878h7iunk',
      success: true,
    },
  },
)

export const AddUserResponseSchema = t.Object(
  {
    added: t.Optional(t.String({ example: '{}' })),
    aff_added: t.Optional(t.String()),
    aff_id: t.Optional(t.String()),
    aff_payout_type: t.Optional(t.String()),
    avatar: t.Optional(t.String()),
    city: t.Optional(t.String()),
    comment: t.Optional(t.String({ example: 'Added Via KKids API' })),
    country: t.Optional(t.String()),
    disable_lock_until: t.Optional(t.String()),
    email: t.Optional(t.String({ example: 'jane@doe.com' })),
    i_agree: t.Optional(t.String({ example: '0' })),
    is_affiliate: t.Optional(t.String()),
    is_locked: t.Optional(t.String({ example: '0' })),
    lang: t.Optional(t.String()),
    last_login: t.Optional(t.String()),
    login: t.Optional(t.String({ example: 'janedoe' })),
    name_f: t.Optional(t.String({ example: 'Jane' })),
    name_l: t.Optional(t.String({ example: 'Doe' })),
    pass: t.Optional(t.String()),
    pass_dattm: t.Optional(t.String({ example: '{}' })),
    phone: t.Optional(t.String()),
    pin: t.Optional(t.String({ example: '0' })),
    plain_password: t.Optional(t.String()),
    remember_key: t.Optional(t.String()),
    remote_addr: t.Optional(t.String({ example: '104.237.5.109' })),
    require_consent: t.Optional(t.String()),
    reseller_id: t.Optional(t.String()),
    saved_form_id: t.Optional(t.String()),
    state: t.Optional(t.String()),
    status: t.Optional(t.String({ example: '0' })),
    street: t.Optional(t.String()),
    street2: t.Optional(t.String()),
    subusers_parent_id: t.Optional(t.String({ example: '0' })),
    tax_id: t.Optional(t.String()),
    unsubscribed: t.Optional(t.String({ example: '0' })),
    user_agent: t.Optional(t.String()),
    user_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    zip: t.Optional(t.String()),
  },
  {
    example: {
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
    description: 'add user',
  },
)

export const AllowanceAllowanceTransactionSchema = t.Object(
  {
    amount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
    date: t.Optional(t.String({ example: '{}' })),
    transactionDescription: t.Optional(t.String({ example: 'Weekly Allowance for Chores' })),
    transactionId: t.Optional(t.Integer({ maximum: 9007199254740991, example: 85 })),
    transactionType: t.Optional(t.String({ example: 'Add' })),
    userId: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  },
  {
    example: {
      amount: 10,
      date: {},
      transactionDescription: 'Weekly Allowance for Chores',
      transactionId: 85,
      transactionType: 'Add',
      userId: 1,
    },
  },
)

export const AllowanceSchema = t.Object(
  {
    allowanceTransaction: t.Optional(t.Array(AllowanceAllowanceTransactionSchema)),
    balance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 24 })),
    lastUpdated: t.Optional(t.String({ example: '{}' })),
    success: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  },
  {
    example: {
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
    description: 'Allowance',
  },
)

export const UserSchema = t.Object(
  {
    email: t.Optional(t.String({ example: 'jane@doe.com' })),
    emoji: t.Optional(t.String({ example: '🤗' })),
    enableAllowance: t.Optional(t.Boolean({ example: true })),
    enableBehaviorChart: t.Optional(t.Boolean({ example: false })),
    enableChores: t.Optional(t.Boolean({ example: true })),
    enableNoAds: t.Optional(t.Boolean({ example: false })),
    enableObjectDetection: t.Optional(t.Boolean({ example: false })),
    enableTmdb: t.Optional(t.Boolean({ example: true })),
    firstName: t.Optional(t.String({ example: 'Jane' })),
    homeId: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    isActive: t.Optional(t.Boolean({ example: true })),
    isAdmin: t.Optional(t.Boolean({ example: false })),
    isBanned: t.Optional(t.Boolean({ example: false })),
    isChild: t.Optional(t.Boolean({ example: true })),
    isDisabled: t.Optional(t.Boolean({ example: false })),
    isLocked: t.Optional(t.Boolean({ example: false })),
    isMaster: t.Optional(t.Boolean({ example: false })),
    lastName: t.Optional(t.String({ example: 'Doe' })),
    masterId: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    pushAllowance: t.Optional(t.Boolean({ example: true })),
    pushAllowanceNew: t.Optional(t.Boolean({ example: true })),
    pushChores: t.Optional(t.Boolean({ example: true })),
    pushChoresNew: t.Optional(t.Boolean({ example: true })),
    pushChoresReminders: t.Optional(t.Boolean({ example: true })),
    tmdbKey: t.Optional(t.String({ example: '9a87huiufe94r8' })),
    userId: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
    username: t.Optional(t.String({ example: 'janedoe' })),
    weeklyAllowance: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5 })),
  },
  {
    example: {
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
    description: 'user',
  },
)

export const AuthenticationSchema = t.Object(
  {
    apiKey: t.Optional(t.String({ example: '67utyuvb7i6ugy9p843erwt3g' })),
    success: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    user: t.Optional(UserSchema),
  },
  {
    example: {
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
    description: 'authentication',
  },
)

export const ChoreSchema = t.Object(
  {
    aiIcon: t.Optional(t.String({ example: 'n' })),
    altitude: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    blockDash: t.Optional(t.Boolean({ example: false })),
    choreDescription: t.Optional(t.String({ example: 'Wash dishes and clean off counter' })),
    choreName: t.Optional(t.String({ example: 'Wash Dishes' })),
    choreNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    day: t.Optional(t.String({ example: 'Monday' })),
    extraAllowance: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5 })),
    idChoreList: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    isCalendar: t.Optional(t.Boolean({ example: false })),
    kid: t.Optional(t.String({ example: 'jane' })),
    latitude: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    longitude: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    nfcTag: t.Optional(t.String({ example: 'kkids//Chores?washdishestag' })),
    notes: t.Optional(t.String()),
    oneTime: t.Optional(t.Boolean({ example: false })),
    optional: t.Optional(t.Boolean({ example: false })),
    reassignable: t.Optional(t.Boolean({ example: true })),
    reassigned: t.Optional(t.Boolean({ example: false })),
    requireObjectDetection: t.Optional(t.String({ example: 'bed' })),
    startDate: t.Optional(t.String({ example: '{}' })),
    status: t.Optional(t.String({ example: 'todo' })),
    stolen: t.Optional(t.Boolean({ example: false })),
    stolenBy: t.Optional(t.String()),
    updated: t.Optional(t.String({ example: '{}' })),
    updatedBy: t.Optional(t.String({ example: 'janedoe' })),
  },
  {
    example: {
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
    description: 'chore',
  },
)

export const ChorelistSchema = t.Object(
  {
    chore: t.Optional(t.Array(ChoreSchema)),
    success: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  },
  {
    example: {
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
    description: 'chorelist',
  },
)

export const InlineResponse201Schema = t.Object(
  {
    app_key: t.String({ example: '8765futybkunj98ho7gi6tybkuhj' }),
    success: t.Optional(t.Boolean({ example: true })),
  },
  { example: { app_key: '8765futybkunj98ho7gi6tybkuhj', success: true } },
)

export const InlineResponse2011Schema = t.Object(
  {
    auth_key: t.Optional(t.String({ example: '8ou7jyubj878h7iunk' })),
    success: t.Optional(t.Boolean({ example: true })),
  },
  { example: { auth_key: '8ou7jyubj878h7iunk', success: true } },
)

export const InlineResponse202Schema = t.Object(
  { success: t.Optional(t.Boolean({ example: true })) },
  { example: { success: true } },
)

export const InvalidateApiKeySchema = t.Object(
  {
    message: t.Optional(t.String({ example: 'API Key Set to Expire Immediately' })),
    success: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  },
  {
    example: { message: 'API Key Set to Expire Immediately', success: 1 },
    description: 'invalidate api key',
  },
)

export const NodataSchema = t.Object(
  {
    error: t.Optional(t.String({ example: 'No Data Found' })),
    status: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
  },
  { description: 'nodata' },
)

export const SuccessSchema = t.Object(
  {
    message: t.Optional(t.String({ example: 'success' })),
    success: t.Optional(t.Boolean({ example: true })),
  },
  { example: { message: 'success', success: true }, description: 'Success' },
)

export const UserlistSchema = t.Object(
  { success: t.Optional(t.Boolean({ example: true })), user: t.Optional(t.Array(UserSchema)) },
  {
    example: {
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
    description: 'userlist',
  },
)

export const WishSchema = t.Object(
  {
    description: t.Optional(t.String({ example: 'Pokemon trading cards' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    link: t.Optional(t.String({ example: 'https://www.google.com' })),
    master_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    priority: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    title: t.Optional(t.String({ example: 'Pokemon Cards' })),
    user_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  },
  {
    example: {
      description: 'Pokemon trading cards',
      id: 1,
      link: 'https://www.google.com',
      master_id: 1,
      priority: 1,
      title: 'Pokemon Cards',
      user_id: 1,
    },
  },
)

export const WishlistSchema = t.Object(
  { success: t.Optional(t.Boolean({ example: true })), wish: t.Optional(t.Array(WishSchema)) },
  {
    example: {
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
    description: 'Allowance',
  },
)
