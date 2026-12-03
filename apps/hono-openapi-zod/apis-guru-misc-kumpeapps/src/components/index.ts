import * as z from 'zod'

export const _403Schema = z
  .object({
    error: z
      .string()
      .meta({ examples: ['Access Denied'] })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
  })
  .meta({ description: 'Access Denied' })
  .meta({ ref: '403' })

export type _403 = z.infer<typeof _403Schema>

export const _405Schema = z
  .object({
    error: z
      .string()
      .meta({
        examples: ['API Access Denied! Your API account does not have access to this Verb Method!'],
      })
      .exactOptional(),
    success: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
  })
  .meta({ description: 'API Access Denied' })
  .meta({ ref: '405' })

export type _405 = z.infer<typeof _405Schema>

export const _412Schema = z
  .object({
    error: z
      .string()
      .meta({ examples: ['API Access Denied! Your API key is invalid or has expired!'] })
      .exactOptional(),
    success: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
  })
  .meta({ description: 'API Key invalid' })
  .meta({ ref: '412' })

export type _412 = z.infer<typeof _412Schema>

export const _449Schema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['OTP Required is configured for this User. Retry login with OTP'] })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
  })
  .meta({ description: 'OTP Required is configured for this User. Retry login with OTP' })
  .meta({ ref: '449' })

export type _449 = z.infer<typeof _449Schema>

export const _201ShareSchema = z
  .object({
    auth_link: z
      .string()
      .meta({
        examples: ['https://khome.kumpeapps.com/portal/wish-list.php?token=8ou7jyubj878h7iunk'],
      })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        auth_link: 'https://khome.kumpeapps.com/portal/wish-list.php?token=8ou7jyubj878h7iunk',
        success: true,
      },
    ],
  })
  .meta({ ref: '201_share' })

export type _201Share = z.infer<typeof _201ShareSchema>

export const AddUserResponseSchema = z
  .object({
    added: z
      .string()
      .meta({ examples: ['{}'] })
      .exactOptional(),
    aff_added: z.string().exactOptional(),
    aff_id: z.string().exactOptional(),
    aff_payout_type: z.string().exactOptional(),
    avatar: z.string().exactOptional(),
    city: z.string().exactOptional(),
    comment: z
      .string()
      .meta({ examples: ['Added Via KKids API'] })
      .exactOptional(),
    country: z.string().exactOptional(),
    disable_lock_until: z.string().exactOptional(),
    email: z
      .string()
      .meta({ examples: ['jane@doe.com'] })
      .exactOptional(),
    i_agree: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    is_affiliate: z.string().exactOptional(),
    is_locked: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    lang: z.string().exactOptional(),
    last_login: z.string().exactOptional(),
    login: z
      .string()
      .meta({ examples: ['janedoe'] })
      .exactOptional(),
    name_f: z
      .string()
      .meta({ examples: ['Jane'] })
      .exactOptional(),
    name_l: z
      .string()
      .meta({ examples: ['Doe'] })
      .exactOptional(),
    pass: z.string().exactOptional(),
    pass_dattm: z
      .string()
      .meta({ examples: ['{}'] })
      .exactOptional(),
    phone: z.string().exactOptional(),
    pin: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    plain_password: z.string().exactOptional(),
    remember_key: z.string().exactOptional(),
    remote_addr: z
      .string()
      .meta({ examples: ['104.237.5.109'] })
      .exactOptional(),
    require_consent: z.string().exactOptional(),
    reseller_id: z.string().exactOptional(),
    saved_form_id: z.string().exactOptional(),
    state: z.string().exactOptional(),
    status: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    street: z.string().exactOptional(),
    street2: z.string().exactOptional(),
    subusers_parent_id: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    tax_id: z.string().exactOptional(),
    unsubscribed: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    user_agent: z.string().exactOptional(),
    user_id: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    zip: z.string().exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'addUserResponse' })

export type AddUserResponse = z.infer<typeof AddUserResponseSchema>

export const AllowanceAllowanceTransactionSchema = z
  .object({
    amount: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
    date: z
      .string()
      .meta({ examples: ['{}'] })
      .exactOptional(),
    transactionDescription: z
      .string()
      .meta({ examples: ['Weekly Allowance for Chores'] })
      .exactOptional(),
    transactionId: z
      .int()
      .meta({ examples: [85] })
      .exactOptional(),
    transactionType: z
      .string()
      .meta({ examples: ['Add'] })
      .exactOptional(),
    userId: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'allowance_allowanceTransaction' })

export type AllowanceAllowanceTransaction = z.infer<typeof AllowanceAllowanceTransactionSchema>

export const AllowanceSchema = z
  .object({
    allowanceTransaction: z.array(AllowanceAllowanceTransactionSchema).exactOptional(),
    balance: z.int().exactOptional(),
    id: z
      .int()
      .meta({ examples: [24] })
      .exactOptional(),
    lastUpdated: z
      .string()
      .meta({ examples: ['{}'] })
      .exactOptional(),
    success: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'allowance' })

export type Allowance = z.infer<typeof AllowanceSchema>

export const UserSchema = z
  .object({
    email: z
      .string()
      .meta({ examples: ['jane@doe.com'] })
      .exactOptional(),
    emoji: z
      .string()
      .meta({ examples: ['🤗'] })
      .exactOptional(),
    enableAllowance: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    enableBehaviorChart: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    enableChores: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    enableNoAds: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    enableObjectDetection: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    enableTmdb: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ examples: ['Jane'] })
      .exactOptional(),
    homeId: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    isActive: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    isAdmin: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    isBanned: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    isChild: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    isDisabled: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    isLocked: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    isMaster: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    lastName: z
      .string()
      .meta({ examples: ['Doe'] })
      .exactOptional(),
    masterId: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    pushAllowance: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    pushAllowanceNew: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    pushChores: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    pushChoresNew: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    pushChoresReminders: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    tmdbKey: z
      .string()
      .meta({ examples: ['9a87huiufe94r8'] })
      .exactOptional(),
    userId: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
    username: z
      .string()
      .meta({ examples: ['janedoe'] })
      .exactOptional(),
    weeklyAllowance: z
      .int()
      .meta({ examples: [5] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'user' })

export type User = z.infer<typeof UserSchema>

export const AuthenticationSchema = z
  .object({
    apiKey: z
      .string()
      .meta({ examples: ['67utyuvb7i6ugy9p843erwt3g'] })
      .exactOptional(),
    success: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'authentication' })

export type Authentication = z.infer<typeof AuthenticationSchema>

export const ChoreSchema = z
  .object({
    aiIcon: z
      .string()
      .meta({ examples: ['n'] })
      .exactOptional(),
    altitude: z.int().exactOptional(),
    blockDash: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    choreDescription: z
      .string()
      .meta({ examples: ['Wash dishes and clean off counter'] })
      .exactOptional(),
    choreName: z
      .string()
      .meta({ examples: ['Wash Dishes'] })
      .exactOptional(),
    choreNumber: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    day: z
      .string()
      .meta({ examples: ['Monday'] })
      .exactOptional(),
    extraAllowance: z
      .int()
      .meta({ examples: [5] })
      .exactOptional(),
    idChoreList: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    isCalendar: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    kid: z
      .string()
      .meta({ examples: ['jane'] })
      .exactOptional(),
    latitude: z.int().exactOptional(),
    longitude: z.int().exactOptional(),
    nfcTag: z
      .string()
      .meta({ examples: ['kkids//Chores?washdishestag'] })
      .exactOptional(),
    notes: z.string().exactOptional(),
    oneTime: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    optional: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    reassignable: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    reassigned: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    requireObjectDetection: z
      .string()
      .meta({ examples: ['bed'] })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ examples: ['{}'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['todo'] })
      .exactOptional(),
    stolen: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    stolenBy: z.string().exactOptional(),
    updated: z
      .string()
      .meta({ examples: ['{}'] })
      .exactOptional(),
    updatedBy: z
      .string()
      .meta({ examples: ['janedoe'] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'chore' })

export type Chore = z.infer<typeof ChoreSchema>

export const ChorelistSchema = z
  .object({
    chore: z.array(ChoreSchema).exactOptional(),
    success: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'chorelist' })

export type Chorelist = z.infer<typeof ChorelistSchema>

export const InlineResponse201Schema = z
  .object({
    app_key: z.string().meta({ examples: ['8765futybkunj98ho7gi6tybkuhj'] }),
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  })
  .meta({ examples: [{ app_key: '8765futybkunj98ho7gi6tybkuhj', success: true }] })
  .meta({ ref: 'inline_response_201' })

export type InlineResponse201 = z.infer<typeof InlineResponse201Schema>

export const InlineResponse2011Schema = z
  .object({
    auth_key: z
      .string()
      .meta({ examples: ['8ou7jyubj878h7iunk'] })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  })
  .meta({ examples: [{ auth_key: '8ou7jyubj878h7iunk', success: true }] })
  .meta({ ref: 'inline_response_201_1' })

export type InlineResponse2011 = z.infer<typeof InlineResponse2011Schema>

export const InlineResponse202Schema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  })
  .meta({ examples: [{ success: true }] })
  .meta({ ref: 'inline_response_202' })

export type InlineResponse202 = z.infer<typeof InlineResponse202Schema>

export const InvalidateApiKeySchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['API Key Set to Expire Immediately'] })
      .exactOptional(),
    success: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({
    description: 'invalidate api key',
    examples: [{ message: 'API Key Set to Expire Immediately', success: 1 }],
  })
  .meta({ ref: 'invalidateApiKey' })

export type InvalidateApiKey = z.infer<typeof InvalidateApiKeySchema>

export const NodataSchema = z
  .object({
    error: z
      .string()
      .meta({ examples: ['No Data Found'] })
      .exactOptional(),
    status: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
  })
  .meta({ description: 'nodata' })
  .meta({ ref: 'nodata' })

export type Nodata = z.infer<typeof NodataSchema>

export const SuccessSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['success'] })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  })
  .meta({ description: 'Success', examples: [{ message: 'success', success: true }] })
  .meta({ ref: 'success' })

export type Success = z.infer<typeof SuccessSchema>

export const UserlistSchema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    user: z.array(UserSchema).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'userlist' })

export type Userlist = z.infer<typeof UserlistSchema>

export const WishSchema = z
  .object({
    description: z
      .string()
      .meta({ examples: ['Pokemon trading cards'] })
      .exactOptional(),
    id: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    link: z
      .string()
      .meta({ examples: ['https://www.google.com'] })
      .exactOptional(),
    master_id: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    priority: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    title: z
      .string()
      .meta({ examples: ['Pokemon Cards'] })
      .exactOptional(),
    user_id: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'wish' })

export type Wish = z.infer<typeof WishSchema>

export const WishlistSchema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    wish: z.array(WishSchema).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'wishlist' })

export type Wishlist = z.infer<typeof WishlistSchema>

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
