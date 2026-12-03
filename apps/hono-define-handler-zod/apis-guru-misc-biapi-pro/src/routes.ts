import { defineHandler } from 'hono/factory'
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

export type Alert = z.infer<typeof AlertSchema>

export const AuthProviderSchema = z
  .object({
    id: z.int(),
    name: z.string().meta({ description: 'Name to differentiate the authentication type' }),
    type: z.string().meta({ description: 'Authentication type to use when pushing the webhook' }),
  })
  .meta({ examples: [{ id: 0, name: '', type: '' }] })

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

export type Connector = z.infer<typeof ConnectorSchema>

export const ConnectorCategorySchema = z
  .object({
    id: z.int().meta({ description: 'ID of the bank category' }),
    name: z.string().default('false').meta({ description: 'Name of the category' }),
  })
  .meta({ examples: [{ id: 0, name: false }] })

export type ConnectorCategory = z.infer<typeof ConnectorCategorySchema>

export const ConnectorLogoSchema = z
  .object({
    id: z.int(),
    id_connector: z.int().meta({ description: 'ID of the connector' }),
    id_file: z.int().meta({ description: 'Id of the Bank/Provider Logo' }),
    type: z.string().meta({ description: "Logo's type" }).exactOptional(),
  })
  .meta({ examples: [{ id: 0, id_connector: 0, id_file: 0, type: '' }] })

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

export type Document = z.infer<typeof DocumentSchema>

export const DocumentTypeSchema = z
  .object({ attacheable: z.boolean().default(true), id: z.int(), name: z.string() })
  .meta({ examples: [{ attacheable: true, id: 0, name: '' }] })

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

export type Field = z.infer<typeof FieldSchema>

export const FileSchema = z
  .object({ content_type: z.string(), file_size: z.int(), filename: z.string(), id: z.int() })
  .meta({ examples: [{ content_type: '', file_size: 0, filename: '', id: 0 }] })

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

export type Group = z.infer<typeof GroupSchema>

export const HashTableSchema = z
  .object({
    display: z.boolean().default(true),
    income: z.boolean(),
    nature: z.string(),
    wording: z.string(),
  })
  .meta({ examples: [{ display: true, income: false, nature: '', wording: '' }] })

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

export type MarketOrder = z.infer<typeof MarketOrderSchema>

export const OidcWhitelistSchema = z
  .object({
    id: z.int(),
    redirect_uri: z.string().meta({ description: 'authorized redirect uri' }),
  })
  .meta({ examples: [{ id: 0, redirect_uri: '' }] })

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

export type Transaction = z.infer<typeof TransactionSchema>

export const TransactionInformationSchema = z
  .object({
    id: z.int().meta({ description: 'ID of this transaction information' }),
    id_transaction: z.int().meta({ description: 'ID of the related transaction' }),
    key: z.string().meta({ description: 'Key of the transaction information' }),
    value: z.string().meta({ description: 'Value of the transaction information' }).exactOptional(),
  })
  .meta({ examples: [{ id: 0, id_transaction: 0, key: '', value: '' }] })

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

export type WebhookLog = z.infer<typeof WebhookLogSchema>

export const PostConnectionsIdConnectionSourcesIdSourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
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
    },
  },
}
export const PostWebhooksIdWebhookRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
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
    },
  },
}
export const PutConnectionsIdConnectionSourcesIdSourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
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
    },
  },
}

export const getAccountTypesHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    accounttypes: z.array(AccountTypeSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getAccountTypesIdAccountTypeHandler = defineHandler({
  param: z.object({
    id_account_type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: AccountTypeSchema,
})

export const postAdminJwtHandler = defineHandler({
  form: z.object({
    duration: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          "number of minute before the token expiration (0 for token that won't expire unless the client application is deleted) (default: 1)",
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({ description: 'scope requested for the token (default: config)' })
      .exactOptional(),
  }),
  response: z.looseObject({}).refine((val) => ['jwt_token', 'payload'].every((key) => key in val)),
})

export const postAuthInitHandler = defineHandler({
  form: z.object({
    client_id: z.string().meta({ description: 'ID of the client' }).exactOptional(),
    client_secret: z.string().meta({ description: 'secret of the client' }).exactOptional(),
  }),
  response: z.object({
    auth_token: z.string().meta({ description: 'new token created for the new anonymous user' }),
    expires_in: z
      .int()
      .meta({ description: 'duration in seconds of the token validity' })
      .exactOptional(),
    type: z.string().meta({ description: 'type of the token' }),
  }),
})

export const postAuthJwtHandler = defineHandler({
  form: z.object({
    client_id: z.string().meta({ description: 'id of the client' }).exactOptional(),
    client_secret: z.string().meta({ description: 'secret for the client' }).exactOptional(),
    expire: z
      .stringbool()
      .meta({
        description:
          'if set to True, the token will expire n minutes after its creation, n being the value of configuration key auth.default_token_expire (default: True)',
      })
      .exactOptional(),
    id_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'user for whom the token has to be generated. If not supplied, a user will be created',
      })
      .exactOptional(),
    scope: z.string().meta({ description: 'scope requested for the token' }).exactOptional(),
  }),
  response: z.object({
    jwt_token: z.string().meta({ description: 'the jwt token' }),
    payload: z.object({}).meta({ description: 'the payload contained in the jwt token' }),
  }),
})

export const postAuthRenewHandler = defineHandler({
  form: z.object({
    client_id: z.string().meta({ description: 'ID of the client' }),
    client_secret: z.string().meta({ description: 'secret of the client' }),
    grant_type: z.string().meta({ description: 'default is "client_credentials"' }).exactOptional(),
    id_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'id of the user to generate a token for' }),
    revoke_previous: z
      .stringbool()
      .meta({ description: 'if true, all other permanent tokens for the user will be deleted' })
      .exactOptional(),
  }),
  response: z.object({
    access_token: z
      .string()
      .meta({ description: 'the access token transformed from the temporary one' }),
    token_type: z.string().meta({ description: 'the access token type' }),
  }),
})

export const postAuthTokenHandler = defineHandler({
  form: z.object({
    application: z.string().meta({ description: 'application name' }),
    grant_type: z
      .string()
      .meta({
        description:
          'password when requesting a user token and client_credentials for a payment manage token (default: password)',
      })
      .exactOptional(),
    password: z.string().meta({ description: 'password' }),
    scope: z.string().meta({ description: 'scope requested for the token' }).exactOptional(),
    username: z.string().meta({ description: 'username' }),
  }),
  response: z.object({
    expires_in: z
      .int()
      .meta({ description: 'duration in seconds of the token validity' })
      .exactOptional(),
    scope: z.string().meta({ description: 'the token scope' }),
    token: z.string().meta({ description: 'the requested token' }),
  }),
})

export const deleteAuthTokenHandler = defineHandler({})

export const postAuthTokenAccessHandler = defineHandler({
  form: z.object({
    client_id: z.string().meta({ description: 'ID of the client' }),
    client_secret: z.string().meta({ description: 'secret of the client' }),
    code: z.string().meta({ description: "user's temporary code" }),
    grant_type: z.string().meta({ description: 'default is "authorization_code"' }).exactOptional(),
    redirect_uri: z.string().meta({ description: 'redirect uri used by user' }).exactOptional(),
  }),
  response: z.object({
    access_token: z
      .string()
      .meta({ description: 'the access token transformed from the temporary one' }),
    token_type: z.string().meta({ description: 'the access token type' }),
  }),
})

export const getAuthTokenCodeHandler = defineHandler({
  response: z.object({
    access: z.string().meta({ description: 'the reusability of a token (standard or single use)' }),
    code: z.string().meta({ description: 'the temporary token' }),
    expires_in: z.int().meta({ description: 'duration in seconds of the token validity' }),
    type: z.object({}).meta({ description: 'the token type' }),
  }),
})

export const getBanksHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    banks: z.array(ConnectorSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const postBanksCategoriesHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({ name: z.string().meta({ description: 'name of the category to be created' }) }),
  response: ConnectorCategorySchema,
})

export const postBanksCategoriesIdCategoryHandler = defineHandler({
  param: z.object({
    id_category: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({ name: z.string().meta({ description: 'new name for the supplied category' }) }),
  response: ConnectorCategorySchema,
})

export const deleteBanksCategoriesIdCategoryHandler = defineHandler({
  param: z.object({
    id_category: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ConnectorCategorySchema,
})

export const getBanksIdBankHandler = defineHandler({
  param: z.object({
    id_bank: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ConnectorSchema,
})

export const getBanksIdConnectorConnectionsHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    method: z.string().exactOptional(),
    n: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    occurences: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    source: z.string().exactOptional(),
    minutes_without_sync: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: z.object({
    connections: z.array(ConnectionSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getBanksIdConnectorLogosHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    connectorlogos: z.array(ConnectorLogoSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getBanksIdConnectorLogosMainHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    connectorlogos: z.array(ConnectorLogoSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getBanksIdConnectorLogosThumbnailHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    connectorlogos: z.array(ConnectorLogoSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getBanksIdConnectorSourcesHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    sources: z.array(ConnectorSourceSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getBanksIdConnectorSourcesIdConnectorSourceFieldsHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_connector_source: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    source_fields: z.array(ConnectorSourceFieldSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getBanksIdConnectorSourcesIdSourceHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_source: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ConnectorSourceSchema,
})

export const getCategoriesHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    categories: z.array(CategorySchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const postCategoriesKeywordsHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  response: KeywordSchema,
})

export const deleteCategoriesKeywordsIdKeywordHandler = defineHandler({
  param: z.object({
    id_keyword: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: KeywordSchema,
})

export const postCategorizeHandler = defineHandler({
  form: z.object({
    type: z.string().meta({ description: 'type of the transaction (default: unknown)' }),
    value: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'value of the transaction' }),
    wording: z.string().meta({ description: 'label of the transaction' }),
  }),
  response: z
    .looseObject({})
    .refine((val) => ['failed', 'total', 'transactions'].every((key) => key in val)),
})

export const getCertificateTypeHandler = defineHandler({
  param: z.object({ type: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: CertificateSchema,
})

export const getClientsHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    clients: z.array(ClientSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const postClientsHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    config: z.string().meta({ description: 'custom config about the client' }).exactOptional(),
    generate_keys: z
      .stringbool()
      .meta({
        description:
          'if True, generate a rsa pair of keys so the client can be used to generate jwt user tokens (default: False)',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'name of client' }).exactOptional(),
    redirect_uris: z
      .string()
      .meta({ description: 'list of allowed redirect uris' })
      .exactOptional(),
  }),
  response: ClientSchema,
})

export const getClientsIdClientHandler = defineHandler({
  param: z.object({
    id_client: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ClientSchema,
})

export const putClientsIdClientHandler = defineHandler({
  param: z.object({
    id_client: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    config: z.string().meta({ description: 'custom config about the client' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'text to display as a default description' })
      .exactOptional(),
    description_banks: z
      .string()
      .meta({ description: 'text to display as a description for banks' })
      .exactOptional(),
    description_providers: z
      .string()
      .meta({ description: 'text to display as a description for providers' })
      .exactOptional(),
    generate_keys: z
      .stringbool()
      .meta({
        description:
          'set a rsa key pair for the client, which make it possible to generate a jwt user token using this client. No effect if the client already has a set of keys(default: False)',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'name of client' }).exactOptional(),
    primary_color: z
      .string()
      .meta({ description: 'hexadecimal code of the client primary color (e.g F45B9A)' })
      .exactOptional(),
    pro: z
      .stringbool()
      .meta({ description: 'Wether the client should display the company manager page' })
      .exactOptional(),
    redirect_uris: z
      .string()
      .meta({ description: 'list of allowed redirect uris' })
      .exactOptional(),
    secondary_color: z
      .string()
      .meta({ description: 'hexadecimal code of the client secondary color (e.g F45B9A)' })
      .exactOptional(),
    secret: z.stringbool().meta({ description: 'reset the secret' }).exactOptional(),
    update_config: z
      .stringbool()
      .meta({
        description:
          'update the custom information about the client instead of replacing the existing one (default: True)',
      })
      .exactOptional(),
  }),
  response: ClientSchema,
})

export const deleteClientsIdClientHandler = defineHandler({
  param: z.object({
    id_client: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ClientSchema,
})

export const postClientsIdClientLogoHandler = defineHandler({
  param: z.object({
    id_client: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: FileSchema,
})

export const deleteClientsIdClientLogoHandler = defineHandler({
  param: z.object({
    id_client: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: FileSchema,
})

export const getConfigHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
})

export const postConfigHandler = defineHandler({})

export const getConfigLogsHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    type: z.string().exactOptional(),
    min_date: z.iso.date().exactOptional(),
    max_date: z.iso.date().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: z.object({
    configlogs: z.array(ConfigLogSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getConnectionsHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    connections: z.array(ConnectionSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getConnectionsIdConnectionLogsHandler = defineHandler({
  param: z.object({
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    max_date: z.iso.date().exactOptional(),
    period: z.string().exactOptional(),
    id_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    id_connection: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    id_connector: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    connector_uuid: z.string().exactOptional(),
    error: z.string().exactOptional(),
    id_source: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    id_max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: z.object({
    connectionlogs: z.array(ConnectionLogSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getConnectionsIdConnectionSourcesHandler = defineHandler({
  param: z.object({
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    sources: z.array(ConnectionSourceSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const putConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: z.object({
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_source: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    background: z.stringbool().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  form: z.object({
    disabled: z
      .stringbool()
      .meta({ description: 'to enable or disable connector source' })
      .exactOptional(),
    force: z
      .stringbool()
      .meta({ description: "whether to force the synchronization on the source if it's in error" })
      .exactOptional(),
    synchronize: z
      .stringbool()
      .meta({
        description: "whether to force a synchronization on the source if it's not disabled",
      })
      .exactOptional(),
  }),
  response: ConnectionSourceSchema,
})

export const postConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: z.object({
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_source: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    background: z.stringbool().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  form: z.object({
    disabled: z
      .stringbool()
      .meta({ description: 'to enable or disable connector source' })
      .exactOptional(),
    synchronize: z
      .stringbool()
      .meta({
        description: "whether to force a synchronization on the source if it's not disabled",
      })
      .exactOptional(),
  }),
  response: ConnectionSourceSchema,
})

export const deleteConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: z.object({
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_source: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ConnectionSourceSchema,
})

export const getConnectorsHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    connectors: z.array(ConnectorSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const putConnectorsHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    hidden: z
      .stringbool()
      .meta({ description: 'to enable  or disable connector (bank or provider)' })
      .exactOptional(),
  }),
  response: ConnectorSchema,
})

export const postConnectorsHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    comment: z.string().meta({ description: 'Optionnal comment' }).exactOptional(),
    email: z.string().meta({ description: 'Email of the user' }).exactOptional(),
    login: z.string().meta({ description: 'Users login' }),
    name: z.string().meta({ description: 'Name of the bank or provider' }),
    password: z.string().meta({ description: 'Users password' }),
    sendmail: z.stringbool().meta({ description: 'if set, send an email to user' }).exactOptional(),
    types: z
      .string()
      .meta({ description: 'Type of connector, eg. banks or providers' })
      .exactOptional(),
    url: z.string().meta({ description: 'Url of the bank' }).exactOptional(),
  }),
  response: ConnectorSchema,
})

export const getConnectorsIdConnectorHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ConnectorSchema,
})

export const putConnectorsIdConnectorHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    auth_mechanism: z
      .string()
      .meta({ description: 'the authentication mechanism to use for this connector' })
      .exactOptional(),
    hidden: z
      .stringbool()
      .meta({ description: 'to enable  or disable connector (bank or provider)' })
      .exactOptional(),
    id_categories: z
      .string()
      .meta({
        description:
          'one or several comma separated categories to map to the given connector (or null to map no category)',
      })
      .exactOptional(),
    sync_frequency: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Allows you to overload global sync_frequency param' })
      .exactOptional(),
  }),
  response: ConnectorSchema,
})

export const getConnectorsIdConnectorLogosHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    connectorlogos: z.array(ConnectorLogoSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const putConnectorsIdConnectorLogosHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ConnectorLogoSchema,
})

export const postConnectorsIdConnectorLogosHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ConnectorLogoSchema,
})

export const getConnectorsIdConnectorLogosMainHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    connectorlogos: z.array(ConnectorLogoSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getConnectorsIdConnectorLogosThumbnailHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    connectorlogos: z.array(ConnectorLogoSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const putConnectorsIdConnectorLogosIdLogoHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_logo: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ConnectorLogoSchema,
})

export const deleteConnectorsIdConnectorLogosIdLogoHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_logo: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ConnectorLogoSchema,
})

export const getConnectorsIdConnectorSourcesHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    sources: z.array(ConnectorSourceSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const putConnectorsIdConnectorSourcesHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    disabled_capabilities: z
      .string()
      .meta({ description: 'list (json format) of capabilities the sources will be disabled for' })
      .exactOptional(),
    unavailable_capabilities: z
      .string()
      .meta({
        description: 'list (json format) of capabilities the sources will be unavailable for',
      })
      .exactOptional(),
  }),
  response: ConnectorSourceSchema,
})

export const getConnectorsIdConnectorSourcesIdConnectorSourceFieldsHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_connector_source: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    source_fields: z.array(ConnectorSourceFieldSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getConnectorsIdConnectorSourcesIdSourceHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_source: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ConnectorSourceSchema,
})

export const putConnectorsIdConnectorSourcesIdSourceHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_source: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    auth_mechanism: z
      .string()
      .meta({ description: 'the authentication mechanism to use for this connector source' })
      .exactOptional(),
    disabled: z
      .stringbool()
      .meta({ description: 'to enable or disable connector source' })
      .exactOptional(),
    disabled_capabilities: z
      .string()
      .meta({ description: 'list (json format) of capabilities this source will be disabled for' })
      .exactOptional(),
    unavailable: z
      .stringbool()
      .meta({ description: 'to enable or disable the source (can only be edited by BI employees)' })
      .exactOptional(),
    unavailable_capabilities: z
      .string()
      .meta({
        description: 'list (json format) of capabilities this source will be unavailable for',
      })
      .exactOptional(),
  }),
  response: ConnectorSourceSchema,
})

export const getIncidentsHandler = defineHandler({
  query: z.object({
    state: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    weboob_id: z.string().exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getInvoicingHandler = defineHandler({
  query: z.object({
    min_date: z.iso.date().exactOptional(),
    max_date: z.iso.date().exactOptional(),
    users_synced: z.string().exactOptional(),
    users_bank: z.string().exactOptional(),
    users_bill: z.string().exactOptional(),
    accounts_synced: z.string().exactOptional(),
    subscriptions_synced: z.string().exactOptional(),
    connections_synced: z.string().exactOptional(),
    connections_account: z.string().exactOptional(),
    transfers_synced: z.string().exactOptional(),
    payments_synced: z.string().exactOptional(),
    all: z.string().exactOptional(),
    detail: z.string().exactOptional(),
  }),
})

export const getLogsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    max_date: z.iso.date().exactOptional(),
    period: z.string().exactOptional(),
    id_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    id_connection: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    id_connector: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    connector_uuid: z.string().exactOptional(),
    error: z.string().exactOptional(),
    id_source: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    id_max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: z.object({
    connectionlogs: z.array(ConnectionLogSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getMonitoringHandler = defineHandler({
  query: z.object({
    period: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getProvidersHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    providers: z.array(ConnectorSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getProvidersIdConnectorConnectionsHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    range: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: z.object({
    connections: z.array(ConnectionSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getProvidersIdConnectorLogosHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    connectorlogos: z.array(ConnectorLogoSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getProvidersIdConnectorLogosMainHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    connectorlogos: z.array(ConnectorLogoSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getProvidersIdConnectorLogosThumbnailHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    connectorlogos: z.array(ConnectorLogoSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getProvidersIdConnectorSourcesHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    sources: z.array(ConnectorSourceSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getProvidersIdConnectorSourcesIdConnectorSourceFieldsHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_connector_source: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    source_fields: z.array(ConnectorSourceFieldSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getProvidersIdConnectorSourcesIdSourceHandler = defineHandler({
  param: z.object({
    id_connector: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_source: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ConnectorSourceSchema,
})

export const getProvidersIdProviderHandler = defineHandler({
  param: z.object({
    id_provider: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ConnectorSchema,
})

export const getPsd2RegistrationsHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    psd2registrations: z.array(Psd2RegistrationSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getPsd2RegistrationsIdPsd2RegistrationHandler = defineHandler({
  param: z.object({
    'id_psd2-registration': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: Psd2RegistrationSchema,
})

export const getPsd2RegistrationsIdPsd2registrationLogsHandler = defineHandler({
  param: z.object({
    id_psd2registration: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    max_date: z.iso.date().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: z.object({
    psd2registrationlogs: z.array(Psd2RegistrationLogSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getPublickeyHandler = defineHandler({})

export const postTestSyncHandler = defineHandler({})

export const postTestWebhooksHandler = defineHandler({})

export const getUsersHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional(), expand: z.string().exactOptional() }),
  response: z.object({
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
    users: z.array(UserSchema),
  }),
})

export const getUsersIdUserHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: UserSchema,
})

export const deleteUsersIdUserHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: UserSchema,
})

export const getUsersIdUserAccountTypesHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    accounttypes: z.array(AccountTypeSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getUsersIdUserAccountTypesIdAccountTypeHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_account_type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: AccountTypeSchema,
})

export const getUsersIdUserAccountsIdAccountCategoriesHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_account: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getUsersIdUserAccountsIdAccountTransactionsclustersHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_account: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
    transactionsclusters: z.array(TransactionsClusterSchema),
  }),
})

export const postUsersIdUserAccountsIdAccountTransactionsclustersHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_account: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: TransactionsClusterSchema,
})

export const putUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_transactionscluster: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    response: TransactionsClusterSchema,
  })

export const deleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_transactionscluster: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    response: TransactionsClusterSchema,
  })

export const getUsersIdUserAlertsHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    alerts: z.array(AlertSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getUsersIdUserCategoriesHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
})

export const getUsersIdUserCategoriesFullHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    categorys: z.array(CategorySchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const postUsersIdUserCategoriesFullHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    accountant_account: z
      .string()
      .meta({ description: 'Accountant account number.' })
      .exactOptional(),
    color: z.string().meta({ description: 'Color of the category.' }).exactOptional(),
    id_parent_category: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'ID of the parent category.' })
      .exactOptional(),
    id_parent_category_in_menu: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'ID of the parent category to be displayed.' })
      .exactOptional(),
    income: z
      .stringbool()
      .meta({
        description:
          'Is an income category. If null, this is both an income and an expense category.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the category.' }).exactOptional(),
    refundable: z
      .stringbool()
      .meta({ description: 'This category accepts opposite sign of transactions.' })
      .exactOptional(),
  }),
  response: CategorySchema,
})

export const putUsersIdUserCategoriesFullIdFullHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_full: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    accountant_account: z
      .string()
      .meta({ description: 'Accountant account number.' })
      .exactOptional(),
    hide: z
      .string()
      .meta({ description: 'Hide (but not delete) a category. Must be 0, 1 or toggle.' })
      .exactOptional(),
  }),
  response: CategorySchema,
})

export const deleteUsersIdUserCategoriesFullIdFullHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_full: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: CategorySchema,
})

export const getUsersIdUserConfigHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  response: z.looseObject({}).refine((val) => ['biapi.last_push'].every((key) => key in val)),
})

export const postUsersIdUserConfigHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
})

export const deleteUsersIdUserConfigHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
})

export const getUsersIdUserConnectionsHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    connections: z.array(ConnectionSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const postUsersIdUserConnectionsHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  query: z.object({ source: z.string().exactOptional(), expand: z.string().exactOptional() }),
  form: z.object({
    connector_uuid: z
      .string()
      .meta({ description: 'optional uuid of the connector (replaces id_connector)' })
      .exactOptional(),
    id_connector: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'ID of the connector' })
      .exactOptional(),
  }),
  response: ConnectionSchema,
})

export const deleteUsersIdUserConnectionsHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ConnectionSchema,
})

export const putUsersIdUserConnectionsIdConnectionHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    last_update: z.iso.datetime({ offset: true }).exactOptional(),
    background: z.stringbool().exactOptional(),
    psu_requested: z.stringbool().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: ConnectionSchema,
})

export const postUsersIdUserConnectionsIdConnectionHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    background: z.stringbool().exactOptional(),
    psu_requested: z.stringbool().exactOptional(),
    refresh_psd2_auth: z.stringbool().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  form: z.object({
    active: z
      .stringbool()
      .meta({ description: 'Set if the connection synchronization is active' })
      .exactOptional(),
    decoupled: z
      .stringbool()
      .meta({ description: 'Try to update a connection with the decoupled error' })
      .exactOptional(),
    expire: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Set expiration of the connection to this date' })
      .exactOptional(),
    login: z.string().meta({ description: 'Set login to this new login' }).exactOptional(),
    password: z.string().meta({ description: 'Set password to this new password' }).exactOptional(),
  }),
  response: ConnectionSchema,
})

export const deleteUsersIdUserConnectionsIdConnectionHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ConnectionSchema,
})

export const getUsersIdUserConnectionsIdConnectionAccountsHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    accounts: z.array(AccountSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const putUsersIdUserConnectionsIdConnectionAccountsHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: AccountSchema,
})

export const postUsersIdUserConnectionsIdConnectionAccountsHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    balance: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'balance of account' })
      .exactOptional(),
    iban: z.string().meta({ description: 'IBAN of account' }).exactOptional(),
    id_connection: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'the connection to attach to the account' })
      .exactOptional(),
    id_currency: z
      .string()
      .meta({ description: "the currency of the account (default: 'EUR')" })
      .exactOptional(),
    name: z.string().meta({ description: 'name of account' }),
    number: z.string().meta({ description: 'number of account' }).exactOptional(),
  }),
  response: AccountSchema,
})

export const deleteUsersIdUserConnectionsIdConnectionAccountsHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: AccountSchema,
})

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccountHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_account: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    balance: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'Balance of the account' })
      .exactOptional(),
    bookmarked: z
      .stringbool()
      .meta({ description: 'If the account is bookmarked' })
      .exactOptional(),
    disabled: z
      .stringbool()
      .meta({ description: 'If the account is disabled (not synchronized)' })
      .exactOptional(),
    display: z.stringbool().meta({ description: 'If the account is displayed' }).exactOptional(),
    iban: z.string().meta({ description: 'IBAN of the account' }).exactOptional(),
    name: z.string().meta({ description: 'Label of the account' }).exactOptional(),
    usage: z
      .string()
      .meta({ description: 'Usage of the account : PRIV, ORGA or ASSO' })
      .exactOptional(),
  }),
  response: AccountSchema,
})

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_account: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: AccountSchema,
})

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategoriesHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountDeltaHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_account: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    min_date: z.iso.date().exactOptional(),
    max_date: z.iso.date().exactOptional(),
    period: z.string().exactOptional(),
  }),
})

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogsHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_account: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    max_date: z.iso.date().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: z.object({
    accountlogs: z.array(AccountLogSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountSourcesHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_account: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    sources: z.array(ConnectionSourceSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      min_date: z.iso.date().exactOptional(),
      max_date: z.iso.date().exactOptional(),
      income: z.stringbool().exactOptional(),
      deleted: z.stringbool().exactOptional(),
      all: z.stringbool().exactOptional(),
      last_update: z.iso.datetime({ offset: true }).exactOptional(),
      wording: z.string().exactOptional(),
      min_value: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      max_value: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      value: z.string().exactOptional(),
      id_category: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      expand: z.string().exactOptional(),
    }),
    response: z.object({
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      transactions: z.array(TransactionSchema),
    }),
  })

export const postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    form: z.object({
      active: z
        .stringbool()
        .meta({
          description:
            '1 if the transaction should be taken into account by pfm services (default: 1)',
        })
        .exactOptional(),
      coming: z
        .stringbool()
        .meta({ description: '1 if the transaction has already been debited (default: 0)' })
        .exactOptional(),
      date: z.iso.date().meta({ description: 'date of the transaction' }),
      date_scraped: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'date on which the transaction has been found for the first time. YYYY-MM-DD HH:MM:SS(default: now)',
        })
        .exactOptional(),
      id_account: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'account of the transaction. If not supplied, it has to be given in the route',
        })
        .exactOptional(),
      original_wording: z.string().meta({ description: 'label of the transaction' }),
      rdate: z.iso
        .date()
        .meta({ description: 'realisation date of the transaction (default: value of date)' })
        .exactOptional(),
      state: z
        .string()
        .meta({ description: 'nature of the transaction (default: new)' })
        .exactOptional(),
      type: z
        .string()
        .meta({ description: 'type of the transaction (default: unknown)' })
        .exactOptional(),
      value: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'vallue of the transaction' }),
    }),
    response: TransactionSchema,
  })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    response: TransactionSchema,
  })

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_transaction: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    form: z.object({
      active: z
        .stringbool()
        .meta({
          description:
            "if false, transaction isn't considered in analyzisis endpoints (like /balances)",
        })
        .exactOptional(),
      application_date: z.iso
        .date()
        .meta({ description: 'change application date of the transaction' })
        .exactOptional(),
      comment: z.string().meta({ description: 'change comment' }).exactOptional(),
      id_category: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'ID of the associated category' })
        .exactOptional(),
      wording: z
        .string()
        .meta({ description: 'user rewording of the transaction' })
        .exactOptional(),
    }),
    response: TransactionSchema,
  })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_transaction: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    response: z.object({
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      transactioninformations: z.array(TransactionInformationSchema),
    }),
  })

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_transaction: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    response: TransactionInformationSchema,
  })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_transaction: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    response: TransactionInformationSchema,
  })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_transaction: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_information: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    response: TransactionInformationSchema,
  })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_transaction: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_information: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    response: TransactionInformationSchema,
  })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    response: z.object({
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      transactionsclusters: z.array(TransactionsClusterSchema),
    }),
  })

export const postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    response: TransactionsClusterSchema,
  })

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_transactionscluster: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    response: TransactionsClusterSchema,
  })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_transactionscluster: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    response: TransactionsClusterSchema,
  })

export const getUsersIdUserConnectionsIdConnectionInformationsHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    connections: z.array(ConnectionSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getUsersIdUserConnectionsIdConnectionLogsHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    max_date: z.iso.date().exactOptional(),
    period: z.string().exactOptional(),
    id_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    id_connection: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    id_connector: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    connector_uuid: z.string().exactOptional(),
    error: z.string().exactOptional(),
    id_source: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    id_max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: z.object({
    connectionlogs: z.array(ConnectionLogSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getUsersIdUserConnectionsIdConnectionSourcesHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    sources: z.array(ConnectionSourceSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const putUsersIdUserConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_source: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    background: z.stringbool().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  form: z.object({
    disabled: z
      .stringbool()
      .meta({ description: 'to enable or disable connector source' })
      .exactOptional(),
    force: z
      .stringbool()
      .meta({ description: "whether to force the synchronization on the source if it's in error" })
      .exactOptional(),
    synchronize: z
      .stringbool()
      .meta({
        description: "whether to force a synchronization on the source if it's not disabled",
      })
      .exactOptional(),
  }),
  response: ConnectionSourceSchema,
})

export const postUsersIdUserConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_source: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    background: z.stringbool().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  form: z.object({
    disabled: z
      .stringbool()
      .meta({ description: 'to enable or disable connector source' })
      .exactOptional(),
    synchronize: z
      .stringbool()
      .meta({
        description: "whether to force a synchronization on the source if it's not disabled",
      })
      .exactOptional(),
  }),
  response: ConnectionSourceSchema,
})

export const deleteUsersIdUserConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id_source: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ConnectionSourceSchema,
})

export const getUsersIdUserConnectionsIdConnectionTransactionsclustersHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
    transactionsclusters: z.array(TransactionsClusterSchema),
  }),
})

export const postUsersIdUserConnectionsIdConnectionTransactionsclustersHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_connection: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: TransactionsClusterSchema,
})

export const putUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_transactionscluster: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    response: TransactionsClusterSchema,
  })

export const deleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: z.object({
      id_user: z.string(),
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_transactionscluster: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ expand: z.string().exactOptional() }),
    response: TransactionsClusterSchema,
  })

export const getUsersIdUserForecastHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
})

export const getUsersIdUserLogsHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    max_date: z.iso.date().exactOptional(),
    period: z.string().exactOptional(),
    id_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    id_connection: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    id_connector: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    connector_uuid: z.string().exactOptional(),
    error: z.string().exactOptional(),
    id_source: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    id_max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: z.object({
    connectionlogs: z.array(ConnectionLogSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getUsersIdUserProfilesHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    profiles: z.array(ProfileSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const getUsersIdUserProfilesMainHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ProfileSchema,
})

export const getUsersIdUserProfilesIdProfileHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_profile: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: ProfileSchema,
})

export const postUsersIdUserTokenHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  form: z.object({ application: z.string().meta({ description: 'application name' }) }),
  response: z.looseObject({}).refine((val) => ['token'].every((key) => key in val)),
})

export const getUsersIdUserTransactionsclustersHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
    transactionsclusters: z.array(TransactionsClusterSchema),
  }),
})

export const postUsersIdUserTransactionsclustersHandler = defineHandler({
  param: z.object({ id_user: z.string() }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: TransactionsClusterSchema,
})

export const putUsersIdUserTransactionsclustersIdTransactionsclusterHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_transactionscluster: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: TransactionsClusterSchema,
})

export const deleteUsersIdUserTransactionsclustersIdTransactionsclusterHandler = defineHandler({
  param: z.object({
    id_user: z.string(),
    id_transactionscluster: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: TransactionsClusterSchema,
})

export const getWebauthHandler = defineHandler({
  form: z.object({
    client_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Client Application ID' })
      .exactOptional(),
    id_transfer: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'ID of the transfer' })
      .exactOptional(),
    redirect_uri: z.string().meta({ description: 'Redirect URI' }).exactOptional(),
    state: z.string().meta({ description: 'Optional state' }).exactOptional(),
  }),
})

export const getWebhooksHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
    webhooks: z.array(WebhookSchema),
  }),
})

export const postWebhooksHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    event: z.string().meta({ description: 'The webhook event' }).exactOptional(),
    id_auth: z
      .string()
      .meta({ description: 'The webhook authentication process to use (its ID or its name)' })
      .exactOptional(),
    id_service: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'The service ID to associate with the webhook' })
      .exactOptional(),
    id_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'The user ID to associate with the webhook' })
      .exactOptional(),
    params: z
      .string()
      .meta({
        description: 'The webhook parameters as an object with three keys: type, key and value',
      })
      .exactOptional(),
    url: z.string().meta({ description: 'The webhook callback url' }).exactOptional(),
  }),
  response: WebhookSchema,
})

export const deleteWebhooksHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  response: WebhookSchema,
})

export const getWebhooksAuthHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    authproviders: z.array(AuthProviderSchema),
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
  }),
})

export const postWebhooksAuthHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    config: z
      .string()
      .meta({
        description:
          'The authentication process configuration. A dict contains either the certificate',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the authentication process to differentiate' }),
    type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'The type of the authentication process (oauth, certificate, token, etc...)',
      }),
  }),
  response: AuthProviderSchema,
})

export const deleteWebhooksAuthHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  response: AuthProviderSchema,
})

export const putWebhooksAuthIdAuthHandler = defineHandler({
  param: z.object({
    id_auth: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    config: z
      .string()
      .meta({
        description:
          'The authentication process configuration. A dict containt either the certificate',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the authentication process to differentiate' }),
    type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'The type of the authentication process (oauth, certificate, token, etc...)',
      }),
  }),
  response: AuthProviderSchema,
})

export const postWebhooksAuthIdAuthHandler = defineHandler({
  param: z.object({
    id_auth: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    config: z
      .string()
      .meta({
        description:
          'The authentication process configuration. A dict containing either the certificate',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the authentication process to differentiate' }),
    type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'The type of the authentication process (oauth, certificate, token, etc...)',
      }),
  }),
  response: AuthProviderSchema,
})

export const deleteWebhooksAuthIdAuthHandler = defineHandler({
  param: z.object({
    id_auth: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: AuthProviderSchema,
})

export const putWebhooksIdWebhookHandler = defineHandler({
  param: z.object({
    id_webhook: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    deleted: z
      .string()
      .meta({ description: "a date to delete the webhook or 'null' to enable it" })
      .exactOptional(),
    event: z.string().meta({ description: 'The webhook event' }).exactOptional(),
    id_auth: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'The webhook authentication process to use' })
      .exactOptional(),
    id_service: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'The service ID to associate with the webhook' })
      .exactOptional(),
    id_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'The user ID to associate with the webhook' })
      .exactOptional(),
    url: z.string().meta({ description: 'The webhook callback url' }).exactOptional(),
  }),
  response: WebhookSchema,
})

export const postWebhooksIdWebhookHandler = defineHandler({
  param: z.object({
    id_webhook: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  form: z.object({
    deleted: z
      .string()
      .meta({ description: "a date to delete the webhook or 'null' to enable it" })
      .exactOptional(),
    event: z.string().meta({ description: 'The webhook event' }).exactOptional(),
    id_auth: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'The webhook authentication process to use' })
      .exactOptional(),
    id_service: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'The service ID to associate with the webhook' })
      .exactOptional(),
    id_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'The user ID to associate with the webhook' })
      .exactOptional(),
    url: z.string().meta({ description: 'The webhook callback url' }).exactOptional(),
  }),
  response: WebhookSchema,
})

export const deleteWebhooksIdWebhookHandler = defineHandler({
  param: z.object({
    id_webhook: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: WebhookSchema,
})

export const getWebhooksIdWebhookAddToDataHandler = defineHandler({
  param: z.object({
    id_webhook: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: z.object({
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
    webhooks: z.array(WebhookSchema),
  }),
})

export const postWebhooksIdWebhookAddToDataHandler = defineHandler({
  param: z.object({
    id_webhook: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: WebhookSchema,
})

export const deleteWebhooksIdWebhookAddToDataHandler = defineHandler({
  param: z.object({
    id_webhook: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: WebhookSchema,
})

export const getWebhooksIdWebhookAddToDataKeyHandler = defineHandler({
  param: z.object({
    id_webhook: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    key: z.string(),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: WebhookSchema,
})

export const postWebhooksIdWebhookAddToDataKeyHandler = defineHandler({
  param: z.object({
    id_webhook: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    key: z.string(),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: WebhookSchema,
})

export const deleteWebhooksIdWebhookAddToDataKeyHandler = defineHandler({
  param: z.object({
    id_webhook: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    key: z.string(),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  response: WebhookSchema,
})

export const getWebhooksIdWebhookLogsHandler = defineHandler({
  param: z.object({
    id_webhook: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    id_user: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    min_date: z.iso.date().exactOptional(),
    max_date: z.iso.date().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  response: z.object({
    total: z.number().meta({ description: 'total number of results' }).exactOptional(),
    webhooklogs: z.array(WebhookLogSchema),
  }),
})
