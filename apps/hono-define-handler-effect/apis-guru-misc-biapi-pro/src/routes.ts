import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccessSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  id: Schema.Number.check(Schema.isInt()),
  id_profile: Schema.Number.check(Schema.isInt()),
  id_role: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id_user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ jsonSchemaExamples: [{ email: '', id: 0, id_profile: 0, id_role: 0, id_user: 0 }] })

export type Access = Schema.Schema.Type<typeof AccessSchema>

export const AccountSchema = Schema.Struct({
  balance: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Balance of the account' }),
  bookmarked: Schema.Number.check(Schema.isInt()).annotate({
    description: 'This account has been bookmarked by user',
  }),
  coming: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Amount of coming operations not yet debited' }),
  company_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the company holding the employee savings of the account',
    }),
  ),
  currency: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Account currency' })),
  deleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'This account is not found on the website anymore' }),
  ),
  disabled: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'This account has been deleted by user and will not be synchronized anymore',
    }),
  ),
  display: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Display this account in accounts list',
  }),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'If the last update has failed, the error code' }),
  ),
  iban: Schema.optionalKey(Schema.String.annotate({ description: 'Account IBAN' })),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the account' }),
  id_connection: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related connection' }),
  ),
  id_parent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Id of the parent account' }),
  ),
  id_source: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the related connection source',
    }),
  ),
  id_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the account type' }),
  ),
  id_user: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related user' }),
  ),
  last_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last successful update of the account' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the account' })),
  number: Schema.optionalKey(Schema.String.annotate({ description: 'Account number' })),
  opening_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Opening date of the account' }),
  ),
  original_name: Schema.String.annotate({
    description: 'Original name of the account on the bank',
  }),
  ownership: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Relationship between the credentials owner and the account',
    }),
  ),
  usage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account usage (if not set by the user, displays the value of original_usage)',
    }),
  ),
  webid: Schema.optionalKey(Schema.String.annotate({ description: 'Account webid' })),
}).annotate({
  jsonSchemaExamples: [
    {
      balance: 0,
      bookmarked: false,
      coming: 0,
      company_name: '',
      currency: '',
      deleted: '2021-08-23 10:35:44.408402',
      disabled: '2021-08-23 10:35:44.408472',
      display: true,
      error: '',
      iban: '',
      id: 0,
      id_connection: 0,
      id_parent: 0,
      id_source: 0,
      id_type: 0,
      id_user: 0,
      last_update: '2021-08-23 10:35:44.408324',
      name: '',
      number: '',
      opening_date: '2021-08-23',
      original_name: '',
      ownership: '',
      usage: '',
      webid: '',
    },
  ],
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountLogSchema = Schema.Struct({
  balance: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Balanced recorded' }),
  coming: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Coming debit recorded' }),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'If fail, contains the error code' }),
  ),
  error_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If fail, error message received from bank or provider',
    }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the log' }),
  id_account: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the related account',
  }),
  id_connection_log: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the related connection log',
    }),
  ),
  id_connector: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'provider id' }),
  ),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('<function datetime.now at 0x7f5740ee1950>')))
    .annotate({ description: 'Timestamp of log' }),
}).annotate({
  jsonSchemaExamples: [
    {
      balance: 0,
      coming: 0,
      error: '',
      error_message: '',
      id: 0,
      id_account: 0,
      id_connection_log: 0,
      id_connector: 0,
      timestamp: '<function datetime.now at 0x7f5740ee1950>',
    },
  ],
})

export type AccountLog = Schema.Schema.Type<typeof AccountLogSchema>

export const AccountTypeSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Color of the account type (hexdecimal)' }),
  ),
  display_name: Schema.String.annotate({ description: 'Name to display in singular' }),
  display_name_p: Schema.String.annotate({ description: 'Name to display in plurial' }),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the account type' }),
  id_parent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Id of the parent type' }),
  ),
  is_invest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Is it an investment account',
  }),
  name: Schema.String.annotate({ description: 'Name of the account type' }),
  product: Schema.optionalKey(
    Schema.String.annotate({ description: 'Product associated with the account' }),
  ),
  weboob_type_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Map to the weboob_type_id',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      color: '',
      display_name: '',
      display_name_p: '',
      id: 0,
      id_parent: 0,
      is_invest: false,
      name: '',
      product: '',
      weboob_type_id: 0,
    },
  ],
})

export type AccountType = Schema.Schema.Type<typeof AccountTypeSchema>

export const AlertSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  id_account: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related account' }),
  ),
  id_investment: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related investment' }),
  ),
  id_transaction: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related transaction' }),
  ),
  id_user: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related user' }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('<function datetime.now at 0x7f5740d7b510>')))
    .annotate({ description: 'Date of the alerts emission' }),
  type: Schema.String.annotate({ description: 'Type of the alert' }),
  value: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Amount related to the alert' }),
}).annotate({
  jsonSchemaExamples: [
    {
      id: 0,
      id_account: 0,
      id_investment: 0,
      id_transaction: 0,
      id_user: 0,
      timestamp: '<function datetime.now at 0x7f5740d7b510>',
      type: '',
      value: 0,
    },
  ],
})

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const AuthProviderSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  name: Schema.String.annotate({ description: 'Name to differentiate the authentication type' }),
  type: Schema.String.annotate({
    description: 'Authentication type to use when pushing the webhook',
  }),
}).annotate({ jsonSchemaExamples: [{ id: 0, name: '', type: '' }] })

export type AuthProvider = Schema.Schema.Type<typeof AuthProviderSchema>

export const CategorySchema = Schema.Struct({
  color: Schema.String.annotate({ description: 'Color of the category' }),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the category' }),
  id_logo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the logo' }),
  ),
  id_parent_category: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'ID of the parent category. If this is a parent category, it will be equal to its own ID',
  }),
  id_parent_category_in_menu: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the parent category to be displayed',
  }),
  id_user: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'If not null, this category is specific to a user',
    }),
  ),
  income: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is an income category. If null, this is both an income and an expense category',
    }),
  ),
  name: Schema.String.annotate({ description: 'Name of the category' }),
  name_displayed: Schema.optionalKey(
    Schema.String.annotate({ description: 'Displayed name, with HTML tags' }),
  ),
  refundable: Schema.Boolean.annotate({
    description: 'This category accepts opposite sign of transactions',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      color: '',
      id: 0,
      id_logo: 0,
      id_parent_category: 0,
      id_parent_category_in_menu: 0,
      id_user: 0,
      income: false,
      name: '',
      name_displayed: '',
      refundable: false,
    },
  ],
})

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const CertificateSchema = Schema.Struct({
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.Number.check(Schema.isInt()),
  id_private_key_file: Schema.Number.check(Schema.isInt()),
  id_public_key_file: Schema.Number.check(Schema.isInt()),
  type: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      created: '2021-08-23 10:35:44.254863',
      id: 0,
      id_private_key_file: 0,
      id_public_key_file: 0,
      type: '',
    },
  ],
})

export type Certificate = Schema.Schema.Type<typeof CertificateSchema>

export const ClientSchema = Schema.Struct({
  config: Schema.optionalKey(Schema.String.annotate({ description: 'customizable config' })),
  id: Schema.Number.check(Schema.isInt()),
  id_logo: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  private_key: Schema.optionalKey(Schema.String),
  pro: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Should the client display the company manager page.',
  }),
  public_key: Schema.optionalKey(Schema.String),
  redirect_uris: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  secret: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      id: 0,
      id_logo: 0,
      name: '',
      private_key: '',
      pro: false,
      public_key: '',
      redirect_uris: '',
      secret: '',
    },
  ],
})

export type Client = Schema.Schema.Type<typeof ClientSchema>

export const ConfigLogSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  key: Schema.String,
  new_value: Schema.optionalKey(Schema.String),
  origin: Schema.optionalKey(
    Schema.String.annotate({ description: 'The entity who made the config key modification' }),
  ),
  previous_value: Schema.optionalKey(Schema.String),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('<function datetime.now at 0x7f5740c0d9d8>')))
    .annotate({ description: 'Timestamp of when the configuration key was changed' }),
  type: Schema.String.annotate({ description: 'Action done on the config: add, update or delete' }),
}).annotate({
  jsonSchemaExamples: [
    {
      id: 0,
      new_value: '',
      origin: '',
      previous_value: '',
      timestamp: '<function datetime.now at 0x7f5740c0d9d8>',
      type: '',
    },
  ],
})

export type ConfigLog = Schema.Schema.Type<typeof ConfigLogSchema>

export const ConnectionSchema = Schema.Struct({
  active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'This connection is active and will be automatically synced',
  }),
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('<function datetime.now at 0x7f5740f1ad90>')))
    .annotate({ description: 'Creation date' }),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of connection' }),
  id_connector: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the related connector',
  }),
  id_user: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related user' }),
  ),
  last_push: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last successful push' }),
  ),
  last_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last successful update' }),
  ),
  next_try: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of next synchronization' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      active: true,
      created: '<function datetime.now at 0x7f5740f1ad90>',
      id: 0,
      id_connector: 0,
      id_user: 0,
      last_push: '2021-08-23 10:35:44.203796',
      last_update: '2021-08-23 10:35:44.203510',
      next_try: '2021-08-23 10:35:44.203907',
    },
  ],
})

export type Connection = Schema.Schema.Type<typeof ConnectionSchema>

export const ConnectionLogSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'If fail, contains the error code' }),
  ),
  error_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'If fail, error message received from connector' }),
  ),
  error_uid: Schema.optionalKey(
    Schema.String.annotate({ description: 'MD5 hash of the exception backtrace' }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fields for connection in additionalInformationNeeded state with background option',
    }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the log' }),
  id_connection: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the connection',
  }),
  id_connector: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the connector' }),
  ),
  id_source: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the related connection source',
    }),
  ),
  id_user: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the user' }),
  ),
  login: Schema.optionalKey(Schema.String.annotate({ description: 'bcrypt hash of the login' })),
  nb_accounts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'In case of bank connection, number of accounts',
    }),
  ),
  next_try: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'If fail, the date represents the next try to connect' }),
  ),
  session_folder_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Session folder uid' }),
  ),
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the synchronization has started' }),
  ),
  statut: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Status of user (1 = charged user)',
    }),
  ),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('<function datetime.now at 0x7f5740f766a8>')))
    .annotate({ description: 'Timestamp of log, when the synchronization has finished' }),
  worker: Schema.optionalKey(
    Schema.String.annotate({ description: 'Worker used to do synchronization' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      error: '',
      error_message: '',
      error_uid: '',
      id: 0,
      id_connection: 0,
      id_connector: 0,
      id_source: 0,
      id_user: 0,
      login: '',
      nb_accounts: 0,
      next_try: '2021-08-23 10:35:44.219976',
      session_folder_id: '',
      start: '2021-08-23 10:35:44.221393',
      statut: 0,
      timestamp: '<function datetime.now at 0x7f5740f766a8>',
      worker: '',
    },
  ],
})

export type ConnectionLog = Schema.Schema.Type<typeof ConnectionLogSchema>

export const ConnectionSourceSchema = Schema.Struct({
  access_expire: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date of the access' }),
  ),
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('<function datetime.now at 0x7f5740f46510>')))
    .annotate({ description: 'Creation date of the connection source' }),
  disabled: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'This source is not used to synchronize the connection' }),
  ),
  expire: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Expiration of the connection source. Used to purge the connection in case completion was not finished',
    }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of connection' }),
  id_connection: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the related connection',
  }),
  id_connector_source: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the related connector source',
  }),
  last_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last successful update' }),
  ),
  name: Schema.String.annotate({ description: 'Name of the connection source' }),
  next_try: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of next synchronization' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'If the last update has failed, the state code' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      access_expire: '2021-08-23 10:35:44.235793',
      created: '<function datetime.now at 0x7f5740f46510>',
      disabled: '2021-08-23 10:35:44.235550',
      expire: '2021-08-23 10:35:44.235883',
      id: 0,
      id_connection: 0,
      id_connector_source: 0,
      last_update: '2021-08-23 10:35:44.235451',
      name: '',
      next_try: '2021-08-23 10:35:44.236093',
      state: '',
    },
  ],
})

export type ConnectionSource = Schema.Schema.Type<typeof ConnectionSourceSchema>

export const ConnectorSchema = Schema.Struct({
  auth_mechanism: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authentication mechanism to use' }),
  ),
  beta: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If true, this connector is perhaps unstable :)',
  }),
  charged: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Usage of this connector is charged',
  }),
  code: Schema.optionalKey(Schema.String.annotate({ description: 'Bank code' })),
  color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Main color of the bank or provider' }),
  ),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'This connector is hidden from your users',
  }),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the connector' }),
  months_to_fetch: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'How many months of history to fetch',
    }),
  ),
  name: Schema.String.annotate({ description: 'Name of the bank or provider' }),
  restricted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If true, new connections cannot be added with this connector',
  }),
  siret: Schema.optionalKey(Schema.String.annotate({ description: 'SIRET code for Bill modules' })),
  slug: Schema.optionalKey(Schema.String),
  sync_frequency: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'How many days to wait between syncs' }),
  ),
  uuid: Schema.String.annotate({ description: 'Unique connector identifier' }),
}).annotate({
  jsonSchemaExamples: [
    {
      auth_mechanism: '',
      beta: false,
      charged: true,
      code: '',
      color: '',
      hidden: false,
      id: 0,
      months_to_fetch: 0,
      name: '',
      restricted: false,
      siret: '',
      slug: '',
      sync_frequency: 0,
      uuid: '',
    },
  ],
})

export type Connector = Schema.Schema.Type<typeof ConnectorSchema>

export const ConnectorCategorySchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the bank category' }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('false'))).annotate({
    description: 'Name of the category',
  }),
}).annotate({ jsonSchemaExamples: [{ id: 0, name: false }] })

export type ConnectorCategory = Schema.Schema.Type<typeof ConnectorCategorySchema>

export const ConnectorLogoSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  id_connector: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the connector',
  }),
  id_file: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Id of the Bank/Provider Logo',
  }),
  type: Schema.optionalKey(Schema.String.annotate({ description: "Logo's type" })),
}).annotate({ jsonSchemaExamples: [{ id: 0, id_connector: 0, id_file: 0, type: '' }] })

export type ConnectorLogo = Schema.Schema.Type<typeof ConnectorLogoSchema>

export const ConnectorSourceSchema = Schema.Struct({
  auth_mechanism: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authentication mechanism to use' }),
  ),
  disabled: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'This source is not used to synchronize the connection' }),
  ),
  disabled_capabilities: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma separated list of capabilities disabled on this connector source',
    }),
  ),
  fallback: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the source this fallback is for' }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the connector source' }),
  id_connector: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the connector',
  }),
  id_weboob: Schema.String,
  name: Schema.String.annotate({ description: 'Name of the source' }),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The source priority order for the synchronization',
    }),
  ),
  stability: Schema.optionalKey(Schema.String.annotate({ description: 'last known stability' })),
}).annotate({
  jsonSchemaExamples: [
    {
      auth_mechanism: '',
      disabled: '2021-08-23 10:35:44.205371',
      disabled_capabilities: '',
      fallback: '',
      id: 0,
      id_connector: 0,
      id_weboob: '',
      name: '',
      priority: 0,
    },
  ],
})

export type ConnectorSource = Schema.Schema.Type<typeof ConnectorSourceSchema>

export const ConnectorSourceFieldSchema = Schema.Struct({
  id_connector_source: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the related connector source',
  }),
  label: Schema.String.annotate({ description: 'Label to display to user' }),
  name: Schema.String.annotate({ description: 'Name of the config' }),
  regex: Schema.optionalKey(
    Schema.String.annotate({ description: 'If set, the value must match this regexp' }),
  ),
  required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'If true, config has to be set to use this source',
  }),
  secret: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'If true, value must be hidden on fronts',
  }),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))).annotate({
    description: 'Type of config',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      id_connector_source: 0,
      label: '',
      name: '',
      regex: '',
      required: true,
      secret: true,
      type: 'text',
    },
  ],
})

export type ConnectorSourceField = Schema.Schema.Type<typeof ConnectorSourceFieldSchema>

export const CurrencySchema = Schema.Struct({
  crypto: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'It is a crypto currency or not',
  }),
  datetime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time and date of Market Cap (for cryptos)' }),
  ),
  id: Schema.String.annotate({ description: 'ISO 4217 code used as ID' }),
  marketcap: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Market Capitalization in EUR' }),
  ),
  precision: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({ description: 'Numbers of significant digits' }),
  prefix: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Amount is prefixed or not by the currency',
  }),
  symbol: Schema.String.annotate({ description: 'Symbol representing the currency' }),
}).annotate({
  jsonSchemaExamples: [
    {
      crypto: false,
      datetime: '2021-08-23 10:35:44.274832',
      id: '',
      marketcap: 0,
      precision: 2,
      prefix: false,
      symbol: '',
    },
  ],
})

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const DeviceSchema = Schema.Struct({
  debug: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  id: Schema.Number.check(Schema.isInt()),
  id_token: Schema.Number.check(Schema.isInt()),
  last_update: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('<function datetime.now at 0x7f5740d2bd90>'))),
  notification_token: Schema.String,
  type: Schema.String,
  version: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      debug: false,
      id: 0,
      id_token: 0,
      last_update: '<function datetime.now at 0x7f5740d2bd90>',
      notification_token: '',
      type: '',
      version: '',
    },
  ],
})

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const DocumentSchema = Schema.Struct({
  currency: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Document currency' })),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  duedate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  has_file_on_website: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'Boolean to set if file is available on website' }),
  id: Schema.Number.check(Schema.isInt()),
  id_category: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id_file: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id_subscription: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id_thumbnail: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id_user: Schema.Number.check(Schema.isInt()),
  income: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  issuer: Schema.optionalKey(Schema.String),
  last_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last successful update of the document' }),
  ),
  name: Schema.optionalKey(Schema.String),
  number: Schema.optionalKey(Schema.String),
  readonly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('<function datetime.now at 0x7f5740bab6a8>'))),
  total_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  untaxed_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  vat: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  webid: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      currency: '',
      date: '2021-08-23 10:35:44.287914',
      duedate: '2021-08-23',
      has_file_on_website: true,
      id: 0,
      id_category: 0,
      id_file: 0,
      id_subscription: 0,
      id_thumbnail: 0,
      id_type: 0,
      id_user: 0,
      income: true,
      issuer: '',
      last_update: '2021-08-23 10:35:44.289188',
      name: '',
      number: '',
      readonly: true,
      timestamp: '<function datetime.now at 0x7f5740bab6a8>',
      total_amount: 0,
      untaxed_amount: 0,
      vat: 0,
      webid: '',
    },
  ],
})

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentTypeSchema = Schema.Struct({
  attacheable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  id: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
}).annotate({ jsonSchemaExamples: [{ attacheable: true, id: 0, name: '' }] })

export type DocumentType = Schema.Schema.Type<typeof DocumentTypeSchema>

export const FieldSchema = Schema.Struct({
  auth_mechanisms: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authentication mechanisms this field is used for' }),
  ),
  connector_sources: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sources this field is used for' }),
  ),
  ephemeral: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'This field will not be saved in database',
  }),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the field' }),
  id_connector: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the related connector',
  }),
  label: Schema.String.annotate({ description: 'Label to display to user' }),
  name: Schema.String.annotate({ description: 'Name of the field' }),
  regex: Schema.optionalKey(
    Schema.String.annotate({ description: 'If set, the value must match this regexp' }),
  ),
  required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'If true, field has to be set to synchronize the connection',
  }),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))).annotate({
    description: 'Type of field (text, password, list, hidden)',
  }),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Default value of the field' })),
}).annotate({
  jsonSchemaExamples: [
    {
      auth_mechanisms: '',
      connector_sources: '',
      ephemeral: false,
      id: 0,
      id_connector: 0,
      label: '',
      name: '',
      regex: '',
      required: true,
      type: 'text',
      value: '',
    },
  ],
})

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const FileSchema = Schema.Struct({
  content_type: Schema.String,
  file_size: Schema.Number.check(Schema.isInt()),
  filename: Schema.String,
  id: Schema.Number.check(Schema.isInt()),
}).annotate({ jsonSchemaExamples: [{ content_type: '', file_size: 0, filename: '', id: 0 }] })

export type File = Schema.Schema.Type<typeof FileSchema>

export const GroupSchema = Schema.Struct({
  color: Schema.optionalKey(Schema.String),
  conf: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  id: Schema.Number.check(Schema.isInt()),
  id_logo: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id_parent_group: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    { color: '', conf: '', email: '', id: 0, id_logo: 0, id_parent_group: 0, name: '', url: '' },
  ],
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const HashTableSchema = Schema.Struct({
  display: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  income: Schema.Boolean,
  nature: Schema.String,
  wording: Schema.String,
}).annotate({ jsonSchemaExamples: [{ display: true, income: false, nature: '', wording: '' }] })

export type HashTable = Schema.Schema.Type<typeof HashTableSchema>

export const IdentityInfoSchema = Schema.Struct({
  external_ref: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label associated with the beneficiary account' }),
  ),
  id: Schema.Number.check(Schema.isInt()),
  id_user: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of a related user' }),
  ),
  identification: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identification number' }),
  ),
  issuer: Schema.optionalKey(
    Schema.String.annotate({ description: 'issuer of the identification' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Kind of the entity' })),
  scheme_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identification number type' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      external_ref: '',
      id: 0,
      id_user: 0,
      identification: '',
      issuer: '',
      kind: '',
      scheme_name: '',
    },
  ],
})

export type IdentityInfo = Schema.Schema.Type<typeof IdentityInfoSchema>

export const InvestmentSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Investment code' }),
  code_type: Schema.optionalKey(Schema.String.annotate({ description: 'Code type (ISIN of AMF)' })),
  deleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'If set, this investment has been removed from the website' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the investment' }),
  ),
  diff: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Capital gain' }),
  diff_percent: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Capital gain in percent (between 0 and 1)' }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the investment' }),
  id_account: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the related account',
  }),
  id_security: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related security' }),
  ),
  label: Schema.String.annotate({ description: 'Label of the investment' }),
  last_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last update of the investment' }),
  ),
  original_currency: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Original currency' }),
  ),
  original_diff: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Capital gain in the original currency' }),
  ),
  original_unitprice: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Current unit value in the original currency' }),
  ),
  original_unitvalue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Average buy price in the original currency' }),
  ),
  original_valuation: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Valuation in original currency' }),
  ),
  portfolio_share: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Percent of the portfolio' }),
  ),
  prev_diff: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Capital gain from previous value' }),
  ),
  prev_vdate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Value date of the previous value (prev_diff)' }),
  ),
  quantity: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Quantity' }),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source of the ISIN code (website, notFound)' }),
  ),
  unitprice: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Average buy price' }),
  unitvalue: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Current unit value' }),
  valuation: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Current valuation' }),
  vdate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Value date' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      code: '',
      code_type: '',
      deleted: '2021-08-23 10:35:44.377160',
      description: '',
      diff: 0,
      diff_percent: 0,
      id: 0,
      id_account: 0,
      id_security: 0,
      label: '',
      last_update: '2021-08-23 10:35:44.377092',
      original_currency: '',
      original_diff: 0,
      original_unitprice: 0,
      original_unitvalue: 0,
      original_valuation: 0,
      portfolio_share: 0,
      prev_diff: 0,
      prev_vdate: '2021-08-23',
      quantity: 0,
      source: '',
      unitprice: 0,
      unitvalue: 0,
      valuation: 0,
      vdate: '2021-08-23',
    },
  ],
})

export type Investment = Schema.Schema.Type<typeof InvestmentSchema>

export const InvestmentValueSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the value' }),
  id_investment: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the related investment',
  }),
  original_currency: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Original currency' }),
  ),
  original_unitvalue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Value on this date, in the original currency' }),
  ),
  unitvalue: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Value on this date' }),
  vdate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Date of this value' }),
}).annotate({
  jsonSchemaExamples: [
    {
      id: 0,
      id_investment: 0,
      original_currency: '',
      original_unitvalue: 0,
      unitvalue: 0,
      vdate: '2021-08-23',
    },
  ],
})

export type InvestmentValue = Schema.Schema.Type<typeof InvestmentValueSchema>

export const KeywordSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  id_category: Schema.Number.check(Schema.isInt()),
  income: Schema.Boolean,
  keyword: Schema.String,
  priority: Schema.Number.check(Schema.isInt()),
}).annotate({
  jsonSchemaExamples: [{ id: 0, id_category: 0, income: false, keyword: '', priority: 0 }],
})

export type Keyword = Schema.Schema.Type<typeof KeywordSchema>

export const LockedUserSchema = Schema.Struct({
  id_user: Schema.Number.check(Schema.isInt()),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('<function datetime.now at 0x7f5740d00c80>'))),
  worker: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    { id_user: 0, timestamp: '<function datetime.now at 0x7f5740d00c80>', worker: '' },
  ],
})

export type LockedUser = Schema.Schema.Type<typeof LockedUserSchema>

export const MarketOrderSchema = Schema.Struct({
  amount: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Total amount of the market order' }),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ISIN code of the investment associated with the market order',
    }),
  ),
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Insertion date of the market order in bi_market_order' }),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Creation date of the market order' }),
  ),
  deleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'If set, this market order has been removed from the website' }),
  ),
  execution_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Execution date of the market order' }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the market order' }),
  id_account: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the related account',
  }),
  label: Schema.String.annotate({
    description: 'Label of the investment associated with the market order',
  }),
  last_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last update of the market order' }),
  ),
  ordervalue: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'Limit value or trigger value, only relevant if the order type is LIMIT or TRIGGER',
    }),
  payment_method: Schema.optionalKey(
    Schema.String.annotate({
      description: "Payment method for the market order (usually 'SRD' or 'Comptant')",
    }),
  ),
  quantity: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Quantity of stock shares in the market order' }),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'Current state of the market order' }),
  ),
  stock_market: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stock market on which the order was executed' }),
  ),
  unitprice: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Value of the stock at the moment of the market order' }),
  unitvalue: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Current value of the stock associated with the market order' }),
  validity_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Validity date of the market order' }),
  ),
  webid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Weboob ID of the market order' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      amount: 0,
      code: '',
      created: '2021-08-23 10:35:44.372113',
      date: '2021-08-23',
      deleted: '2021-08-23 10:35:44.372183',
      execution_date: '2021-08-23',
      id: 0,
      id_account: 0,
      label: '',
      last_update: '2021-08-23 10:35:44.372022',
      ordervalue: 0,
      payment_method: '',
      quantity: 0,
      state: '',
      stock_market: '',
      unitprice: 0,
      unitvalue: 0,
      validity_date: '2021-08-23',
      webid: '',
    },
  ],
})

export type MarketOrder = Schema.Schema.Type<typeof MarketOrderSchema>

export const OidcWhitelistSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  redirect_uri: Schema.String.annotate({ description: 'authorized redirect uri' }),
}).annotate({ jsonSchemaExamples: [{ id: 0, redirect_uri: '' }] })

export type OidcWhitelist = Schema.Schema.Type<typeof OidcWhitelistSchema>

export const PaymentSchema = Schema.Struct({
  client_redirect_uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to redirecting to client' }),
  ),
  error_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'In case of error, the error code' }),
  ),
  error_description: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
  id: Schema.Number.check(Schema.isInt()),
  register_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of payment registration' }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State of the payment' })),
  validate_uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to validate payment' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      client_redirect_uri: '',
      error_code: '',
      error_description: '',
      id: 0,
      register_date: '2021-08-23 10:35:44.188272',
      state: '',
      validate_uri: '',
    },
  ],
})

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const PaymentAccountSchema = Schema.Struct({
  disabled_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date at which the entry was disabled' }),
  ),
  id: Schema.Number.check(Schema.isInt()),
  id_account: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of a related account' }),
  ),
  identification: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account identification number' }),
  ),
  issuer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Issuer or bic associated with the account' }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label associated with the beneficiary account' }),
  ),
  scheme_name: Schema.optionalKey(Schema.String.annotate({ description: 'Account number type' })),
}).annotate({
  jsonSchemaExamples: [
    {
      disabled_date: '2021-08-23 10:35:44.173688',
      id: 0,
      id_account: 0,
      identification: '',
      issuer: '',
      label: '',
      scheme_name: '',
    },
  ],
})

export type PaymentAccount = Schema.Schema.Type<typeof PaymentAccountSchema>

export const PaymentLogSchema = Schema.Struct({
  error_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'In case of error, the error code' }),
  ),
  error_description: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
  id: Schema.Number.check(Schema.isInt()),
  id_file: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related payment file' }),
  ),
  id_payment: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related payment' }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State of the payment' })),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('<function datetime.now at 0x7f5740047f28>')))
    .annotate({ description: 'Timestamp of the log' }),
}).annotate({
  jsonSchemaExamples: [
    {
      error_code: '',
      error_description: '',
      id: 0,
      id_file: 0,
      id_payment: 0,
      state: '',
      timestamp: '<function datetime.now at 0x7f5740047f28>',
    },
  ],
})

export type PaymentLog = Schema.Schema.Type<typeof PaymentLogSchema>

export const PocketSchema = Schema.Struct({
  availability_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Availability date of the pocket' }),
  ),
  condition: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('inconnu'))).annotate({
    description: 'Withdrawal condition of the pocket',
  }),
  deleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'If set, this pocket has been removed from the website' }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the pocket' }),
  id_account: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the related account',
  }),
  id_investment: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the related investment',
  }),
  label: Schema.optionalKey(Schema.String.annotate({ description: 'Label of the pocket' })),
  last_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last update of the pocket' }),
  ),
  quantity: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Quantity of stocks' }),
  value: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Value of the pocket' }),
}).annotate({
  jsonSchemaExamples: [
    {
      availability_date: '2021-08-23',
      condition: 'inconnu',
      deleted: '2021-08-23 10:35:44.318086',
      id: 0,
      id_account: 0,
      id_investment: 0,
      label: '',
      last_update: '2021-08-23 10:35:44.318015',
      quantity: 0,
      value: 0,
    },
  ],
})

export type Pocket = Schema.Schema.Type<typeof PocketSchema>

export const ProfileSchema = Schema.Struct({
  admin: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  conf: Schema.optionalKey(Schema.String),
  email: Schema.String,
  id: Schema.Number.check(Schema.isInt()),
  id_user: Schema.Number.check(Schema.isInt()),
  lang: Schema.optionalKey(Schema.String),
  role: Schema.Literals(['admin', 'ser']).pipe(Schema.withDecodingDefault(Effect.succeed('admin'))),
  statut: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
}).annotate({
  jsonSchemaExamples: [
    { admin: false, conf: '', id: 0, id_user: 0, lang: '', role: 'admin', statut: 0 },
  ],
})

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const Psd2RegistrationSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  id_connector_source: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the connector source' }),
  ),
  status: Schema.String.annotate({ description: 'Current status: created/updated/error' }),
}).annotate({ jsonSchemaExamples: [{ id: 0, id_connector_source: 0, status: '' }] })

export type Psd2Registration = Schema.Schema.Type<typeof Psd2RegistrationSchema>

export const Psd2RegistrationLogSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When this row was created' }),
  error_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'If fail, error message received from connector' }),
  ),
  id: Schema.Number.check(Schema.isInt()),
  id_psd2registration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the psd2 registration' }),
  ),
  type: Schema.String.annotate({ description: 'Action done: create, update, delete' }),
}).annotate({
  description:
    'Keep traces of PSD2 registration calls.\n    The table is used by the plugin `psd2registration` to know:\n     - whether it must call `update` or `create` routes on the PSD2 APIs when the config is updated\n     - the list of PSD2 API to create (needed when a new connector is added)\n     - the list of broken connectors',
  jsonSchemaExamples: [
    {
      created_at: '2021-08-23 10:35:44.620718',
      error_message: '',
      id: 0,
      id_psd2registration: 0,
      type: '',
    },
  ],
})

export type Psd2RegistrationLog = Schema.Schema.Type<typeof Psd2RegistrationLogSchema>

export const RecipientSchema = Schema.Struct({
  add_verified: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Was the recipient adding authorized' }),
  ),
  bank_name: Schema.optionalKey(Schema.String.annotate({ description: 'Bank of the recipient' })),
  category: Schema.String.annotate({ description: 'Category in which the recipient is' }),
  currency: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Currency of the object' }),
  ),
  deleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The recipient isn't found anymore on the bank" }),
  ),
  enabled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'It will be possible to do transfers to this recipient at this date',
    }),
  ),
  error: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
  expire: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fields for recipient with additionalInformationNeeded state',
    }),
  ),
  iban: Schema.optionalKey(Schema.String.annotate({ description: 'IBAN of the recipient' })),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the recipient' }),
  id_account: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the related account',
  }),
  id_target_account: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the target account, in case of internal recipient',
    }),
  ),
  label: Schema.String.annotate({ description: 'Label of the recipient' }),
  last_update: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last time we have fetched this recipient' }),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State of recipient' })),
  time_scraped: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "First time we've seen this recipient" }),
  ),
  webid: Schema.optionalKey(Schema.String.annotate({ description: 'Webid of the recipient' })),
}).annotate({
  jsonSchemaExamples: [
    {
      add_verified: false,
      bank_name: '',
      category: '',
      currency: '',
      deleted: '2021-08-23 10:35:44.378670',
      enabled_at: '2021-08-23 10:35:44.378801',
      error: '',
      expire: '2021-08-23 10:35:44.378737',
      iban: '',
      id: 0,
      id_account: 0,
      id_target_account: 0,
      label: '',
      last_update: '2021-08-23 10:35:44.378535',
      state: '',
      time_scraped: '2021-08-23 10:35:44.378602',
      webid: '',
    },
  ],
})

export type Recipient = Schema.Schema.Type<typeof RecipientSchema>

export const RecipientLogSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message during recipient addition, if any' }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fields for recipient in additionalInformationNeeded state with background option',
    }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the transfer log entry' }),
  id_file: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related file' }),
  ),
  id_recipient: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related recipient' }),
  ),
  request_data: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Data stored related to user who has requested the recipient addition',
    }),
  ),
  step: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Step of recipient addition, (add_recipient, asking_field, recipient addition validated, creation, storing_files)',
    }),
  ),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('<function datetime.now at 0x7f5740ef61e0>')))
    .annotate({ description: 'Timestamp of the log' }),
}).annotate({
  jsonSchemaExamples: [
    {
      error: '',
      id: 0,
      id_file: 0,
      id_recipient: 0,
      request_data: '',
      step: '',
      timestamp: '<function datetime.now at 0x7f5740ef61e0>',
    },
  ],
})

export type RecipientLog = Schema.Schema.Type<typeof RecipientLogSchema>

export const SecuritySchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ description: 'ISIN code of the security' })),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the security' }),
  id_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the security type' }),
  ),
  last_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last update of the security' }),
  ),
  name: Schema.String.annotate({ description: 'Name of the security' }),
}).annotate({
  jsonSchemaExamples: [
    { code: '', id: 0, id_type: 0, last_update: '2021-08-23 10:35:44.162155', name: '' },
  ],
})

export type Security = Schema.Schema.Type<typeof SecuritySchema>

export const SubscriptionSchema = Schema.Struct({
  deleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'This subscription is not found on the website anymore' }),
  ),
  disabled: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'This subscription has been deleted by user and will not be synchronized anymore',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'If the last update has failed, the error code' }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of subscription' }),
  id_connection: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of related connection' }),
  ),
  id_source: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the related connection source',
    }),
  ),
  id_user: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of related user' }),
  ),
  label: Schema.String.annotate({ description: 'Label of the subscription' }),
  last_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last successful update of the subscription' }),
  ),
  number: Schema.String.annotate({ description: "Subscription's number" }),
  renewdate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Next renew date, if any' }),
  ),
  subscriber: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the subscriber' })),
  validity: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The subscription is valid until this date, if any' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      deleted: '2021-08-23 10:35:44.400732',
      disabled: '2021-08-23 10:35:44.400809',
      error: '',
      id: 0,
      id_connection: 0,
      id_source: 0,
      id_user: 0,
      label: '',
      last_update: '2021-08-23 10:35:44.400663',
      number: '',
      renewdate: '2021-08-23',
      subscriber: '',
      validity: '2021-08-23',
    },
  ],
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionLogSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'If fail, contains the error code' }),
  ),
  error_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'If fail, error message received from provider' }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the log' }),
  id_connection_log: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the related connection log',
    }),
  ),
  id_source: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the related connection source',
    }),
  ),
  id_subscription: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the related subscription',
  }),
  nb_docs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of docs on the subscription',
    }),
  ),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('<function datetime.now at 0x7f5740bab400>')))
    .annotate({ description: 'Timestamp of log' }),
}).annotate({
  jsonSchemaExamples: [
    {
      error: '',
      error_message: '',
      id: 0,
      id_connection_log: 0,
      id_source: 0,
      id_subscription: 0,
      nb_docs: 0,
      timestamp: '<function datetime.now at 0x7f5740bab400>',
    },
  ],
})

export type SubscriptionLog = Schema.Schema.Type<typeof SubscriptionLogSchema>

export const TermsOfServiceSchema = Schema.Struct({
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.Number.check(Schema.isInt()),
  version: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      created: '2021-08-23 10:35:44.452486',
      deleted: '2021-08-23 10:35:44.452561',
      id: 0,
      version: '',
    },
  ],
})

export type TermsOfService = Schema.Schema.Type<typeof TermsOfServiceSchema>

export const TransactionSchema = Schema.Struct({
  active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'If false, PFM services will ignore this transaction',
  }),
  application_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Date considered by PFM services. It is used to change the month of a transaction, for example.',
    }),
  ),
  bdate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date used by the bank for the transaction' }),
  ),
  bdatetime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Datetime used by the bank' }),
  ),
  card: Schema.optionalKey(
    Schema.String.annotate({ description: 'Card number associated to the transaction' }),
  ),
  coming: Schema.Boolean.annotate({
    description: "If true, this transaction hasn't been yet debited",
  }),
  comment: Schema.optionalKey(Schema.String.annotate({ description: 'User comment' })),
  commission: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Commission taken on the transaction' }),
  ),
  commission_currency: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Commission currency' }),
  ),
  counterparty: Schema.optionalKey(Schema.String.annotate({ description: 'Counterparty' })),
  country: Schema.optionalKey(Schema.String.annotate({ description: 'Original country' })),
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Debit date' }),
  date_scraped: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date when the transaction has been seen' }),
  datetime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Datetime of the debit of the transaction' }),
  ),
  deleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'If set, this transaction has been removed from the bank' }),
  ),
  gross_value: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Gross value of the transaction' }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the transaction' }),
  id_account: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the related account',
  }),
  id_category: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related category' }),
  ),
  id_cluster: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'If the transaction is part of a cluster',
    }),
  ),
  last_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last update of the transaction' }),
  ),
  nature: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('inconnu'))).annotate({
    description: 'Type of transaction',
  }),
  original_currency: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Original currency' }),
  ),
  original_gross_value: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Gross value in the original currency' }),
  ),
  original_value: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Value in the original currency' }),
  ),
  original_wording: Schema.String.annotate({ description: 'Full label of the transaction' }),
  rdate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Realization of the transaction' }),
  rdatetime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Datetime of the realization of the transaction' }),
  ),
  simplified_wording: Schema.String.annotate({
    description: 'Simplified label of the transaction',
  }),
  state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('new'))).annotate({
    description: 'Internal state of the transaction',
  }),
  stemmed_wording: Schema.String.annotate({ description: 'Do not use it' }),
  value: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Value of the transaction' }),
  ),
  vdate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Value date of the transaction' }),
  ),
  vdatetime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Datetime of the Value of the transaction' }),
  ),
  webid: Schema.optionalKey(Schema.String.annotate({ description: 'Webid of the transaction' })),
  wording: Schema.optionalKey(Schema.String.annotate({ description: 'Label set by the user' })),
}).annotate({
  jsonSchemaExamples: [
    {
      active: true,
      application_date: '2021-08-23',
      bdate: '2021-08-23',
      bdatetime: '2021-08-23 10:35:44.313780',
      card: '',
      coming: false,
      comment: '',
      commission: 0,
      commission_currency: '',
      counterparty: '',
      country: '',
      date: '2021-08-23',
      date_scraped: '2021-08-23 10:35:44.312472',
      datetime: '2021-08-23 10:35:44.311470',
      deleted: '2021-08-23 10:35:44.314252',
      gross_value: 0,
      id: 0,
      id_account: 0,
      id_category: 0,
      id_cluster: 0,
      last_update: '2021-08-23 10:35:44.314171',
      nature: 'inconnu',
      original_currency: '',
      original_gross_value: 0,
      original_value: 0,
      rdate: '2021-08-23',
      rdatetime: '2021-08-23 10:35:44.312932',
      state: 'new',
      value: 0,
      vdate: '2021-08-23',
      vdatetime: '2021-08-23 10:35:44.313366',
      webid: '',
      wording: '',
    },
  ],
})

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const TransactionInformationSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of this transaction information',
  }),
  id_transaction: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the related transaction',
  }),
  key: Schema.String.annotate({ description: 'Key of the transaction information' }),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value of the transaction information' }),
  ),
}).annotate({ jsonSchemaExamples: [{ id: 0, id_transaction: 0, key: '', value: '' }] })

export type TransactionInformation = Schema.Schema.Type<typeof TransactionInformationSchema>

export const TransactionsClusterSchema = Schema.Struct({
  created_by: Schema.optionalKey(Schema.String),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  id: Schema.Number.check(Schema.isInt()),
  id_account: Schema.Number.check(Schema.isInt()),
  id_category: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  mean_amount: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  median_increment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  next_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  wording: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      created_by: '',
      enabled: true,
      id: 0,
      id_account: 0,
      id_category: 0,
      mean_amount: 0,
      median_increment: 0,
      next_date: '2021-08-23',
      wording: '',
    },
  ],
})

export type TransactionsCluster = Schema.Schema.Type<typeof TransactionsClusterSchema>

export const TransferSchema = Schema.Struct({
  account_balance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Balance of the account just before the transfer' }),
  ),
  account_iban: Schema.optionalKey(
    Schema.String.annotate({ description: 'IBAN of the debited account' }),
  ),
  amount: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Amount of the transfer' }),
  beneficiary_label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Label of the beneficiary (needed for transfer to other beneficiary type than 'recipient')",
    }),
  ),
  beneficiary_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Beneficiary bank identifier value like recipient webid, iban: EX6713281847025300290000062 or phone_number: 06XXXXXX',
    }),
  ),
  beneficiary_type: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('recipient')),
  ).annotate({
    description:
      "Type of beneficiary number, for example: 'recipient' (in bank recipient list), 'iban' or 'phone_number'",
  }),
  currency: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Currency of the object' }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message during transfer, if any' }),
  ),
  exec_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Date when the transfer will be operated by the bank' }),
  fees: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Fees taken by the bank' }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of transfer' }),
  id_account: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the debited account' }),
  ),
  id_recipient: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the recipient' }),
  ),
  id_transaction: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'If found, ID of the related transaction',
    }),
  ),
  id_user: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related user' }),
  ),
  label: Schema.optionalKey(Schema.String.annotate({ description: 'Label of the transfer' })),
  recipient_iban: Schema.optionalKey(
    Schema.String.annotate({ description: 'IBAN of the recipient in bank recipient list' }),
  ),
  register_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date when the transfer has been registered' }),
  state: Schema.String.annotate({
    description:
      'State of the transfer (created, scheduled, validating, pending, coming, done, canceled, transactionNotFound, deleted, error, bug)',
  }),
  validate_mechanism: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Authentication method used to validate transfer (credentials or webauth)',
    }),
  ),
  webid: Schema.optionalKey(Schema.String.annotate({ description: 'WebID of the transfer' })),
}).annotate({
  description: 'This is a representation of a transfer.',
  jsonSchemaExamples: [
    {
      account_balance: 0,
      account_iban: '',
      amount: 0,
      beneficiary_label: '',
      beneficiary_number: '',
      beneficiary_type: 'recipient',
      currency: '',
      error: '',
      exec_date: '2021-08-23',
      fees: 0,
      id: 0,
      id_account: 0,
      id_recipient: 0,
      id_transaction: 0,
      id_user: 0,
      label: '',
      recipient_iban: '',
      register_date: '2021-08-23 10:35:44.320560',
      state: '',
      validate_mechanism: '',
      webid: '',
    },
  ],
})

export type Transfer = Schema.Schema.Type<typeof TransferSchema>

export const TransferLogSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message during transfer, if any' }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fields for transfer in additionalInformationNeeded state with background option',
    }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the transfer log entry' }),
  id_file: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related file' }),
  ),
  id_transfer: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the related transfer' }),
  ),
  request_data: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Data stored related to user who has requested the transfer',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'State of the transfer (created, scheduled, validating, pending, done, canceled, error, bug)',
    }),
  ),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('<function datetime.now at 0x7f5740ef6510>')))
    .annotate({ description: 'Timestamp of the log' }),
}).annotate({
  jsonSchemaExamples: [
    {
      error: '',
      id: 0,
      id_file: 0,
      id_transfer: 0,
      request_data: '',
      state: '',
      timestamp: '<function datetime.now at 0x7f5740ef6510>',
    },
  ],
})

export type TransferLog = Schema.Schema.Type<typeof TransferLogSchema>

export const UserSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  platform: Schema.Literals([
    'web',
    'iPad',
    'iPhone',
    'Android',
    'CAstore',
    'requestAccess',
    'sharedAccess',
    'singleAccess',
    'transfer',
    'refresh_token',
  ]),
  signin: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('<function datetime.now at 0x7f5740c71620>'))),
}).annotate({
  jsonSchemaExamples: [
    { id: 0, platform: '', signin: '<function datetime.now at 0x7f5740c71620>' },
  ],
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserAlertSchema = Schema.Struct({
  apply: Schema.optionalKey(Schema.String),
  balance_max: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(10000))),
  balance_min1: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(500))),
  balance_min2: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  date_range: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  expense_max: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(500))),
  id: Schema.Number.check(Schema.isInt()),
  income_max: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(500))),
  resume_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  resume_frequency: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(7)),
  ),
  transaction_types: Schema.optionalKey(Schema.String),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('transactions'))),
  value_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('flat'))),
}).annotate({
  description:
    '/!\\ Careful we use default value from database if present\n\n    For more information see AlertsPlugin.init',
  jsonSchemaExamples: [
    {
      apply: '',
      balance_max: 10000,
      balance_min1: 500,
      balance_min2: 0,
      date_range: 0,
      enabled: true,
      expense_max: 500,
      id: 0,
      income_max: 500,
      resume_enabled: true,
      resume_frequency: 7,
      transaction_types: '',
      type: 'transactions',
      value_type: 'flat',
    },
  ],
})

export type UserAlert = Schema.Schema.Type<typeof UserAlertSchema>

export const WebhookSchema = Schema.Struct({
  add_to_data: Schema.optionalKey(
    Schema.String.annotate({ description: 'json value to describe data to add' }),
  ),
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date of the webhook creation' }),
  deleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of the webhook deletion' }),
  ),
  flush_fail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'json value to store last related webhook data flushing fail',
    }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the webhook' }),
  id_auth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the authentication process',
    }),
  ),
  id_event: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the webhook event' }),
  ),
  id_service: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the service' }),
  ),
  id_user: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the emitter user' }),
  ),
  updated: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date of the webhook last update' }),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'URL of the webhook' })),
}).annotate({
  jsonSchemaExamples: [
    {
      created: '2021-08-23 10:35:44.609103',
      deleted: '2021-08-23 10:35:44.609425',
      id: 0,
      id_auth: 0,
      id_event: 0,
      id_service: 0,
      id_user: 0,
      updated: '2021-08-23 10:35:44.609274',
      url: '',
    },
  ],
})

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const WebhookDataSchema = Schema.Struct({
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the hook data was generated' }),
  data: Schema.optionalKey(Schema.String.annotate({ description: 'Data emitted' })),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the webhook data' }),
  id_resource: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'a changing ID used to filter webhookdata depending on the event triggered',
    }),
  ),
  id_service: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the recipient service' }),
  ),
  id_user: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the emitter user' }),
  ),
  id_webhook: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the webhook' }),
  ),
  mimetype: Schema.optionalKey(Schema.String.annotate({ description: 'Mimetype of the data' })),
  success: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the hook has been successfully called' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      created: '2021-08-23 10:35:44.613621',
      id: 0,
      id_resource: 0,
      id_service: 0,
      id_user: 0,
      id_webhook: 0,
      mimetype: '',
      success: '2021-08-23 10:35:44.613701',
    },
  ],
})

export type WebhookData = Schema.Schema.Type<typeof WebhookDataSchema>

export const WebhookLogSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the log' }),
  id_service: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the service' }),
  ),
  id_user: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the user' }),
  ),
  id_webhook_data: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the webhook data' }),
  ),
  next_try: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'If the log is an error, do not retry to push before this timestamp',
    }),
  ),
  response_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Return code of the reply to the hook',
    }),
  ),
  response_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of the reply to the hook' }),
  ),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the hook was sent' }),
}).annotate({
  jsonSchemaExamples: [
    {
      id: 0,
      id_service: 0,
      id_user: 0,
      id_webhook_data: 0,
      next_try: '2021-08-23 10:35:44.614914',
      response_code: 0,
      response_date: '2021-08-23 10:35:44.614448',
      timestamp: '2021-08-23 10:35:44.614374',
    },
  ],
})

export type WebhookLog = Schema.Schema.Type<typeof WebhookLogSchema>

export const PostConnectionsIdConnectionSourcesIdSourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: Schema.Struct({
        disabled: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'to enable or disable connector source' }),
        ),
        synchronize: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: "whether to force a synchronization on the source if it's not disabled",
          }),
        ),
      }),
    },
  },
}
export const PostWebhooksIdWebhookRequestBody = {
  content: {
    'multipart/form-data': {
      schema: Schema.Struct({
        deleted: Schema.optionalKey(
          Schema.String.annotate({
            description: "a date to delete the webhook or 'null' to enable it",
          }),
        ),
        event: Schema.optionalKey(Schema.String.annotate({ description: 'The webhook event' })),
        id_auth: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The webhook authentication process to use',
          }),
        ),
        id_service: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The service ID to associate with the webhook',
          }),
        ),
        id_user: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The user ID to associate with the webhook',
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ description: 'The webhook callback url' }),
        ),
      }),
    },
  },
}
export const PutConnectionsIdConnectionSourcesIdSourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: Schema.Struct({
        disabled: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'to enable or disable connector source' }),
        ),
        force: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: "whether to force the synchronization on the source if it's in error",
          }),
        ),
        synchronize: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: "whether to force a synchronization on the source if it's not disabled",
          }),
        ),
      }),
    },
  },
}

export const getAccountTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      accounttypes: Schema.Array(AccountTypeSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getAccountTypesIdAccountTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_account_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(AccountTypeSchema),
})

export const postAdminJwtHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      duration: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({
            description:
              "number of minute before the token expiration (0 for token that won't expire unless the client application is deleted) (default: 1)",
          }),
      ),
      scope: Schema.optionalKey(
        Schema.String.annotate({ description: 'scope requested for the token (default: config)' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)]).check(
      Schema.makeFilter((input) => ['jwt_token', 'payload'].every((key) => key in input)),
    ),
  ),
})

export const postAuthInitHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the client' })),
      client_secret: Schema.optionalKey(
        Schema.String.annotate({ description: 'secret of the client' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      auth_token: Schema.String.annotate({
        description: 'new token created for the new anonymous user',
      }),
      expires_in: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'duration in seconds of the token validity',
        }),
      ),
      type: Schema.String.annotate({ description: 'type of the token' }),
    }),
  ),
})

export const postAuthJwtHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String.annotate({ description: 'id of the client' })),
      client_secret: Schema.optionalKey(
        Schema.String.annotate({ description: 'secret for the client' }),
      ),
      expire: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'if set to True, the token will expire n minutes after its creation, n being the value of configuration key auth.default_token_expire (default: True)',
          }),
      ),
      id_user: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({
            description:
              'user for whom the token has to be generated. If not supplied, a user will be created',
          }),
      ),
      scope: Schema.optionalKey(
        Schema.String.annotate({ description: 'scope requested for the token' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      jwt_token: Schema.String.annotate({ description: 'the jwt token' }),
      payload: Schema.Struct({}).annotate({
        description: 'the payload contained in the jwt token',
      }),
    }),
  ),
})

export const postAuthRenewHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.String.annotate({ description: 'ID of the client' }),
      client_secret: Schema.String.annotate({ description: 'secret of the client' }),
      grant_type: Schema.optionalKey(
        Schema.String.annotate({ description: 'default is "client_credentials"' }),
      ),
      id_user: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ description: 'id of the user to generate a token for' }),
      revoke_previous: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'if true, all other permanent tokens for the user will be deleted',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token: Schema.String.annotate({
        description: 'the access token transformed from the temporary one',
      }),
      token_type: Schema.String.annotate({ description: 'the access token type' }),
    }),
  ),
})

export const postAuthTokenHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      application: Schema.String.annotate({ description: 'application name' }),
      grant_type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'password when requesting a user token and client_credentials for a payment manage token (default: password)',
        }),
      ),
      password: Schema.String.annotate({ description: 'password' }),
      scope: Schema.optionalKey(
        Schema.String.annotate({ description: 'scope requested for the token' }),
      ),
      username: Schema.String.annotate({ description: 'username' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      expires_in: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'duration in seconds of the token validity',
        }),
      ),
      scope: Schema.String.annotate({ description: 'the token scope' }),
      token: Schema.String.annotate({ description: 'the requested token' }),
    }),
  ),
})

export const deleteAuthTokenHandler = defineHandler({})

export const postAuthTokenAccessHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.String.annotate({ description: 'ID of the client' }),
      client_secret: Schema.String.annotate({ description: 'secret of the client' }),
      code: Schema.String.annotate({ description: "user's temporary code" }),
      grant_type: Schema.optionalKey(
        Schema.String.annotate({ description: 'default is "authorization_code"' }),
      ),
      redirect_uri: Schema.optionalKey(
        Schema.String.annotate({ description: 'redirect uri used by user' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token: Schema.String.annotate({
        description: 'the access token transformed from the temporary one',
      }),
      token_type: Schema.String.annotate({ description: 'the access token type' }),
    }),
  ),
})

export const getAuthTokenCodeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      access: Schema.String.annotate({
        description: 'the reusability of a token (standard or single use)',
      }),
      code: Schema.String.annotate({ description: 'the temporary token' }),
      expires_in: Schema.Number.check(Schema.isInt()).annotate({
        description: 'duration in seconds of the token validity',
      }),
      type: Schema.Struct({}).annotate({ description: 'the token type' }),
    }),
  ),
})

export const getBanksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      banks: Schema.Array(ConnectorSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const postBanksCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'name of the category to be created' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectorCategorySchema),
})

export const postBanksCategoriesIdCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_category: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'new name for the supplied category' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectorCategorySchema),
})

export const deleteBanksCategoriesIdCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_category: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectorCategorySchema),
})

export const getBanksIdBankHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_bank: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectorSchema),
})

export const getBanksIdConnectorConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      method: Schema.optionalKey(Schema.String),
      n: Schema.optionalKey(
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
      type: Schema.optionalKey(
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
      occurences: Schema.optionalKey(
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
      source: Schema.optionalKey(Schema.String),
      minutes_without_sync: Schema.optionalKey(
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
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connections: Schema.Array(ConnectionSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getBanksIdConnectorLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectorlogos: Schema.Array(ConnectorLogoSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getBanksIdConnectorLogosMainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectorlogos: Schema.Array(ConnectorLogoSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getBanksIdConnectorLogosThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectorlogos: Schema.Array(ConnectorLogoSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getBanksIdConnectorSourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      sources: Schema.Array(ConnectorSourceSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getBanksIdConnectorSourcesIdConnectorSourceFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_connector_source: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_fields: Schema.Array(ConnectorSourceFieldSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getBanksIdConnectorSourcesIdSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_source: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectorSourceSchema),
})

export const getCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      categories: Schema.Array(CategorySchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const postCategoriesKeywordsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(KeywordSchema),
})

export const deleteCategoriesKeywordsIdKeywordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_keyword: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(KeywordSchema),
})

export const postCategorizeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String.annotate({ description: 'type of the transaction (default: unknown)' }),
      value: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ description: 'value of the transaction' }),
      wording: Schema.String.annotate({ description: 'label of the transaction' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)]).check(
      Schema.makeFilter((input) =>
        ['failed', 'total', 'transactions'].every((key) => key in input),
      ),
    ),
  ),
})

export const getCertificateTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(CertificateSchema),
})

export const getClientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      clients: Schema.Array(ClientSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const postClientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      config: Schema.optionalKey(
        Schema.String.annotate({ description: 'custom config about the client' }),
      ),
      generate_keys: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'if True, generate a rsa pair of keys so the client can be used to generate jwt user tokens (default: False)',
          }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'name of client' })),
      redirect_uris: Schema.optionalKey(
        Schema.String.annotate({ description: 'list of allowed redirect uris' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClientSchema),
})

export const getClientsIdClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_client: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ClientSchema),
})

export const putClientsIdClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_client: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      config: Schema.optionalKey(
        Schema.String.annotate({ description: 'custom config about the client' }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'text to display as a default description' }),
      ),
      description_banks: Schema.optionalKey(
        Schema.String.annotate({ description: 'text to display as a description for banks' }),
      ),
      description_providers: Schema.optionalKey(
        Schema.String.annotate({ description: 'text to display as a description for providers' }),
      ),
      generate_keys: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'set a rsa key pair for the client, which make it possible to generate a jwt user token using this client. No effect if the client already has a set of keys(default: False)',
          }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'name of client' })),
      primary_color: Schema.optionalKey(
        Schema.String.annotate({
          description: 'hexadecimal code of the client primary color (e.g F45B9A)',
        }),
      ),
      pro: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Wether the client should display the company manager page' }),
      ),
      redirect_uris: Schema.optionalKey(
        Schema.String.annotate({ description: 'list of allowed redirect uris' }),
      ),
      secondary_color: Schema.optionalKey(
        Schema.String.annotate({
          description: 'hexadecimal code of the client secondary color (e.g F45B9A)',
        }),
      ),
      secret: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'reset the secret' }),
      ),
      update_config: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'update the custom information about the client instead of replacing the existing one (default: True)',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClientSchema),
})

export const deleteClientsIdClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_client: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ClientSchema),
})

export const postClientsIdClientLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_client: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const deleteClientsIdClientLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_client: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const getConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
})

export const postConfigHandler = defineHandler({})

export const getConfigLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      min_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      max_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      configlogs: Schema.Array(ConfigLogSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getConnectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connections: Schema.Array(ConnectionSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getConnectionsIdConnectionLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      min_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      max_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      period: Schema.optionalKey(Schema.String),
      id_user: Schema.optionalKey(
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
      id_connection: Schema.optionalKey(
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
      id_connector: Schema.optionalKey(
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
      connector_uuid: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(Schema.String),
      id_source: Schema.optionalKey(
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
      id_max: Schema.optionalKey(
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
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectionlogs: Schema.Array(ConnectionLogSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getConnectionsIdConnectionSourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      sources: Schema.Array(ConnectionSourceSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const putConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_source: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      background: Schema.optionalKey(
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
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      disabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'to enable or disable connector source' }),
      ),
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: "whether to force the synchronization on the source if it's in error",
          }),
      ),
      synchronize: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: "whether to force a synchronization on the source if it's not disabled",
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionSourceSchema),
})

export const postConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_source: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      background: Schema.optionalKey(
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
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      disabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'to enable or disable connector source' }),
      ),
      synchronize: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: "whether to force a synchronization on the source if it's not disabled",
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionSourceSchema),
})

export const deleteConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_source: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectionSourceSchema),
})

export const getConnectorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectors: Schema.Array(ConnectorSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const putConnectorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      hidden: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'to enable  or disable connector (bank or provider)' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectorSchema),
})

export const postConnectorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      comment: Schema.optionalKey(Schema.String.annotate({ description: 'Optionnal comment' })),
      email: Schema.optionalKey(Schema.String.annotate({ description: 'Email of the user' })),
      login: Schema.String.annotate({ description: 'Users login' }),
      name: Schema.String.annotate({ description: 'Name of the bank or provider' }),
      password: Schema.String.annotate({ description: 'Users password' }),
      sendmail: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'if set, send an email to user' }),
      ),
      types: Schema.optionalKey(
        Schema.String.annotate({ description: 'Type of connector, eg. banks or providers' }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ description: 'Url of the bank' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectorSchema),
})

export const getConnectorsIdConnectorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectorSchema),
})

export const putConnectorsIdConnectorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      auth_mechanism: Schema.optionalKey(
        Schema.String.annotate({
          description: 'the authentication mechanism to use for this connector',
        }),
      ),
      hidden: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'to enable  or disable connector (bank or provider)' }),
      ),
      id_categories: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'one or several comma separated categories to map to the given connector (or null to map no category)',
        }),
      ),
      sync_frequency: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'Allows you to overload global sync_frequency param' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectorSchema),
})

export const getConnectorsIdConnectorLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectorlogos: Schema.Array(ConnectorLogoSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const putConnectorsIdConnectorLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectorLogoSchema),
})

export const postConnectorsIdConnectorLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectorLogoSchema),
})

export const getConnectorsIdConnectorLogosMainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectorlogos: Schema.Array(ConnectorLogoSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getConnectorsIdConnectorLogosThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectorlogos: Schema.Array(ConnectorLogoSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const putConnectorsIdConnectorLogosIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_logo: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectorLogoSchema),
})

export const deleteConnectorsIdConnectorLogosIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_logo: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectorLogoSchema),
})

export const getConnectorsIdConnectorSourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      sources: Schema.Array(ConnectorSourceSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const putConnectorsIdConnectorSourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      disabled_capabilities: Schema.optionalKey(
        Schema.String.annotate({
          description: 'list (json format) of capabilities the sources will be disabled for',
        }),
      ),
      unavailable_capabilities: Schema.optionalKey(
        Schema.String.annotate({
          description: 'list (json format) of capabilities the sources will be unavailable for',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectorSourceSchema),
})

export const getConnectorsIdConnectorSourcesIdConnectorSourceFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_connector_source: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_fields: Schema.Array(ConnectorSourceFieldSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getConnectorsIdConnectorSourcesIdSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_source: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectorSourceSchema),
})

export const putConnectorsIdConnectorSourcesIdSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_source: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      auth_mechanism: Schema.optionalKey(
        Schema.String.annotate({
          description: 'the authentication mechanism to use for this connector source',
        }),
      ),
      disabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'to enable or disable connector source' }),
      ),
      disabled_capabilities: Schema.optionalKey(
        Schema.String.annotate({
          description: 'list (json format) of capabilities this source will be disabled for',
        }),
      ),
      unavailable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'to enable or disable the source (can only be edited by BI employees)',
          }),
      ),
      unavailable_capabilities: Schema.optionalKey(
        Schema.String.annotate({
          description: 'list (json format) of capabilities this source will be unavailable for',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectorSourceSchema),
})

export const getIncidentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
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
      weboob_id: Schema.optionalKey(Schema.String),
      start_date: Schema.optionalKey(Schema.String),
      end_date: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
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
      size: Schema.optionalKey(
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
})

export const getInvoicingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      min_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      max_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      users_synced: Schema.optionalKey(Schema.String),
      users_bank: Schema.optionalKey(Schema.String),
      users_bill: Schema.optionalKey(Schema.String),
      accounts_synced: Schema.optionalKey(Schema.String),
      subscriptions_synced: Schema.optionalKey(Schema.String),
      connections_synced: Schema.optionalKey(Schema.String),
      connections_account: Schema.optionalKey(Schema.String),
      transfers_synced: Schema.optionalKey(Schema.String),
      payments_synced: Schema.optionalKey(Schema.String),
      all: Schema.optionalKey(Schema.String),
      detail: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      min_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      max_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      period: Schema.optionalKey(Schema.String),
      id_user: Schema.optionalKey(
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
      id_connection: Schema.optionalKey(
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
      id_connector: Schema.optionalKey(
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
      connector_uuid: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(Schema.String),
      id_source: Schema.optionalKey(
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
      id_max: Schema.optionalKey(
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
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectionlogs: Schema.Array(ConnectionLogSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getMonitoringHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      period: Schema.optionalKey(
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
})

export const getProvidersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      providers: Schema.Array(ConnectorSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getProvidersIdConnectorConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      range: Schema.optionalKey(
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
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connections: Schema.Array(ConnectionSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getProvidersIdConnectorLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectorlogos: Schema.Array(ConnectorLogoSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getProvidersIdConnectorLogosMainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectorlogos: Schema.Array(ConnectorLogoSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getProvidersIdConnectorLogosThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectorlogos: Schema.Array(ConnectorLogoSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getProvidersIdConnectorSourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      sources: Schema.Array(ConnectorSourceSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getProvidersIdConnectorSourcesIdConnectorSourceFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_connector_source: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_fields: Schema.Array(ConnectorSourceFieldSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getProvidersIdConnectorSourcesIdSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_connector: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_source: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectorSourceSchema),
})

export const getProvidersIdProviderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_provider: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectorSchema),
})

export const getPsd2RegistrationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      psd2registrations: Schema.Array(Psd2RegistrationSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getPsd2RegistrationsIdPsd2RegistrationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'id_psd2-registration': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Psd2RegistrationSchema),
})

export const getPsd2RegistrationsIdPsd2registrationLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_psd2registration: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      min_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      max_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      psd2registrationlogs: Schema.Array(Psd2RegistrationLogSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getPublickeyHandler = defineHandler({})

export const postTestSyncHandler = defineHandler({})

export const postTestWebhooksHandler = defineHandler({})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
      users: Schema.Array(UserSchema),
    }),
  ),
})

export const getUsersIdUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteUsersIdUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersIdUserAccountTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      accounttypes: Schema.Array(AccountTypeSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getUsersIdUserAccountTypesIdAccountTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_account_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(AccountTypeSchema),
})

export const getUsersIdUserAccountsIdAccountCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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

export const getUsersIdUserAccountsIdAccountTransactionsclustersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
      transactionsclusters: Schema.Array(TransactionsClusterSchema),
    }),
  ),
})

export const postUsersIdUserAccountsIdAccountTransactionsclustersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(TransactionsClusterSchema),
})

export const putUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_transactionscluster: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(TransactionsClusterSchema),
  })

export const deleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_transactionscluster: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(TransactionsClusterSchema),
  })

export const getUsersIdUserAlertsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      alerts: Schema.Array(AlertSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getUsersIdUserCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
})

export const getUsersIdUserCategoriesFullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      categorys: Schema.Array(CategorySchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const postUsersIdUserCategoriesFullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountant_account: Schema.optionalKey(
        Schema.String.annotate({ description: 'Accountant account number.' }),
      ),
      color: Schema.optionalKey(Schema.String.annotate({ description: 'Color of the category.' })),
      id_parent_category: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'ID of the parent category.' }),
      ),
      id_parent_category_in_menu: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'ID of the parent category to be displayed.' }),
      ),
      income: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'Is an income category. If null, this is both an income and an expense category.',
          }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the category.' })),
      refundable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'This category accepts opposite sign of transactions.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CategorySchema),
})

export const putUsersIdUserCategoriesFullIdFullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_full: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountant_account: Schema.optionalKey(
        Schema.String.annotate({ description: 'Accountant account number.' }),
      ),
      hide: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Hide (but not delete) a category. Must be 0, 1 or toggle.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CategorySchema),
})

export const deleteUsersIdUserCategoriesFullIdFullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_full: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(CategorySchema),
})

export const getUsersIdUserConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)]).check(
      Schema.makeFilter((input) => ['biapi.last_push'].every((key) => key in input)),
    ),
  ),
})

export const postUsersIdUserConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
})

export const deleteUsersIdUserConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
})

export const getUsersIdUserConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connections: Schema.Array(ConnectionSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const postUsersIdUserConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      connector_uuid: Schema.optionalKey(
        Schema.String.annotate({
          description: 'optional uuid of the connector (replaces id_connector)',
        }),
      ),
      id_connector: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'ID of the connector' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionSchema),
})

export const deleteUsersIdUserConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectionSchema),
})

export const putUsersIdUserConnectionsIdConnectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      last_update: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      background: Schema.optionalKey(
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
      psu_requested: Schema.optionalKey(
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
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionSchema),
})

export const postUsersIdUserConnectionsIdConnectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      background: Schema.optionalKey(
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
      psu_requested: Schema.optionalKey(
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
      refresh_psd2_auth: Schema.optionalKey(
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
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Set if the connection synchronization is active' }),
      ),
      decoupled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Try to update a connection with the decoupled error' }),
      ),
      expire: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'Set expiration of the connection to this date' }),
      ),
      login: Schema.optionalKey(
        Schema.String.annotate({ description: 'Set login to this new login' }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({ description: 'Set password to this new password' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionSchema),
})

export const deleteUsersIdUserConnectionsIdConnectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectionSchema),
})

export const getUsersIdUserConnectionsIdConnectionAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      accounts: Schema.Array(AccountSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const putUsersIdUserConnectionsIdConnectionAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const postUsersIdUserConnectionsIdConnectionAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      balance: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'balance of account' }),
      ),
      iban: Schema.optionalKey(Schema.String.annotate({ description: 'IBAN of account' })),
      id_connection: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'the connection to attach to the account' }),
      ),
      id_currency: Schema.optionalKey(
        Schema.String.annotate({ description: "the currency of the account (default: 'EUR')" }),
      ),
      name: Schema.String.annotate({ description: 'name of account' }),
      number: Schema.optionalKey(Schema.String.annotate({ description: 'number of account' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const deleteUsersIdUserConnectionsIdConnectionAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      balance: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Balance of the account' }),
      ),
      bookmarked: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'If the account is bookmarked' }),
      ),
      disabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'If the account is disabled (not synchronized)' }),
      ),
      display: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'If the account is displayed' }),
      ),
      iban: Schema.optionalKey(Schema.String.annotate({ description: 'IBAN of the account' })),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Label of the account' })),
      usage: Schema.optionalKey(
        Schema.String.annotate({ description: 'Usage of the account : PRIV, ORGA or ASSO' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategoriesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountDeltaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      min_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      max_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      period: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      min_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      max_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountlogs: Schema.Array(AccountLogSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountSourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      sources: Schema.Array(ConnectionSourceSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.optionalKey(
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
        offset: Schema.optionalKey(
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
        min_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        income: Schema.optionalKey(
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
        deleted: Schema.optionalKey(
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
        all: Schema.optionalKey(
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
        last_update: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        wording: Schema.optionalKey(Schema.String),
        min_value: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
        ),
        max_value: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
        ),
        search: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
        id_category: Schema.optionalKey(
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
        expand: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        total: Schema.optionalKey(
          Schema.Number.annotate({ description: 'total number of results' }),
        ),
        transactions: Schema.Array(TransactionSchema),
      }),
    ),
  })

export const postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    form: Schema.toStandardSchemaV1(
      Schema.Struct({
        active: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                '1 if the transaction should be taken into account by pfm services (default: 1)',
            }),
        ),
        coming: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: '1 if the transaction has already been debited (default: 0)',
            }),
        ),
        date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'date of the transaction' }),
        date_scraped: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'date on which the transaction has been found for the first time. YYYY-MM-DD HH:MM:SS(default: now)',
          }),
        ),
        id_account: Schema.optionalKey(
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
            .check(Schema.isInt())
            .annotate({
              description:
                'account of the transaction. If not supplied, it has to be given in the route',
            }),
        ),
        original_wording: Schema.String.annotate({ description: 'label of the transaction' }),
        rdate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description: 'realisation date of the transaction (default: value of date)',
          }),
        ),
        state: Schema.optionalKey(
          Schema.String.annotate({ description: 'nature of the transaction (default: new)' }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'type of the transaction (default: unknown)' }),
        ),
        value: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'vallue of the transaction' }),
      }),
    ),
    response: Schema.toStandardSchemaV1(TransactionSchema),
  })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(TransactionSchema),
  })

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_transaction: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    form: Schema.toStandardSchemaV1(
      Schema.Struct({
        active: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                "if false, transaction isn't considered in analyzisis endpoints (like /balances)",
            }),
        ),
        application_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'change application date of the transaction' }),
        ),
        comment: Schema.optionalKey(Schema.String.annotate({ description: 'change comment' })),
        id_category: Schema.optionalKey(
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
            .check(Schema.isInt())
            .annotate({ description: 'ID of the associated category' }),
        ),
        wording: Schema.optionalKey(
          Schema.String.annotate({ description: 'user rewording of the transaction' }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TransactionSchema),
  })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_transaction: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        total: Schema.optionalKey(
          Schema.Number.annotate({ description: 'total number of results' }),
        ),
        transactioninformations: Schema.Array(TransactionInformationSchema),
      }),
    ),
  })

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_transaction: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(TransactionInformationSchema),
  })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_transaction: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(TransactionInformationSchema),
  })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_transaction: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_information: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(TransactionInformationSchema),
  })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_transaction: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_information: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(TransactionInformationSchema),
  })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        total: Schema.optionalKey(
          Schema.Number.annotate({ description: 'total number of results' }),
        ),
        transactionsclusters: Schema.Array(TransactionsClusterSchema),
      }),
    ),
  })

export const postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(TransactionsClusterSchema),
  })

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_transactionscluster: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(TransactionsClusterSchema),
  })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_transactionscluster: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(TransactionsClusterSchema),
  })

export const getUsersIdUserConnectionsIdConnectionInformationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connections: Schema.Array(ConnectionSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getUsersIdUserConnectionsIdConnectionLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      min_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      max_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      period: Schema.optionalKey(Schema.String),
      id_user: Schema.optionalKey(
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
      id_connection: Schema.optionalKey(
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
      id_connector: Schema.optionalKey(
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
      connector_uuid: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(Schema.String),
      id_source: Schema.optionalKey(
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
      id_max: Schema.optionalKey(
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
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectionlogs: Schema.Array(ConnectionLogSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getUsersIdUserConnectionsIdConnectionSourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      sources: Schema.Array(ConnectionSourceSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const putUsersIdUserConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_source: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      background: Schema.optionalKey(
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
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      disabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'to enable or disable connector source' }),
      ),
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: "whether to force the synchronization on the source if it's in error",
          }),
      ),
      synchronize: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: "whether to force a synchronization on the source if it's not disabled",
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionSourceSchema),
})

export const postUsersIdUserConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_source: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      background: Schema.optionalKey(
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
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      disabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'to enable or disable connector source' }),
      ),
      synchronize: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: "whether to force a synchronization on the source if it's not disabled",
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionSourceSchema),
})

export const deleteUsersIdUserConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      id_source: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ConnectionSourceSchema),
})

export const getUsersIdUserConnectionsIdConnectionTransactionsclustersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
      transactionsclusters: Schema.Array(TransactionsClusterSchema),
    }),
  ),
})

export const postUsersIdUserConnectionsIdConnectionTransactionsclustersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(TransactionsClusterSchema),
})

export const putUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_transactionscluster: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(TransactionsClusterSchema),
  })

export const deleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id_user: Schema.String,
        id_connection: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        id_transactionscluster: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(TransactionsClusterSchema),
  })

export const getUsersIdUserForecastHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
})

export const getUsersIdUserLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      min_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      max_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      period: Schema.optionalKey(Schema.String),
      id_user: Schema.optionalKey(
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
      id_connection: Schema.optionalKey(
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
      id_connector: Schema.optionalKey(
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
      connector_uuid: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(Schema.String),
      id_source: Schema.optionalKey(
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
      id_max: Schema.optionalKey(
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
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectionlogs: Schema.Array(ConnectionLogSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getUsersIdUserProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      profiles: Schema.Array(ProfileSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const getUsersIdUserProfilesMainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ProfileSchema),
})

export const getUsersIdUserProfilesIdProfileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_profile: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ProfileSchema),
})

export const postUsersIdUserTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ application: Schema.String.annotate({ description: 'application name' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)]).check(
      Schema.makeFilter((input) => ['token'].every((key) => key in input)),
    ),
  ),
})

export const getUsersIdUserTransactionsclustersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
      transactionsclusters: Schema.Array(TransactionsClusterSchema),
    }),
  ),
})

export const postUsersIdUserTransactionsclustersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(TransactionsClusterSchema),
})

export const putUsersIdUserTransactionsclustersIdTransactionsclusterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_transactionscluster: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(TransactionsClusterSchema),
})

export const deleteUsersIdUserTransactionsclustersIdTransactionsclusterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.String,
      id_transactionscluster: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(TransactionsClusterSchema),
})

export const getWebauthHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'Client Application ID' }),
      ),
      id_transfer: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'ID of the transfer' }),
      ),
      redirect_uri: Schema.optionalKey(Schema.String.annotate({ description: 'Redirect URI' })),
      state: Schema.optionalKey(Schema.String.annotate({ description: 'Optional state' })),
    }),
  ),
})

export const getWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
      webhooks: Schema.Array(WebhookSchema),
    }),
  ),
})

export const postWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      event: Schema.optionalKey(Schema.String.annotate({ description: 'The webhook event' })),
      id_auth: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The webhook authentication process to use (its ID or its name)',
        }),
      ),
      id_service: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'The service ID to associate with the webhook' }),
      ),
      id_user: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'The user ID to associate with the webhook' }),
      ),
      params: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The webhook parameters as an object with three keys: type, key and value',
        }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ description: 'The webhook callback url' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getWebhooksAuthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      authproviders: Schema.Array(AuthProviderSchema),
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
    }),
  ),
})

export const postWebhooksAuthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      config: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The authentication process configuration. A dict contains either the certificate',
        }),
      ),
      name: Schema.String.annotate({
        description: 'The name of the authentication process to differentiate',
      }),
      type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description: 'The type of the authentication process (oauth, certificate, token, etc...)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthProviderSchema),
})

export const deleteWebhooksAuthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(AuthProviderSchema),
})

export const putWebhooksAuthIdAuthHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_auth: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      config: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The authentication process configuration. A dict containt either the certificate',
        }),
      ),
      name: Schema.String.annotate({
        description: 'The name of the authentication process to differentiate',
      }),
      type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description: 'The type of the authentication process (oauth, certificate, token, etc...)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthProviderSchema),
})

export const postWebhooksAuthIdAuthHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_auth: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      config: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The authentication process configuration. A dict containing either the certificate',
        }),
      ),
      name: Schema.String.annotate({
        description: 'The name of the authentication process to differentiate',
      }),
      type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description: 'The type of the authentication process (oauth, certificate, token, etc...)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthProviderSchema),
})

export const deleteWebhooksAuthIdAuthHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_auth: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(AuthProviderSchema),
})

export const putWebhooksIdWebhookHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_webhook: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      deleted: Schema.optionalKey(
        Schema.String.annotate({
          description: "a date to delete the webhook or 'null' to enable it",
        }),
      ),
      event: Schema.optionalKey(Schema.String.annotate({ description: 'The webhook event' })),
      id_auth: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'The webhook authentication process to use' }),
      ),
      id_service: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'The service ID to associate with the webhook' }),
      ),
      id_user: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'The user ID to associate with the webhook' }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ description: 'The webhook callback url' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const postWebhooksIdWebhookHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_webhook: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      deleted: Schema.optionalKey(
        Schema.String.annotate({
          description: "a date to delete the webhook or 'null' to enable it",
        }),
      ),
      event: Schema.optionalKey(Schema.String.annotate({ description: 'The webhook event' })),
      id_auth: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'The webhook authentication process to use' }),
      ),
      id_service: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'The service ID to associate with the webhook' }),
      ),
      id_user: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'The user ID to associate with the webhook' }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ description: 'The webhook callback url' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteWebhooksIdWebhookHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_webhook: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getWebhooksIdWebhookAddToDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_webhook: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
      webhooks: Schema.Array(WebhookSchema),
    }),
  ),
})

export const postWebhooksIdWebhookAddToDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_webhook: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteWebhooksIdWebhookAddToDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_webhook: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getWebhooksIdWebhookAddToDataKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_webhook: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      key: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const postWebhooksIdWebhookAddToDataKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_webhook: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      key: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteWebhooksIdWebhookAddToDataKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_webhook: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      key: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getWebhooksIdWebhookLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_webhook: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id_user: Schema.optionalKey(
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
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      min_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      max_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(Schema.Number.annotate({ description: 'total number of results' })),
      webhooklogs: Schema.Array(WebhookLogSchema),
    }),
  ),
})
