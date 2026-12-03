import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccessSchema = type({
  'email?': 'string',
  id: 'number.integer',
  id_profile: 'number.integer',
  'id_role?': 'number.integer',
  'id_user?': 'number.integer',
}).configure({ ref: 'Access' })

export type Access = typeof AccessSchema.infer

export const AccountSchema = type({
  balance: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Balance of the account'),
  bookmarked: type('number.integer').describe('This account has been bookmarked by user'),
  'coming?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Amount of coming operations not yet debited'),
  'company_name?': type('string').describe(
    'Name of the company holding the employee savings of the account',
  ),
  'currency?': type({}).describe('Account currency'),
  'deleted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This account is not found on the website anymore'),
  'disabled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This account has been deleted by user and will not be synchronized anymore'),
  display: type('boolean').describe('Display this account in accounts list'),
  'error?': type('string').describe('If the last update has failed, the error code'),
  'iban?': type('string').describe('Account IBAN'),
  id: type('number.integer').describe('ID of the account'),
  'id_connection?': type('number.integer').describe('ID of the related connection'),
  'id_parent?': type('number.integer').describe('Id of the parent account'),
  'id_source?': type('number.integer').describe('ID of the related connection source'),
  'id_type?': type('number.integer').describe('ID of the account type'),
  'id_user?': type('number.integer').describe('ID of the related user'),
  'last_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last successful update of the account'),
  'name?': type('string').describe('Name of the account'),
  'number?': type('string').describe('Account number'),
  'opening_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Opening date of the account'),
  original_name: type('string').describe('Original name of the account on the bank'),
  'ownership?': type('string').describe(
    'Relationship between the credentials owner and the account',
  ),
  'usage?': type('string').describe(
    'Account usage (if not set by the user, displays the value of original_usage)',
  ),
  'webid?': type('string').describe('Account webid'),
}).configure({ ref: 'Account' })

export type Account = typeof AccountSchema.infer

export const AccountLogSchema = type({
  balance: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Balanced recorded'),
  'coming?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Coming debit recorded'),
  'error?': type('string').describe('If fail, contains the error code'),
  'error_message?': type('string').describe(
    'If fail, error message received from bank or provider',
  ),
  id: type('number.integer').describe('ID of the log'),
  id_account: type('number.integer').describe('ID of the related account'),
  'id_connection_log?': type('number.integer').describe('ID of the related connection log'),
  'id_connector?': type('number.integer').describe('provider id'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of log'),
}).configure({ ref: 'AccountLog' })

export type AccountLog = typeof AccountLogSchema.infer

export const AccountTypeSchema = type({
  'color?': type('string').describe('Color of the account type (hexdecimal)'),
  display_name: type('string').describe('Name to display in singular'),
  display_name_p: type('string').describe('Name to display in plurial'),
  id: type('number.integer').describe('ID of the account type'),
  'id_parent?': type('number.integer').describe('Id of the parent type'),
  is_invest: type('boolean').describe('Is it an investment account'),
  name: type('string').describe('Name of the account type'),
  'product?': type('string').describe('Product associated with the account'),
  weboob_type_id: type('number.integer').describe('Map to the weboob_type_id'),
}).configure({ ref: 'AccountType' })

export type AccountType = typeof AccountTypeSchema.infer

export const AlertSchema = type({
  id: 'number.integer',
  'id_account?': type('number.integer').describe('ID of the related account'),
  'id_investment?': type('number.integer').describe('ID of the related investment'),
  'id_transaction?': type('number.integer').describe('ID of the related transaction'),
  id_user: type('number.integer').describe('ID of the related user'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of the alerts emission'),
  type: type('string').describe('Type of the alert'),
  value: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Amount related to the alert'),
}).configure({ ref: 'Alert' })

export type Alert = typeof AlertSchema.infer

export const AuthProviderSchema = type({
  id: 'number.integer',
  name: type('string').describe('Name to differentiate the authentication type'),
  type: type('string').describe('Authentication type to use when pushing the webhook'),
}).configure({ ref: 'AuthProvider' })

export type AuthProvider = typeof AuthProviderSchema.infer

export const CategorySchema = type({
  color: type('string').describe('Color of the category'),
  id: type('number.integer').describe('ID of the category'),
  'id_logo?': type('number.integer').describe('ID of the logo'),
  id_parent_category: type('number.integer').describe(
    'ID of the parent category. If this is a parent category, it will be equal to its own ID',
  ),
  id_parent_category_in_menu: type('number.integer').describe(
    'ID of the parent category to be displayed',
  ),
  'id_user?': type('number.integer').describe('If not null, this category is specific to a user'),
  'income?': type('boolean').describe(
    'Is an income category. If null, this is both an income and an expense category',
  ),
  name: type('string').describe('Name of the category'),
  'name_displayed?': type('string').describe('Displayed name, with HTML tags'),
  refundable: type('boolean').describe('This category accepts opposite sign of transactions'),
}).configure({ ref: 'Category' })

export type Category = typeof CategorySchema.infer

export const CertificateSchema = type({
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'number.integer',
  id_private_key_file: 'number.integer',
  id_public_key_file: 'number.integer',
  type: 'string',
}).configure({ ref: 'Certificate' })

export type Certificate = typeof CertificateSchema.infer

export const ClientSchema = type({
  'config?': type('string').describe('customizable config'),
  id: 'number.integer',
  'id_logo?': 'number.integer',
  name: 'string',
  'private_key?': 'string',
  pro: type('boolean').describe('Should the client display the company manager page.'),
  'public_key?': 'string',
  redirect_uris: 'string',
  secret: 'string',
}).configure({ ref: 'Client' })

export type Client = typeof ClientSchema.infer

export const ConfigLogSchema = type({
  id: 'number.integer',
  key: 'string',
  'new_value?': 'string',
  'origin?': type('string').describe('The entity who made the config key modification'),
  'previous_value?': 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the configuration key was changed'),
  type: type('string').describe('Action done on the config: add, update or delete'),
}).configure({ ref: 'ConfigLog' })

export type ConfigLog = typeof ConfigLogSchema.infer

export const ConnectionSchema = type({
  active: type('boolean').describe('This connection is active and will be automatically synced'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date'),
  id: type('number.integer').describe('ID of connection'),
  id_connector: type('number.integer').describe('ID of the related connector'),
  'id_user?': type('number.integer').describe('ID of the related user'),
  'last_push?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last successful push'),
  'last_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last successful update'),
  'next_try?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of next synchronization'),
}).configure({ ref: 'Connection' })

export type Connection = typeof ConnectionSchema.infer

export const ConnectionLogSchema = type({
  'error?': type('string').describe('If fail, contains the error code'),
  'error_message?': type('string').describe('If fail, error message received from connector'),
  'error_uid?': type('string').describe('MD5 hash of the exception backtrace'),
  'fields?': type('string').describe(
    'Fields for connection in additionalInformationNeeded state with background option',
  ),
  id: type('number.integer').describe('ID of the log'),
  id_connection: type('number.integer').describe('ID of the connection'),
  'id_connector?': type('number.integer').describe('ID of the connector'),
  'id_source?': type('number.integer').describe('ID of the related connection source'),
  'id_user?': type('number.integer').describe('ID of the user'),
  'login?': type('string').describe('bcrypt hash of the login'),
  'nb_accounts?': type('number.integer').describe('In case of bank connection, number of accounts'),
  'next_try?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('If fail, the date represents the next try to connect'),
  'session_folder_id?': type('string').describe('Session folder uid'),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the synchronization has started'),
  'statut?': type('number.integer').describe('Status of user (1 = charged user)'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of log, when the synchronization has finished'),
  'worker?': type('string').describe('Worker used to do synchronization'),
}).configure({ ref: 'ConnectionLog' })

export type ConnectionLog = typeof ConnectionLogSchema.infer

export const ConnectionSourceSchema = type({
  'access_expire?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date of the access'),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date of the connection source'),
  'disabled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This source is not used to synchronize the connection'),
  'expire?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Expiration of the connection source. Used to purge the connection in case completion was not finished',
  ),
  id: type('number.integer').describe('ID of connection'),
  id_connection: type('number.integer').describe('ID of the related connection'),
  id_connector_source: type('number.integer').describe('ID of the related connector source'),
  'last_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last successful update'),
  name: type('string').describe('Name of the connection source'),
  'next_try?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of next synchronization'),
  'state?': type('string').describe('If the last update has failed, the state code'),
}).configure({ ref: 'ConnectionSource' })

export type ConnectionSource = typeof ConnectionSourceSchema.infer

export const ConnectorSchema = type({
  'auth_mechanism?': type('string').describe('Authentication mechanism to use'),
  beta: type('boolean').describe('If true, this connector is perhaps unstable :)'),
  charged: type('boolean').describe('Usage of this connector is charged'),
  'code?': type('string').describe('Bank code'),
  'color?': type('string').describe('Main color of the bank or provider'),
  'hidden?': type('boolean').describe('This connector is hidden from your users'),
  id: type('number.integer').describe('ID of the connector'),
  'months_to_fetch?': type('number.integer').describe('How many months of history to fetch'),
  name: type('string').describe('Name of the bank or provider'),
  restricted: type('boolean').describe(
    'If true, new connections cannot be added with this connector',
  ),
  'siret?': type('string').describe('SIRET code for Bill modules'),
  'slug?': 'string',
  'sync_frequency?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('How many days to wait between syncs'),
  uuid: type('string').describe('Unique connector identifier'),
}).configure({ ref: 'Connector' })

export type Connector = typeof ConnectorSchema.infer

export const ConnectorCategorySchema = type({
  id: type('number.integer').describe('ID of the bank category'),
  name: type('string').describe('Name of the category'),
}).configure({ ref: 'ConnectorCategory' })

export type ConnectorCategory = typeof ConnectorCategorySchema.infer

export const ConnectorLogoSchema = type({
  id: 'number.integer',
  id_connector: type('number.integer').describe('ID of the connector'),
  id_file: type('number.integer').describe('Id of the Bank/Provider Logo'),
  'type?': type('string').describe("Logo's type"),
}).configure({ ref: 'ConnectorLogo' })

export type ConnectorLogo = typeof ConnectorLogoSchema.infer

export const ConnectorSourceSchema = type({
  'auth_mechanism?': type('string').describe('Authentication mechanism to use'),
  'disabled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This source is not used to synchronize the connection'),
  'disabled_capabilities?': type('string').describe(
    'Comma separated list of capabilities disabled on this connector source',
  ),
  'fallback?': type('string').describe('Name of the source this fallback is for'),
  id: type('number.integer').describe('ID of the connector source'),
  id_connector: type('number.integer').describe('ID of the connector'),
  id_weboob: 'string',
  name: type('string').describe('Name of the source'),
  'priority?': type('number.integer').describe('The source priority order for the synchronization'),
  'stability?': type('string').describe('last known stability'),
}).configure({ ref: 'ConnectorSource' })

export type ConnectorSource = typeof ConnectorSourceSchema.infer

export const ConnectorSourceFieldSchema = type({
  id_connector_source: type('number.integer').describe('ID of the related connector source'),
  label: type('string').describe('Label to display to user'),
  name: type('string').describe('Name of the config'),
  'regex?': type('string').describe('If set, the value must match this regexp'),
  'required?': type('boolean').describe('If true, config has to be set to use this source'),
  'secret?': type('boolean').describe('If true, value must be hidden on fronts'),
  'type?': type('string').describe('Type of config'),
}).configure({ ref: 'ConnectorSourceField' })

export type ConnectorSourceField = typeof ConnectorSourceFieldSchema.infer

export const CurrencySchema = type({
  'crypto?': type('boolean').describe('It is a crypto currency or not'),
  'datetime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time and date of Market Cap (for cryptos)'),
  id: type('string').describe('ISO 4217 code used as ID'),
  'marketcap?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Market Capitalization in EUR'),
  'precision?': type('number.integer').describe('Numbers of significant digits'),
  prefix: type('boolean').describe('Amount is prefixed or not by the currency'),
  symbol: type('string').describe('Symbol representing the currency'),
}).configure({ ref: 'Currency' })

export type Currency = typeof CurrencySchema.infer

export const DeviceSchema = type({
  debug: 'boolean',
  id: 'number.integer',
  id_token: 'number.integer',
  last_update: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  notification_token: 'string',
  type: 'string',
  version: 'string',
}).configure({ ref: 'Device' })

export type Device = typeof DeviceSchema.infer

export const DocumentSchema = type({
  'currency?': type({}).describe('Document currency'),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'duedate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  has_file_on_website: type('boolean').describe('Boolean to set if file is available on website'),
  id: 'number.integer',
  'id_category?': 'number.integer',
  'id_file?': 'number.integer',
  'id_subscription?': 'number.integer',
  'id_thumbnail?': 'number.integer',
  'id_type?': 'number.integer',
  id_user: 'number.integer',
  'income?': 'boolean',
  'issuer?': 'string',
  'last_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last successful update of the document'),
  'name?': 'string',
  'number?': 'string',
  readonly: 'boolean',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'total_amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'untaxed_amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'vat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'webid?': 'string',
}).configure({ ref: 'Document' })

export type Document = typeof DocumentSchema.infer

export const DocumentTypeSchema = type({
  attacheable: 'boolean',
  id: 'number.integer',
  name: 'string',
}).configure({ ref: 'DocumentType' })

export type DocumentType = typeof DocumentTypeSchema.infer

export const FieldSchema = type({
  'auth_mechanisms?': type('string').describe('Authentication mechanisms this field is used for'),
  'connector_sources?': type('string').describe('Sources this field is used for'),
  'ephemeral?': type('boolean').describe('This field will not be saved in database'),
  id: type('number.integer').describe('ID of the field'),
  id_connector: type('number.integer').describe('ID of the related connector'),
  label: type('string').describe('Label to display to user'),
  name: type('string').describe('Name of the field'),
  'regex?': type('string').describe('If set, the value must match this regexp'),
  required: type('boolean').describe('If true, field has to be set to synchronize the connection'),
  'type?': type('string').describe('Type of field (text, password, list, hidden)'),
  'value?': type('string').describe('Default value of the field'),
}).configure({ ref: 'Field' })

export type Field = typeof FieldSchema.infer

export const FileSchema = type({
  content_type: 'string',
  file_size: 'number.integer',
  filename: 'string',
  id: 'number.integer',
}).configure({ ref: 'File' })

export type File = typeof FileSchema.infer

export const GroupSchema = type({
  'color?': 'string',
  'conf?': 'string',
  'email?': 'string',
  id: 'number.integer',
  'id_logo?': 'number.integer',
  'id_parent_group?': 'number.integer',
  'name?': 'string',
  'url?': 'string',
}).configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const HashTableSchema = type({
  display: 'boolean',
  income: 'boolean',
  nature: 'string',
  wording: 'string',
}).configure({ ref: 'HashTable' })

export type HashTable = typeof HashTableSchema.infer

export const IdentityInfoSchema = type({
  'external_ref?': type('string').describe('Label associated with the beneficiary account'),
  id: 'number.integer',
  'id_user?': type('number.integer').describe('ID of a related user'),
  'identification?': type('string').describe('Identification number'),
  'issuer?': type('string').describe('issuer of the identification'),
  'kind?': type('string').describe('Kind of the entity'),
  'scheme_name?': type('string').describe('Identification number type'),
}).configure({ ref: 'IdentityInfo' })

export type IdentityInfo = typeof IdentityInfoSchema.infer

export const InvestmentSchema = type({
  code: type('string').describe('Investment code'),
  'code_type?': type('string').describe('Code type (ISIN of AMF)'),
  'deleted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('If set, this investment has been removed from the website'),
  'description?': type('string').describe('Description of the investment'),
  'diff?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Capital gain'),
  'diff_percent?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Capital gain in percent (between 0 and 1)'),
  id: type('number.integer').describe('ID of the investment'),
  id_account: type('number.integer').describe('ID of the related account'),
  'id_security?': type('number.integer').describe('ID of the related security'),
  label: type('string').describe('Label of the investment'),
  'last_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update of the investment'),
  'original_currency?': type({}).describe('Original currency'),
  'original_diff?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Capital gain in the original currency'),
  'original_unitprice?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Current unit value in the original currency'),
  'original_unitvalue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average buy price in the original currency'),
  'original_valuation?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Valuation in original currency'),
  'portfolio_share?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Percent of the portfolio'),
  'prev_diff?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Capital gain from previous value'),
  'prev_vdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Value date of the previous value (prev_diff)'),
  'quantity?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Quantity'),
  'source?': type('string').describe('Source of the ISIN code (website, notFound)'),
  'unitprice?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average buy price'),
  'unitvalue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Current unit value'),
  'valuation?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Current valuation'),
  'vdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Value date'),
}).configure({ ref: 'Investment' })

export type Investment = typeof InvestmentSchema.infer

export const InvestmentValueSchema = type({
  id: type('number.integer').describe('ID of the value'),
  id_investment: type('number.integer').describe('ID of the related investment'),
  'original_currency?': type({}).describe('Original currency'),
  'original_unitvalue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Value on this date, in the original currency'),
  unitvalue: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Value on this date'),
  vdate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date of this value'),
}).configure({ ref: 'InvestmentValue' })

export type InvestmentValue = typeof InvestmentValueSchema.infer

export const KeywordSchema = type({
  id: 'number.integer',
  id_category: 'number.integer',
  income: 'boolean',
  keyword: 'string',
  priority: 'number.integer',
}).configure({ ref: 'Keyword' })

export type Keyword = typeof KeywordSchema.infer

export const LockedUserSchema = type({
  id_user: 'number.integer',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'worker?': 'string',
}).configure({ ref: 'LockedUser' })

export type LockedUser = typeof LockedUserSchema.infer

export const MarketOrderSchema = type({
  'amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Total amount of the market order'),
  'code?': type('string').describe('ISIN code of the investment associated with the market order'),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Insertion date of the market order in bi_market_order'),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Creation date of the market order'),
  'deleted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('If set, this market order has been removed from the website'),
  'execution_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Execution date of the market order'),
  id: type('number.integer').describe('ID of the market order'),
  id_account: type('number.integer').describe('ID of the related account'),
  label: type('string').describe('Label of the investment associated with the market order'),
  'last_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update of the market order'),
  'ordervalue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Limit value or trigger value, only relevant if the order type is LIMIT or TRIGGER'),
  'payment_method?': type('string').describe(
    "Payment method for the market order (usually 'SRD' or 'Comptant')",
  ),
  'quantity?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Quantity of stock shares in the market order'),
  'state?': type('string').describe('Current state of the market order'),
  'stock_market?': type('string').describe('Stock market on which the order was executed'),
  'unitprice?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Value of the stock at the moment of the market order'),
  'unitvalue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Current value of the stock associated with the market order'),
  'validity_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Validity date of the market order'),
  'webid?': type('string').describe('Weboob ID of the market order'),
}).configure({ ref: 'MarketOrder' })

export type MarketOrder = typeof MarketOrderSchema.infer

export const OidcWhitelistSchema = type({
  id: 'number.integer',
  redirect_uri: type('string').describe('authorized redirect uri'),
}).configure({ ref: 'OidcWhitelist' })

export type OidcWhitelist = typeof OidcWhitelistSchema.infer

export const PaymentSchema = type({
  'client_redirect_uri?': type('string').describe('URL to redirecting to client'),
  'error_code?': type('string').describe('In case of error, the error code'),
  'error_description?': type('string').describe('Error message'),
  id: 'number.integer',
  'register_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of payment registration'),
  'state?': type('string').describe('State of the payment'),
  'validate_uri?': type('string').describe('URL to validate payment'),
}).configure({ ref: 'Payment' })

export type Payment = typeof PaymentSchema.infer

export const PaymentAccountSchema = type({
  'disabled_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date at which the entry was disabled'),
  id: 'number.integer',
  'id_account?': type('number.integer').describe('ID of a related account'),
  'identification?': type('string').describe('Account identification number'),
  'issuer?': type('string').describe('Issuer or bic associated with the account'),
  'label?': type('string').describe('Label associated with the beneficiary account'),
  'scheme_name?': type('string').describe('Account number type'),
}).configure({ ref: 'PaymentAccount' })

export type PaymentAccount = typeof PaymentAccountSchema.infer

export const PaymentLogSchema = type({
  'error_code?': type('string').describe('In case of error, the error code'),
  'error_description?': type('string').describe('Error message'),
  id: 'number.integer',
  'id_file?': type('number.integer').describe('ID of the related payment file'),
  'id_payment?': type('number.integer').describe('ID of the related payment'),
  'state?': type('string').describe('State of the payment'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the log'),
}).configure({ ref: 'PaymentLog' })

export type PaymentLog = typeof PaymentLogSchema.infer

export const PocketSchema = type({
  'availability_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Availability date of the pocket'),
  condition: type('string').describe('Withdrawal condition of the pocket'),
  'deleted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('If set, this pocket has been removed from the website'),
  id: type('number.integer').describe('ID of the pocket'),
  id_account: type('number.integer').describe('ID of the related account'),
  id_investment: type('number.integer').describe('ID of the related investment'),
  'label?': type('string').describe('Label of the pocket'),
  'last_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update of the pocket'),
  'quantity?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Quantity of stocks'),
  value: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Value of the pocket'),
}).configure({ ref: 'Pocket' })

export type Pocket = typeof PocketSchema.infer

export const ProfileSchema = type({
  admin: 'boolean',
  'conf?': 'string',
  email: 'string',
  id: 'number.integer',
  id_user: 'number.integer',
  'lang?': 'string',
  role: "'admin' | 'ser'",
  statut: 'number.integer',
}).configure({ ref: 'Profile' })

export type Profile = typeof ProfileSchema.infer

export const Psd2RegistrationSchema = type({
  id: 'number.integer',
  'id_connector_source?': type('number.integer').describe('ID of the connector source'),
  status: type('string').describe('Current status: created/updated/error'),
}).configure({ ref: 'Psd2Registration' })

export type Psd2Registration = typeof Psd2RegistrationSchema.infer

export const Psd2RegistrationLogSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this row was created'),
  'error_message?': type('string').describe('If fail, error message received from connector'),
  id: 'number.integer',
  'id_psd2registration?': type('number.integer').describe('ID of the psd2 registration'),
  type: type('string').describe('Action done: create, update, delete'),
})
  .describe(
    'Keep traces of PSD2 registration calls.\n    The table is used by the plugin `psd2registration` to know:\n     - whether it must call `update` or `create` routes on the PSD2 APIs when the config is updated\n     - the list of PSD2 API to create (needed when a new connector is added)\n     - the list of broken connectors',
  )
  .configure({ ref: 'Psd2RegistrationLog' })

export type Psd2RegistrationLog = typeof Psd2RegistrationLogSchema.infer

export const RecipientSchema = type({
  'add_verified?': type('boolean').describe('Was the recipient adding authorized'),
  'bank_name?': type('string').describe('Bank of the recipient'),
  category: type('string').describe('Category in which the recipient is'),
  'currency?': type({}).describe('Currency of the object'),
  'deleted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The recipient isn't found anymore on the bank"),
  'enabled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('It will be possible to do transfers to this recipient at this date'),
  'error?': type('string').describe('Error message'),
  'expire?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fields?': type('string').describe('Fields for recipient with additionalInformationNeeded state'),
  'iban?': type('string').describe('IBAN of the recipient'),
  id: type('number.integer').describe('ID of the recipient'),
  id_account: type('number.integer').describe('ID of the related account'),
  'id_target_account?': type('number.integer').describe(
    'ID of the target account, in case of internal recipient',
  ),
  label: type('string').describe('Label of the recipient'),
  last_update: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last time we have fetched this recipient'),
  'state?': type('string').describe('State of recipient'),
  'time_scraped?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("First time we've seen this recipient"),
  'webid?': type('string').describe('Webid of the recipient'),
}).configure({ ref: 'Recipient' })

export type Recipient = typeof RecipientSchema.infer

export const RecipientLogSchema = type({
  'error?': type('string').describe('Error message during recipient addition, if any'),
  'fields?': type('string').describe(
    'Fields for recipient in additionalInformationNeeded state with background option',
  ),
  id: type('number.integer').describe('ID of the transfer log entry'),
  'id_file?': type('number.integer').describe('ID of the related file'),
  'id_recipient?': type('number.integer').describe('ID of the related recipient'),
  'request_data?': type('string').describe(
    'Data stored related to user who has requested the recipient addition',
  ),
  'step?': type('string').describe(
    'Step of recipient addition, (add_recipient, asking_field, recipient addition validated, creation, storing_files)',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the log'),
}).configure({ ref: 'RecipientLog' })

export type RecipientLog = typeof RecipientLogSchema.infer

export const SecuritySchema = type({
  'code?': type('string').describe('ISIN code of the security'),
  id: type('number.integer').describe('ID of the security'),
  'id_type?': type('number.integer').describe('ID of the security type'),
  'last_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update of the security'),
  name: type('string').describe('Name of the security'),
}).configure({ ref: 'Security' })

export type Security = typeof SecuritySchema.infer

export const SubscriptionSchema = type({
  'deleted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This subscription is not found on the website anymore'),
  'disabled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This subscription has been deleted by user and will not be synchronized anymore'),
  'error?': type('string').describe('If the last update has failed, the error code'),
  id: type('number.integer').describe('ID of subscription'),
  'id_connection?': type('number.integer').describe('ID of related connection'),
  'id_source?': type('number.integer').describe('ID of the related connection source'),
  'id_user?': type('number.integer').describe('ID of related user'),
  label: type('string').describe('Label of the subscription'),
  'last_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last successful update of the subscription'),
  number: type('string').describe("Subscription's number"),
  'renewdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Next renew date, if any'),
  'subscriber?': type('string').describe('Name of the subscriber'),
  'validity?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The subscription is valid until this date, if any'),
}).configure({ ref: 'Subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const SubscriptionLogSchema = type({
  'error?': type('string').describe('If fail, contains the error code'),
  'error_message?': type('string').describe('If fail, error message received from provider'),
  id: type('number.integer').describe('ID of the log'),
  'id_connection_log?': type('number.integer').describe('ID of the related connection log'),
  'id_source?': type('number.integer').describe('ID of the related connection source'),
  id_subscription: type('number.integer').describe('ID of the related subscription'),
  'nb_docs?': type('number.integer').describe('Number of docs on the subscription'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of log'),
}).configure({ ref: 'SubscriptionLog' })

export type SubscriptionLog = typeof SubscriptionLogSchema.infer

export const TermsOfServiceSchema = type({
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deleted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'number.integer',
  version: 'string',
}).configure({ ref: 'TermsOfService' })

export type TermsOfService = typeof TermsOfServiceSchema.infer

export const TransactionSchema = type({
  active: type('boolean').describe('If false, PFM services will ignore this transaction'),
  'application_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Date considered by PFM services. It is used to change the month of a transaction, for example.',
  ),
  'bdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date used by the bank for the transaction'),
  'bdatetime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime used by the bank'),
  'card?': type('string').describe('Card number associated to the transaction'),
  coming: type('boolean').describe("If true, this transaction hasn't been yet debited"),
  'comment?': type('string').describe('User comment'),
  'commission?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Commission taken on the transaction'),
  'commission_currency?': type({}).describe('Commission currency'),
  'counterparty?': type('string').describe('Counterparty'),
  'country?': type('string').describe('Original country'),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Debit date'),
  date_scraped: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date when the transaction has been seen'),
  'datetime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime of the debit of the transaction'),
  'deleted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('If set, this transaction has been removed from the bank'),
  'gross_value?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Gross value of the transaction'),
  id: type('number.integer').describe('ID of the transaction'),
  id_account: type('number.integer').describe('ID of the related account'),
  'id_category?': type('number.integer').describe('ID of the related category'),
  'id_cluster?': type('number.integer').describe('If the transaction is part of a cluster'),
  'last_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update of the transaction'),
  nature: type('string').describe('Type of transaction'),
  'original_currency?': type({}).describe('Original currency'),
  'original_gross_value?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Gross value in the original currency'),
  'original_value?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Value in the original currency'),
  original_wording: type('string').describe('Full label of the transaction'),
  rdate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Realization of the transaction'),
  'rdatetime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime of the realization of the transaction'),
  simplified_wording: type('string').describe('Simplified label of the transaction'),
  state: type('string').describe('Internal state of the transaction'),
  stemmed_wording: type('string').describe('Do not use it'),
  'value?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Value of the transaction'),
  'vdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Value date of the transaction'),
  'vdatetime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime of the Value of the transaction'),
  'webid?': type('string').describe('Webid of the transaction'),
  'wording?': type('string').describe('Label set by the user'),
}).configure({ ref: 'Transaction' })

export type Transaction = typeof TransactionSchema.infer

export const TransactionInformationSchema = type({
  id: type('number.integer').describe('ID of this transaction information'),
  id_transaction: type('number.integer').describe('ID of the related transaction'),
  key: type('string').describe('Key of the transaction information'),
  'value?': type('string').describe('Value of the transaction information'),
}).configure({ ref: 'TransactionInformation' })

export type TransactionInformation = typeof TransactionInformationSchema.infer

export const TransactionsClusterSchema = type({
  'created_by?': 'string',
  enabled: 'boolean',
  id: 'number.integer',
  id_account: 'number.integer',
  'id_category?': 'number.integer',
  mean_amount: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'median_increment?': 'number.integer',
  'next_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  wording: 'string',
}).configure({ ref: 'TransactionsCluster' })

export type TransactionsCluster = typeof TransactionsClusterSchema.infer

export const TransferSchema = type({
  'account_balance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Balance of the account just before the transfer'),
  'account_iban?': type('string').describe('IBAN of the debited account'),
  amount: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Amount of the transfer'),
  'beneficiary_label?': type('string').describe(
    "Label of the beneficiary (needed for transfer to other beneficiary type than 'recipient')",
  ),
  'beneficiary_number?': type('string').describe(
    'Beneficiary bank identifier value like recipient webid, iban: EX6713281847025300290000062 or phone_number: 06XXXXXX',
  ),
  beneficiary_type: type('string').describe(
    "Type of beneficiary number, for example: 'recipient' (in bank recipient list), 'iban' or 'phone_number'",
  ),
  'currency?': type({}).describe('Currency of the object'),
  'error?': type('string').describe('Error message during transfer, if any'),
  exec_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date when the transfer will be operated by the bank'),
  'fees?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Fees taken by the bank'),
  id: type('number.integer').describe('ID of transfer'),
  'id_account?': type('number.integer').describe('ID of the debited account'),
  'id_recipient?': type('number.integer').describe('ID of the recipient'),
  'id_transaction?': type('number.integer').describe('If found, ID of the related transaction'),
  'id_user?': type('number.integer').describe('ID of the related user'),
  'label?': type('string').describe('Label of the transfer'),
  'recipient_iban?': type('string').describe('IBAN of the recipient in bank recipient list'),
  register_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date when the transfer has been registered'),
  state: type('string').describe(
    'State of the transfer (created, scheduled, validating, pending, coming, done, canceled, transactionNotFound, deleted, error, bug)',
  ),
  'validate_mechanism?': type('string').describe(
    'Authentication method used to validate transfer (credentials or webauth)',
  ),
  'webid?': type('string').describe('WebID of the transfer'),
})
  .describe('This is a representation of a transfer.')
  .configure({ ref: 'Transfer' })

export type Transfer = typeof TransferSchema.infer

export const TransferLogSchema = type({
  'error?': type('string').describe('Error message during transfer, if any'),
  'fields?': type('string').describe(
    'Fields for transfer in additionalInformationNeeded state with background option',
  ),
  id: type('number.integer').describe('ID of the transfer log entry'),
  'id_file?': type('number.integer').describe('ID of the related file'),
  'id_transfer?': type('number.integer').describe('ID of the related transfer'),
  'request_data?': type('string').describe(
    'Data stored related to user who has requested the transfer',
  ),
  'state?': type('string').describe(
    'State of the transfer (created, scheduled, validating, pending, done, canceled, error, bug)',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the log'),
}).configure({ ref: 'TransferLog' })

export type TransferLog = typeof TransferLogSchema.infer

export const UserSchema = type({
  id: 'number.integer',
  platform:
    "'web' | 'iPad' | 'iPhone' | 'Android' | 'CAstore' | 'requestAccess' | 'sharedAccess' | 'singleAccess' | 'transfer' | 'refresh_token'",
  signin: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const UserAlertSchema = type({
  'apply?': 'string',
  'balance_max?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'balance_min1?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'balance_min2?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'date_range?': 'number.integer',
  'enabled?': 'boolean',
  'expense_max?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  id: 'number.integer',
  'income_max?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'resume_enabled?': 'boolean',
  resume_frequency: 'number.integer',
  'transaction_types?': 'string',
  type: 'string',
  value_type: 'string',
})
  .describe(
    '/!\\ Careful we use default value from database if present\n\n    For more information see AlertsPlugin.init',
  )
  .configure({ ref: 'UserAlert' })

export type UserAlert = typeof UserAlertSchema.infer

export const WebhookSchema = type({
  'add_to_data?': type('string').describe('json value to describe data to add'),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of the webhook creation'),
  'deleted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of the webhook deletion'),
  'flush_fail?': type('string').describe(
    'json value to store last related webhook data flushing fail',
  ),
  id: type('number.integer').describe('ID of the webhook'),
  'id_auth?': type('number.integer').describe('ID of the authentication process'),
  'id_event?': type('number.integer').describe('ID of the webhook event'),
  'id_service?': type('number.integer').describe('ID of the service'),
  'id_user?': type('number.integer').describe('ID of the emitter user'),
  updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of the webhook last update'),
  'url?': type('string').describe('URL of the webhook'),
}).configure({ ref: 'Webhook' })

export type Webhook = typeof WebhookSchema.infer

export const WebhookDataSchema = type({
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the hook data was generated'),
  'data?': type('string').describe('Data emitted'),
  id: type('number.integer').describe('ID of the webhook data'),
  'id_resource?': type('number.integer').describe(
    'a changing ID used to filter webhookdata depending on the event triggered',
  ),
  'id_service?': type('number.integer').describe('ID of the recipient service'),
  'id_user?': type('number.integer').describe('ID of the emitter user'),
  'id_webhook?': type('number.integer').describe('ID of the webhook'),
  'mimetype?': type('string').describe('Mimetype of the data'),
  'success?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the hook has been successfully called'),
}).configure({ ref: 'WebhookData' })

export type WebhookData = typeof WebhookDataSchema.infer

export const WebhookLogSchema = type({
  id: type('number.integer').describe('ID of the log'),
  'id_service?': type('number.integer').describe('ID of the service'),
  'id_user?': type('number.integer').describe('ID of the user'),
  'id_webhook_data?': type('number.integer').describe('ID of the webhook data'),
  'next_try?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('If the log is an error, do not retry to push before this timestamp'),
  'response_code?': type('number.integer').describe('Return code of the reply to the hook'),
  'response_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the reply to the hook'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the hook was sent'),
}).configure({ ref: 'WebhookLog' })

export type WebhookLog = typeof WebhookLogSchema.infer

export const PostConnectionsIdConnectionSourcesIdSourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        type({
          'disabled?': type('boolean').describe('to enable or disable connector source'),
          'synchronize?': type('boolean').describe(
            "whether to force a synchronization on the source if it's not disabled",
          ),
        }),
      ),
    },
  },
}
export const PostWebhooksIdWebhookRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        type({
          'deleted?': type('string').describe(
            "a date to delete the webhook or 'null' to enable it",
          ),
          'event?': type('string').describe('The webhook event'),
          'id_auth?': type('number.integer').describe('The webhook authentication process to use'),
          'id_service?': type('number.integer').describe(
            'The service ID to associate with the webhook',
          ),
          'id_user?': type('number.integer').describe('The user ID to associate with the webhook'),
          'url?': type('string').describe('The webhook callback url'),
        }),
      ),
    },
  },
}
export const PutConnectionsIdConnectionSourcesIdSourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        type({
          'disabled?': type('boolean').describe('to enable or disable connector source'),
          'force?': type('boolean').describe(
            "whether to force the synchronization on the source if it's in error",
          ),
          'synchronize?': type('boolean').describe(
            "whether to force a synchronization on the source if it's not disabled",
          ),
        }),
      ),
    },
  },
}
