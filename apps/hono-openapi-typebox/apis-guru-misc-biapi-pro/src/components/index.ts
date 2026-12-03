import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccessSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    id: Type.Integer(),
    id_profile: Type.Integer(),
    id_role: Type.Optional(Type.Integer()),
    id_user: Type.Optional(Type.Integer()),
  },
  { ref: 'Access', examples: [{ email: '', id: 0, id_profile: 0, id_role: 0, id_user: 0 }] },
)

export type Access = Static<typeof AccessSchema>

export const AccountSchema = Type.Object(
  {
    balance: Type.Number({ description: 'Balance of the account' }),
    bookmarked: Type.Integer({ description: 'This account has been bookmarked by user' }),
    coming: Type.Optional(
      Type.Number({ description: 'Amount of coming operations not yet debited', default: 0 }),
    ),
    company_name: Type.Optional(
      Type.String({
        description: 'Name of the company holding the employee savings of the account',
      }),
    ),
    currency: Type.Optional(Type.Object({}, { description: 'Account currency' })),
    deleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'This account is not found on the website anymore',
      }),
    ),
    disabled: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'This account has been deleted by user and will not be synchronized anymore',
      }),
    ),
    display: Type.Optional(
      Type.Boolean({ description: 'Display this account in accounts list', default: true }),
    ),
    error: Type.Optional(
      Type.String({ description: 'If the last update has failed, the error code' }),
    ),
    iban: Type.Optional(Type.String({ description: 'Account IBAN' })),
    id: Type.Integer({ description: 'ID of the account' }),
    id_connection: Type.Optional(Type.Integer({ description: 'ID of the related connection' })),
    id_parent: Type.Optional(Type.Integer({ description: 'Id of the parent account' })),
    id_source: Type.Optional(Type.Integer({ description: 'ID of the related connection source' })),
    id_type: Type.Optional(Type.Integer({ description: 'ID of the account type' })),
    id_user: Type.Optional(Type.Integer({ description: 'ID of the related user' })),
    last_update: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last successful update of the account' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the account' })),
    number: Type.Optional(Type.String({ description: 'Account number' })),
    opening_date: Type.Optional(
      Type.String({ format: 'date', description: 'Opening date of the account' }),
    ),
    original_name: Type.String({ description: 'Original name of the account on the bank' }),
    ownership: Type.Optional(
      Type.String({ description: 'Relationship between the credentials owner and the account' }),
    ),
    usage: Type.Optional(
      Type.String({
        description: 'Account usage (if not set by the user, displays the value of original_usage)',
      }),
    ),
    webid: Type.Optional(Type.String({ description: 'Account webid' })),
  },
  {
    ref: 'Account',
    examples: [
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
  },
)

export type Account = Static<typeof AccountSchema>

export const AccountLogSchema = Type.Object(
  {
    balance: Type.Number({ description: 'Balanced recorded' }),
    coming: Type.Optional(Type.Number({ description: 'Coming debit recorded', default: 0 })),
    error: Type.Optional(Type.String({ description: 'If fail, contains the error code' })),
    error_message: Type.Optional(
      Type.String({ description: 'If fail, error message received from bank or provider' }),
    ),
    id: Type.Integer({ description: 'ID of the log' }),
    id_account: Type.Integer({ description: 'ID of the related account' }),
    id_connection_log: Type.Optional(
      Type.Integer({ description: 'ID of the related connection log' }),
    ),
    id_connector: Type.Optional(Type.Integer({ description: 'provider id' })),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of log',
        default: '<function datetime.now at 0x7f5740ee1950>',
      }),
    ),
  },
  {
    ref: 'AccountLog',
    examples: [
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
  },
)

export type AccountLog = Static<typeof AccountLogSchema>

export const AccountTypeSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ description: 'Color of the account type (hexdecimal)' })),
    display_name: Type.String({ description: 'Name to display in singular' }),
    display_name_p: Type.String({ description: 'Name to display in plurial' }),
    id: Type.Integer({ description: 'ID of the account type' }),
    id_parent: Type.Optional(Type.Integer({ description: 'Id of the parent type' })),
    is_invest: Type.Optional(
      Type.Boolean({ description: 'Is it an investment account', default: false }),
    ),
    name: Type.String({ description: 'Name of the account type' }),
    product: Type.Optional(Type.String({ description: 'Product associated with the account' })),
    weboob_type_id: Type.Integer({ description: 'Map to the weboob_type_id' }),
  },
  {
    ref: 'AccountType',
    examples: [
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
  },
)

export type AccountType = Static<typeof AccountTypeSchema>

export const AlertSchema = Type.Object(
  {
    id: Type.Integer(),
    id_account: Type.Optional(Type.Integer({ description: 'ID of the related account' })),
    id_investment: Type.Optional(Type.Integer({ description: 'ID of the related investment' })),
    id_transaction: Type.Optional(Type.Integer({ description: 'ID of the related transaction' })),
    id_user: Type.Integer({ description: 'ID of the related user' }),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date of the alerts emission',
        default: '<function datetime.now at 0x7f5740d7b510>',
      }),
    ),
    type: Type.String({ description: 'Type of the alert' }),
    value: Type.Number({ description: 'Amount related to the alert' }),
  },
  {
    ref: 'Alert',
    examples: [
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
  },
)

export type Alert = Static<typeof AlertSchema>

export const AuthProviderSchema = Type.Object(
  {
    id: Type.Integer(),
    name: Type.String({ description: 'Name to differentiate the authentication type' }),
    type: Type.String({ description: 'Authentication type to use when pushing the webhook' }),
  },
  { ref: 'AuthProvider', examples: [{ id: 0, name: '', type: '' }] },
)

export type AuthProvider = Static<typeof AuthProviderSchema>

export const CategorySchema = Type.Object(
  {
    color: Type.String({ description: 'Color of the category' }),
    id: Type.Integer({ description: 'ID of the category' }),
    id_logo: Type.Optional(Type.Integer({ description: 'ID of the logo' })),
    id_parent_category: Type.Integer({
      description:
        'ID of the parent category. If this is a parent category, it will be equal to its own ID',
    }),
    id_parent_category_in_menu: Type.Integer({
      description: 'ID of the parent category to be displayed',
    }),
    id_user: Type.Optional(
      Type.Integer({ description: 'If not null, this category is specific to a user' }),
    ),
    income: Type.Optional(
      Type.Boolean({
        description:
          'Is an income category. If null, this is both an income and an expense category',
      }),
    ),
    name: Type.String({ description: 'Name of the category' }),
    name_displayed: Type.Optional(Type.String({ description: 'Displayed name, with HTML tags' })),
    refundable: Type.Boolean({
      description: 'This category accepts opposite sign of transactions',
    }),
  },
  {
    ref: 'Category',
    examples: [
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
  },
)

export type Category = Static<typeof CategorySchema>

export const CertificateSchema = Type.Object(
  {
    created: Type.String({ format: 'date-time' }),
    id: Type.Integer(),
    id_private_key_file: Type.Integer(),
    id_public_key_file: Type.Integer(),
    type: Type.String(),
  },
  {
    ref: 'Certificate',
    examples: [
      {
        created: '2021-08-23 10:35:44.254863',
        id: 0,
        id_private_key_file: 0,
        id_public_key_file: 0,
        type: '',
      },
    ],
  },
)

export type Certificate = Static<typeof CertificateSchema>

export const ClientSchema = Type.Object(
  {
    config: Type.Optional(Type.String({ description: 'customizable config' })),
    id: Type.Integer(),
    id_logo: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String({ default: '' })),
    private_key: Type.Optional(Type.String()),
    pro: Type.Optional(
      Type.Boolean({
        description: 'Should the client display the company manager page.',
        default: false,
      }),
    ),
    public_key: Type.Optional(Type.String()),
    redirect_uris: Type.Optional(Type.String({ default: '' })),
    secret: Type.String(),
  },
  {
    ref: 'Client',
    examples: [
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
  },
)

export type Client = Static<typeof ClientSchema>

export const ConfigLogSchema = Type.Object(
  {
    id: Type.Integer(),
    key: Type.String(),
    new_value: Type.Optional(Type.String()),
    origin: Type.Optional(
      Type.String({ description: 'The entity who made the config key modification' }),
    ),
    previous_value: Type.Optional(Type.String()),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the configuration key was changed',
        default: '<function datetime.now at 0x7f5740c0d9d8>',
      }),
    ),
    type: Type.String({ description: 'Action done on the config: add, update or delete' }),
  },
  {
    ref: 'ConfigLog',
    examples: [
      {
        id: 0,
        new_value: '',
        origin: '',
        previous_value: '',
        timestamp: '<function datetime.now at 0x7f5740c0d9d8>',
        type: '',
      },
    ],
  },
)

export type ConfigLog = Static<typeof ConfigLogSchema>

export const ConnectionSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description: 'This connection is active and will be automatically synced',
        default: true,
      }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Creation date',
        default: '<function datetime.now at 0x7f5740f1ad90>',
      }),
    ),
    id: Type.Integer({ description: 'ID of connection' }),
    id_connector: Type.Integer({ description: 'ID of the related connector' }),
    id_user: Type.Optional(Type.Integer({ description: 'ID of the related user' })),
    last_push: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last successful push' }),
    ),
    last_update: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last successful update' }),
    ),
    next_try: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date of next synchronization' }),
    ),
  },
  {
    ref: 'Connection',
    examples: [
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
  },
)

export type Connection = Static<typeof ConnectionSchema>

export const ConnectionLogSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'If fail, contains the error code' })),
    error_message: Type.Optional(
      Type.String({ description: 'If fail, error message received from connector' }),
    ),
    error_uid: Type.Optional(Type.String({ description: 'MD5 hash of the exception backtrace' })),
    fields: Type.Optional(
      Type.String({
        description:
          'Fields for connection in additionalInformationNeeded state with background option',
      }),
    ),
    id: Type.Integer({ description: 'ID of the log' }),
    id_connection: Type.Integer({ description: 'ID of the connection' }),
    id_connector: Type.Optional(Type.Integer({ description: 'ID of the connector' })),
    id_source: Type.Optional(Type.Integer({ description: 'ID of the related connection source' })),
    id_user: Type.Optional(Type.Integer({ description: 'ID of the user' })),
    login: Type.Optional(Type.String({ description: 'bcrypt hash of the login' })),
    nb_accounts: Type.Optional(
      Type.Integer({ description: 'In case of bank connection, number of accounts' }),
    ),
    next_try: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'If fail, the date represents the next try to connect',
      }),
    ),
    session_folder_id: Type.Optional(Type.String({ description: 'Session folder uid' })),
    start: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the synchronization has started',
      }),
    ),
    statut: Type.Optional(Type.Integer({ description: 'Status of user (1 = charged user)' })),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of log, when the synchronization has finished',
        default: '<function datetime.now at 0x7f5740f766a8>',
      }),
    ),
    worker: Type.Optional(Type.String({ description: 'Worker used to do synchronization' })),
  },
  {
    ref: 'ConnectionLog',
    examples: [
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
  },
)

export type ConnectionLog = Static<typeof ConnectionLogSchema>

export const ConnectionSourceSchema = Type.Object(
  {
    access_expire: Type.Optional(
      Type.String({ format: 'date-time', description: 'Expiration date of the access' }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Creation date of the connection source',
        default: '<function datetime.now at 0x7f5740f46510>',
      }),
    ),
    disabled: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'This source is not used to synchronize the connection',
      }),
    ),
    expire: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Expiration of the connection source. Used to purge the connection in case completion was not finished',
      }),
    ),
    id: Type.Integer({ description: 'ID of connection' }),
    id_connection: Type.Integer({ description: 'ID of the related connection' }),
    id_connector_source: Type.Integer({ description: 'ID of the related connector source' }),
    last_update: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last successful update' }),
    ),
    name: Type.String({ description: 'Name of the connection source' }),
    next_try: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date of next synchronization' }),
    ),
    state: Type.Optional(
      Type.String({ description: 'If the last update has failed, the state code' }),
    ),
  },
  {
    ref: 'ConnectionSource',
    examples: [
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
  },
)

export type ConnectionSource = Static<typeof ConnectionSourceSchema>

export const ConnectorSchema = Type.Object(
  {
    auth_mechanism: Type.Optional(Type.String({ description: 'Authentication mechanism to use' })),
    beta: Type.Optional(
      Type.Boolean({
        description: 'If true, this connector is perhaps unstable :)',
        default: false,
      }),
    ),
    charged: Type.Optional(
      Type.Boolean({ description: 'Usage of this connector is charged', default: true }),
    ),
    code: Type.Optional(Type.String({ description: 'Bank code' })),
    color: Type.Optional(Type.String({ description: 'Main color of the bank or provider' })),
    hidden: Type.Optional(
      Type.Boolean({ description: 'This connector is hidden from your users', default: false }),
    ),
    id: Type.Integer({ description: 'ID of the connector' }),
    months_to_fetch: Type.Optional(
      Type.Integer({ description: 'How many months of history to fetch' }),
    ),
    name: Type.String({ description: 'Name of the bank or provider' }),
    restricted: Type.Optional(
      Type.Boolean({
        description: 'If true, new connections cannot be added with this connector',
        default: false,
      }),
    ),
    siret: Type.Optional(Type.String({ description: 'SIRET code for Bill modules' })),
    slug: Type.Optional(Type.String()),
    sync_frequency: Type.Optional(
      Type.Number({ description: 'How many days to wait between syncs' }),
    ),
    uuid: Type.String({ description: 'Unique connector identifier' }),
  },
  {
    ref: 'Connector',
    examples: [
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
  },
)

export type Connector = Static<typeof ConnectorSchema>

export const ConnectorCategorySchema = Type.Object(
  {
    id: Type.Integer({ description: 'ID of the bank category' }),
    name: Type.Optional(Type.String({ description: 'Name of the category', default: 'false' })),
  },
  { ref: 'ConnectorCategory', examples: [{ id: 0, name: false }] },
)

export type ConnectorCategory = Static<typeof ConnectorCategorySchema>

export const ConnectorLogoSchema = Type.Object(
  {
    id: Type.Integer(),
    id_connector: Type.Integer({ description: 'ID of the connector' }),
    id_file: Type.Integer({ description: 'Id of the Bank/Provider Logo' }),
    type: Type.Optional(Type.String({ description: "Logo's type" })),
  },
  { ref: 'ConnectorLogo', examples: [{ id: 0, id_connector: 0, id_file: 0, type: '' }] },
)

export type ConnectorLogo = Static<typeof ConnectorLogoSchema>

export const ConnectorSourceSchema = Type.Object(
  {
    auth_mechanism: Type.Optional(Type.String({ description: 'Authentication mechanism to use' })),
    disabled: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'This source is not used to synchronize the connection',
      }),
    ),
    disabled_capabilities: Type.Optional(
      Type.String({
        description: 'Comma separated list of capabilities disabled on this connector source',
      }),
    ),
    fallback: Type.Optional(
      Type.String({ description: 'Name of the source this fallback is for' }),
    ),
    id: Type.Integer({ description: 'ID of the connector source' }),
    id_connector: Type.Integer({ description: 'ID of the connector' }),
    id_weboob: Type.String(),
    name: Type.String({ description: 'Name of the source' }),
    priority: Type.Optional(
      Type.Integer({ description: 'The source priority order for the synchronization' }),
    ),
    stability: Type.Optional(Type.String({ description: 'last known stability' })),
  },
  {
    ref: 'ConnectorSource',
    examples: [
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
  },
)

export type ConnectorSource = Static<typeof ConnectorSourceSchema>

export const ConnectorSourceFieldSchema = Type.Object(
  {
    id_connector_source: Type.Integer({ description: 'ID of the related connector source' }),
    label: Type.String({ description: 'Label to display to user' }),
    name: Type.String({ description: 'Name of the config' }),
    regex: Type.Optional(Type.String({ description: 'If set, the value must match this regexp' })),
    required: Type.Optional(
      Type.Boolean({
        description: 'If true, config has to be set to use this source',
        default: true,
      }),
    ),
    secret: Type.Optional(
      Type.Boolean({ description: 'If true, value must be hidden on fronts', default: true }),
    ),
    type: Type.Optional(Type.String({ description: 'Type of config', default: 'text' })),
  },
  {
    ref: 'ConnectorSourceField',
    examples: [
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
  },
)

export type ConnectorSourceField = Static<typeof ConnectorSourceFieldSchema>

export const CurrencySchema = Type.Object(
  {
    crypto: Type.Optional(
      Type.Boolean({ description: 'It is a crypto currency or not', default: false }),
    ),
    datetime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time and date of Market Cap (for cryptos)',
      }),
    ),
    id: Type.String({ description: 'ISO 4217 code used as ID' }),
    marketcap: Type.Optional(Type.Number({ description: 'Market Capitalization in EUR' })),
    precision: Type.Optional(
      Type.Integer({ description: 'Numbers of significant digits', default: 2 }),
    ),
    prefix: Type.Optional(
      Type.Boolean({ description: 'Amount is prefixed or not by the currency', default: false }),
    ),
    symbol: Type.String({ description: 'Symbol representing the currency' }),
  },
  {
    ref: 'Currency',
    examples: [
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
  },
)

export type Currency = Static<typeof CurrencySchema>

export const DeviceSchema = Type.Object(
  {
    debug: Type.Optional(Type.Boolean({ default: false })),
    id: Type.Integer(),
    id_token: Type.Integer(),
    last_update: Type.Optional(
      Type.String({ format: 'date-time', default: '<function datetime.now at 0x7f5740d2bd90>' }),
    ),
    notification_token: Type.String(),
    type: Type.String(),
    version: Type.String(),
  },
  {
    ref: 'Device',
    examples: [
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
  },
)

export type Device = Static<typeof DeviceSchema>

export const DocumentSchema = Type.Object(
  {
    currency: Type.Optional(Type.Object({}, { description: 'Document currency' })),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    duedate: Type.Optional(Type.String({ format: 'date' })),
    has_file_on_website: Type.Optional(
      Type.Boolean({
        description: 'Boolean to set if file is available on website',
        default: true,
      }),
    ),
    id: Type.Integer(),
    id_category: Type.Optional(Type.Integer()),
    id_file: Type.Optional(Type.Integer()),
    id_subscription: Type.Optional(Type.Integer()),
    id_thumbnail: Type.Optional(Type.Integer()),
    id_type: Type.Optional(Type.Integer()),
    id_user: Type.Integer(),
    income: Type.Optional(Type.Boolean({ default: true })),
    issuer: Type.Optional(Type.String()),
    last_update: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last successful update of the document' }),
    ),
    name: Type.Optional(Type.String()),
    number: Type.Optional(Type.String()),
    readonly: Type.Optional(Type.Boolean({ default: true })),
    timestamp: Type.Optional(
      Type.String({ format: 'date-time', default: '<function datetime.now at 0x7f5740bab6a8>' }),
    ),
    total_amount: Type.Optional(Type.Number()),
    untaxed_amount: Type.Optional(Type.Number()),
    vat: Type.Optional(Type.Number()),
    webid: Type.Optional(Type.String()),
  },
  {
    ref: 'Document',
    examples: [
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
  },
)

export type Document = Static<typeof DocumentSchema>

export const DocumentTypeSchema = Type.Object(
  {
    attacheable: Type.Optional(Type.Boolean({ default: true })),
    id: Type.Integer(),
    name: Type.String(),
  },
  { ref: 'DocumentType', examples: [{ attacheable: true, id: 0, name: '' }] },
)

export type DocumentType = Static<typeof DocumentTypeSchema>

export const FieldSchema = Type.Object(
  {
    auth_mechanisms: Type.Optional(
      Type.String({ description: 'Authentication mechanisms this field is used for' }),
    ),
    connector_sources: Type.Optional(
      Type.String({ description: 'Sources this field is used for' }),
    ),
    ephemeral: Type.Optional(
      Type.Boolean({ description: 'This field will not be saved in database', default: false }),
    ),
    id: Type.Integer({ description: 'ID of the field' }),
    id_connector: Type.Integer({ description: 'ID of the related connector' }),
    label: Type.String({ description: 'Label to display to user' }),
    name: Type.String({ description: 'Name of the field' }),
    regex: Type.Optional(Type.String({ description: 'If set, the value must match this regexp' })),
    required: Type.Optional(
      Type.Boolean({
        description: 'If true, field has to be set to synchronize the connection',
        default: true,
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Type of field (text, password, list, hidden)', default: 'text' }),
    ),
    value: Type.Optional(Type.String({ description: 'Default value of the field' })),
  },
  {
    ref: 'Field',
    examples: [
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
  },
)

export type Field = Static<typeof FieldSchema>

export const FileSchema = Type.Object(
  {
    content_type: Type.String(),
    file_size: Type.Integer(),
    filename: Type.String(),
    id: Type.Integer(),
  },
  { ref: 'File', examples: [{ content_type: '', file_size: 0, filename: '', id: 0 }] },
)

export type File = Static<typeof FileSchema>

export const GroupSchema = Type.Object(
  {
    color: Type.Optional(Type.String()),
    conf: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    id: Type.Integer(),
    id_logo: Type.Optional(Type.Integer()),
    id_parent_group: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  {
    ref: 'Group',
    examples: [
      { color: '', conf: '', email: '', id: 0, id_logo: 0, id_parent_group: 0, name: '', url: '' },
    ],
  },
)

export type Group = Static<typeof GroupSchema>

export const HashTableSchema = Type.Object(
  {
    display: Type.Optional(Type.Boolean({ default: true })),
    income: Type.Boolean(),
    nature: Type.String(),
    wording: Type.String(),
  },
  { ref: 'HashTable', examples: [{ display: true, income: false, nature: '', wording: '' }] },
)

export type HashTable = Static<typeof HashTableSchema>

export const IdentityInfoSchema = Type.Object(
  {
    external_ref: Type.Optional(
      Type.String({ description: 'Label associated with the beneficiary account' }),
    ),
    id: Type.Integer(),
    id_user: Type.Optional(Type.Integer({ description: 'ID of a related user' })),
    identification: Type.Optional(Type.String({ description: 'Identification number' })),
    issuer: Type.Optional(Type.String({ description: 'issuer of the identification' })),
    kind: Type.Optional(Type.String({ description: 'Kind of the entity' })),
    scheme_name: Type.Optional(Type.String({ description: 'Identification number type' })),
  },
  {
    ref: 'IdentityInfo',
    examples: [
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
  },
)

export type IdentityInfo = Static<typeof IdentityInfoSchema>

export const InvestmentSchema = Type.Object(
  {
    code: Type.String({ description: 'Investment code' }),
    code_type: Type.Optional(Type.String({ description: 'Code type (ISIN of AMF)' })),
    deleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'If set, this investment has been removed from the website',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the investment' })),
    diff: Type.Optional(Type.Number({ description: 'Capital gain', default: 0 })),
    diff_percent: Type.Optional(
      Type.Number({ description: 'Capital gain in percent (between 0 and 1)' }),
    ),
    id: Type.Integer({ description: 'ID of the investment' }),
    id_account: Type.Integer({ description: 'ID of the related account' }),
    id_security: Type.Optional(Type.Integer({ description: 'ID of the related security' })),
    label: Type.String({ description: 'Label of the investment' }),
    last_update: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last update of the investment' }),
    ),
    original_currency: Type.Optional(Type.Object({}, { description: 'Original currency' })),
    original_diff: Type.Optional(
      Type.Number({ description: 'Capital gain in the original currency' }),
    ),
    original_unitprice: Type.Optional(
      Type.Number({ description: 'Current unit value in the original currency' }),
    ),
    original_unitvalue: Type.Optional(
      Type.Number({ description: 'Average buy price in the original currency' }),
    ),
    original_valuation: Type.Optional(
      Type.Number({ description: 'Valuation in original currency' }),
    ),
    portfolio_share: Type.Optional(Type.Number({ description: 'Percent of the portfolio' })),
    prev_diff: Type.Optional(Type.Number({ description: 'Capital gain from previous value' })),
    prev_vdate: Type.Optional(
      Type.String({ format: 'date', description: 'Value date of the previous value (prev_diff)' }),
    ),
    quantity: Type.Optional(Type.Number({ description: 'Quantity', default: 0 })),
    source: Type.Optional(
      Type.String({ description: 'Source of the ISIN code (website, notFound)' }),
    ),
    unitprice: Type.Optional(Type.Number({ description: 'Average buy price', default: 0 })),
    unitvalue: Type.Optional(Type.Number({ description: 'Current unit value', default: 0 })),
    valuation: Type.Optional(Type.Number({ description: 'Current valuation', default: 0 })),
    vdate: Type.Optional(Type.String({ format: 'date', description: 'Value date' })),
  },
  {
    ref: 'Investment',
    examples: [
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
  },
)

export type Investment = Static<typeof InvestmentSchema>

export const InvestmentValueSchema = Type.Object(
  {
    id: Type.Integer({ description: 'ID of the value' }),
    id_investment: Type.Integer({ description: 'ID of the related investment' }),
    original_currency: Type.Optional(Type.Object({}, { description: 'Original currency' })),
    original_unitvalue: Type.Optional(
      Type.Number({ description: 'Value on this date, in the original currency' }),
    ),
    unitvalue: Type.Number({ description: 'Value on this date' }),
    vdate: Type.String({ format: 'date', description: 'Date of this value' }),
  },
  {
    ref: 'InvestmentValue',
    examples: [
      {
        id: 0,
        id_investment: 0,
        original_currency: '',
        original_unitvalue: 0,
        unitvalue: 0,
        vdate: '2021-08-23',
      },
    ],
  },
)

export type InvestmentValue = Static<typeof InvestmentValueSchema>

export const KeywordSchema = Type.Object(
  {
    id: Type.Integer(),
    id_category: Type.Integer(),
    income: Type.Boolean(),
    keyword: Type.String(),
    priority: Type.Integer(),
  },
  {
    ref: 'Keyword',
    examples: [{ id: 0, id_category: 0, income: false, keyword: '', priority: 0 }],
  },
)

export type Keyword = Static<typeof KeywordSchema>

export const LockedUserSchema = Type.Object(
  {
    id_user: Type.Integer(),
    timestamp: Type.Optional(
      Type.String({ format: 'date-time', default: '<function datetime.now at 0x7f5740d00c80>' }),
    ),
    worker: Type.Optional(Type.String()),
  },
  {
    ref: 'LockedUser',
    examples: [{ id_user: 0, timestamp: '<function datetime.now at 0x7f5740d00c80>', worker: '' }],
  },
)

export type LockedUser = Static<typeof LockedUserSchema>

export const MarketOrderSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({ description: 'Total amount of the market order', default: 0 }),
    ),
    code: Type.Optional(
      Type.String({ description: 'ISIN code of the investment associated with the market order' }),
    ),
    created: Type.String({
      format: 'date-time',
      description: 'Insertion date of the market order in bi_market_order',
    }),
    date: Type.Optional(
      Type.String({ format: 'date', description: 'Creation date of the market order' }),
    ),
    deleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'If set, this market order has been removed from the website',
      }),
    ),
    execution_date: Type.Optional(
      Type.String({ format: 'date', description: 'Execution date of the market order' }),
    ),
    id: Type.Integer({ description: 'ID of the market order' }),
    id_account: Type.Integer({ description: 'ID of the related account' }),
    label: Type.String({ description: 'Label of the investment associated with the market order' }),
    last_update: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last update of the market order' }),
    ),
    ordervalue: Type.Optional(
      Type.Number({
        description:
          'Limit value or trigger value, only relevant if the order type is LIMIT or TRIGGER',
        default: 0,
      }),
    ),
    payment_method: Type.Optional(
      Type.String({
        description: "Payment method for the market order (usually 'SRD' or 'Comptant')",
      }),
    ),
    quantity: Type.Optional(
      Type.Number({ description: 'Quantity of stock shares in the market order', default: 0 }),
    ),
    state: Type.Optional(Type.String({ description: 'Current state of the market order' })),
    stock_market: Type.Optional(
      Type.String({ description: 'Stock market on which the order was executed' }),
    ),
    unitprice: Type.Optional(
      Type.Number({
        description: 'Value of the stock at the moment of the market order',
        default: 0,
      }),
    ),
    unitvalue: Type.Optional(
      Type.Number({
        description: 'Current value of the stock associated with the market order',
        default: 0,
      }),
    ),
    validity_date: Type.Optional(
      Type.String({ format: 'date', description: 'Validity date of the market order' }),
    ),
    webid: Type.Optional(Type.String({ description: 'Weboob ID of the market order' })),
  },
  {
    ref: 'MarketOrder',
    examples: [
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
  },
)

export type MarketOrder = Static<typeof MarketOrderSchema>

export const OidcWhitelistSchema = Type.Object(
  { id: Type.Integer(), redirect_uri: Type.String({ description: 'authorized redirect uri' }) },
  { ref: 'OidcWhitelist', examples: [{ id: 0, redirect_uri: '' }] },
)

export type OidcWhitelist = Static<typeof OidcWhitelistSchema>

export const PaymentSchema = Type.Object(
  {
    client_redirect_uri: Type.Optional(
      Type.String({ description: 'URL to redirecting to client' }),
    ),
    error_code: Type.Optional(Type.String({ description: 'In case of error, the error code' })),
    error_description: Type.Optional(Type.String({ description: 'Error message' })),
    id: Type.Integer(),
    register_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date of payment registration' }),
    ),
    state: Type.Optional(Type.String({ description: 'State of the payment' })),
    validate_uri: Type.Optional(Type.String({ description: 'URL to validate payment' })),
  },
  {
    ref: 'Payment',
    examples: [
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
  },
)

export type Payment = Static<typeof PaymentSchema>

export const PaymentAccountSchema = Type.Object(
  {
    disabled_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date at which the entry was disabled' }),
    ),
    id: Type.Integer(),
    id_account: Type.Optional(Type.Integer({ description: 'ID of a related account' })),
    identification: Type.Optional(Type.String({ description: 'Account identification number' })),
    issuer: Type.Optional(
      Type.String({ description: 'Issuer or bic associated with the account' }),
    ),
    label: Type.Optional(
      Type.String({ description: 'Label associated with the beneficiary account' }),
    ),
    scheme_name: Type.Optional(Type.String({ description: 'Account number type' })),
  },
  {
    ref: 'PaymentAccount',
    examples: [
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
  },
)

export type PaymentAccount = Static<typeof PaymentAccountSchema>

export const PaymentLogSchema = Type.Object(
  {
    error_code: Type.Optional(Type.String({ description: 'In case of error, the error code' })),
    error_description: Type.Optional(Type.String({ description: 'Error message' })),
    id: Type.Integer(),
    id_file: Type.Optional(Type.Integer({ description: 'ID of the related payment file' })),
    id_payment: Type.Optional(Type.Integer({ description: 'ID of the related payment' })),
    state: Type.Optional(Type.String({ description: 'State of the payment' })),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of the log',
        default: '<function datetime.now at 0x7f5740047f28>',
      }),
    ),
  },
  {
    ref: 'PaymentLog',
    examples: [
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
  },
)

export type PaymentLog = Static<typeof PaymentLogSchema>

export const PocketSchema = Type.Object(
  {
    availability_date: Type.Optional(
      Type.String({ format: 'date', description: 'Availability date of the pocket' }),
    ),
    condition: Type.Optional(
      Type.String({ description: 'Withdrawal condition of the pocket', default: 'inconnu' }),
    ),
    deleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'If set, this pocket has been removed from the website',
      }),
    ),
    id: Type.Integer({ description: 'ID of the pocket' }),
    id_account: Type.Integer({ description: 'ID of the related account' }),
    id_investment: Type.Integer({ description: 'ID of the related investment' }),
    label: Type.Optional(Type.String({ description: 'Label of the pocket' })),
    last_update: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last update of the pocket' }),
    ),
    quantity: Type.Optional(Type.Number({ description: 'Quantity of stocks', default: 0 })),
    value: Type.Number({ description: 'Value of the pocket' }),
  },
  {
    ref: 'Pocket',
    examples: [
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
  },
)

export type Pocket = Static<typeof PocketSchema>

export const ProfileSchema = Type.Object(
  {
    admin: Type.Optional(Type.Boolean({ default: false })),
    conf: Type.Optional(Type.String()),
    email: Type.String(),
    id: Type.Integer(),
    id_user: Type.Integer(),
    lang: Type.Optional(Type.String()),
    role: Type.Optional(
      Type.Union([Type.Literal('admin'), Type.Literal('ser')], { default: 'admin' }),
    ),
    statut: Type.Optional(Type.Integer({ default: 0 })),
  },
  {
    ref: 'Profile',
    examples: [{ admin: false, conf: '', id: 0, id_user: 0, lang: '', role: 'admin', statut: 0 }],
  },
)

export type Profile = Static<typeof ProfileSchema>

export const Psd2RegistrationSchema = Type.Object(
  {
    id: Type.Integer(),
    id_connector_source: Type.Optional(Type.Integer({ description: 'ID of the connector source' })),
    status: Type.String({ description: 'Current status: created/updated/error' }),
  },
  { ref: 'Psd2Registration', examples: [{ id: 0, id_connector_source: 0, status: '' }] },
)

export type Psd2Registration = Static<typeof Psd2RegistrationSchema>

export const Psd2RegistrationLogSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time', description: 'When this row was created' }),
    error_message: Type.Optional(
      Type.String({ description: 'If fail, error message received from connector' }),
    ),
    id: Type.Integer(),
    id_psd2registration: Type.Optional(
      Type.Integer({ description: 'ID of the psd2 registration' }),
    ),
    type: Type.String({ description: 'Action done: create, update, delete' }),
  },
  {
    ref: 'Psd2RegistrationLog',
    description:
      'Keep traces of PSD2 registration calls.\n    The table is used by the plugin `psd2registration` to know:\n     - whether it must call `update` or `create` routes on the PSD2 APIs when the config is updated\n     - the list of PSD2 API to create (needed when a new connector is added)\n     - the list of broken connectors',
    examples: [
      {
        created_at: '2021-08-23 10:35:44.620718',
        error_message: '',
        id: 0,
        id_psd2registration: 0,
        type: '',
      },
    ],
  },
)

export type Psd2RegistrationLog = Static<typeof Psd2RegistrationLogSchema>

export const RecipientSchema = Type.Object(
  {
    add_verified: Type.Optional(
      Type.Boolean({ description: 'Was the recipient adding authorized' }),
    ),
    bank_name: Type.Optional(Type.String({ description: 'Bank of the recipient' })),
    category: Type.String({ description: 'Category in which the recipient is' }),
    currency: Type.Optional(Type.Object({}, { description: 'Currency of the object' })),
    deleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "The recipient isn't found anymore on the bank",
      }),
    ),
    enabled_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'It will be possible to do transfers to this recipient at this date',
      }),
    ),
    error: Type.Optional(Type.String({ description: 'Error message' })),
    expire: Type.Optional(Type.String({ format: 'date-time' })),
    fields: Type.Optional(
      Type.String({ description: 'Fields for recipient with additionalInformationNeeded state' }),
    ),
    iban: Type.Optional(Type.String({ description: 'IBAN of the recipient' })),
    id: Type.Integer({ description: 'ID of the recipient' }),
    id_account: Type.Integer({ description: 'ID of the related account' }),
    id_target_account: Type.Optional(
      Type.Integer({ description: 'ID of the target account, in case of internal recipient' }),
    ),
    label: Type.String({ description: 'Label of the recipient' }),
    last_update: Type.String({
      format: 'date-time',
      description: 'Last time we have fetched this recipient',
    }),
    state: Type.Optional(Type.String({ description: 'State of recipient' })),
    time_scraped: Type.Optional(
      Type.String({ format: 'date-time', description: "First time we've seen this recipient" }),
    ),
    webid: Type.Optional(Type.String({ description: 'Webid of the recipient' })),
  },
  {
    ref: 'Recipient',
    examples: [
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
  },
)

export type Recipient = Static<typeof RecipientSchema>

export const RecipientLogSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error message during recipient addition, if any' }),
    ),
    fields: Type.Optional(
      Type.String({
        description:
          'Fields for recipient in additionalInformationNeeded state with background option',
      }),
    ),
    id: Type.Integer({ description: 'ID of the transfer log entry' }),
    id_file: Type.Optional(Type.Integer({ description: 'ID of the related file' })),
    id_recipient: Type.Optional(Type.Integer({ description: 'ID of the related recipient' })),
    request_data: Type.Optional(
      Type.String({
        description: 'Data stored related to user who has requested the recipient addition',
      }),
    ),
    step: Type.Optional(
      Type.String({
        description:
          'Step of recipient addition, (add_recipient, asking_field, recipient addition validated, creation, storing_files)',
      }),
    ),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of the log',
        default: '<function datetime.now at 0x7f5740ef61e0>',
      }),
    ),
  },
  {
    ref: 'RecipientLog',
    examples: [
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
  },
)

export type RecipientLog = Static<typeof RecipientLogSchema>

export const SecuritySchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'ISIN code of the security' })),
    id: Type.Integer({ description: 'ID of the security' }),
    id_type: Type.Optional(Type.Integer({ description: 'ID of the security type' })),
    last_update: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last update of the security' }),
    ),
    name: Type.String({ description: 'Name of the security' }),
  },
  {
    ref: 'Security',
    examples: [
      { code: '', id: 0, id_type: 0, last_update: '2021-08-23 10:35:44.162155', name: '' },
    ],
  },
)

export type Security = Static<typeof SecuritySchema>

export const SubscriptionSchema = Type.Object(
  {
    deleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'This subscription is not found on the website anymore',
      }),
    ),
    disabled: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'This subscription has been deleted by user and will not be synchronized anymore',
      }),
    ),
    error: Type.Optional(
      Type.String({ description: 'If the last update has failed, the error code' }),
    ),
    id: Type.Integer({ description: 'ID of subscription' }),
    id_connection: Type.Optional(Type.Integer({ description: 'ID of related connection' })),
    id_source: Type.Optional(Type.Integer({ description: 'ID of the related connection source' })),
    id_user: Type.Optional(Type.Integer({ description: 'ID of related user' })),
    label: Type.String({ description: 'Label of the subscription' }),
    last_update: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Last successful update of the subscription',
      }),
    ),
    number: Type.String({ description: "Subscription's number" }),
    renewdate: Type.Optional(
      Type.String({ format: 'date', description: 'Next renew date, if any' }),
    ),
    subscriber: Type.Optional(Type.String({ description: 'Name of the subscriber' })),
    validity: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The subscription is valid until this date, if any',
      }),
    ),
  },
  {
    ref: 'Subscription',
    examples: [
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
  },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SubscriptionLogSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'If fail, contains the error code' })),
    error_message: Type.Optional(
      Type.String({ description: 'If fail, error message received from provider' }),
    ),
    id: Type.Integer({ description: 'ID of the log' }),
    id_connection_log: Type.Optional(
      Type.Integer({ description: 'ID of the related connection log' }),
    ),
    id_source: Type.Optional(Type.Integer({ description: 'ID of the related connection source' })),
    id_subscription: Type.Integer({ description: 'ID of the related subscription' }),
    nb_docs: Type.Optional(Type.Integer({ description: 'Number of docs on the subscription' })),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of log',
        default: '<function datetime.now at 0x7f5740bab400>',
      }),
    ),
  },
  {
    ref: 'SubscriptionLog',
    examples: [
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
  },
)

export type SubscriptionLog = Static<typeof SubscriptionLogSchema>

export const TermsOfServiceSchema = Type.Object(
  {
    created: Type.String({ format: 'date-time' }),
    deleted: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Integer(),
    version: Type.String(),
  },
  {
    ref: 'TermsOfService',
    examples: [
      {
        created: '2021-08-23 10:35:44.452486',
        deleted: '2021-08-23 10:35:44.452561',
        id: 0,
        version: '',
      },
    ],
  },
)

export type TermsOfService = Static<typeof TermsOfServiceSchema>

export const TransactionSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description: 'If false, PFM services will ignore this transaction',
        default: true,
      }),
    ),
    application_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Date considered by PFM services. It is used to change the month of a transaction, for example.',
      }),
    ),
    bdate: Type.Optional(
      Type.String({ format: 'date', description: 'Date used by the bank for the transaction' }),
    ),
    bdatetime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Datetime used by the bank' }),
    ),
    card: Type.Optional(Type.String({ description: 'Card number associated to the transaction' })),
    coming: Type.Boolean({ description: "If true, this transaction hasn't been yet debited" }),
    comment: Type.Optional(Type.String({ description: 'User comment' })),
    commission: Type.Optional(Type.Number({ description: 'Commission taken on the transaction' })),
    commission_currency: Type.Optional(Type.Object({}, { description: 'Commission currency' })),
    counterparty: Type.Optional(Type.String({ description: 'Counterparty' })),
    country: Type.Optional(Type.String({ description: 'Original country' })),
    date: Type.String({ format: 'date', description: 'Debit date' }),
    date_scraped: Type.String({
      format: 'date-time',
      description: 'Date when the transaction has been seen',
    }),
    datetime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Datetime of the debit of the transaction' }),
    ),
    deleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'If set, this transaction has been removed from the bank',
      }),
    ),
    gross_value: Type.Optional(Type.Number({ description: 'Gross value of the transaction' })),
    id: Type.Integer({ description: 'ID of the transaction' }),
    id_account: Type.Integer({ description: 'ID of the related account' }),
    id_category: Type.Optional(Type.Integer({ description: 'ID of the related category' })),
    id_cluster: Type.Optional(
      Type.Integer({ description: 'If the transaction is part of a cluster' }),
    ),
    last_update: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last update of the transaction' }),
    ),
    nature: Type.Optional(Type.String({ description: 'Type of transaction', default: 'inconnu' })),
    original_currency: Type.Optional(Type.Object({}, { description: 'Original currency' })),
    original_gross_value: Type.Optional(
      Type.Number({ description: 'Gross value in the original currency' }),
    ),
    original_value: Type.Optional(Type.Number({ description: 'Value in the original currency' })),
    original_wording: Type.String({ description: 'Full label of the transaction' }),
    rdate: Type.String({ format: 'date', description: 'Realization of the transaction' }),
    rdatetime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Datetime of the realization of the transaction',
      }),
    ),
    simplified_wording: Type.String({ description: 'Simplified label of the transaction' }),
    state: Type.Optional(
      Type.String({ description: 'Internal state of the transaction', default: 'new' }),
    ),
    stemmed_wording: Type.String({ description: 'Do not use it' }),
    value: Type.Optional(Type.Number({ description: 'Value of the transaction' })),
    vdate: Type.Optional(
      Type.String({ format: 'date', description: 'Value date of the transaction' }),
    ),
    vdatetime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Datetime of the Value of the transaction' }),
    ),
    webid: Type.Optional(Type.String({ description: 'Webid of the transaction' })),
    wording: Type.Optional(Type.String({ description: 'Label set by the user' })),
  },
  {
    ref: 'Transaction',
    examples: [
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
  },
)

export type Transaction = Static<typeof TransactionSchema>

export const TransactionInformationSchema = Type.Object(
  {
    id: Type.Integer({ description: 'ID of this transaction information' }),
    id_transaction: Type.Integer({ description: 'ID of the related transaction' }),
    key: Type.String({ description: 'Key of the transaction information' }),
    value: Type.Optional(Type.String({ description: 'Value of the transaction information' })),
  },
  { ref: 'TransactionInformation', examples: [{ id: 0, id_transaction: 0, key: '', value: '' }] },
)

export type TransactionInformation = Static<typeof TransactionInformationSchema>

export const TransactionsClusterSchema = Type.Object(
  {
    created_by: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean({ default: true })),
    id: Type.Integer(),
    id_account: Type.Integer(),
    id_category: Type.Optional(Type.Integer()),
    mean_amount: Type.Number(),
    median_increment: Type.Optional(Type.Integer()),
    next_date: Type.Optional(Type.String({ format: 'date' })),
    wording: Type.String(),
  },
  {
    ref: 'TransactionsCluster',
    examples: [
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
  },
)

export type TransactionsCluster = Static<typeof TransactionsClusterSchema>

export const TransferSchema = Type.Object(
  {
    account_balance: Type.Optional(
      Type.Number({ description: 'Balance of the account just before the transfer' }),
    ),
    account_iban: Type.Optional(Type.String({ description: 'IBAN of the debited account' })),
    amount: Type.Number({ description: 'Amount of the transfer' }),
    beneficiary_label: Type.Optional(
      Type.String({
        description:
          "Label of the beneficiary (needed for transfer to other beneficiary type than 'recipient')",
      }),
    ),
    beneficiary_number: Type.Optional(
      Type.String({
        description:
          'Beneficiary bank identifier value like recipient webid, iban: EX6713281847025300290000062 or phone_number: 06XXXXXX',
      }),
    ),
    beneficiary_type: Type.Optional(
      Type.String({
        description:
          "Type of beneficiary number, for example: 'recipient' (in bank recipient list), 'iban' or 'phone_number'",
        default: 'recipient',
      }),
    ),
    currency: Type.Optional(Type.Object({}, { description: 'Currency of the object' })),
    error: Type.Optional(Type.String({ description: 'Error message during transfer, if any' })),
    exec_date: Type.String({
      format: 'date',
      description: 'Date when the transfer will be operated by the bank',
    }),
    fees: Type.Optional(Type.Number({ description: 'Fees taken by the bank' })),
    id: Type.Integer({ description: 'ID of transfer' }),
    id_account: Type.Optional(Type.Integer({ description: 'ID of the debited account' })),
    id_recipient: Type.Optional(Type.Integer({ description: 'ID of the recipient' })),
    id_transaction: Type.Optional(
      Type.Integer({ description: 'If found, ID of the related transaction' }),
    ),
    id_user: Type.Optional(Type.Integer({ description: 'ID of the related user' })),
    label: Type.Optional(Type.String({ description: 'Label of the transfer' })),
    recipient_iban: Type.Optional(
      Type.String({ description: 'IBAN of the recipient in bank recipient list' }),
    ),
    register_date: Type.String({
      format: 'date-time',
      description: 'Date when the transfer has been registered',
    }),
    state: Type.String({
      description:
        'State of the transfer (created, scheduled, validating, pending, coming, done, canceled, transactionNotFound, deleted, error, bug)',
    }),
    validate_mechanism: Type.Optional(
      Type.String({
        description: 'Authentication method used to validate transfer (credentials or webauth)',
      }),
    ),
    webid: Type.Optional(Type.String({ description: 'WebID of the transfer' })),
  },
  {
    ref: 'Transfer',
    description: 'This is a representation of a transfer.',
    examples: [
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
  },
)

export type Transfer = Static<typeof TransferSchema>

export const TransferLogSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'Error message during transfer, if any' })),
    fields: Type.Optional(
      Type.String({
        description:
          'Fields for transfer in additionalInformationNeeded state with background option',
      }),
    ),
    id: Type.Integer({ description: 'ID of the transfer log entry' }),
    id_file: Type.Optional(Type.Integer({ description: 'ID of the related file' })),
    id_transfer: Type.Optional(Type.Integer({ description: 'ID of the related transfer' })),
    request_data: Type.Optional(
      Type.String({ description: 'Data stored related to user who has requested the transfer' }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'State of the transfer (created, scheduled, validating, pending, done, canceled, error, bug)',
      }),
    ),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of the log',
        default: '<function datetime.now at 0x7f5740ef6510>',
      }),
    ),
  },
  {
    ref: 'TransferLog',
    examples: [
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
  },
)

export type TransferLog = Static<typeof TransferLogSchema>

export const UserSchema = Type.Object(
  {
    id: Type.Integer(),
    platform: Type.Union([
      Type.Literal('web'),
      Type.Literal('iPad'),
      Type.Literal('iPhone'),
      Type.Literal('Android'),
      Type.Literal('CAstore'),
      Type.Literal('requestAccess'),
      Type.Literal('sharedAccess'),
      Type.Literal('singleAccess'),
      Type.Literal('transfer'),
      Type.Literal('refresh_token'),
    ]),
    signin: Type.Optional(
      Type.String({ format: 'date-time', default: '<function datetime.now at 0x7f5740c71620>' }),
    ),
  },
  {
    ref: 'User',
    examples: [{ id: 0, platform: '', signin: '<function datetime.now at 0x7f5740c71620>' }],
  },
)

export type User = Static<typeof UserSchema>

export const UserAlertSchema = Type.Object(
  {
    apply: Type.Optional(Type.String()),
    balance_max: Type.Optional(Type.Number({ default: 10000 })),
    balance_min1: Type.Optional(Type.Number({ default: 500 })),
    balance_min2: Type.Optional(Type.Number({ default: 0 })),
    date_range: Type.Optional(Type.Integer()),
    enabled: Type.Optional(Type.Boolean({ default: true })),
    expense_max: Type.Optional(Type.Number({ default: 500 })),
    id: Type.Integer(),
    income_max: Type.Optional(Type.Number({ default: 500 })),
    resume_enabled: Type.Optional(Type.Boolean({ default: true })),
    resume_frequency: Type.Optional(Type.Integer({ default: 7 })),
    transaction_types: Type.Optional(Type.String()),
    type: Type.Optional(Type.String({ default: 'transactions' })),
    value_type: Type.Optional(Type.String({ default: 'flat' })),
  },
  {
    ref: 'UserAlert',
    description:
      '/!\\ Careful we use default value from database if present\n\n    For more information see AlertsPlugin.init',
    examples: [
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
  },
)

export type UserAlert = Static<typeof UserAlertSchema>

export const WebhookSchema = Type.Object(
  {
    add_to_data: Type.Optional(Type.String({ description: 'json value to describe data to add' })),
    created: Type.String({ format: 'date-time', description: 'Date of the webhook creation' }),
    deleted: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date of the webhook deletion' }),
    ),
    flush_fail: Type.Optional(
      Type.String({ description: 'json value to store last related webhook data flushing fail' }),
    ),
    id: Type.Integer({ description: 'ID of the webhook' }),
    id_auth: Type.Optional(Type.Integer({ description: 'ID of the authentication process' })),
    id_event: Type.Optional(Type.Integer({ description: 'ID of the webhook event' })),
    id_service: Type.Optional(Type.Integer({ description: 'ID of the service' })),
    id_user: Type.Optional(Type.Integer({ description: 'ID of the emitter user' })),
    updated: Type.String({ format: 'date-time', description: 'Date of the webhook last update' }),
    url: Type.Optional(Type.String({ description: 'URL of the webhook' })),
  },
  {
    ref: 'Webhook',
    examples: [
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
  },
)

export type Webhook = Static<typeof WebhookSchema>

export const WebhookDataSchema = Type.Object(
  {
    created: Type.String({
      format: 'date-time',
      description: 'Timestamp when the hook data was generated',
    }),
    data: Type.Optional(Type.String({ description: 'Data emitted' })),
    id: Type.Integer({ description: 'ID of the webhook data' }),
    id_resource: Type.Optional(
      Type.Integer({
        description: 'a changing ID used to filter webhookdata depending on the event triggered',
      }),
    ),
    id_service: Type.Optional(Type.Integer({ description: 'ID of the recipient service' })),
    id_user: Type.Optional(Type.Integer({ description: 'ID of the emitter user' })),
    id_webhook: Type.Optional(Type.Integer({ description: 'ID of the webhook' })),
    mimetype: Type.Optional(Type.String({ description: 'Mimetype of the data' })),
    success: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the hook has been successfully called',
      }),
    ),
  },
  {
    ref: 'WebhookData',
    examples: [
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
  },
)

export type WebhookData = Static<typeof WebhookDataSchema>

export const WebhookLogSchema = Type.Object(
  {
    id: Type.Integer({ description: 'ID of the log' }),
    id_service: Type.Optional(Type.Integer({ description: 'ID of the service' })),
    id_user: Type.Optional(Type.Integer({ description: 'ID of the user' })),
    id_webhook_data: Type.Optional(Type.Integer({ description: 'ID of the webhook data' })),
    next_try: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'If the log is an error, do not retry to push before this timestamp',
      }),
    ),
    response_code: Type.Optional(
      Type.Integer({ description: 'Return code of the reply to the hook' }),
    ),
    response_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp of the reply to the hook' }),
    ),
    timestamp: Type.String({
      format: 'date-time',
      description: 'Timestamp when the hook was sent',
    }),
  },
  {
    ref: 'WebhookLog',
    examples: [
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
  },
)

export type WebhookLog = Static<typeof WebhookLogSchema>

export const PostConnectionsIdConnectionSourcesIdSourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            disabled: Type.Optional(
              Type.Boolean({ description: 'to enable or disable connector source' }),
            ),
            synchronize: Type.Optional(
              Type.Boolean({
                description:
                  "whether to force a synchronization on the source if it's not disabled",
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const PostWebhooksIdWebhookRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            deleted: Type.Optional(
              Type.String({ description: "a date to delete the webhook or 'null' to enable it" }),
            ),
            event: Type.Optional(Type.String({ description: 'The webhook event' })),
            id_auth: Type.Optional(
              Type.Integer({ description: 'The webhook authentication process to use' }),
            ),
            id_service: Type.Optional(
              Type.Integer({ description: 'The service ID to associate with the webhook' }),
            ),
            id_user: Type.Optional(
              Type.Integer({ description: 'The user ID to associate with the webhook' }),
            ),
            url: Type.Optional(Type.String({ description: 'The webhook callback url' })),
          }),
        ),
      ),
    },
  },
}
export const PutConnectionsIdConnectionSourcesIdSourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            disabled: Type.Optional(
              Type.Boolean({ description: 'to enable or disable connector source' }),
            ),
            force: Type.Optional(
              Type.Boolean({
                description: "whether to force the synchronization on the source if it's in error",
              }),
            ),
            synchronize: Type.Optional(
              Type.Boolean({
                description:
                  "whether to force a synchronization on the source if it's not disabled",
              }),
            ),
          }),
        ),
      ),
    },
  },
}
