import { t } from 'elysia'

export const AccessSchema = t.Object(
  {
    email: t.Optional(t.String()),
    id: t.Integer({ maximum: 9007199254740991 }),
    id_profile: t.Integer({ maximum: 9007199254740991 }),
    id_role: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { example: { email: '', id: 0, id_profile: 0, id_role: 0, id_user: 0 } },
)

export const AccountSchema = t.Object(
  {
    balance: t.Number({ format: 'float', description: 'Balance of the account' }),
    bookmarked: t.Integer({
      maximum: 9007199254740991,
      description: 'This account has been bookmarked by user',
      default: false,
    }),
    coming: t.Optional(
      t.Number({
        format: 'float',
        description: 'Amount of coming operations not yet debited',
        default: 0,
      }),
    ),
    company_name: t.Optional(
      t.String({ description: 'Name of the company holding the employee savings of the account' }),
    ),
    currency: t.Optional(t.Object({}, { description: 'Account currency' })),
    deleted: t.Optional(
      t.Date({ description: 'This account is not found on the website anymore' }),
    ),
    disabled: t.Optional(
      t.Date({
        description: 'This account has been deleted by user and will not be synchronized anymore',
      }),
    ),
    display: t.Boolean({ description: 'Display this account in accounts list', default: true }),
    error: t.Optional(t.String({ description: 'If the last update has failed, the error code' })),
    iban: t.Optional(t.String({ description: 'Account IBAN' })),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the account' }),
    id_connection: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related connection' }),
    ),
    id_parent: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Id of the parent account' }),
    ),
    id_source: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related connection source' }),
    ),
    id_type: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the account type' }),
    ),
    id_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related user' }),
    ),
    last_update: t.Optional(t.Date({ description: 'Last successful update of the account' })),
    name: t.Optional(t.String({ description: 'Name of the account' })),
    number: t.Optional(t.String({ description: 'Account number' })),
    opening_date: t.Optional(t.Date({ description: 'Opening date of the account' })),
    original_name: t.String({ description: 'Original name of the account on the bank' }),
    ownership: t.Optional(
      t.String({ description: 'Relationship between the credentials owner and the account' }),
    ),
    usage: t.Optional(
      t.String({
        description: 'Account usage (if not set by the user, displays the value of original_usage)',
      }),
    ),
    webid: t.Optional(t.String({ description: 'Account webid' })),
  },
  {
    example: {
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
  },
)

export const AccountLogSchema = t.Object(
  {
    balance: t.Number({ format: 'float', description: 'Balanced recorded' }),
    coming: t.Optional(
      t.Number({ format: 'float', description: 'Coming debit recorded', default: 0 }),
    ),
    error: t.Optional(t.String({ description: 'If fail, contains the error code' })),
    error_message: t.Optional(
      t.String({ description: 'If fail, error message received from bank or provider' }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the log' }),
    id_account: t.Integer({ maximum: 9007199254740991, description: 'ID of the related account' }),
    id_connection_log: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related connection log' }),
    ),
    id_connector: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'provider id' })),
    timestamp: t.Date({
      description: 'Timestamp of log',
      default: '<function datetime.now at 0x7f5740ee1950>',
    }),
  },
  {
    example: {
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
  },
)

export const AccountTypeSchema = t.Object(
  {
    color: t.Optional(t.String({ description: 'Color of the account type (hexdecimal)' })),
    display_name: t.String({ description: 'Name to display in singular' }),
    display_name_p: t.String({ description: 'Name to display in plurial' }),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the account type' }),
    id_parent: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Id of the parent type' }),
    ),
    is_invest: t.Boolean({ description: 'Is it an investment account', default: false }),
    name: t.String({ description: 'Name of the account type' }),
    product: t.Optional(t.String({ description: 'Product associated with the account' })),
    weboob_type_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Map to the weboob_type_id',
    }),
  },
  {
    example: {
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
  },
)

export const AlertSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991 }),
    id_account: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related account' }),
    ),
    id_investment: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related investment' }),
    ),
    id_transaction: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related transaction' }),
    ),
    id_user: t.Integer({ maximum: 9007199254740991, description: 'ID of the related user' }),
    timestamp: t.Date({
      description: 'Date of the alerts emission',
      default: '<function datetime.now at 0x7f5740d7b510>',
    }),
    type: t.String({ description: 'Type of the alert' }),
    value: t.Number({ format: 'float', description: 'Amount related to the alert' }),
  },
  {
    example: {
      id: 0,
      id_account: 0,
      id_investment: 0,
      id_transaction: 0,
      id_user: 0,
      timestamp: '<function datetime.now at 0x7f5740d7b510>',
      type: '',
      value: 0,
    },
  },
)

export const AuthProviderSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991 }),
    name: t.String({ description: 'Name to differentiate the authentication type' }),
    type: t.String({ description: 'Authentication type to use when pushing the webhook' }),
  },
  { example: { id: 0, name: '', type: '' } },
)

export const CategorySchema = t.Object(
  {
    color: t.String({ description: 'Color of the category' }),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the category' }),
    id_logo: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID of the logo' })),
    id_parent_category: t.Integer({
      maximum: 9007199254740991,
      description:
        'ID of the parent category. If this is a parent category, it will be equal to its own ID',
    }),
    id_parent_category_in_menu: t.Integer({
      maximum: 9007199254740991,
      description: 'ID of the parent category to be displayed',
    }),
    id_user: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'If not null, this category is specific to a user',
      }),
    ),
    income: t.Optional(
      t.Boolean({
        description:
          'Is an income category. If null, this is both an income and an expense category',
      }),
    ),
    name: t.String({ description: 'Name of the category' }),
    name_displayed: t.Optional(t.String({ description: 'Displayed name, with HTML tags' })),
    refundable: t.Boolean({ description: 'This category accepts opposite sign of transactions' }),
  },
  {
    example: {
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
  },
)

export const CertificateSchema = t.Object(
  {
    created: t.Date(),
    id: t.Integer({ maximum: 9007199254740991 }),
    id_private_key_file: t.Integer({ maximum: 9007199254740991 }),
    id_public_key_file: t.Integer({ maximum: 9007199254740991 }),
    type: t.String(),
  },
  {
    example: {
      created: '2021-08-23 10:35:44.254863',
      id: 0,
      id_private_key_file: 0,
      id_public_key_file: 0,
      type: '',
    },
  },
)

export const ClientSchema = t.Object(
  {
    config: t.Optional(t.String({ description: 'customizable config' })),
    id: t.Integer({ maximum: 9007199254740991 }),
    id_logo: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.String({ default: '' }),
    private_key: t.Optional(t.String()),
    pro: t.Boolean({
      description: 'Should the client display the company manager page.',
      default: false,
    }),
    public_key: t.Optional(t.String()),
    redirect_uris: t.String({ default: '' }),
    secret: t.String(),
  },
  {
    example: {
      id: 0,
      id_logo: 0,
      name: '',
      private_key: '',
      pro: false,
      public_key: '',
      redirect_uris: '',
      secret: '',
    },
  },
)

export const ConfigLogSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991 }),
    key: t.String(),
    new_value: t.Optional(t.String()),
    origin: t.Optional(
      t.String({ description: 'The entity who made the config key modification' }),
    ),
    previous_value: t.Optional(t.String()),
    timestamp: t.Date({
      description: 'Timestamp of when the configuration key was changed',
      default: '<function datetime.now at 0x7f5740c0d9d8>',
    }),
    type: t.String({ description: 'Action done on the config: add, update or delete' }),
  },
  {
    example: {
      id: 0,
      new_value: '',
      origin: '',
      previous_value: '',
      timestamp: '<function datetime.now at 0x7f5740c0d9d8>',
      type: '',
    },
  },
)

export const ConnectionSchema = t.Object(
  {
    active: t.Boolean({
      description: 'This connection is active and will be automatically synced',
      default: true,
    }),
    created: t.Optional(
      t.Date({
        description: 'Creation date',
        default: '<function datetime.now at 0x7f5740f1ad90>',
      }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of connection' }),
    id_connector: t.Integer({
      maximum: 9007199254740991,
      description: 'ID of the related connector',
    }),
    id_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related user' }),
    ),
    last_push: t.Optional(t.Date({ description: 'Last successful push' })),
    last_update: t.Optional(t.Date({ description: 'Last successful update' })),
    next_try: t.Optional(t.Date({ description: 'Date of next synchronization' })),
  },
  {
    example: {
      active: true,
      created: '<function datetime.now at 0x7f5740f1ad90>',
      id: 0,
      id_connector: 0,
      id_user: 0,
      last_push: '2021-08-23 10:35:44.203796',
      last_update: '2021-08-23 10:35:44.203510',
      next_try: '2021-08-23 10:35:44.203907',
    },
  },
)

export const ConnectionLogSchema = t.Object(
  {
    error: t.Optional(t.String({ description: 'If fail, contains the error code' })),
    error_message: t.Optional(
      t.String({ description: 'If fail, error message received from connector' }),
    ),
    error_uid: t.Optional(t.String({ description: 'MD5 hash of the exception backtrace' })),
    fields: t.Optional(
      t.String({
        description:
          'Fields for connection in additionalInformationNeeded state with background option',
      }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the log' }),
    id_connection: t.Integer({ maximum: 9007199254740991, description: 'ID of the connection' }),
    id_connector: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the connector' }),
    ),
    id_source: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related connection source' }),
    ),
    id_user: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID of the user' })),
    login: t.Optional(t.String({ description: 'bcrypt hash of the login' })),
    nb_accounts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'In case of bank connection, number of accounts',
      }),
    ),
    next_try: t.Optional(
      t.Date({ description: 'If fail, the date represents the next try to connect' }),
    ),
    session_folder_id: t.Optional(t.String({ description: 'Session folder uid' })),
    start: t.Optional(t.Date({ description: 'Timestamp when the synchronization has started' })),
    statut: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Status of user (1 = charged user)' }),
    ),
    timestamp: t.Date({
      description: 'Timestamp of log, when the synchronization has finished',
      default: '<function datetime.now at 0x7f5740f766a8>',
    }),
    worker: t.Optional(t.String({ description: 'Worker used to do synchronization' })),
  },
  {
    example: {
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
  },
)

export const ConnectionSourceSchema = t.Object(
  {
    access_expire: t.Optional(t.Date({ description: 'Expiration date of the access' })),
    created: t.Date({
      description: 'Creation date of the connection source',
      default: '<function datetime.now at 0x7f5740f46510>',
    }),
    disabled: t.Optional(
      t.Date({ description: 'This source is not used to synchronize the connection' }),
    ),
    expire: t.Optional(
      t.Date({
        description:
          'Expiration of the connection source. Used to purge the connection in case completion was not finished',
      }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of connection' }),
    id_connection: t.Integer({
      maximum: 9007199254740991,
      description: 'ID of the related connection',
    }),
    id_connector_source: t.Integer({
      maximum: 9007199254740991,
      description: 'ID of the related connector source',
    }),
    last_update: t.Optional(t.Date({ description: 'Last successful update' })),
    name: t.String({ description: 'Name of the connection source' }),
    next_try: t.Optional(t.Date({ description: 'Date of next synchronization' })),
    state: t.Optional(t.String({ description: 'If the last update has failed, the state code' })),
  },
  {
    example: {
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
  },
)

export const ConnectorSchema = t.Object(
  {
    auth_mechanism: t.Optional(t.String({ description: 'Authentication mechanism to use' })),
    beta: t.Boolean({
      description: 'If true, this connector is perhaps unstable :)',
      default: false,
    }),
    charged: t.Boolean({ description: 'Usage of this connector is charged', default: true }),
    code: t.Optional(t.String({ description: 'Bank code' })),
    color: t.Optional(t.String({ description: 'Main color of the bank or provider' })),
    hidden: t.Optional(
      t.Boolean({ description: 'This connector is hidden from your users', default: false }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the connector' }),
    months_to_fetch: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'How many months of history to fetch' }),
    ),
    name: t.String({ description: 'Name of the bank or provider' }),
    restricted: t.Boolean({
      description: 'If true, new connections cannot be added with this connector',
      default: false,
    }),
    siret: t.Optional(t.String({ description: 'SIRET code for Bill modules' })),
    slug: t.Optional(t.String()),
    sync_frequency: t.Optional(
      t.Number({ format: 'float', description: 'How many days to wait between syncs' }),
    ),
    uuid: t.String({ description: 'Unique connector identifier' }),
  },
  {
    example: {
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
  },
)

export const ConnectorCategorySchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the bank category' }),
    name: t.String({ description: 'Name of the category', default: false }),
  },
  { example: { id: 0, name: false } },
)

export const ConnectorLogoSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991 }),
    id_connector: t.Integer({ maximum: 9007199254740991, description: 'ID of the connector' }),
    id_file: t.Integer({ maximum: 9007199254740991, description: 'Id of the Bank/Provider Logo' }),
    type: t.Optional(t.String({ description: "Logo's type" })),
  },
  { example: { id: 0, id_connector: 0, id_file: 0, type: '' } },
)

export const ConnectorSourceSchema = t.Object(
  {
    auth_mechanism: t.Optional(t.String({ description: 'Authentication mechanism to use' })),
    disabled: t.Optional(
      t.Date({ description: 'This source is not used to synchronize the connection' }),
    ),
    disabled_capabilities: t.Optional(
      t.String({
        description: 'Comma separated list of capabilities disabled on this connector source',
      }),
    ),
    fallback: t.Optional(t.String({ description: 'Name of the source this fallback is for' })),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the connector source' }),
    id_connector: t.Integer({ maximum: 9007199254740991, description: 'ID of the connector' }),
    id_weboob: t.String(),
    name: t.String({ description: 'Name of the source' }),
    priority: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The source priority order for the synchronization',
      }),
    ),
    stability: t.Optional(t.String({ description: 'last known stability' })),
  },
  {
    example: {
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
  },
)

export const ConnectorSourceFieldSchema = t.Object(
  {
    id_connector_source: t.Integer({
      maximum: 9007199254740991,
      description: 'ID of the related connector source',
    }),
    label: t.String({ description: 'Label to display to user' }),
    name: t.String({ description: 'Name of the config' }),
    regex: t.Optional(t.String({ description: 'If set, the value must match this regexp' })),
    required: t.Optional(
      t.Boolean({ description: 'If true, config has to be set to use this source', default: true }),
    ),
    secret: t.Optional(
      t.Boolean({ description: 'If true, value must be hidden on fronts', default: true }),
    ),
    type: t.Optional(t.String({ description: 'Type of config', default: 'text' })),
  },
  {
    example: {
      id_connector_source: 0,
      label: '',
      name: '',
      regex: '',
      required: true,
      secret: true,
      type: 'text',
    },
  },
)

export const CurrencySchema = t.Object(
  {
    crypto: t.Optional(
      t.Boolean({ description: 'It is a crypto currency or not', default: false }),
    ),
    datetime: t.Optional(t.Date({ description: 'Time and date of Market Cap (for cryptos)' })),
    id: t.String({ description: 'ISO 4217 code used as ID' }),
    marketcap: t.Optional(
      t.Number({ format: 'float', description: 'Market Capitalization in EUR' }),
    ),
    precision: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Numbers of significant digits',
        default: 2,
      }),
    ),
    prefix: t.Boolean({ description: 'Amount is prefixed or not by the currency', default: false }),
    symbol: t.String({ description: 'Symbol representing the currency' }),
  },
  {
    example: {
      crypto: false,
      datetime: '2021-08-23 10:35:44.274832',
      id: '',
      marketcap: 0,
      precision: 2,
      prefix: false,
      symbol: '',
    },
  },
)

export const DeviceSchema = t.Object(
  {
    debug: t.Boolean({ default: false }),
    id: t.Integer({ maximum: 9007199254740991 }),
    id_token: t.Integer({ maximum: 9007199254740991 }),
    last_update: t.Date({ default: '<function datetime.now at 0x7f5740d2bd90>' }),
    notification_token: t.String(),
    type: t.String(),
    version: t.String(),
  },
  {
    example: {
      debug: false,
      id: 0,
      id_token: 0,
      last_update: '<function datetime.now at 0x7f5740d2bd90>',
      notification_token: '',
      type: '',
      version: '',
    },
  },
)

export const DocumentSchema = t.Object(
  {
    currency: t.Optional(t.Object({}, { description: 'Document currency' })),
    date: t.Optional(t.Date()),
    duedate: t.Optional(t.Date()),
    has_file_on_website: t.Boolean({
      description: 'Boolean to set if file is available on website',
      default: true,
    }),
    id: t.Integer({ maximum: 9007199254740991 }),
    id_category: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_file: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_subscription: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_thumbnail: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_user: t.Integer({ maximum: 9007199254740991 }),
    income: t.Optional(t.Boolean({ default: true })),
    issuer: t.Optional(t.String()),
    last_update: t.Optional(t.Date({ description: 'Last successful update of the document' })),
    name: t.Optional(t.String()),
    number: t.Optional(t.String()),
    readonly: t.Boolean({ default: true }),
    timestamp: t.Date({ default: '<function datetime.now at 0x7f5740bab6a8>' }),
    total_amount: t.Optional(t.Number({ format: 'float' })),
    untaxed_amount: t.Optional(t.Number({ format: 'float' })),
    vat: t.Optional(t.Number({ format: 'float' })),
    webid: t.Optional(t.String()),
  },
  {
    example: {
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
  },
)

export const DocumentTypeSchema = t.Object(
  {
    attacheable: t.Boolean({ default: true }),
    id: t.Integer({ maximum: 9007199254740991 }),
    name: t.String(),
  },
  { example: { attacheable: true, id: 0, name: '' } },
)

export const FieldSchema = t.Object(
  {
    auth_mechanisms: t.Optional(
      t.String({ description: 'Authentication mechanisms this field is used for' }),
    ),
    connector_sources: t.Optional(t.String({ description: 'Sources this field is used for' })),
    ephemeral: t.Optional(
      t.Boolean({ description: 'This field will not be saved in database', default: false }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the field' }),
    id_connector: t.Integer({
      maximum: 9007199254740991,
      description: 'ID of the related connector',
    }),
    label: t.String({ description: 'Label to display to user' }),
    name: t.String({ description: 'Name of the field' }),
    regex: t.Optional(t.String({ description: 'If set, the value must match this regexp' })),
    required: t.Boolean({
      description: 'If true, field has to be set to synchronize the connection',
      default: true,
    }),
    type: t.Optional(
      t.String({ description: 'Type of field (text, password, list, hidden)', default: 'text' }),
    ),
    value: t.Optional(t.String({ description: 'Default value of the field' })),
  },
  {
    example: {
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
  },
)

export const FileSchema = t.Object(
  {
    content_type: t.String(),
    file_size: t.Integer({ maximum: 9007199254740991 }),
    filename: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
  },
  { example: { content_type: '', file_size: 0, filename: '', id: 0 } },
)

export const GroupSchema = t.Object(
  {
    color: t.Optional(t.String()),
    conf: t.Optional(t.String()),
    email: t.Optional(t.String()),
    id: t.Integer({ maximum: 9007199254740991 }),
    id_logo: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_parent_group: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    url: t.Optional(t.String()),
  },
  {
    example: {
      color: '',
      conf: '',
      email: '',
      id: 0,
      id_logo: 0,
      id_parent_group: 0,
      name: '',
      url: '',
    },
  },
)

export const HashTableSchema = t.Object(
  {
    display: t.Boolean({ default: true }),
    income: t.Boolean(),
    nature: t.String(),
    wording: t.String(),
  },
  { example: { display: true, income: false, nature: '', wording: '' } },
)

export const IdentityInfoSchema = t.Object(
  {
    external_ref: t.Optional(
      t.String({ description: 'Label associated with the beneficiary account' }),
    ),
    id: t.Integer({ maximum: 9007199254740991 }),
    id_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of a related user' }),
    ),
    identification: t.Optional(t.String({ description: 'Identification number' })),
    issuer: t.Optional(t.String({ description: 'issuer of the identification' })),
    kind: t.Optional(t.String({ description: 'Kind of the entity' })),
    scheme_name: t.Optional(t.String({ description: 'Identification number type' })),
  },
  {
    example: {
      external_ref: '',
      id: 0,
      id_user: 0,
      identification: '',
      issuer: '',
      kind: '',
      scheme_name: '',
    },
  },
)

export const InvestmentSchema = t.Object(
  {
    code: t.String({ description: 'Investment code' }),
    code_type: t.Optional(t.String({ description: 'Code type (ISIN of AMF)' })),
    deleted: t.Optional(
      t.Date({ description: 'If set, this investment has been removed from the website' }),
    ),
    description: t.Optional(t.String({ description: 'Description of the investment' })),
    diff: t.Optional(t.Number({ format: 'float', description: 'Capital gain', default: 0 })),
    diff_percent: t.Optional(
      t.Number({ format: 'float', description: 'Capital gain in percent (between 0 and 1)' }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the investment' }),
    id_account: t.Integer({ maximum: 9007199254740991, description: 'ID of the related account' }),
    id_security: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related security' }),
    ),
    label: t.String({ description: 'Label of the investment' }),
    last_update: t.Optional(t.Date({ description: 'Last update of the investment' })),
    original_currency: t.Optional(t.Object({}, { description: 'Original currency' })),
    original_diff: t.Optional(
      t.Number({ format: 'float', description: 'Capital gain in the original currency' }),
    ),
    original_unitprice: t.Optional(
      t.Number({ format: 'float', description: 'Current unit value in the original currency' }),
    ),
    original_unitvalue: t.Optional(
      t.Number({ format: 'float', description: 'Average buy price in the original currency' }),
    ),
    original_valuation: t.Optional(
      t.Number({ format: 'float', description: 'Valuation in original currency' }),
    ),
    portfolio_share: t.Optional(
      t.Number({ format: 'float', description: 'Percent of the portfolio' }),
    ),
    prev_diff: t.Optional(
      t.Number({ format: 'float', description: 'Capital gain from previous value' }),
    ),
    prev_vdate: t.Optional(t.Date({ description: 'Value date of the previous value (prev_diff)' })),
    quantity: t.Optional(t.Number({ format: 'float', description: 'Quantity', default: 0 })),
    source: t.Optional(t.String({ description: 'Source of the ISIN code (website, notFound)' })),
    unitprice: t.Optional(
      t.Number({ format: 'float', description: 'Average buy price', default: 0 }),
    ),
    unitvalue: t.Optional(
      t.Number({ format: 'float', description: 'Current unit value', default: 0 }),
    ),
    valuation: t.Optional(
      t.Number({ format: 'float', description: 'Current valuation', default: 0 }),
    ),
    vdate: t.Optional(t.Date({ description: 'Value date' })),
  },
  {
    example: {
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
  },
)

export const InvestmentValueSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the value' }),
    id_investment: t.Integer({
      maximum: 9007199254740991,
      description: 'ID of the related investment',
    }),
    original_currency: t.Optional(t.Object({}, { description: 'Original currency' })),
    original_unitvalue: t.Optional(
      t.Number({ format: 'float', description: 'Value on this date, in the original currency' }),
    ),
    unitvalue: t.Number({ format: 'float', description: 'Value on this date' }),
    vdate: t.Date({ description: 'Date of this value' }),
  },
  {
    example: {
      id: 0,
      id_investment: 0,
      original_currency: '',
      original_unitvalue: 0,
      unitvalue: 0,
      vdate: '2021-08-23',
    },
  },
)

export const KeywordSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991 }),
    id_category: t.Integer({ maximum: 9007199254740991 }),
    income: t.Boolean(),
    keyword: t.String(),
    priority: t.Integer({ maximum: 9007199254740991 }),
  },
  { example: { id: 0, id_category: 0, income: false, keyword: '', priority: 0 } },
)

export const LockedUserSchema = t.Object(
  {
    id_user: t.Integer({ maximum: 9007199254740991 }),
    timestamp: t.Date({ default: '<function datetime.now at 0x7f5740d00c80>' }),
    worker: t.Optional(t.String()),
  },
  { example: { id_user: 0, timestamp: '<function datetime.now at 0x7f5740d00c80>', worker: '' } },
)

export const MarketOrderSchema = t.Object(
  {
    amount: t.Optional(
      t.Number({ format: 'float', description: 'Total amount of the market order', default: 0 }),
    ),
    code: t.Optional(
      t.String({ description: 'ISIN code of the investment associated with the market order' }),
    ),
    created: t.Date({ description: 'Insertion date of the market order in bi_market_order' }),
    date: t.Optional(t.Date({ description: 'Creation date of the market order' })),
    deleted: t.Optional(
      t.Date({ description: 'If set, this market order has been removed from the website' }),
    ),
    execution_date: t.Optional(t.Date({ description: 'Execution date of the market order' })),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the market order' }),
    id_account: t.Integer({ maximum: 9007199254740991, description: 'ID of the related account' }),
    label: t.String({ description: 'Label of the investment associated with the market order' }),
    last_update: t.Optional(t.Date({ description: 'Last update of the market order' })),
    ordervalue: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Limit value or trigger value, only relevant if the order type is LIMIT or TRIGGER',
        default: 0,
      }),
    ),
    payment_method: t.Optional(
      t.String({
        description: "Payment method for the market order (usually 'SRD' or 'Comptant')",
      }),
    ),
    quantity: t.Optional(
      t.Number({
        format: 'float',
        description: 'Quantity of stock shares in the market order',
        default: 0,
      }),
    ),
    state: t.Optional(t.String({ description: 'Current state of the market order' })),
    stock_market: t.Optional(
      t.String({ description: 'Stock market on which the order was executed' }),
    ),
    unitprice: t.Optional(
      t.Number({
        format: 'float',
        description: 'Value of the stock at the moment of the market order',
        default: 0,
      }),
    ),
    unitvalue: t.Optional(
      t.Number({
        format: 'float',
        description: 'Current value of the stock associated with the market order',
        default: 0,
      }),
    ),
    validity_date: t.Optional(t.Date({ description: 'Validity date of the market order' })),
    webid: t.Optional(t.String({ description: 'Weboob ID of the market order' })),
  },
  {
    example: {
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
  },
)

export const OidcWhitelistSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991 }),
    redirect_uri: t.String({ description: 'authorized redirect uri' }),
  },
  { example: { id: 0, redirect_uri: '' } },
)

export const PaymentSchema = t.Object(
  {
    client_redirect_uri: t.Optional(t.String({ description: 'URL to redirecting to client' })),
    error_code: t.Optional(t.String({ description: 'In case of error, the error code' })),
    error_description: t.Optional(t.String({ description: 'Error message' })),
    id: t.Integer({ maximum: 9007199254740991 }),
    register_date: t.Optional(t.Date({ description: 'Date of payment registration' })),
    state: t.Optional(t.String({ description: 'State of the payment' })),
    validate_uri: t.Optional(t.String({ description: 'URL to validate payment' })),
  },
  {
    example: {
      client_redirect_uri: '',
      error_code: '',
      error_description: '',
      id: 0,
      register_date: '2021-08-23 10:35:44.188272',
      state: '',
      validate_uri: '',
    },
  },
)

export const PaymentAccountSchema = t.Object(
  {
    disabled_date: t.Optional(t.Date({ description: 'Date at which the entry was disabled' })),
    id: t.Integer({ maximum: 9007199254740991 }),
    id_account: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of a related account' }),
    ),
    identification: t.Optional(t.String({ description: 'Account identification number' })),
    issuer: t.Optional(t.String({ description: 'Issuer or bic associated with the account' })),
    label: t.Optional(t.String({ description: 'Label associated with the beneficiary account' })),
    scheme_name: t.Optional(t.String({ description: 'Account number type' })),
  },
  {
    example: {
      disabled_date: '2021-08-23 10:35:44.173688',
      id: 0,
      id_account: 0,
      identification: '',
      issuer: '',
      label: '',
      scheme_name: '',
    },
  },
)

export const PaymentLogSchema = t.Object(
  {
    error_code: t.Optional(t.String({ description: 'In case of error, the error code' })),
    error_description: t.Optional(t.String({ description: 'Error message' })),
    id: t.Integer({ maximum: 9007199254740991 }),
    id_file: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related payment file' }),
    ),
    id_payment: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related payment' }),
    ),
    state: t.Optional(t.String({ description: 'State of the payment' })),
    timestamp: t.Date({
      description: 'Timestamp of the log',
      default: '<function datetime.now at 0x7f5740047f28>',
    }),
  },
  {
    example: {
      error_code: '',
      error_description: '',
      id: 0,
      id_file: 0,
      id_payment: 0,
      state: '',
      timestamp: '<function datetime.now at 0x7f5740047f28>',
    },
  },
)

export const PocketSchema = t.Object(
  {
    availability_date: t.Optional(t.Date({ description: 'Availability date of the pocket' })),
    condition: t.String({ description: 'Withdrawal condition of the pocket', default: 'inconnu' }),
    deleted: t.Optional(
      t.Date({ description: 'If set, this pocket has been removed from the website' }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the pocket' }),
    id_account: t.Integer({ maximum: 9007199254740991, description: 'ID of the related account' }),
    id_investment: t.Integer({
      maximum: 9007199254740991,
      description: 'ID of the related investment',
    }),
    label: t.Optional(t.String({ description: 'Label of the pocket' })),
    last_update: t.Optional(t.Date({ description: 'Last update of the pocket' })),
    quantity: t.Optional(
      t.Number({ format: 'float', description: 'Quantity of stocks', default: 0 }),
    ),
    value: t.Number({ format: 'float', description: 'Value of the pocket' }),
  },
  {
    example: {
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
  },
)

export const ProfileSchema = t.Object(
  {
    admin: t.Boolean({ default: false }),
    conf: t.Optional(t.String()),
    email: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
    id_user: t.Integer({ maximum: 9007199254740991 }),
    lang: t.Optional(t.String()),
    role: t.UnionEnum(['admin', 'ser'], { default: 'admin' }),
    statut: t.Integer({ maximum: 9007199254740991, default: 0 }),
  },
  { example: { admin: false, conf: '', id: 0, id_user: 0, lang: '', role: 'admin', statut: 0 } },
)

export const Psd2RegistrationSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991 }),
    id_connector_source: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the connector source' }),
    ),
    status: t.String({ description: 'Current status: created/updated/error' }),
  },
  { example: { id: 0, id_connector_source: 0, status: '' } },
)

export const Psd2RegistrationLogSchema = t.Object(
  {
    created_at: t.Date({ description: 'When this row was created' }),
    error_message: t.Optional(
      t.String({ description: 'If fail, error message received from connector' }),
    ),
    id: t.Integer({ maximum: 9007199254740991 }),
    id_psd2registration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the psd2 registration' }),
    ),
    type: t.String({ description: 'Action done: create, update, delete' }),
  },
  {
    example: {
      created_at: '2021-08-23 10:35:44.620718',
      error_message: '',
      id: 0,
      id_psd2registration: 0,
      type: '',
    },
    description:
      'Keep traces of PSD2 registration calls.\n    The table is used by the plugin `psd2registration` to know:\n     - whether it must call `update` or `create` routes on the PSD2 APIs when the config is updated\n     - the list of PSD2 API to create (needed when a new connector is added)\n     - the list of broken connectors',
  },
)

export const RecipientSchema = t.Object(
  {
    add_verified: t.Optional(t.Boolean({ description: 'Was the recipient adding authorized' })),
    bank_name: t.Optional(t.String({ description: 'Bank of the recipient' })),
    category: t.String({ description: 'Category in which the recipient is' }),
    currency: t.Optional(t.Object({}, { description: 'Currency of the object' })),
    deleted: t.Optional(t.Date({ description: "The recipient isn't found anymore on the bank" })),
    enabled_at: t.Optional(
      t.Date({ description: 'It will be possible to do transfers to this recipient at this date' }),
    ),
    error: t.Optional(t.String({ description: 'Error message' })),
    expire: t.Optional(t.Date()),
    fields: t.Optional(
      t.String({ description: 'Fields for recipient with additionalInformationNeeded state' }),
    ),
    iban: t.Optional(t.String({ description: 'IBAN of the recipient' })),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the recipient' }),
    id_account: t.Integer({ maximum: 9007199254740991, description: 'ID of the related account' }),
    id_target_account: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'ID of the target account, in case of internal recipient',
      }),
    ),
    label: t.String({ description: 'Label of the recipient' }),
    last_update: t.Date({ description: 'Last time we have fetched this recipient' }),
    state: t.Optional(t.String({ description: 'State of recipient' })),
    time_scraped: t.Optional(t.Date({ description: "First time we've seen this recipient" })),
    webid: t.Optional(t.String({ description: 'Webid of the recipient' })),
  },
  {
    example: {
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
  },
)

export const RecipientLogSchema = t.Object(
  {
    error: t.Optional(t.String({ description: 'Error message during recipient addition, if any' })),
    fields: t.Optional(
      t.String({
        description:
          'Fields for recipient in additionalInformationNeeded state with background option',
      }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the transfer log entry' }),
    id_file: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related file' }),
    ),
    id_recipient: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related recipient' }),
    ),
    request_data: t.Optional(
      t.String({
        description: 'Data stored related to user who has requested the recipient addition',
      }),
    ),
    step: t.Optional(
      t.String({
        description:
          'Step of recipient addition, (add_recipient, asking_field, recipient addition validated, creation, storing_files)',
      }),
    ),
    timestamp: t.Date({
      description: 'Timestamp of the log',
      default: '<function datetime.now at 0x7f5740ef61e0>',
    }),
  },
  {
    example: {
      error: '',
      id: 0,
      id_file: 0,
      id_recipient: 0,
      request_data: '',
      step: '',
      timestamp: '<function datetime.now at 0x7f5740ef61e0>',
    },
  },
)

export const SecuritySchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'ISIN code of the security' })),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the security' }),
    id_type: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the security type' }),
    ),
    last_update: t.Optional(t.Date({ description: 'Last update of the security' })),
    name: t.String({ description: 'Name of the security' }),
  },
  { example: { code: '', id: 0, id_type: 0, last_update: '2021-08-23 10:35:44.162155', name: '' } },
)

export const SubscriptionSchema = t.Object(
  {
    deleted: t.Optional(
      t.Date({ description: 'This subscription is not found on the website anymore' }),
    ),
    disabled: t.Optional(
      t.Date({
        description:
          'This subscription has been deleted by user and will not be synchronized anymore',
      }),
    ),
    error: t.Optional(t.String({ description: 'If the last update has failed, the error code' })),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of subscription' }),
    id_connection: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of related connection' }),
    ),
    id_source: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related connection source' }),
    ),
    id_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of related user' }),
    ),
    label: t.String({ description: 'Label of the subscription' }),
    last_update: t.Optional(t.Date({ description: 'Last successful update of the subscription' })),
    number: t.String({ description: "Subscription's number" }),
    renewdate: t.Optional(t.Date({ description: 'Next renew date, if any' })),
    subscriber: t.Optional(t.String({ description: 'Name of the subscriber' })),
    validity: t.Optional(
      t.Date({ description: 'The subscription is valid until this date, if any' }),
    ),
  },
  {
    example: {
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
  },
)

export const SubscriptionLogSchema = t.Object(
  {
    error: t.Optional(t.String({ description: 'If fail, contains the error code' })),
    error_message: t.Optional(
      t.String({ description: 'If fail, error message received from provider' }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the log' }),
    id_connection_log: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related connection log' }),
    ),
    id_source: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related connection source' }),
    ),
    id_subscription: t.Integer({
      maximum: 9007199254740991,
      description: 'ID of the related subscription',
    }),
    nb_docs: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of docs on the subscription' }),
    ),
    timestamp: t.Date({
      description: 'Timestamp of log',
      default: '<function datetime.now at 0x7f5740bab400>',
    }),
  },
  {
    example: {
      error: '',
      error_message: '',
      id: 0,
      id_connection_log: 0,
      id_source: 0,
      id_subscription: 0,
      nb_docs: 0,
      timestamp: '<function datetime.now at 0x7f5740bab400>',
    },
  },
)

export const TermsOfServiceSchema = t.Object(
  {
    created: t.Date(),
    deleted: t.Optional(t.Date()),
    id: t.Integer({ maximum: 9007199254740991 }),
    version: t.String(),
  },
  {
    example: {
      created: '2021-08-23 10:35:44.452486',
      deleted: '2021-08-23 10:35:44.452561',
      id: 0,
      version: '',
    },
  },
)

export const TransactionSchema = t.Object(
  {
    active: t.Boolean({
      description: 'If false, PFM services will ignore this transaction',
      default: true,
    }),
    application_date: t.Optional(
      t.Date({
        description:
          'Date considered by PFM services. It is used to change the month of a transaction, for example.',
      }),
    ),
    bdate: t.Optional(t.Date({ description: 'Date used by the bank for the transaction' })),
    bdatetime: t.Optional(t.Date({ description: 'Datetime used by the bank' })),
    card: t.Optional(t.String({ description: 'Card number associated to the transaction' })),
    coming: t.Boolean({ description: "If true, this transaction hasn't been yet debited" }),
    comment: t.Optional(t.String({ description: 'User comment' })),
    commission: t.Optional(
      t.Number({ format: 'float', description: 'Commission taken on the transaction' }),
    ),
    commission_currency: t.Optional(t.Object({}, { description: 'Commission currency' })),
    counterparty: t.Optional(t.String({ description: 'Counterparty' })),
    country: t.Optional(t.String({ description: 'Original country' })),
    date: t.Date({ description: 'Debit date' }),
    date_scraped: t.Date({ description: 'Date when the transaction has been seen' }),
    datetime: t.Optional(t.Date({ description: 'Datetime of the debit of the transaction' })),
    deleted: t.Optional(
      t.Date({ description: 'If set, this transaction has been removed from the bank' }),
    ),
    gross_value: t.Optional(
      t.Number({ format: 'float', description: 'Gross value of the transaction' }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the transaction' }),
    id_account: t.Integer({ maximum: 9007199254740991, description: 'ID of the related account' }),
    id_category: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related category' }),
    ),
    id_cluster: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'If the transaction is part of a cluster',
      }),
    ),
    last_update: t.Optional(t.Date({ description: 'Last update of the transaction' })),
    nature: t.String({ description: 'Type of transaction', default: 'inconnu' }),
    original_currency: t.Optional(t.Object({}, { description: 'Original currency' })),
    original_gross_value: t.Optional(
      t.Number({ format: 'float', description: 'Gross value in the original currency' }),
    ),
    original_value: t.Optional(
      t.Number({ format: 'float', description: 'Value in the original currency' }),
    ),
    original_wording: t.String({ description: 'Full label of the transaction' }),
    rdate: t.Date({ description: 'Realization of the transaction' }),
    rdatetime: t.Optional(
      t.Date({ description: 'Datetime of the realization of the transaction' }),
    ),
    simplified_wording: t.String({ description: 'Simplified label of the transaction' }),
    state: t.String({ description: 'Internal state of the transaction', default: 'new' }),
    stemmed_wording: t.String({ description: 'Do not use it' }),
    value: t.Optional(t.Number({ format: 'float', description: 'Value of the transaction' })),
    vdate: t.Optional(t.Date({ description: 'Value date of the transaction' })),
    vdatetime: t.Optional(t.Date({ description: 'Datetime of the Value of the transaction' })),
    webid: t.Optional(t.String({ description: 'Webid of the transaction' })),
    wording: t.Optional(t.String({ description: 'Label set by the user' })),
  },
  {
    example: {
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
  },
)

export const TransactionInformationSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of this transaction information' }),
    id_transaction: t.Integer({
      maximum: 9007199254740991,
      description: 'ID of the related transaction',
    }),
    key: t.String({ description: 'Key of the transaction information' }),
    value: t.Optional(t.String({ description: 'Value of the transaction information' })),
  },
  { example: { id: 0, id_transaction: 0, key: '', value: '' } },
)

export const TransactionsClusterSchema = t.Object(
  {
    created_by: t.Optional(t.String()),
    enabled: t.Boolean({ default: true }),
    id: t.Integer({ maximum: 9007199254740991 }),
    id_account: t.Integer({ maximum: 9007199254740991 }),
    id_category: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mean_amount: t.Number({ format: 'float' }),
    median_increment: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_date: t.Optional(t.Date()),
    wording: t.String(),
  },
  {
    example: {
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
  },
)

export const TransferSchema = t.Object(
  {
    account_balance: t.Optional(
      t.Number({ format: 'float', description: 'Balance of the account just before the transfer' }),
    ),
    account_iban: t.Optional(t.String({ description: 'IBAN of the debited account' })),
    amount: t.Number({ format: 'float', description: 'Amount of the transfer' }),
    beneficiary_label: t.Optional(
      t.String({
        description:
          "Label of the beneficiary (needed for transfer to other beneficiary type than 'recipient')",
      }),
    ),
    beneficiary_number: t.Optional(
      t.String({
        description:
          'Beneficiary bank identifier value like recipient webid, iban: EX6713281847025300290000062 or phone_number: 06XXXXXX',
      }),
    ),
    beneficiary_type: t.String({
      description:
        "Type of beneficiary number, for example: 'recipient' (in bank recipient list), 'iban' or 'phone_number'",
      default: 'recipient',
    }),
    currency: t.Optional(t.Object({}, { description: 'Currency of the object' })),
    error: t.Optional(t.String({ description: 'Error message during transfer, if any' })),
    exec_date: t.Date({ description: 'Date when the transfer will be operated by the bank' }),
    fees: t.Optional(t.Number({ format: 'float', description: 'Fees taken by the bank' })),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of transfer' }),
    id_account: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the debited account' }),
    ),
    id_recipient: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the recipient' }),
    ),
    id_transaction: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'If found, ID of the related transaction',
      }),
    ),
    id_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related user' }),
    ),
    label: t.Optional(t.String({ description: 'Label of the transfer' })),
    recipient_iban: t.Optional(
      t.String({ description: 'IBAN of the recipient in bank recipient list' }),
    ),
    register_date: t.Date({ description: 'Date when the transfer has been registered' }),
    state: t.String({
      description:
        'State of the transfer (created, scheduled, validating, pending, coming, done, canceled, transactionNotFound, deleted, error, bug)',
    }),
    validate_mechanism: t.Optional(
      t.String({
        description: 'Authentication method used to validate transfer (credentials or webauth)',
      }),
    ),
    webid: t.Optional(t.String({ description: 'WebID of the transfer' })),
  },
  {
    example: {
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
    description: 'This is a representation of a transfer.',
  },
)

export const TransferLogSchema = t.Object(
  {
    error: t.Optional(t.String({ description: 'Error message during transfer, if any' })),
    fields: t.Optional(
      t.String({
        description:
          'Fields for transfer in additionalInformationNeeded state with background option',
      }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the transfer log entry' }),
    id_file: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related file' }),
    ),
    id_transfer: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the related transfer' }),
    ),
    request_data: t.Optional(
      t.String({ description: 'Data stored related to user who has requested the transfer' }),
    ),
    state: t.Optional(
      t.String({
        description:
          'State of the transfer (created, scheduled, validating, pending, done, canceled, error, bug)',
      }),
    ),
    timestamp: t.Date({
      description: 'Timestamp of the log',
      default: '<function datetime.now at 0x7f5740ef6510>',
    }),
  },
  {
    example: {
      error: '',
      id: 0,
      id_file: 0,
      id_transfer: 0,
      request_data: '',
      state: '',
      timestamp: '<function datetime.now at 0x7f5740ef6510>',
    },
  },
)

export const UserSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991 }),
    platform: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    signin: t.Date({ default: '<function datetime.now at 0x7f5740c71620>' }),
  },
  { example: { id: 0, platform: '', signin: '<function datetime.now at 0x7f5740c71620>' } },
)

export const UserAlertSchema = t.Object(
  {
    apply: t.Optional(t.String()),
    balance_max: t.Optional(t.Number({ format: 'float', default: 10000 })),
    balance_min1: t.Optional(t.Number({ format: 'float', default: 500 })),
    balance_min2: t.Optional(t.Number({ format: 'float', default: 0 })),
    date_range: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    enabled: t.Optional(t.Boolean({ default: true })),
    expense_max: t.Optional(t.Number({ format: 'float', default: 500 })),
    id: t.Integer({ maximum: 9007199254740991 }),
    income_max: t.Optional(t.Number({ format: 'float', default: 500 })),
    resume_enabled: t.Optional(t.Boolean({ default: true })),
    resume_frequency: t.Integer({ maximum: 9007199254740991, default: 7 }),
    transaction_types: t.Optional(t.String()),
    type: t.String({ default: 'transactions' }),
    value_type: t.String({ default: 'flat' }),
  },
  {
    example: {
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
    description:
      '/!\\ Careful we use default value from database if present\n\n    For more information see AlertsPlugin.init',
  },
)

export const WebhookSchema = t.Object(
  {
    add_to_data: t.Optional(t.String({ description: 'json value to describe data to add' })),
    created: t.Date({ description: 'Date of the webhook creation' }),
    deleted: t.Optional(t.Date({ description: 'Date of the webhook deletion' })),
    flush_fail: t.Optional(
      t.String({ description: 'json value to store last related webhook data flushing fail' }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the webhook' }),
    id_auth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the authentication process' }),
    ),
    id_event: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the webhook event' }),
    ),
    id_service: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the service' }),
    ),
    id_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the emitter user' }),
    ),
    updated: t.Date({ description: 'Date of the webhook last update' }),
    url: t.Optional(t.String({ description: 'URL of the webhook' })),
  },
  {
    example: {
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
  },
)

export const WebhookDataSchema = t.Object(
  {
    created: t.Date({ description: 'Timestamp when the hook data was generated' }),
    data: t.Optional(t.String({ description: 'Data emitted' })),
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the webhook data' }),
    id_resource: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'a changing ID used to filter webhookdata depending on the event triggered',
      }),
    ),
    id_service: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the recipient service' }),
    ),
    id_user: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the emitter user' }),
    ),
    id_webhook: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the webhook' }),
    ),
    mimetype: t.Optional(t.String({ description: 'Mimetype of the data' })),
    success: t.Optional(
      t.Date({ description: 'Timestamp when the hook has been successfully called' }),
    ),
  },
  {
    example: {
      created: '2021-08-23 10:35:44.613621',
      id: 0,
      id_resource: 0,
      id_service: 0,
      id_user: 0,
      id_webhook: 0,
      mimetype: '',
      success: '2021-08-23 10:35:44.613701',
    },
  },
)

export const WebhookLogSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, description: 'ID of the log' }),
    id_service: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the service' }),
    ),
    id_user: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID of the user' })),
    id_webhook_data: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the webhook data' }),
    ),
    next_try: t.Optional(
      t.Date({ description: 'If the log is an error, do not retry to push before this timestamp' }),
    ),
    response_code: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Return code of the reply to the hook' }),
    ),
    response_date: t.Optional(t.Date({ description: 'Timestamp of the reply to the hook' })),
    timestamp: t.Date({ description: 'Timestamp when the hook was sent' }),
  },
  {
    example: {
      id: 0,
      id_service: 0,
      id_user: 0,
      id_webhook_data: 0,
      next_try: '2021-08-23 10:35:44.614914',
      response_code: 0,
      response_date: '2021-08-23 10:35:44.614448',
      timestamp: '2021-08-23 10:35:44.614374',
    },
  },
)
