import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessSchema = type({
  'email?': 'string',
  id: 'number.integer',
  id_profile: 'number.integer',
  'id_role?': 'number.integer',
  'id_user?': 'number.integer',
})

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
})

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
})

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
})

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
})

export type Alert = typeof AlertSchema.infer

export const AuthProviderSchema = type({
  id: 'number.integer',
  name: type('string').describe('Name to differentiate the authentication type'),
  type: type('string').describe('Authentication type to use when pushing the webhook'),
})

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
})

export type Category = typeof CategorySchema.infer

export const CertificateSchema = type({
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'number.integer',
  id_private_key_file: 'number.integer',
  id_public_key_file: 'number.integer',
  type: 'string',
})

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
})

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
})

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
})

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
})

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
})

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
})

export type Connector = typeof ConnectorSchema.infer

export const ConnectorCategorySchema = type({
  id: type('number.integer').describe('ID of the bank category'),
  name: type('string').describe('Name of the category'),
})

export type ConnectorCategory = typeof ConnectorCategorySchema.infer

export const ConnectorLogoSchema = type({
  id: 'number.integer',
  id_connector: type('number.integer').describe('ID of the connector'),
  id_file: type('number.integer').describe('Id of the Bank/Provider Logo'),
  'type?': type('string').describe("Logo's type"),
})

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
})

export type ConnectorSource = typeof ConnectorSourceSchema.infer

export const ConnectorSourceFieldSchema = type({
  id_connector_source: type('number.integer').describe('ID of the related connector source'),
  label: type('string').describe('Label to display to user'),
  name: type('string').describe('Name of the config'),
  'regex?': type('string').describe('If set, the value must match this regexp'),
  'required?': type('boolean').describe('If true, config has to be set to use this source'),
  'secret?': type('boolean').describe('If true, value must be hidden on fronts'),
  'type?': type('string').describe('Type of config'),
})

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
})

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
})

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
})

export type Document = typeof DocumentSchema.infer

export const DocumentTypeSchema = type({
  attacheable: 'boolean',
  id: 'number.integer',
  name: 'string',
})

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
})

export type Field = typeof FieldSchema.infer

export const FileSchema = type({
  content_type: 'string',
  file_size: 'number.integer',
  filename: 'string',
  id: 'number.integer',
})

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
})

export type Group = typeof GroupSchema.infer

export const HashTableSchema = type({
  display: 'boolean',
  income: 'boolean',
  nature: 'string',
  wording: 'string',
})

export type HashTable = typeof HashTableSchema.infer

export const IdentityInfoSchema = type({
  'external_ref?': type('string').describe('Label associated with the beneficiary account'),
  id: 'number.integer',
  'id_user?': type('number.integer').describe('ID of a related user'),
  'identification?': type('string').describe('Identification number'),
  'issuer?': type('string').describe('issuer of the identification'),
  'kind?': type('string').describe('Kind of the entity'),
  'scheme_name?': type('string').describe('Identification number type'),
})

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
})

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
})

export type InvestmentValue = typeof InvestmentValueSchema.infer

export const KeywordSchema = type({
  id: 'number.integer',
  id_category: 'number.integer',
  income: 'boolean',
  keyword: 'string',
  priority: 'number.integer',
})

export type Keyword = typeof KeywordSchema.infer

export const LockedUserSchema = type({
  id_user: 'number.integer',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'worker?': 'string',
})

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
})

export type MarketOrder = typeof MarketOrderSchema.infer

export const OidcWhitelistSchema = type({
  id: 'number.integer',
  redirect_uri: type('string').describe('authorized redirect uri'),
})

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
})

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
})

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
})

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
})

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
})

export type Profile = typeof ProfileSchema.infer

export const Psd2RegistrationSchema = type({
  id: 'number.integer',
  'id_connector_source?': type('number.integer').describe('ID of the connector source'),
  status: type('string').describe('Current status: created/updated/error'),
})

export type Psd2Registration = typeof Psd2RegistrationSchema.infer

export const Psd2RegistrationLogSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this row was created'),
  'error_message?': type('string').describe('If fail, error message received from connector'),
  id: 'number.integer',
  'id_psd2registration?': type('number.integer').describe('ID of the psd2 registration'),
  type: type('string').describe('Action done: create, update, delete'),
}).describe(
  'Keep traces of PSD2 registration calls.\n    The table is used by the plugin `psd2registration` to know:\n     - whether it must call `update` or `create` routes on the PSD2 APIs when the config is updated\n     - the list of PSD2 API to create (needed when a new connector is added)\n     - the list of broken connectors',
)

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
})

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
})

export type RecipientLog = typeof RecipientLogSchema.infer

export const SecuritySchema = type({
  'code?': type('string').describe('ISIN code of the security'),
  id: type('number.integer').describe('ID of the security'),
  'id_type?': type('number.integer').describe('ID of the security type'),
  'last_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update of the security'),
  name: type('string').describe('Name of the security'),
})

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
})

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
})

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
})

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
})

export type Transaction = typeof TransactionSchema.infer

export const TransactionInformationSchema = type({
  id: type('number.integer').describe('ID of this transaction information'),
  id_transaction: type('number.integer').describe('ID of the related transaction'),
  key: type('string').describe('Key of the transaction information'),
  'value?': type('string').describe('Value of the transaction information'),
})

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
})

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
}).describe('This is a representation of a transfer.')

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
})

export type TransferLog = typeof TransferLogSchema.infer

export const UserSchema = type({
  id: 'number.integer',
  platform:
    "'web' | 'iPad' | 'iPhone' | 'Android' | 'CAstore' | 'requestAccess' | 'sharedAccess' | 'singleAccess' | 'transfer' | 'refresh_token'",
  signin: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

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
}).describe(
  '/!\\ Careful we use default value from database if present\n\n    For more information see AlertsPlugin.init',
)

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
})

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
})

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
})

export type WebhookLog = typeof WebhookLogSchema.infer

export const PostConnectionsIdConnectionSourcesIdSourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        'disabled?': type('boolean').describe('to enable or disable connector source'),
        'synchronize?': type('boolean').describe(
          "whether to force a synchronization on the source if it's not disabled",
        ),
      }),
    },
  },
}
export const PostWebhooksIdWebhookRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        'deleted?': type('string').describe("a date to delete the webhook or 'null' to enable it"),
        'event?': type('string').describe('The webhook event'),
        'id_auth?': type('number.integer').describe('The webhook authentication process to use'),
        'id_service?': type('number.integer').describe(
          'The service ID to associate with the webhook',
        ),
        'id_user?': type('number.integer').describe('The user ID to associate with the webhook'),
        'url?': type('string').describe('The webhook callback url'),
      }),
    },
  },
}
export const PutConnectionsIdConnectionSourcesIdSourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        'disabled?': type('boolean').describe('to enable or disable connector source'),
        'force?': type('boolean').describe(
          "whether to force the synchronization on the source if it's in error",
        ),
        'synchronize?': type('boolean').describe(
          "whether to force a synchronization on the source if it's not disabled",
        ),
      }),
    },
  },
}

export const getAccountTypesHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      accounttypes: type(AccountTypeSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getAccountTypesIdAccountTypeHandler = defineHandler({
  param: {
    '~standard': type({
      id_account_type: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': AccountTypeSchema['~standard'] },
})

export const postAdminJwtHandler = defineHandler({
  form: {
    '~standard': type({
      'duration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          "number of minute before the token expiration (0 for token that won't expire unless the client application is deleted) (default: 1)",
        ),
      'scope?': type('string').describe('scope requested for the token (default: config)'),
    })['~standard'],
  },
  response: { '~standard': type({ jwt_token: 'unknown', payload: 'unknown' })['~standard'] },
})

export const postAuthInitHandler = defineHandler({
  form: {
    '~standard': type({
      'client_id?': type('string').describe('ID of the client'),
      'client_secret?': type('string').describe('secret of the client'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      auth_token: type('string').describe('new token created for the new anonymous user'),
      'expires_in?': type('number.integer').describe('duration in seconds of the token validity'),
      type: type('string').describe('type of the token'),
    })['~standard'],
  },
})

export const postAuthJwtHandler = defineHandler({
  form: {
    '~standard': type({
      'client_id?': type('string').describe('id of the client'),
      'client_secret?': type('string').describe('secret for the client'),
      'expire?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'if set to True, the token will expire n minutes after its creation, n being the value of configuration key auth.default_token_expire (default: True)',
        ),
      'id_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'user for whom the token has to be generated. If not supplied, a user will be created',
        ),
      'scope?': type('string').describe('scope requested for the token'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      jwt_token: type('string').describe('the jwt token'),
      payload: type({}).describe('the payload contained in the jwt token'),
    })['~standard'],
  },
})

export const postAuthRenewHandler = defineHandler({
  form: {
    '~standard': type({
      client_id: type('string').describe('ID of the client'),
      client_secret: type('string').describe('secret of the client'),
      'grant_type?': type('string').describe('default is "client_credentials"'),
      id_user: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('id of the user to generate a token for'),
      'revoke_previous?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('if true, all other permanent tokens for the user will be deleted'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      access_token: type('string').describe('the access token transformed from the temporary one'),
      token_type: type('string').describe('the access token type'),
    })['~standard'],
  },
})

export const postAuthTokenHandler = defineHandler({
  form: {
    '~standard': type({
      application: type('string').describe('application name'),
      'grant_type?': type('string').describe(
        'password when requesting a user token and client_credentials for a payment manage token (default: password)',
      ),
      password: type('string').describe('password'),
      'scope?': type('string').describe('scope requested for the token'),
      username: type('string').describe('username'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'expires_in?': type('number.integer').describe('duration in seconds of the token validity'),
      scope: type('string').describe('the token scope'),
      token: type('string').describe('the requested token'),
    })['~standard'],
  },
})

export const deleteAuthTokenHandler = defineHandler({})

export const postAuthTokenAccessHandler = defineHandler({
  form: {
    '~standard': type({
      client_id: type('string').describe('ID of the client'),
      client_secret: type('string').describe('secret of the client'),
      code: type('string').describe("user's temporary code"),
      'grant_type?': type('string').describe('default is "authorization_code"'),
      'redirect_uri?': type('string').describe('redirect uri used by user'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      access_token: type('string').describe('the access token transformed from the temporary one'),
      token_type: type('string').describe('the access token type'),
    })['~standard'],
  },
})

export const getAuthTokenCodeHandler = defineHandler({
  response: {
    '~standard': type({
      access: type('string').describe('the reusability of a token (standard or single use)'),
      code: type('string').describe('the temporary token'),
      expires_in: type('number.integer').describe('duration in seconds of the token validity'),
      type: type({}).describe('the token type'),
    })['~standard'],
  },
})

export const getBanksHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      banks: type(ConnectorSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const postBanksCategoriesHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({ name: type('string').describe('name of the category to be created') })[
      '~standard'
    ],
  },
  response: { '~standard': ConnectorCategorySchema['~standard'] },
})

export const postBanksCategoriesIdCategoryHandler = defineHandler({
  param: {
    '~standard': type({
      id_category: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({ name: type('string').describe('new name for the supplied category') })[
      '~standard'
    ],
  },
  response: { '~standard': ConnectorCategorySchema['~standard'] },
})

export const deleteBanksCategoriesIdCategoryHandler = defineHandler({
  param: {
    '~standard': type({
      id_category: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ConnectorCategorySchema['~standard'] },
})

export const getBanksIdBankHandler = defineHandler({
  param: {
    '~standard': type({
      id_bank: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ConnectorSchema['~standard'] },
})

export const getBanksIdConnectorConnectionsHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'method?': 'string',
      'n?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'occurences?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': 'string',
      'minutes_without_sync?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      connections: type(ConnectionSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getBanksIdConnectorLogosHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      connectorlogos: type(ConnectorLogoSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getBanksIdConnectorLogosMainHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      connectorlogos: type(ConnectorLogoSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getBanksIdConnectorLogosThumbnailHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      connectorlogos: type(ConnectorLogoSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getBanksIdConnectorSourcesHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      sources: type(ConnectorSourceSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getBanksIdConnectorSourcesIdConnectorSourceFieldsHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_connector_source: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      source_fields: type(ConnectorSourceFieldSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getBanksIdConnectorSourcesIdSourceHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_source: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ConnectorSourceSchema['~standard'] },
})

export const getCategoriesHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      categories: type(CategorySchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const postCategoriesKeywordsHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': KeywordSchema['~standard'] },
})

export const deleteCategoriesKeywordsIdKeywordHandler = defineHandler({
  param: {
    '~standard': type({
      id_keyword: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': KeywordSchema['~standard'] },
})

export const postCategorizeHandler = defineHandler({
  form: {
    '~standard': type({
      type: type('string').describe('type of the transaction (default: unknown)'),
      value: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('value of the transaction'),
      wording: type('string').describe('label of the transaction'),
    })['~standard'],
  },
  response: {
    '~standard': type({ failed: 'unknown', total: 'unknown', transactions: 'unknown' })[
      '~standard'
    ],
  },
})

export const getCertificateTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': CertificateSchema['~standard'] },
})

export const getClientsHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      clients: type(ClientSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const postClientsHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'config?': type('string').describe('custom config about the client'),
      'generate_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'if True, generate a rsa pair of keys so the client can be used to generate jwt user tokens (default: False)',
        ),
      'name?': type('string').describe('name of client'),
      'redirect_uris?': type('string').describe('list of allowed redirect uris'),
    })['~standard'],
  },
  response: { '~standard': ClientSchema['~standard'] },
})

export const getClientsIdClientHandler = defineHandler({
  param: {
    '~standard': type({
      id_client: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ClientSchema['~standard'] },
})

export const putClientsIdClientHandler = defineHandler({
  param: {
    '~standard': type({
      id_client: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'config?': type('string').describe('custom config about the client'),
      'description?': type('string').describe('text to display as a default description'),
      'description_banks?': type('string').describe('text to display as a description for banks'),
      'description_providers?': type('string').describe(
        'text to display as a description for providers',
      ),
      'generate_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'set a rsa key pair for the client, which make it possible to generate a jwt user token using this client. No effect if the client already has a set of keys(default: False)',
        ),
      'name?': type('string').describe('name of client'),
      'primary_color?': type('string').describe(
        'hexadecimal code of the client primary color (e.g F45B9A)',
      ),
      'pro?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Wether the client should display the company manager page'),
      'redirect_uris?': type('string').describe('list of allowed redirect uris'),
      'secondary_color?': type('string').describe(
        'hexadecimal code of the client secondary color (e.g F45B9A)',
      ),
      'secret?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('reset the secret'),
      'update_config?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'update the custom information about the client instead of replacing the existing one (default: True)',
        ),
    })['~standard'],
  },
  response: { '~standard': ClientSchema['~standard'] },
})

export const deleteClientsIdClientHandler = defineHandler({
  param: {
    '~standard': type({
      id_client: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ClientSchema['~standard'] },
})

export const postClientsIdClientLogoHandler = defineHandler({
  param: {
    '~standard': type({
      id_client: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': FileSchema['~standard'] },
})

export const deleteClientsIdClientLogoHandler = defineHandler({
  param: {
    '~standard': type({
      id_client: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': FileSchema['~standard'] },
})

export const getConfigHandler = defineHandler({
  query: { '~standard': type({ 'search?': 'string' })['~standard'] },
})

export const postConfigHandler = defineHandler({})

export const getConfigLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'type?': 'string',
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'expand?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      configlogs: type(ConfigLogSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getConnectionsHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      connections: type(ConnectionSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getConnectionsIdConnectionLogsHandler = defineHandler({
  param: {
    '~standard': type({
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'period?': 'string',
      'id_user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id_connection?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id_connector?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'connector_uuid?': 'string',
      'error?': 'string',
      'id_source?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id_max?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      connectionlogs: type(ConnectionLogSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getConnectionsIdConnectionSourcesHandler = defineHandler({
  param: {
    '~standard': type({
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      sources: type(ConnectionSourceSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const putConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: {
    '~standard': type({
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_source: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('to enable or disable connector source'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("whether to force the synchronization on the source if it's in error"),
      'synchronize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("whether to force a synchronization on the source if it's not disabled"),
    })['~standard'],
  },
  response: { '~standard': ConnectionSourceSchema['~standard'] },
})

export const postConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: {
    '~standard': type({
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_source: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('to enable or disable connector source'),
      'synchronize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("whether to force a synchronization on the source if it's not disabled"),
    })['~standard'],
  },
  response: { '~standard': ConnectionSourceSchema['~standard'] },
})

export const deleteConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: {
    '~standard': type({
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_source: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ConnectionSourceSchema['~standard'] },
})

export const getConnectorsHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      connectors: type(ConnectorSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const putConnectorsHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('to enable  or disable connector (bank or provider)'),
    })['~standard'],
  },
  response: { '~standard': ConnectorSchema['~standard'] },
})

export const postConnectorsHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'comment?': type('string').describe('Optionnal comment'),
      'email?': type('string').describe('Email of the user'),
      login: type('string').describe('Users login'),
      name: type('string').describe('Name of the bank or provider'),
      password: type('string').describe('Users password'),
      'sendmail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('if set, send an email to user'),
      'types?': type('string').describe('Type of connector, eg. banks or providers'),
      'url?': type('string').describe('Url of the bank'),
    })['~standard'],
  },
  response: { '~standard': ConnectorSchema['~standard'] },
})

export const getConnectorsIdConnectorHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ConnectorSchema['~standard'] },
})

export const putConnectorsIdConnectorHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'auth_mechanism?': type('string').describe(
        'the authentication mechanism to use for this connector',
      ),
      'hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('to enable  or disable connector (bank or provider)'),
      'id_categories?': type('string').describe(
        'one or several comma separated categories to map to the given connector (or null to map no category)',
      ),
      'sync_frequency?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Allows you to overload global sync_frequency param'),
    })['~standard'],
  },
  response: { '~standard': ConnectorSchema['~standard'] },
})

export const getConnectorsIdConnectorLogosHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      connectorlogos: type(ConnectorLogoSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const putConnectorsIdConnectorLogosHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ConnectorLogoSchema['~standard'] },
})

export const postConnectorsIdConnectorLogosHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ConnectorLogoSchema['~standard'] },
})

export const getConnectorsIdConnectorLogosMainHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      connectorlogos: type(ConnectorLogoSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getConnectorsIdConnectorLogosThumbnailHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      connectorlogos: type(ConnectorLogoSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const putConnectorsIdConnectorLogosIdLogoHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_logo: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ConnectorLogoSchema['~standard'] },
})

export const deleteConnectorsIdConnectorLogosIdLogoHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_logo: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ConnectorLogoSchema['~standard'] },
})

export const getConnectorsIdConnectorSourcesHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      sources: type(ConnectorSourceSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const putConnectorsIdConnectorSourcesHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'disabled_capabilities?': type('string').describe(
        'list (json format) of capabilities the sources will be disabled for',
      ),
      'unavailable_capabilities?': type('string').describe(
        'list (json format) of capabilities the sources will be unavailable for',
      ),
    })['~standard'],
  },
  response: { '~standard': ConnectorSourceSchema['~standard'] },
})

export const getConnectorsIdConnectorSourcesIdConnectorSourceFieldsHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_connector_source: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      source_fields: type(ConnectorSourceFieldSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getConnectorsIdConnectorSourcesIdSourceHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_source: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ConnectorSourceSchema['~standard'] },
})

export const putConnectorsIdConnectorSourcesIdSourceHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_source: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'auth_mechanism?': type('string').describe(
        'the authentication mechanism to use for this connector source',
      ),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('to enable or disable connector source'),
      'disabled_capabilities?': type('string').describe(
        'list (json format) of capabilities this source will be disabled for',
      ),
      'unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('to enable or disable the source (can only be edited by BI employees)'),
      'unavailable_capabilities?': type('string').describe(
        'list (json format) of capabilities this source will be unavailable for',
      ),
    })['~standard'],
  },
  response: { '~standard': ConnectorSourceSchema['~standard'] },
})

export const getIncidentsHandler = defineHandler({
  query: {
    '~standard': type({
      'state?': 'string',
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'weboob_id?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getInvoicingHandler = defineHandler({
  query: {
    '~standard': type({
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'users_synced?': 'string',
      'users_bank?': 'string',
      'users_bill?': 'string',
      'accounts_synced?': 'string',
      'subscriptions_synced?': 'string',
      'connections_synced?': 'string',
      'connections_account?': 'string',
      'transfers_synced?': 'string',
      'payments_synced?': 'string',
      'all?': 'string',
      'detail?': 'string',
    })['~standard'],
  },
})

export const getLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'period?': 'string',
      'id_user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id_connection?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id_connector?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'connector_uuid?': 'string',
      'error?': 'string',
      'id_source?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id_max?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      connectionlogs: type(ConnectionLogSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getMonitoringHandler = defineHandler({
  query: {
    '~standard': type({
      'period?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getProvidersHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      providers: type(ConnectorSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getProvidersIdConnectorConnectionsHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'range?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      connections: type(ConnectionSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getProvidersIdConnectorLogosHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      connectorlogos: type(ConnectorLogoSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getProvidersIdConnectorLogosMainHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      connectorlogos: type(ConnectorLogoSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getProvidersIdConnectorLogosThumbnailHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      connectorlogos: type(ConnectorLogoSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getProvidersIdConnectorSourcesHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      sources: type(ConnectorSourceSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getProvidersIdConnectorSourcesIdConnectorSourceFieldsHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_connector_source: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      source_fields: type(ConnectorSourceFieldSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getProvidersIdConnectorSourcesIdSourceHandler = defineHandler({
  param: {
    '~standard': type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_source: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ConnectorSourceSchema['~standard'] },
})

export const getProvidersIdProviderHandler = defineHandler({
  param: {
    '~standard': type({
      id_provider: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ConnectorSchema['~standard'] },
})

export const getPsd2RegistrationsHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      psd2registrations: type(Psd2RegistrationSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getPsd2RegistrationsIdPsd2RegistrationHandler = defineHandler({
  param: {
    '~standard': type({
      'id_psd2-registration': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': Psd2RegistrationSchema['~standard'] },
})

export const getPsd2RegistrationsIdPsd2registrationLogsHandler = defineHandler({
  param: {
    '~standard': type({
      id_psd2registration: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'expand?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      psd2registrationlogs: type(Psd2RegistrationLogSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getPublickeyHandler = defineHandler({})

export const postTestSyncHandler = defineHandler({})

export const postTestWebhooksHandler = defineHandler({})

export const getUsersHandler = defineHandler({
  query: { '~standard': type({ 'search?': 'string', 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'total?': type('number').describe('total number of results'),
      users: type(UserSchema).array(),
    })['~standard'],
  },
})

export const getUsersIdUserHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteUsersIdUserHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersIdUserAccountTypesHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      accounttypes: type(AccountTypeSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getUsersIdUserAccountTypesIdAccountTypeHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_account_type: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': AccountTypeSchema['~standard'] },
})

export const getUsersIdUserAccountsIdAccountCategoriesHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_account: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUsersIdUserAccountsIdAccountTransactionsclustersHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_account: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'total?': type('number').describe('total number of results'),
      transactionsclusters: type(TransactionsClusterSchema).array(),
    })['~standard'],
  },
})

export const postUsersIdUserAccountsIdAccountTransactionsclustersHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_account: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': TransactionsClusterSchema['~standard'] },
})

export const putUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transactionscluster: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    response: { '~standard': TransactionsClusterSchema['~standard'] },
  })

export const deleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transactionscluster: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    response: { '~standard': TransactionsClusterSchema['~standard'] },
  })

export const getUsersIdUserAlertsHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      alerts: type(AlertSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getUsersIdUserCategoriesHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
})

export const getUsersIdUserCategoriesFullHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      categorys: type(CategorySchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const postUsersIdUserCategoriesFullHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'accountant_account?': type('string').describe('Accountant account number.'),
      'color?': type('string').describe('Color of the category.'),
      'id_parent_category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('ID of the parent category.'),
      'id_parent_category_in_menu?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('ID of the parent category to be displayed.'),
      'income?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Is an income category. If null, this is both an income and an expense category.',
        ),
      'name?': type('string').describe('Name of the category.'),
      'refundable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('This category accepts opposite sign of transactions.'),
    })['~standard'],
  },
  response: { '~standard': CategorySchema['~standard'] },
})

export const putUsersIdUserCategoriesFullIdFullHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_full: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'accountant_account?': type('string').describe('Accountant account number.'),
      'hide?': type('string').describe('Hide (but not delete) a category. Must be 0, 1 or toggle.'),
    })['~standard'],
  },
  response: { '~standard': CategorySchema['~standard'] },
})

export const deleteUsersIdUserCategoriesFullIdFullHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_full: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': CategorySchema['~standard'] },
})

export const getUsersIdUserConfigHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  response: { '~standard': type({ 'biapi.last_push': 'unknown' })['~standard'] },
})

export const postUsersIdUserConfigHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
})

export const deleteUsersIdUserConfigHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
})

export const getUsersIdUserConnectionsHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      connections: type(ConnectionSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const postUsersIdUserConnectionsHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  query: { '~standard': type({ 'source?': 'string', 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'connector_uuid?': type('string').describe(
        'optional uuid of the connector (replaces id_connector)',
      ),
      'id_connector?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('ID of the connector'),
    })['~standard'],
  },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const deleteUsersIdUserConnectionsHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const putUsersIdUserConnectionsIdConnectionHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'last_update?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'psu_requested?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': 'string',
    })['~standard'],
  },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const postUsersIdUserConnectionsIdConnectionHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'psu_requested?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'refresh_psd2_auth?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Set if the connection synchronization is active'),
      'decoupled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Try to update a connection with the decoupled error'),
      'expire?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Set expiration of the connection to this date'),
      'login?': type('string').describe('Set login to this new login'),
      'password?': type('string').describe('Set password to this new password'),
    })['~standard'],
  },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const deleteUsersIdUserConnectionsIdConnectionHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const getUsersIdUserConnectionsIdConnectionAccountsHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      accounts: type(AccountSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const putUsersIdUserConnectionsIdConnectionAccountsHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const postUsersIdUserConnectionsIdConnectionAccountsHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'balance?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('balance of account'),
      'iban?': type('string').describe('IBAN of account'),
      'id_connection?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('the connection to attach to the account'),
      'id_currency?': type('string').describe("the currency of the account (default: 'EUR')"),
      name: type('string').describe('name of account'),
      'number?': type('string').describe('number of account'),
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const deleteUsersIdUserConnectionsIdConnectionAccountsHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccountHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_account: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'balance?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('Balance of the account'),
      'bookmarked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If the account is bookmarked'),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If the account is disabled (not synchronized)'),
      'display?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If the account is displayed'),
      'iban?': type('string').describe('IBAN of the account'),
      'name?': type('string').describe('Label of the account'),
      'usage?': type('string').describe('Usage of the account : PRIV, ORGA or ASSO'),
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_account: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategoriesHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
  })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountDeltaHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_account: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'period?': 'string',
    })['~standard'],
  },
})

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogsHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_account: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'expand?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      accountlogs: type(AccountLogSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountSourcesHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_account: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      sources: type(ConnectionSourceSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'income?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_update?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'wording?': 'string',
        'min_value?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'max_value?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'search?': 'string',
        'value?': 'string',
        'id_category?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'total?': type('number').describe('total number of results'),
        transactions: type(TransactionSchema).array(),
      })['~standard'],
    },
  })

export const postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    form: {
      '~standard': type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '1 if the transaction should be taken into account by pfm services (default: 1)',
          ),
        'coming?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('1 if the transaction has already been debited (default: 0)'),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('date of the transaction'),
        'date_scraped?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'date on which the transaction has been found for the first time. YYYY-MM-DD HH:MM:SS(default: now)',
        ),
        'id_account?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('account of the transaction. If not supplied, it has to be given in the route'),
        original_wording: type('string').describe('label of the transaction'),
        'rdate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('realisation date of the transaction (default: value of date)'),
        'state?': type('string').describe('nature of the transaction (default: new)'),
        'type?': type('string').describe('type of the transaction (default: unknown)'),
        value: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('vallue of the transaction'),
      })['~standard'],
    },
    response: { '~standard': TransactionSchema['~standard'] },
  })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    response: { '~standard': TransactionSchema['~standard'] },
  })

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transaction: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    form: {
      '~standard': type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "if false, transaction isn't considered in analyzisis endpoints (like /balances)",
          ),
        'application_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('change application date of the transaction'),
        'comment?': type('string').describe('change comment'),
        'id_category?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('ID of the associated category'),
        'wording?': type('string').describe('user rewording of the transaction'),
      })['~standard'],
    },
    response: { '~standard': TransactionSchema['~standard'] },
  })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transaction: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    response: {
      '~standard': type({
        'total?': type('number').describe('total number of results'),
        transactioninformations: type(TransactionInformationSchema).array(),
      })['~standard'],
    },
  })

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transaction: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    response: { '~standard': TransactionInformationSchema['~standard'] },
  })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transaction: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    response: { '~standard': TransactionInformationSchema['~standard'] },
  })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transaction: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_information: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    response: { '~standard': TransactionInformationSchema['~standard'] },
  })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transaction: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_information: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    response: { '~standard': TransactionInformationSchema['~standard'] },
  })

export const getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    response: {
      '~standard': type({
        'total?': type('number').describe('total number of results'),
        transactionsclusters: type(TransactionsClusterSchema).array(),
      })['~standard'],
    },
  })

export const postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    response: { '~standard': TransactionsClusterSchema['~standard'] },
  })

export const putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transactionscluster: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    response: { '~standard': TransactionsClusterSchema['~standard'] },
  })

export const deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transactionscluster: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    response: { '~standard': TransactionsClusterSchema['~standard'] },
  })

export const getUsersIdUserConnectionsIdConnectionInformationsHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      connections: type(ConnectionSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getUsersIdUserConnectionsIdConnectionLogsHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'period?': 'string',
      'id_user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id_connection?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id_connector?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'connector_uuid?': 'string',
      'error?': 'string',
      'id_source?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id_max?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      connectionlogs: type(ConnectionLogSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getUsersIdUserConnectionsIdConnectionSourcesHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      sources: type(ConnectionSourceSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const putUsersIdUserConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_source: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('to enable or disable connector source'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("whether to force the synchronization on the source if it's in error"),
      'synchronize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("whether to force a synchronization on the source if it's not disabled"),
    })['~standard'],
  },
  response: { '~standard': ConnectionSourceSchema['~standard'] },
})

export const postUsersIdUserConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_source: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('to enable or disable connector source'),
      'synchronize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("whether to force a synchronization on the source if it's not disabled"),
    })['~standard'],
  },
  response: { '~standard': ConnectionSourceSchema['~standard'] },
})

export const deleteUsersIdUserConnectionsIdConnectionSourcesIdSourceHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_source: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ConnectionSourceSchema['~standard'] },
})

export const getUsersIdUserConnectionsIdConnectionTransactionsclustersHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'total?': type('number').describe('total number of results'),
      transactionsclusters: type(TransactionsClusterSchema).array(),
    })['~standard'],
  },
})

export const postUsersIdUserConnectionsIdConnectionTransactionsclustersHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_connection: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': TransactionsClusterSchema['~standard'] },
})

export const putUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transactionscluster: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    response: { '~standard': TransactionsClusterSchema['~standard'] },
  })

export const deleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterHandler =
  defineHandler({
    param: {
      '~standard': type({
        id_user: 'string',
        id_connection: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id_transactionscluster: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
    response: { '~standard': TransactionsClusterSchema['~standard'] },
  })

export const getUsersIdUserForecastHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
})

export const getUsersIdUserLogsHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'period?': 'string',
      'id_user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id_connection?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id_connector?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'connector_uuid?': 'string',
      'error?': 'string',
      'id_source?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id_max?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      connectionlogs: type(ConnectionLogSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getUsersIdUserProfilesHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      profiles: type(ProfileSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const getUsersIdUserProfilesMainHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ProfileSchema['~standard'] },
})

export const getUsersIdUserProfilesIdProfileHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_profile: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': ProfileSchema['~standard'] },
})

export const postUsersIdUserTokenHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  form: {
    '~standard': type({ application: type('string').describe('application name') })['~standard'],
  },
  response: { '~standard': type({ token: 'unknown' })['~standard'] },
})

export const getUsersIdUserTransactionsclustersHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'total?': type('number').describe('total number of results'),
      transactionsclusters: type(TransactionsClusterSchema).array(),
    })['~standard'],
  },
})

export const postUsersIdUserTransactionsclustersHandler = defineHandler({
  param: { '~standard': type({ id_user: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': TransactionsClusterSchema['~standard'] },
})

export const putUsersIdUserTransactionsclustersIdTransactionsclusterHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_transactionscluster: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': TransactionsClusterSchema['~standard'] },
})

export const deleteUsersIdUserTransactionsclustersIdTransactionsclusterHandler = defineHandler({
  param: {
    '~standard': type({
      id_user: 'string',
      id_transactionscluster: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': TransactionsClusterSchema['~standard'] },
})

export const getWebauthHandler = defineHandler({
  form: {
    '~standard': type({
      'client_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Client Application ID'),
      'id_transfer?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('ID of the transfer'),
      'redirect_uri?': type('string').describe('Redirect URI'),
      'state?': type('string').describe('Optional state'),
    })['~standard'],
  },
})

export const getWebhooksHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'total?': type('number').describe('total number of results'),
      webhooks: type(WebhookSchema).array(),
    })['~standard'],
  },
})

export const postWebhooksHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'event?': type('string').describe('The webhook event'),
      'id_auth?': type('string').describe(
        'The webhook authentication process to use (its ID or its name)',
      ),
      'id_service?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The service ID to associate with the webhook'),
      'id_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The user ID to associate with the webhook'),
      'params?': type('string').describe(
        'The webhook parameters as an object with three keys: type, key and value',
      ),
      'url?': type('string').describe('The webhook callback url'),
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteWebhooksHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getWebhooksAuthHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      authproviders: type(AuthProviderSchema).array(),
      'total?': type('number').describe('total number of results'),
    })['~standard'],
  },
})

export const postWebhooksAuthHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'config?': type('string').describe(
        'The authentication process configuration. A dict contains either the certificate',
      ),
      name: type('string').describe('The name of the authentication process to differentiate'),
      type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The type of the authentication process (oauth, certificate, token, etc...)'),
    })['~standard'],
  },
  response: { '~standard': AuthProviderSchema['~standard'] },
})

export const deleteWebhooksAuthHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': AuthProviderSchema['~standard'] },
})

export const putWebhooksAuthIdAuthHandler = defineHandler({
  param: {
    '~standard': type({
      id_auth: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'config?': type('string').describe(
        'The authentication process configuration. A dict containt either the certificate',
      ),
      name: type('string').describe('The name of the authentication process to differentiate'),
      type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The type of the authentication process (oauth, certificate, token, etc...)'),
    })['~standard'],
  },
  response: { '~standard': AuthProviderSchema['~standard'] },
})

export const postWebhooksAuthIdAuthHandler = defineHandler({
  param: {
    '~standard': type({
      id_auth: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'config?': type('string').describe(
        'The authentication process configuration. A dict containing either the certificate',
      ),
      name: type('string').describe('The name of the authentication process to differentiate'),
      type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The type of the authentication process (oauth, certificate, token, etc...)'),
    })['~standard'],
  },
  response: { '~standard': AuthProviderSchema['~standard'] },
})

export const deleteWebhooksAuthIdAuthHandler = defineHandler({
  param: {
    '~standard': type({
      id_auth: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': AuthProviderSchema['~standard'] },
})

export const putWebhooksIdWebhookHandler = defineHandler({
  param: {
    '~standard': type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'deleted?': type('string').describe("a date to delete the webhook or 'null' to enable it"),
      'event?': type('string').describe('The webhook event'),
      'id_auth?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The webhook authentication process to use'),
      'id_service?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The service ID to associate with the webhook'),
      'id_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The user ID to associate with the webhook'),
      'url?': type('string').describe('The webhook callback url'),
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const postWebhooksIdWebhookHandler = defineHandler({
  param: {
    '~standard': type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'deleted?': type('string').describe("a date to delete the webhook or 'null' to enable it"),
      'event?': type('string').describe('The webhook event'),
      'id_auth?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The webhook authentication process to use'),
      'id_service?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The service ID to associate with the webhook'),
      'id_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The user ID to associate with the webhook'),
      'url?': type('string').describe('The webhook callback url'),
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteWebhooksIdWebhookHandler = defineHandler({
  param: {
    '~standard': type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getWebhooksIdWebhookAddToDataHandler = defineHandler({
  param: {
    '~standard': type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'total?': type('number').describe('total number of results'),
      webhooks: type(WebhookSchema).array(),
    })['~standard'],
  },
})

export const postWebhooksIdWebhookAddToDataHandler = defineHandler({
  param: {
    '~standard': type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteWebhooksIdWebhookAddToDataHandler = defineHandler({
  param: {
    '~standard': type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getWebhooksIdWebhookAddToDataKeyHandler = defineHandler({
  param: {
    '~standard': type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      key: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const postWebhooksIdWebhookAddToDataKeyHandler = defineHandler({
  param: {
    '~standard': type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      key: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteWebhooksIdWebhookAddToDataKeyHandler = defineHandler({
  param: {
    '~standard': type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      key: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getWebhooksIdWebhookLogsHandler = defineHandler({
  param: {
    '~standard': type({
      id_webhook: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'id_user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'expand?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'total?': type('number').describe('total number of results'),
      webhooklogs: type(WebhookLogSchema).array(),
    })['~standard'],
  },
})
