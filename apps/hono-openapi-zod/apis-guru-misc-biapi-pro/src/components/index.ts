import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AccessSchema = z
  .object({
    email: z.string().exactOptional(),
    id: z.int(),
    id_profile: z.int(),
    id_role: z.int().exactOptional(),
    id_user: z.int().exactOptional(),
  })
  .meta({ examples: [{ email: '', id: 0, id_profile: 0, id_role: 0, id_user: 0 }] })
  .meta({ ref: 'Access' })

export type Access = z.infer<typeof AccessSchema>

export const AccountSchema = z
  .object({
    balance: z.float32().meta({ description: 'Balance of the account' }),
    bookmarked: z.int().meta({ description: 'This account has been bookmarked by user' }),
    coming: z
      .float32()
      .default(0)
      .meta({ description: 'Amount of coming operations not yet debited' })
      .exactOptional(),
    company_name: z
      .string()
      .meta({ description: 'Name of the company holding the employee savings of the account' })
      .exactOptional(),
    currency: z.object({}).meta({ description: 'Account currency' }).exactOptional(),
    deleted: z.iso
      .datetime({ offset: true })
      .meta({ description: 'This account is not found on the website anymore' })
      .exactOptional(),
    disabled: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'This account has been deleted by user and will not be synchronized anymore',
      })
      .exactOptional(),
    display: z
      .boolean()
      .default(true)
      .meta({ description: 'Display this account in accounts list' }),
    error: z
      .string()
      .meta({ description: 'If the last update has failed, the error code' })
      .exactOptional(),
    iban: z.string().meta({ description: 'Account IBAN' }).exactOptional(),
    id: z.int().meta({ description: 'ID of the account' }),
    id_connection: z.int().meta({ description: 'ID of the related connection' }).exactOptional(),
    id_parent: z.int().meta({ description: 'Id of the parent account' }).exactOptional(),
    id_source: z.int().meta({ description: 'ID of the related connection source' }).exactOptional(),
    id_type: z.int().meta({ description: 'ID of the account type' }).exactOptional(),
    id_user: z.int().meta({ description: 'ID of the related user' }).exactOptional(),
    last_update: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last successful update of the account' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the account' }).exactOptional(),
    number: z.string().meta({ description: 'Account number' }).exactOptional(),
    opening_date: z.iso.date().meta({ description: 'Opening date of the account' }).exactOptional(),
    original_name: z.string().meta({ description: 'Original name of the account on the bank' }),
    ownership: z
      .string()
      .meta({ description: 'Relationship between the credentials owner and the account' })
      .exactOptional(),
    usage: z
      .string()
      .meta({
        description: 'Account usage (if not set by the user, displays the value of original_usage)',
      })
      .exactOptional(),
    webid: z.string().meta({ description: 'Account webid' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const AccountLogSchema = z
  .object({
    balance: z.float32().meta({ description: 'Balanced recorded' }),
    coming: z.float32().default(0).meta({ description: 'Coming debit recorded' }).exactOptional(),
    error: z.string().meta({ description: 'If fail, contains the error code' }).exactOptional(),
    error_message: z
      .string()
      .meta({ description: 'If fail, error message received from bank or provider' })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of the log' }),
    id_account: z.int().meta({ description: 'ID of the related account' }),
    id_connection_log: z
      .int()
      .meta({ description: 'ID of the related connection log' })
      .exactOptional(),
    id_connector: z.int().meta({ description: 'provider id' }).exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .default('<function datetime.now at 0x7f5740ee1950>')
      .meta({ description: 'Timestamp of log' }),
  })
  .meta({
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
  })
  .meta({ ref: 'AccountLog' })

export type AccountLog = z.infer<typeof AccountLogSchema>

export const AccountTypeSchema = z
  .object({
    color: z
      .string()
      .meta({ description: 'Color of the account type (hexdecimal)' })
      .exactOptional(),
    display_name: z.string().meta({ description: 'Name to display in singular' }),
    display_name_p: z.string().meta({ description: 'Name to display in plurial' }),
    id: z.int().meta({ description: 'ID of the account type' }),
    id_parent: z.int().meta({ description: 'Id of the parent type' }).exactOptional(),
    is_invest: z.boolean().default(false).meta({ description: 'Is it an investment account' }),
    name: z.string().meta({ description: 'Name of the account type' }),
    product: z
      .string()
      .meta({ description: 'Product associated with the account' })
      .exactOptional(),
    weboob_type_id: z.int().meta({ description: 'Map to the weboob_type_id' }),
  })
  .meta({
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
  })
  .meta({ ref: 'AccountType' })

export type AccountType = z.infer<typeof AccountTypeSchema>

export const AlertSchema = z
  .object({
    id: z.int(),
    id_account: z.int().meta({ description: 'ID of the related account' }).exactOptional(),
    id_investment: z.int().meta({ description: 'ID of the related investment' }).exactOptional(),
    id_transaction: z.int().meta({ description: 'ID of the related transaction' }).exactOptional(),
    id_user: z.int().meta({ description: 'ID of the related user' }),
    timestamp: z.iso
      .datetime({ offset: true })
      .default('<function datetime.now at 0x7f5740d7b510>')
      .meta({ description: 'Date of the alerts emission' }),
    type: z.string().meta({ description: 'Type of the alert' }),
    value: z.float32().meta({ description: 'Amount related to the alert' }),
  })
  .meta({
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
  })
  .meta({ ref: 'Alert' })

export type Alert = z.infer<typeof AlertSchema>

export const AuthProviderSchema = z
  .object({
    id: z.int(),
    name: z.string().meta({ description: 'Name to differentiate the authentication type' }),
    type: z.string().meta({ description: 'Authentication type to use when pushing the webhook' }),
  })
  .meta({ examples: [{ id: 0, name: '', type: '' }] })
  .meta({ ref: 'AuthProvider' })

export type AuthProvider = z.infer<typeof AuthProviderSchema>

export const CategorySchema = z
  .object({
    color: z.string().meta({ description: 'Color of the category' }),
    id: z.int().meta({ description: 'ID of the category' }),
    id_logo: z.int().meta({ description: 'ID of the logo' }).exactOptional(),
    id_parent_category: z
      .int()
      .meta({
        description:
          'ID of the parent category. If this is a parent category, it will be equal to its own ID',
      }),
    id_parent_category_in_menu: z
      .int()
      .meta({ description: 'ID of the parent category to be displayed' }),
    id_user: z
      .int()
      .meta({ description: 'If not null, this category is specific to a user' })
      .exactOptional(),
    income: z
      .boolean()
      .meta({
        description:
          'Is an income category. If null, this is both an income and an expense category',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the category' }),
    name_displayed: z
      .string()
      .meta({ description: 'Displayed name, with HTML tags' })
      .exactOptional(),
    refundable: z
      .boolean()
      .meta({ description: 'This category accepts opposite sign of transactions' }),
  })
  .meta({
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
  })
  .meta({ ref: 'Category' })

export type Category = z.infer<typeof CategorySchema>

export const CertificateSchema = z
  .object({
    created: z.iso.datetime({ offset: true }),
    id: z.int(),
    id_private_key_file: z.int(),
    id_public_key_file: z.int(),
    type: z.string(),
  })
  .meta({
    examples: [
      {
        created: '2021-08-23 10:35:44.254863',
        id: 0,
        id_private_key_file: 0,
        id_public_key_file: 0,
        type: '',
      },
    ],
  })
  .meta({ ref: 'Certificate' })

export type Certificate = z.infer<typeof CertificateSchema>

export const ClientSchema = z
  .object({
    config: z.string().meta({ description: 'customizable config' }).exactOptional(),
    id: z.int(),
    id_logo: z.int().exactOptional(),
    name: z.string().default(''),
    private_key: z.string().exactOptional(),
    pro: z
      .boolean()
      .default(false)
      .meta({ description: 'Should the client display the company manager page.' }),
    public_key: z.string().exactOptional(),
    redirect_uris: z.string().default(''),
    secret: z.string(),
  })
  .meta({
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
  })
  .meta({ ref: 'Client' })

export type Client = z.infer<typeof ClientSchema>

export const ConfigLogSchema = z
  .object({
    id: z.int(),
    key: z.string(),
    new_value: z.string().exactOptional(),
    origin: z
      .string()
      .meta({ description: 'The entity who made the config key modification' })
      .exactOptional(),
    previous_value: z.string().exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .default('<function datetime.now at 0x7f5740c0d9d8>')
      .meta({ description: 'Timestamp of when the configuration key was changed' }),
    type: z.string().meta({ description: 'Action done on the config: add, update or delete' }),
  })
  .meta({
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
  })
  .meta({ ref: 'ConfigLog' })

export type ConfigLog = z.infer<typeof ConfigLogSchema>

export const ConnectionSchema = z
  .object({
    active: z
      .boolean()
      .default(true)
      .meta({ description: 'This connection is active and will be automatically synced' }),
    created: z.iso
      .datetime({ offset: true })
      .default('<function datetime.now at 0x7f5740f1ad90>')
      .meta({ description: 'Creation date' })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of connection' }),
    id_connector: z.int().meta({ description: 'ID of the related connector' }),
    id_user: z.int().meta({ description: 'ID of the related user' }).exactOptional(),
    last_push: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last successful push' })
      .exactOptional(),
    last_update: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last successful update' })
      .exactOptional(),
    next_try: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of next synchronization' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Connection' })

export type Connection = z.infer<typeof ConnectionSchema>

export const ConnectionLogSchema = z
  .object({
    error: z.string().meta({ description: 'If fail, contains the error code' }).exactOptional(),
    error_message: z
      .string()
      .meta({ description: 'If fail, error message received from connector' })
      .exactOptional(),
    error_uid: z
      .string()
      .meta({ description: 'MD5 hash of the exception backtrace' })
      .exactOptional(),
    fields: z
      .string()
      .meta({
        description:
          'Fields for connection in additionalInformationNeeded state with background option',
      })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of the log' }),
    id_connection: z.int().meta({ description: 'ID of the connection' }),
    id_connector: z.int().meta({ description: 'ID of the connector' }).exactOptional(),
    id_source: z.int().meta({ description: 'ID of the related connection source' }).exactOptional(),
    id_user: z.int().meta({ description: 'ID of the user' }).exactOptional(),
    login: z.string().meta({ description: 'bcrypt hash of the login' }).exactOptional(),
    nb_accounts: z
      .int()
      .meta({ description: 'In case of bank connection, number of accounts' })
      .exactOptional(),
    next_try: z.iso
      .datetime({ offset: true })
      .meta({ description: 'If fail, the date represents the next try to connect' })
      .exactOptional(),
    session_folder_id: z.string().meta({ description: 'Session folder uid' }).exactOptional(),
    start: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the synchronization has started' })
      .exactOptional(),
    statut: z.int().meta({ description: 'Status of user (1 = charged user)' }).exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .default('<function datetime.now at 0x7f5740f766a8>')
      .meta({ description: 'Timestamp of log, when the synchronization has finished' }),
    worker: z.string().meta({ description: 'Worker used to do synchronization' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConnectionLog' })

export type ConnectionLog = z.infer<typeof ConnectionLogSchema>

export const ConnectionSourceSchema = z
  .object({
    access_expire: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date of the access' })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .default('<function datetime.now at 0x7f5740f46510>')
      .meta({ description: 'Creation date of the connection source' }),
    disabled: z.iso
      .datetime({ offset: true })
      .meta({ description: 'This source is not used to synchronize the connection' })
      .exactOptional(),
    expire: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Expiration of the connection source. Used to purge the connection in case completion was not finished',
      })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of connection' }),
    id_connection: z.int().meta({ description: 'ID of the related connection' }),
    id_connector_source: z.int().meta({ description: 'ID of the related connector source' }),
    last_update: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last successful update' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the connection source' }),
    next_try: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of next synchronization' })
      .exactOptional(),
    state: z
      .string()
      .meta({ description: 'If the last update has failed, the state code' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConnectionSource' })

export type ConnectionSource = z.infer<typeof ConnectionSourceSchema>

export const ConnectorSchema = z
  .object({
    auth_mechanism: z
      .string()
      .meta({ description: 'Authentication mechanism to use' })
      .exactOptional(),
    beta: z
      .boolean()
      .default(false)
      .meta({ description: 'If true, this connector is perhaps unstable :)' }),
    charged: z.boolean().default(true).meta({ description: 'Usage of this connector is charged' }),
    code: z.string().meta({ description: 'Bank code' }).exactOptional(),
    color: z.string().meta({ description: 'Main color of the bank or provider' }).exactOptional(),
    hidden: z
      .boolean()
      .default(false)
      .meta({ description: 'This connector is hidden from your users' })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of the connector' }),
    months_to_fetch: z
      .int()
      .meta({ description: 'How many months of history to fetch' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the bank or provider' }),
    restricted: z
      .boolean()
      .default(false)
      .meta({ description: 'If true, new connections cannot be added with this connector' }),
    siret: z.string().meta({ description: 'SIRET code for Bill modules' }).exactOptional(),
    slug: z.string().exactOptional(),
    sync_frequency: z
      .float32()
      .meta({ description: 'How many days to wait between syncs' })
      .exactOptional(),
    uuid: z.string().meta({ description: 'Unique connector identifier' }),
  })
  .meta({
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
  })
  .meta({ ref: 'Connector' })

export type Connector = z.infer<typeof ConnectorSchema>

export const ConnectorCategorySchema = z
  .object({
    id: z.int().meta({ description: 'ID of the bank category' }),
    name: z.string().default('false').meta({ description: 'Name of the category' }),
  })
  .meta({ examples: [{ id: 0, name: false }] })
  .meta({ ref: 'ConnectorCategory' })

export type ConnectorCategory = z.infer<typeof ConnectorCategorySchema>

export const ConnectorLogoSchema = z
  .object({
    id: z.int(),
    id_connector: z.int().meta({ description: 'ID of the connector' }),
    id_file: z.int().meta({ description: 'Id of the Bank/Provider Logo' }),
    type: z.string().meta({ description: "Logo's type" }).exactOptional(),
  })
  .meta({ examples: [{ id: 0, id_connector: 0, id_file: 0, type: '' }] })
  .meta({ ref: 'ConnectorLogo' })

export type ConnectorLogo = z.infer<typeof ConnectorLogoSchema>

export const ConnectorSourceSchema = z
  .object({
    auth_mechanism: z
      .string()
      .meta({ description: 'Authentication mechanism to use' })
      .exactOptional(),
    disabled: z.iso
      .datetime({ offset: true })
      .meta({ description: 'This source is not used to synchronize the connection' })
      .exactOptional(),
    disabled_capabilities: z
      .string()
      .meta({
        description: 'Comma separated list of capabilities disabled on this connector source',
      })
      .exactOptional(),
    fallback: z
      .string()
      .meta({ description: 'Name of the source this fallback is for' })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of the connector source' }),
    id_connector: z.int().meta({ description: 'ID of the connector' }),
    id_weboob: z.string(),
    name: z.string().meta({ description: 'Name of the source' }),
    priority: z
      .int()
      .meta({ description: 'The source priority order for the synchronization' })
      .exactOptional(),
    stability: z.string().meta({ description: 'last known stability' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConnectorSource' })

export type ConnectorSource = z.infer<typeof ConnectorSourceSchema>

export const ConnectorSourceFieldSchema = z
  .object({
    id_connector_source: z.int().meta({ description: 'ID of the related connector source' }),
    label: z.string().meta({ description: 'Label to display to user' }),
    name: z.string().meta({ description: 'Name of the config' }),
    regex: z
      .string()
      .meta({ description: 'If set, the value must match this regexp' })
      .exactOptional(),
    required: z
      .boolean()
      .default(true)
      .meta({ description: 'If true, config has to be set to use this source' })
      .exactOptional(),
    secret: z
      .boolean()
      .default(true)
      .meta({ description: 'If true, value must be hidden on fronts' })
      .exactOptional(),
    type: z.string().default('text').meta({ description: 'Type of config' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConnectorSourceField' })

export type ConnectorSourceField = z.infer<typeof ConnectorSourceFieldSchema>

export const CurrencySchema = z
  .object({
    crypto: z
      .boolean()
      .default(false)
      .meta({ description: 'It is a crypto currency or not' })
      .exactOptional(),
    datetime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time and date of Market Cap (for cryptos)' })
      .exactOptional(),
    id: z.string().meta({ description: 'ISO 4217 code used as ID' }),
    marketcap: z.float32().meta({ description: 'Market Capitalization in EUR' }).exactOptional(),
    precision: z
      .int()
      .default(2)
      .meta({ description: 'Numbers of significant digits' })
      .exactOptional(),
    prefix: z
      .boolean()
      .default(false)
      .meta({ description: 'Amount is prefixed or not by the currency' }),
    symbol: z.string().meta({ description: 'Symbol representing the currency' }),
  })
  .meta({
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
  })
  .meta({ ref: 'Currency' })

export type Currency = z.infer<typeof CurrencySchema>

export const DeviceSchema = z
  .object({
    debug: z.boolean().default(false),
    id: z.int(),
    id_token: z.int(),
    last_update: z.iso
      .datetime({ offset: true })
      .default('<function datetime.now at 0x7f5740d2bd90>'),
    notification_token: z.string(),
    type: z.string(),
    version: z.string(),
  })
  .meta({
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
  })
  .meta({ ref: 'Device' })

export type Device = z.infer<typeof DeviceSchema>

export const DocumentSchema = z
  .object({
    currency: z.object({}).meta({ description: 'Document currency' }).exactOptional(),
    date: z.iso.datetime({ offset: true }).exactOptional(),
    duedate: z.iso.date().exactOptional(),
    has_file_on_website: z
      .boolean()
      .default(true)
      .meta({ description: 'Boolean to set if file is available on website' }),
    id: z.int(),
    id_category: z.int().exactOptional(),
    id_file: z.int().exactOptional(),
    id_subscription: z.int().exactOptional(),
    id_thumbnail: z.int().exactOptional(),
    id_type: z.int().exactOptional(),
    id_user: z.int(),
    income: z.boolean().default(true).exactOptional(),
    issuer: z.string().exactOptional(),
    last_update: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last successful update of the document' })
      .exactOptional(),
    name: z.string().exactOptional(),
    number: z.string().exactOptional(),
    readonly: z.boolean().default(true),
    timestamp: z.iso
      .datetime({ offset: true })
      .default('<function datetime.now at 0x7f5740bab6a8>'),
    total_amount: z.float32().exactOptional(),
    untaxed_amount: z.float32().exactOptional(),
    vat: z.float32().exactOptional(),
    webid: z.string().exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Document' })

export type Document = z.infer<typeof DocumentSchema>

export const DocumentTypeSchema = z
  .object({ attacheable: z.boolean().default(true), id: z.int(), name: z.string() })
  .meta({ examples: [{ attacheable: true, id: 0, name: '' }] })
  .meta({ ref: 'DocumentType' })

export type DocumentType = z.infer<typeof DocumentTypeSchema>

export const FieldSchema = z
  .object({
    auth_mechanisms: z
      .string()
      .meta({ description: 'Authentication mechanisms this field is used for' })
      .exactOptional(),
    connector_sources: z
      .string()
      .meta({ description: 'Sources this field is used for' })
      .exactOptional(),
    ephemeral: z
      .boolean()
      .default(false)
      .meta({ description: 'This field will not be saved in database' })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of the field' }),
    id_connector: z.int().meta({ description: 'ID of the related connector' }),
    label: z.string().meta({ description: 'Label to display to user' }),
    name: z.string().meta({ description: 'Name of the field' }),
    regex: z
      .string()
      .meta({ description: 'If set, the value must match this regexp' })
      .exactOptional(),
    required: z
      .boolean()
      .default(true)
      .meta({ description: 'If true, field has to be set to synchronize the connection' }),
    type: z
      .string()
      .default('text')
      .meta({ description: 'Type of field (text, password, list, hidden)' })
      .exactOptional(),
    value: z.string().meta({ description: 'Default value of the field' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Field' })

export type Field = z.infer<typeof FieldSchema>

export const FileSchema = z
  .object({ content_type: z.string(), file_size: z.int(), filename: z.string(), id: z.int() })
  .meta({ examples: [{ content_type: '', file_size: 0, filename: '', id: 0 }] })
  .meta({ ref: 'File' })

export type File = z.infer<typeof FileSchema>

export const GroupSchema = z
  .object({
    color: z.string().exactOptional(),
    conf: z.string().exactOptional(),
    email: z.string().exactOptional(),
    id: z.int(),
    id_logo: z.int().exactOptional(),
    id_parent_group: z.int().exactOptional(),
    name: z.string().exactOptional(),
    url: z.string().exactOptional(),
  })
  .meta({
    examples: [
      { color: '', conf: '', email: '', id: 0, id_logo: 0, id_parent_group: 0, name: '', url: '' },
    ],
  })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const HashTableSchema = z
  .object({
    display: z.boolean().default(true),
    income: z.boolean(),
    nature: z.string(),
    wording: z.string(),
  })
  .meta({ examples: [{ display: true, income: false, nature: '', wording: '' }] })
  .meta({ ref: 'HashTable' })

export type HashTable = z.infer<typeof HashTableSchema>

export const IdentityInfoSchema = z
  .object({
    external_ref: z
      .string()
      .meta({ description: 'Label associated with the beneficiary account' })
      .exactOptional(),
    id: z.int(),
    id_user: z.int().meta({ description: 'ID of a related user' }).exactOptional(),
    identification: z.string().meta({ description: 'Identification number' }).exactOptional(),
    issuer: z.string().meta({ description: 'issuer of the identification' }).exactOptional(),
    kind: z.string().meta({ description: 'Kind of the entity' }).exactOptional(),
    scheme_name: z.string().meta({ description: 'Identification number type' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'IdentityInfo' })

export type IdentityInfo = z.infer<typeof IdentityInfoSchema>

export const InvestmentSchema = z
  .object({
    code: z.string().meta({ description: 'Investment code' }),
    code_type: z.string().meta({ description: 'Code type (ISIN of AMF)' }).exactOptional(),
    deleted: z.iso
      .datetime({ offset: true })
      .meta({ description: 'If set, this investment has been removed from the website' })
      .exactOptional(),
    description: z.string().meta({ description: 'Description of the investment' }).exactOptional(),
    diff: z.float32().default(0).meta({ description: 'Capital gain' }).exactOptional(),
    diff_percent: z
      .float32()
      .meta({ description: 'Capital gain in percent (between 0 and 1)' })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of the investment' }),
    id_account: z.int().meta({ description: 'ID of the related account' }),
    id_security: z.int().meta({ description: 'ID of the related security' }).exactOptional(),
    label: z.string().meta({ description: 'Label of the investment' }),
    last_update: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last update of the investment' })
      .exactOptional(),
    original_currency: z.object({}).meta({ description: 'Original currency' }).exactOptional(),
    original_diff: z
      .float32()
      .meta({ description: 'Capital gain in the original currency' })
      .exactOptional(),
    original_unitprice: z
      .float32()
      .meta({ description: 'Current unit value in the original currency' })
      .exactOptional(),
    original_unitvalue: z
      .float32()
      .meta({ description: 'Average buy price in the original currency' })
      .exactOptional(),
    original_valuation: z
      .float32()
      .meta({ description: 'Valuation in original currency' })
      .exactOptional(),
    portfolio_share: z.float32().meta({ description: 'Percent of the portfolio' }).exactOptional(),
    prev_diff: z
      .float32()
      .meta({ description: 'Capital gain from previous value' })
      .exactOptional(),
    prev_vdate: z.iso
      .date()
      .meta({ description: 'Value date of the previous value (prev_diff)' })
      .exactOptional(),
    quantity: z.float32().default(0).meta({ description: 'Quantity' }).exactOptional(),
    source: z
      .string()
      .meta({ description: 'Source of the ISIN code (website, notFound)' })
      .exactOptional(),
    unitprice: z.float32().default(0).meta({ description: 'Average buy price' }).exactOptional(),
    unitvalue: z.float32().default(0).meta({ description: 'Current unit value' }).exactOptional(),
    valuation: z.float32().default(0).meta({ description: 'Current valuation' }).exactOptional(),
    vdate: z.iso.date().meta({ description: 'Value date' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Investment' })

export type Investment = z.infer<typeof InvestmentSchema>

export const InvestmentValueSchema = z
  .object({
    id: z.int().meta({ description: 'ID of the value' }),
    id_investment: z.int().meta({ description: 'ID of the related investment' }),
    original_currency: z.object({}).meta({ description: 'Original currency' }).exactOptional(),
    original_unitvalue: z
      .float32()
      .meta({ description: 'Value on this date, in the original currency' })
      .exactOptional(),
    unitvalue: z.float32().meta({ description: 'Value on this date' }),
    vdate: z.iso.date().meta({ description: 'Date of this value' }),
  })
  .meta({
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
  })
  .meta({ ref: 'InvestmentValue' })

export type InvestmentValue = z.infer<typeof InvestmentValueSchema>

export const KeywordSchema = z
  .object({
    id: z.int(),
    id_category: z.int(),
    income: z.boolean(),
    keyword: z.string(),
    priority: z.int(),
  })
  .meta({ examples: [{ id: 0, id_category: 0, income: false, keyword: '', priority: 0 }] })
  .meta({ ref: 'Keyword' })

export type Keyword = z.infer<typeof KeywordSchema>

export const LockedUserSchema = z
  .object({
    id_user: z.int(),
    timestamp: z.iso
      .datetime({ offset: true })
      .default('<function datetime.now at 0x7f5740d00c80>'),
    worker: z.string().exactOptional(),
  })
  .meta({
    examples: [{ id_user: 0, timestamp: '<function datetime.now at 0x7f5740d00c80>', worker: '' }],
  })
  .meta({ ref: 'LockedUser' })

export type LockedUser = z.infer<typeof LockedUserSchema>

export const MarketOrderSchema = z
  .object({
    amount: z
      .float32()
      .default(0)
      .meta({ description: 'Total amount of the market order' })
      .exactOptional(),
    code: z
      .string()
      .meta({ description: 'ISIN code of the investment associated with the market order' })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Insertion date of the market order in bi_market_order' }),
    date: z.iso.date().meta({ description: 'Creation date of the market order' }).exactOptional(),
    deleted: z.iso
      .datetime({ offset: true })
      .meta({ description: 'If set, this market order has been removed from the website' })
      .exactOptional(),
    execution_date: z.iso
      .date()
      .meta({ description: 'Execution date of the market order' })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of the market order' }),
    id_account: z.int().meta({ description: 'ID of the related account' }),
    label: z
      .string()
      .meta({ description: 'Label of the investment associated with the market order' }),
    last_update: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last update of the market order' })
      .exactOptional(),
    ordervalue: z
      .float32()
      .default(0)
      .meta({
        description:
          'Limit value or trigger value, only relevant if the order type is LIMIT or TRIGGER',
      })
      .exactOptional(),
    payment_method: z
      .string()
      .meta({ description: "Payment method for the market order (usually 'SRD' or 'Comptant')" })
      .exactOptional(),
    quantity: z
      .float32()
      .default(0)
      .meta({ description: 'Quantity of stock shares in the market order' })
      .exactOptional(),
    state: z.string().meta({ description: 'Current state of the market order' }).exactOptional(),
    stock_market: z
      .string()
      .meta({ description: 'Stock market on which the order was executed' })
      .exactOptional(),
    unitprice: z
      .float32()
      .default(0)
      .meta({ description: 'Value of the stock at the moment of the market order' })
      .exactOptional(),
    unitvalue: z
      .float32()
      .default(0)
      .meta({ description: 'Current value of the stock associated with the market order' })
      .exactOptional(),
    validity_date: z.iso
      .date()
      .meta({ description: 'Validity date of the market order' })
      .exactOptional(),
    webid: z.string().meta({ description: 'Weboob ID of the market order' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'MarketOrder' })

export type MarketOrder = z.infer<typeof MarketOrderSchema>

export const OidcWhitelistSchema = z
  .object({
    id: z.int(),
    redirect_uri: z.string().meta({ description: 'authorized redirect uri' }),
  })
  .meta({ examples: [{ id: 0, redirect_uri: '' }] })
  .meta({ ref: 'OidcWhitelist' })

export type OidcWhitelist = z.infer<typeof OidcWhitelistSchema>

export const PaymentSchema = z
  .object({
    client_redirect_uri: z
      .string()
      .meta({ description: 'URL to redirecting to client' })
      .exactOptional(),
    error_code: z
      .string()
      .meta({ description: 'In case of error, the error code' })
      .exactOptional(),
    error_description: z.string().meta({ description: 'Error message' }).exactOptional(),
    id: z.int(),
    register_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of payment registration' })
      .exactOptional(),
    state: z.string().meta({ description: 'State of the payment' }).exactOptional(),
    validate_uri: z.string().meta({ description: 'URL to validate payment' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Payment' })

export type Payment = z.infer<typeof PaymentSchema>

export const PaymentAccountSchema = z
  .object({
    disabled_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date at which the entry was disabled' })
      .exactOptional(),
    id: z.int(),
    id_account: z.int().meta({ description: 'ID of a related account' }).exactOptional(),
    identification: z
      .string()
      .meta({ description: 'Account identification number' })
      .exactOptional(),
    issuer: z
      .string()
      .meta({ description: 'Issuer or bic associated with the account' })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'Label associated with the beneficiary account' })
      .exactOptional(),
    scheme_name: z.string().meta({ description: 'Account number type' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'PaymentAccount' })

export type PaymentAccount = z.infer<typeof PaymentAccountSchema>

export const PaymentLogSchema = z
  .object({
    error_code: z
      .string()
      .meta({ description: 'In case of error, the error code' })
      .exactOptional(),
    error_description: z.string().meta({ description: 'Error message' }).exactOptional(),
    id: z.int(),
    id_file: z.int().meta({ description: 'ID of the related payment file' }).exactOptional(),
    id_payment: z.int().meta({ description: 'ID of the related payment' }).exactOptional(),
    state: z.string().meta({ description: 'State of the payment' }).exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .default('<function datetime.now at 0x7f5740047f28>')
      .meta({ description: 'Timestamp of the log' }),
  })
  .meta({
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
  })
  .meta({ ref: 'PaymentLog' })

export type PaymentLog = z.infer<typeof PaymentLogSchema>

export const PocketSchema = z
  .object({
    availability_date: z.iso
      .date()
      .meta({ description: 'Availability date of the pocket' })
      .exactOptional(),
    condition: z
      .string()
      .default('inconnu')
      .meta({ description: 'Withdrawal condition of the pocket' }),
    deleted: z.iso
      .datetime({ offset: true })
      .meta({ description: 'If set, this pocket has been removed from the website' })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of the pocket' }),
    id_account: z.int().meta({ description: 'ID of the related account' }),
    id_investment: z.int().meta({ description: 'ID of the related investment' }),
    label: z.string().meta({ description: 'Label of the pocket' }).exactOptional(),
    last_update: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last update of the pocket' })
      .exactOptional(),
    quantity: z.float32().default(0).meta({ description: 'Quantity of stocks' }).exactOptional(),
    value: z.float32().meta({ description: 'Value of the pocket' }),
  })
  .meta({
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
  })
  .meta({ ref: 'Pocket' })

export type Pocket = z.infer<typeof PocketSchema>

export const ProfileSchema = z
  .object({
    admin: z.boolean().default(false),
    conf: z.string().exactOptional(),
    email: z.string(),
    id: z.int(),
    id_user: z.int(),
    lang: z.string().exactOptional(),
    role: z.enum(['admin', 'ser']).default('admin'),
    statut: z.int().default(0),
  })
  .meta({
    examples: [{ admin: false, conf: '', id: 0, id_user: 0, lang: '', role: 'admin', statut: 0 }],
  })
  .meta({ ref: 'Profile' })

export type Profile = z.infer<typeof ProfileSchema>

export const Psd2RegistrationSchema = z
  .object({
    id: z.int(),
    id_connector_source: z
      .int()
      .meta({ description: 'ID of the connector source' })
      .exactOptional(),
    status: z.string().meta({ description: 'Current status: created/updated/error' }),
  })
  .meta({ examples: [{ id: 0, id_connector_source: 0, status: '' }] })
  .meta({ ref: 'Psd2Registration' })

export type Psd2Registration = z.infer<typeof Psd2RegistrationSchema>

export const Psd2RegistrationLogSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).meta({ description: 'When this row was created' }),
    error_message: z
      .string()
      .meta({ description: 'If fail, error message received from connector' })
      .exactOptional(),
    id: z.int(),
    id_psd2registration: z
      .int()
      .meta({ description: 'ID of the psd2 registration' })
      .exactOptional(),
    type: z.string().meta({ description: 'Action done: create, update, delete' }),
  })
  .meta({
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
  })
  .meta({ ref: 'Psd2RegistrationLog' })

export type Psd2RegistrationLog = z.infer<typeof Psd2RegistrationLogSchema>

export const RecipientSchema = z
  .object({
    add_verified: z
      .boolean()
      .meta({ description: 'Was the recipient adding authorized' })
      .exactOptional(),
    bank_name: z.string().meta({ description: 'Bank of the recipient' }).exactOptional(),
    category: z.string().meta({ description: 'Category in which the recipient is' }),
    currency: z.object({}).meta({ description: 'Currency of the object' }).exactOptional(),
    deleted: z.iso
      .datetime({ offset: true })
      .meta({ description: "The recipient isn't found anymore on the bank" })
      .exactOptional(),
    enabled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'It will be possible to do transfers to this recipient at this date' })
      .exactOptional(),
    error: z.string().meta({ description: 'Error message' }).exactOptional(),
    expire: z.iso.datetime({ offset: true }).exactOptional(),
    fields: z
      .string()
      .meta({ description: 'Fields for recipient with additionalInformationNeeded state' })
      .exactOptional(),
    iban: z.string().meta({ description: 'IBAN of the recipient' }).exactOptional(),
    id: z.int().meta({ description: 'ID of the recipient' }),
    id_account: z.int().meta({ description: 'ID of the related account' }),
    id_target_account: z
      .int()
      .meta({ description: 'ID of the target account, in case of internal recipient' })
      .exactOptional(),
    label: z.string().meta({ description: 'Label of the recipient' }),
    last_update: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last time we have fetched this recipient' }),
    state: z.string().meta({ description: 'State of recipient' }).exactOptional(),
    time_scraped: z.iso
      .datetime({ offset: true })
      .meta({ description: "First time we've seen this recipient" })
      .exactOptional(),
    webid: z.string().meta({ description: 'Webid of the recipient' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Recipient' })

export type Recipient = z.infer<typeof RecipientSchema>

export const RecipientLogSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error message during recipient addition, if any' })
      .exactOptional(),
    fields: z
      .string()
      .meta({
        description:
          'Fields for recipient in additionalInformationNeeded state with background option',
      })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of the transfer log entry' }),
    id_file: z.int().meta({ description: 'ID of the related file' }).exactOptional(),
    id_recipient: z.int().meta({ description: 'ID of the related recipient' }).exactOptional(),
    request_data: z
      .string()
      .meta({ description: 'Data stored related to user who has requested the recipient addition' })
      .exactOptional(),
    step: z
      .string()
      .meta({
        description:
          'Step of recipient addition, (add_recipient, asking_field, recipient addition validated, creation, storing_files)',
      })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .default('<function datetime.now at 0x7f5740ef61e0>')
      .meta({ description: 'Timestamp of the log' }),
  })
  .meta({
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
  })
  .meta({ ref: 'RecipientLog' })

export type RecipientLog = z.infer<typeof RecipientLogSchema>

export const SecuritySchema = z
  .object({
    code: z.string().meta({ description: 'ISIN code of the security' }).exactOptional(),
    id: z.int().meta({ description: 'ID of the security' }),
    id_type: z.int().meta({ description: 'ID of the security type' }).exactOptional(),
    last_update: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last update of the security' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the security' }),
  })
  .meta({
    examples: [
      { code: '', id: 0, id_type: 0, last_update: '2021-08-23 10:35:44.162155', name: '' },
    ],
  })
  .meta({ ref: 'Security' })

export type Security = z.infer<typeof SecuritySchema>

export const SubscriptionSchema = z
  .object({
    deleted: z.iso
      .datetime({ offset: true })
      .meta({ description: 'This subscription is not found on the website anymore' })
      .exactOptional(),
    disabled: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'This subscription has been deleted by user and will not be synchronized anymore',
      })
      .exactOptional(),
    error: z
      .string()
      .meta({ description: 'If the last update has failed, the error code' })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of subscription' }),
    id_connection: z.int().meta({ description: 'ID of related connection' }).exactOptional(),
    id_source: z.int().meta({ description: 'ID of the related connection source' }).exactOptional(),
    id_user: z.int().meta({ description: 'ID of related user' }).exactOptional(),
    label: z.string().meta({ description: 'Label of the subscription' }),
    last_update: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last successful update of the subscription' })
      .exactOptional(),
    number: z.string().meta({ description: "Subscription's number" }),
    renewdate: z.iso.date().meta({ description: 'Next renew date, if any' }).exactOptional(),
    subscriber: z.string().meta({ description: 'Name of the subscriber' }).exactOptional(),
    validity: z.iso
      .date()
      .meta({ description: 'The subscription is valid until this date, if any' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Subscription' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SubscriptionLogSchema = z
  .object({
    error: z.string().meta({ description: 'If fail, contains the error code' }).exactOptional(),
    error_message: z
      .string()
      .meta({ description: 'If fail, error message received from provider' })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of the log' }),
    id_connection_log: z
      .int()
      .meta({ description: 'ID of the related connection log' })
      .exactOptional(),
    id_source: z.int().meta({ description: 'ID of the related connection source' }).exactOptional(),
    id_subscription: z.int().meta({ description: 'ID of the related subscription' }),
    nb_docs: z.int().meta({ description: 'Number of docs on the subscription' }).exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .default('<function datetime.now at 0x7f5740bab400>')
      .meta({ description: 'Timestamp of log' }),
  })
  .meta({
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
  })
  .meta({ ref: 'SubscriptionLog' })

export type SubscriptionLog = z.infer<typeof SubscriptionLogSchema>

export const TermsOfServiceSchema = z
  .object({
    created: z.iso.datetime({ offset: true }),
    deleted: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.int(),
    version: z.string(),
  })
  .meta({
    examples: [
      {
        created: '2021-08-23 10:35:44.452486',
        deleted: '2021-08-23 10:35:44.452561',
        id: 0,
        version: '',
      },
    ],
  })
  .meta({ ref: 'TermsOfService' })

export type TermsOfService = z.infer<typeof TermsOfServiceSchema>

export const TransactionSchema = z
  .object({
    active: z
      .boolean()
      .default(true)
      .meta({ description: 'If false, PFM services will ignore this transaction' }),
    application_date: z.iso
      .date()
      .meta({
        description:
          'Date considered by PFM services. It is used to change the month of a transaction, for example.',
      })
      .exactOptional(),
    bdate: z.iso
      .date()
      .meta({ description: 'Date used by the bank for the transaction' })
      .exactOptional(),
    bdatetime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Datetime used by the bank' })
      .exactOptional(),
    card: z
      .string()
      .meta({ description: 'Card number associated to the transaction' })
      .exactOptional(),
    coming: z.boolean().meta({ description: "If true, this transaction hasn't been yet debited" }),
    comment: z.string().meta({ description: 'User comment' }).exactOptional(),
    commission: z
      .float32()
      .meta({ description: 'Commission taken on the transaction' })
      .exactOptional(),
    commission_currency: z.object({}).meta({ description: 'Commission currency' }).exactOptional(),
    counterparty: z.string().meta({ description: 'Counterparty' }).exactOptional(),
    country: z.string().meta({ description: 'Original country' }).exactOptional(),
    date: z.iso.date().meta({ description: 'Debit date' }),
    date_scraped: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when the transaction has been seen' }),
    datetime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Datetime of the debit of the transaction' })
      .exactOptional(),
    deleted: z.iso
      .datetime({ offset: true })
      .meta({ description: 'If set, this transaction has been removed from the bank' })
      .exactOptional(),
    gross_value: z
      .float32()
      .meta({ description: 'Gross value of the transaction' })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of the transaction' }),
    id_account: z.int().meta({ description: 'ID of the related account' }),
    id_category: z.int().meta({ description: 'ID of the related category' }).exactOptional(),
    id_cluster: z
      .int()
      .meta({ description: 'If the transaction is part of a cluster' })
      .exactOptional(),
    last_update: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last update of the transaction' })
      .exactOptional(),
    nature: z.string().default('inconnu').meta({ description: 'Type of transaction' }),
    original_currency: z.object({}).meta({ description: 'Original currency' }).exactOptional(),
    original_gross_value: z
      .float32()
      .meta({ description: 'Gross value in the original currency' })
      .exactOptional(),
    original_value: z
      .float32()
      .meta({ description: 'Value in the original currency' })
      .exactOptional(),
    original_wording: z.string().meta({ description: 'Full label of the transaction' }),
    rdate: z.iso.date().meta({ description: 'Realization of the transaction' }),
    rdatetime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Datetime of the realization of the transaction' })
      .exactOptional(),
    simplified_wording: z.string().meta({ description: 'Simplified label of the transaction' }),
    state: z.string().default('new').meta({ description: 'Internal state of the transaction' }),
    stemmed_wording: z.string().meta({ description: 'Do not use it' }),
    value: z.float32().meta({ description: 'Value of the transaction' }).exactOptional(),
    vdate: z.iso.date().meta({ description: 'Value date of the transaction' }).exactOptional(),
    vdatetime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Datetime of the Value of the transaction' })
      .exactOptional(),
    webid: z.string().meta({ description: 'Webid of the transaction' }).exactOptional(),
    wording: z.string().meta({ description: 'Label set by the user' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Transaction' })

export type Transaction = z.infer<typeof TransactionSchema>

export const TransactionInformationSchema = z
  .object({
    id: z.int().meta({ description: 'ID of this transaction information' }),
    id_transaction: z.int().meta({ description: 'ID of the related transaction' }),
    key: z.string().meta({ description: 'Key of the transaction information' }),
    value: z.string().meta({ description: 'Value of the transaction information' }).exactOptional(),
  })
  .meta({ examples: [{ id: 0, id_transaction: 0, key: '', value: '' }] })
  .meta({ ref: 'TransactionInformation' })

export type TransactionInformation = z.infer<typeof TransactionInformationSchema>

export const TransactionsClusterSchema = z
  .object({
    created_by: z.string().exactOptional(),
    enabled: z.boolean().default(true),
    id: z.int(),
    id_account: z.int(),
    id_category: z.int().exactOptional(),
    mean_amount: z.float32(),
    median_increment: z.int().exactOptional(),
    next_date: z.iso.date().exactOptional(),
    wording: z.string(),
  })
  .meta({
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
  })
  .meta({ ref: 'TransactionsCluster' })

export type TransactionsCluster = z.infer<typeof TransactionsClusterSchema>

export const TransferSchema = z
  .object({
    account_balance: z
      .float32()
      .meta({ description: 'Balance of the account just before the transfer' })
      .exactOptional(),
    account_iban: z.string().meta({ description: 'IBAN of the debited account' }).exactOptional(),
    amount: z.float32().meta({ description: 'Amount of the transfer' }),
    beneficiary_label: z
      .string()
      .meta({
        description:
          "Label of the beneficiary (needed for transfer to other beneficiary type than 'recipient')",
      })
      .exactOptional(),
    beneficiary_number: z
      .string()
      .meta({
        description:
          'Beneficiary bank identifier value like recipient webid, iban: EX6713281847025300290000062 or phone_number: 06XXXXXX',
      })
      .exactOptional(),
    beneficiary_type: z
      .string()
      .default('recipient')
      .meta({
        description:
          "Type of beneficiary number, for example: 'recipient' (in bank recipient list), 'iban' or 'phone_number'",
      }),
    currency: z.object({}).meta({ description: 'Currency of the object' }).exactOptional(),
    error: z
      .string()
      .meta({ description: 'Error message during transfer, if any' })
      .exactOptional(),
    exec_date: z.iso
      .date()
      .meta({ description: 'Date when the transfer will be operated by the bank' }),
    fees: z.float32().meta({ description: 'Fees taken by the bank' }).exactOptional(),
    id: z.int().meta({ description: 'ID of transfer' }),
    id_account: z.int().meta({ description: 'ID of the debited account' }).exactOptional(),
    id_recipient: z.int().meta({ description: 'ID of the recipient' }).exactOptional(),
    id_transaction: z
      .int()
      .meta({ description: 'If found, ID of the related transaction' })
      .exactOptional(),
    id_user: z.int().meta({ description: 'ID of the related user' }).exactOptional(),
    label: z.string().meta({ description: 'Label of the transfer' }).exactOptional(),
    recipient_iban: z
      .string()
      .meta({ description: 'IBAN of the recipient in bank recipient list' })
      .exactOptional(),
    register_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when the transfer has been registered' }),
    state: z
      .string()
      .meta({
        description:
          'State of the transfer (created, scheduled, validating, pending, coming, done, canceled, transactionNotFound, deleted, error, bug)',
      }),
    validate_mechanism: z
      .string()
      .meta({
        description: 'Authentication method used to validate transfer (credentials or webauth)',
      })
      .exactOptional(),
    webid: z.string().meta({ description: 'WebID of the transfer' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Transfer' })

export type Transfer = z.infer<typeof TransferSchema>

export const TransferLogSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error message during transfer, if any' })
      .exactOptional(),
    fields: z
      .string()
      .meta({
        description:
          'Fields for transfer in additionalInformationNeeded state with background option',
      })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of the transfer log entry' }),
    id_file: z.int().meta({ description: 'ID of the related file' }).exactOptional(),
    id_transfer: z.int().meta({ description: 'ID of the related transfer' }).exactOptional(),
    request_data: z
      .string()
      .meta({ description: 'Data stored related to user who has requested the transfer' })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description:
          'State of the transfer (created, scheduled, validating, pending, done, canceled, error, bug)',
      })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .default('<function datetime.now at 0x7f5740ef6510>')
      .meta({ description: 'Timestamp of the log' }),
  })
  .meta({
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
  })
  .meta({ ref: 'TransferLog' })

export type TransferLog = z.infer<typeof TransferLogSchema>

export const UserSchema = z
  .object({
    id: z.int(),
    platform: z.enum([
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
    signin: z.iso.datetime({ offset: true }).default('<function datetime.now at 0x7f5740c71620>'),
  })
  .meta({
    examples: [{ id: 0, platform: '', signin: '<function datetime.now at 0x7f5740c71620>' }],
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const UserAlertSchema = z
  .object({
    apply: z.string().exactOptional(),
    balance_max: z.float32().default(10000).exactOptional(),
    balance_min1: z.float32().default(500).exactOptional(),
    balance_min2: z.float32().default(0).exactOptional(),
    date_range: z.int().exactOptional(),
    enabled: z.boolean().default(true).exactOptional(),
    expense_max: z.float32().default(500).exactOptional(),
    id: z.int(),
    income_max: z.float32().default(500).exactOptional(),
    resume_enabled: z.boolean().default(true).exactOptional(),
    resume_frequency: z.int().default(7),
    transaction_types: z.string().exactOptional(),
    type: z.string().default('transactions'),
    value_type: z.string().default('flat'),
  })
  .meta({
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
  })
  .meta({ ref: 'UserAlert' })

export type UserAlert = z.infer<typeof UserAlertSchema>

export const WebhookSchema = z
  .object({
    add_to_data: z
      .string()
      .meta({ description: 'json value to describe data to add' })
      .exactOptional(),
    created: z.iso.datetime({ offset: true }).meta({ description: 'Date of the webhook creation' }),
    deleted: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of the webhook deletion' })
      .exactOptional(),
    flush_fail: z
      .string()
      .meta({ description: 'json value to store last related webhook data flushing fail' })
      .exactOptional(),
    id: z.int().meta({ description: 'ID of the webhook' }),
    id_auth: z.int().meta({ description: 'ID of the authentication process' }).exactOptional(),
    id_event: z.int().meta({ description: 'ID of the webhook event' }).exactOptional(),
    id_service: z.int().meta({ description: 'ID of the service' }).exactOptional(),
    id_user: z.int().meta({ description: 'ID of the emitter user' }).exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of the webhook last update' }),
    url: z.string().meta({ description: 'URL of the webhook' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhookDataSchema = z
  .object({
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the hook data was generated' }),
    data: z.string().meta({ description: 'Data emitted' }).exactOptional(),
    id: z.int().meta({ description: 'ID of the webhook data' }),
    id_resource: z
      .int()
      .meta({
        description: 'a changing ID used to filter webhookdata depending on the event triggered',
      })
      .exactOptional(),
    id_service: z.int().meta({ description: 'ID of the recipient service' }).exactOptional(),
    id_user: z.int().meta({ description: 'ID of the emitter user' }).exactOptional(),
    id_webhook: z.int().meta({ description: 'ID of the webhook' }).exactOptional(),
    mimetype: z.string().meta({ description: 'Mimetype of the data' }).exactOptional(),
    success: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the hook has been successfully called' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'WebhookData' })

export type WebhookData = z.infer<typeof WebhookDataSchema>

export const WebhookLogSchema = z
  .object({
    id: z.int().meta({ description: 'ID of the log' }),
    id_service: z.int().meta({ description: 'ID of the service' }).exactOptional(),
    id_user: z.int().meta({ description: 'ID of the user' }).exactOptional(),
    id_webhook_data: z.int().meta({ description: 'ID of the webhook data' }).exactOptional(),
    next_try: z.iso
      .datetime({ offset: true })
      .meta({ description: 'If the log is an error, do not retry to push before this timestamp' })
      .exactOptional(),
    response_code: z
      .int()
      .meta({ description: 'Return code of the reply to the hook' })
      .exactOptional(),
    response_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the reply to the hook' })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the hook was sent' }),
  })
  .meta({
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
  })
  .meta({ ref: 'WebhookLog' })

export type WebhookLog = z.infer<typeof WebhookLogSchema>

export const PostConnectionsIdConnectionSourcesIdSourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        z.object({
          disabled: z
            .boolean()
            .meta({ description: 'to enable or disable connector source' })
            .exactOptional(),
          synchronize: z
            .boolean()
            .meta({
              description: "whether to force a synchronization on the source if it's not disabled",
            })
            .exactOptional(),
        }),
      ),
    },
  },
}
export const PostWebhooksIdWebhookRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        z.object({
          deleted: z
            .string()
            .meta({ description: "a date to delete the webhook or 'null' to enable it" })
            .exactOptional(),
          event: z.string().meta({ description: 'The webhook event' }).exactOptional(),
          id_auth: z
            .int()
            .meta({ description: 'The webhook authentication process to use' })
            .exactOptional(),
          id_service: z
            .int()
            .meta({ description: 'The service ID to associate with the webhook' })
            .exactOptional(),
          id_user: z
            .int()
            .meta({ description: 'The user ID to associate with the webhook' })
            .exactOptional(),
          url: z.string().meta({ description: 'The webhook callback url' }).exactOptional(),
        }),
      ),
    },
  },
}
export const PutConnectionsIdConnectionSourcesIdSourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        z.object({
          disabled: z
            .boolean()
            .meta({ description: 'to enable or disable connector source' })
            .exactOptional(),
          force: z
            .boolean()
            .meta({
              description: "whether to force the synchronization on the source if it's in error",
            })
            .exactOptional(),
          synchronize: z
            .boolean()
            .meta({
              description: "whether to force a synchronization on the source if it's not disabled",
            })
            .exactOptional(),
        }),
      ),
    },
  },
}
