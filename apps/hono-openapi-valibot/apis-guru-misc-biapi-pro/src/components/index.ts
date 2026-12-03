import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccessSchema = v.pipe(
  v.pipe(
    v.object({
      email: v.optional(v.string()),
      id: v.pipe(v.number(), v.integer()),
      id_profile: v.pipe(v.number(), v.integer()),
      id_role: v.optional(v.pipe(v.number(), v.integer())),
      id_user: v.optional(v.pipe(v.number(), v.integer())),
    }),
    v.metadata({ examples: [{ email: '', id: 0, id_profile: 0, id_role: 0, id_user: 0 }] }),
  ),
  v.metadata({ ref: 'Access' }),
)

export type Access = v.InferOutput<typeof AccessSchema>

export const AccountSchema = v.pipe(
  v.pipe(
    v.object({
      balance: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Balance of the account'),
      ),
      bookmarked: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('This account has been bookmarked by user'),
      ),
      coming: v.pipe(
        v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        v.description('Amount of coming operations not yet debited'),
      ),
      company_name: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the company holding the employee savings of the account'),
        ),
      ),
      currency: v.optional(v.pipe(v.object({}), v.description('Account currency'))),
      deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('This account is not found on the website anymore'),
        ),
      ),
      disabled: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'This account has been deleted by user and will not be synchronized anymore',
          ),
        ),
      ),
      display: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Display this account in accounts list'),
      ),
      error: v.optional(
        v.pipe(v.string(), v.description('If the last update has failed, the error code')),
      ),
      iban: v.optional(v.pipe(v.string(), v.description('Account IBAN'))),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the account')),
      id_connection: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related connection')),
      ),
      id_parent: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Id of the parent account')),
      ),
      id_source: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the related connection source'),
        ),
      ),
      id_type: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the account type')),
      ),
      id_user: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related user')),
      ),
      last_update: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Last successful update of the account'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('Name of the account'))),
      number: v.optional(v.pipe(v.string(), v.description('Account number'))),
      opening_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Opening date of the account'),
        ),
      ),
      original_name: v.pipe(v.string(), v.description('Original name of the account on the bank')),
      ownership: v.optional(
        v.pipe(
          v.string(),
          v.description('Relationship between the credentials owner and the account'),
        ),
      ),
      usage: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Account usage (if not set by the user, displays the value of original_usage)',
          ),
        ),
      ),
      webid: v.optional(v.pipe(v.string(), v.description('Account webid'))),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountLogSchema = v.pipe(
  v.pipe(
    v.object({
      balance: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Balanced recorded'),
      ),
      coming: v.pipe(
        v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        v.description('Coming debit recorded'),
      ),
      error: v.optional(v.pipe(v.string(), v.description('If fail, contains the error code'))),
      error_message: v.optional(
        v.pipe(v.string(), v.description('If fail, error message received from bank or provider')),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the log')),
      id_account: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the related account'),
      ),
      id_connection_log: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related connection log')),
      ),
      id_connector: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('provider id')),
      ),
      timestamp: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '<function datetime.now at 0x7f5740ee1950>',
        ),
        v.description('Timestamp of log'),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'AccountLog' }),
)

export type AccountLog = v.InferOutput<typeof AccountLogSchema>

export const AccountTypeSchema = v.pipe(
  v.pipe(
    v.object({
      color: v.optional(
        v.pipe(v.string(), v.description('Color of the account type (hexdecimal)')),
      ),
      display_name: v.pipe(v.string(), v.description('Name to display in singular')),
      display_name_p: v.pipe(v.string(), v.description('Name to display in plurial')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the account type')),
      id_parent: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Id of the parent type')),
      ),
      is_invest: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Is it an investment account'),
      ),
      name: v.pipe(v.string(), v.description('Name of the account type')),
      product: v.optional(v.pipe(v.string(), v.description('Product associated with the account'))),
      weboob_type_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Map to the weboob_type_id'),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'AccountType' }),
)

export type AccountType = v.InferOutput<typeof AccountTypeSchema>

export const AlertSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      id_account: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related account')),
      ),
      id_investment: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related investment')),
      ),
      id_transaction: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related transaction')),
      ),
      id_user: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related user')),
      timestamp: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '<function datetime.now at 0x7f5740d7b510>',
        ),
        v.description('Date of the alerts emission'),
      ),
      type: v.pipe(v.string(), v.description('Type of the alert')),
      value: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Amount related to the alert'),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Alert' }),
)

export type Alert = v.InferOutput<typeof AlertSchema>

export const AuthProviderSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      name: v.pipe(v.string(), v.description('Name to differentiate the authentication type')),
      type: v.pipe(
        v.string(),
        v.description('Authentication type to use when pushing the webhook'),
      ),
    }),
    v.metadata({ examples: [{ id: 0, name: '', type: '' }] }),
  ),
  v.metadata({ ref: 'AuthProvider' }),
)

export type AuthProvider = v.InferOutput<typeof AuthProviderSchema>

export const CategorySchema = v.pipe(
  v.pipe(
    v.object({
      color: v.pipe(v.string(), v.description('Color of the category')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the category')),
      id_logo: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the logo'))),
      id_parent_category: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'ID of the parent category. If this is a parent category, it will be equal to its own ID',
        ),
      ),
      id_parent_category_in_menu: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the parent category to be displayed'),
      ),
      id_user: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('If not null, this category is specific to a user'),
        ),
      ),
      income: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Is an income category. If null, this is both an income and an expense category',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of the category')),
      name_displayed: v.optional(
        v.pipe(v.string(), v.description('Displayed name, with HTML tags')),
      ),
      refundable: v.pipe(
        v.boolean(),
        v.description('This category accepts opposite sign of transactions'),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const CertificateSchema = v.pipe(
  v.pipe(
    v.object({
      created: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(v.number(), v.integer()),
      id_private_key_file: v.pipe(v.number(), v.integer()),
      id_public_key_file: v.pipe(v.number(), v.integer()),
      type: v.string(),
    }),
    v.metadata({
      examples: [
        {
          created: '2021-08-23 10:35:44.254863',
          id: 0,
          id_private_key_file: 0,
          id_public_key_file: 0,
          type: '',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Certificate' }),
)

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const ClientSchema = v.pipe(
  v.pipe(
    v.object({
      config: v.optional(v.pipe(v.string(), v.description('customizable config'))),
      id: v.pipe(v.number(), v.integer()),
      id_logo: v.optional(v.pipe(v.number(), v.integer())),
      name: v.optional(v.string(), ''),
      private_key: v.optional(v.string()),
      pro: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Should the client display the company manager page.'),
      ),
      public_key: v.optional(v.string()),
      redirect_uris: v.optional(v.string(), ''),
      secret: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Client' }),
)

export type Client = v.InferOutput<typeof ClientSchema>

export const ConfigLogSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      key: v.string(),
      new_value: v.optional(v.string()),
      origin: v.optional(
        v.pipe(v.string(), v.description('The entity who made the config key modification')),
      ),
      previous_value: v.optional(v.string()),
      timestamp: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '<function datetime.now at 0x7f5740c0d9d8>',
        ),
        v.description('Timestamp of when the configuration key was changed'),
      ),
      type: v.pipe(v.string(), v.description('Action done on the config: add, update or delete')),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ConfigLog' }),
)

export type ConfigLog = v.InferOutput<typeof ConfigLogSchema>

export const ConnectionSchema = v.pipe(
  v.pipe(
    v.object({
      active: v.pipe(
        v.optional(v.boolean(), true),
        v.description('This connection is active and will be automatically synced'),
      ),
      created: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '<function datetime.now at 0x7f5740f1ad90>',
        ),
        v.description('Creation date'),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of connection')),
      id_connector: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the related connector'),
      ),
      id_user: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related user')),
      ),
      last_push: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Last successful push'),
        ),
      ),
      last_update: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Last successful update'),
        ),
      ),
      next_try: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of next synchronization'),
        ),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Connection' }),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const ConnectionLogSchema = v.pipe(
  v.pipe(
    v.object({
      error: v.optional(v.pipe(v.string(), v.description('If fail, contains the error code'))),
      error_message: v.optional(
        v.pipe(v.string(), v.description('If fail, error message received from connector')),
      ),
      error_uid: v.optional(
        v.pipe(v.string(), v.description('MD5 hash of the exception backtrace')),
      ),
      fields: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Fields for connection in additionalInformationNeeded state with background option',
          ),
        ),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the log')),
      id_connection: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the connection')),
      id_connector: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the connector')),
      ),
      id_source: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the related connection source'),
        ),
      ),
      id_user: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the user'))),
      login: v.optional(v.pipe(v.string(), v.description('bcrypt hash of the login'))),
      nb_accounts: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('In case of bank connection, number of accounts'),
        ),
      ),
      next_try: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('If fail, the date represents the next try to connect'),
        ),
      ),
      session_folder_id: v.optional(v.pipe(v.string(), v.description('Session folder uid'))),
      start: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the synchronization has started'),
        ),
      ),
      statut: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Status of user (1 = charged user)')),
      ),
      timestamp: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '<function datetime.now at 0x7f5740f766a8>',
        ),
        v.description('Timestamp of log, when the synchronization has finished'),
      ),
      worker: v.optional(v.pipe(v.string(), v.description('Worker used to do synchronization'))),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ConnectionLog' }),
)

export type ConnectionLog = v.InferOutput<typeof ConnectionLogSchema>

export const ConnectionSourceSchema = v.pipe(
  v.pipe(
    v.object({
      access_expire: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Expiration date of the access'),
        ),
      ),
      created: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '<function datetime.now at 0x7f5740f46510>',
        ),
        v.description('Creation date of the connection source'),
      ),
      disabled: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('This source is not used to synchronize the connection'),
        ),
      ),
      expire: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Expiration of the connection source. Used to purge the connection in case completion was not finished',
          ),
        ),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of connection')),
      id_connection: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the related connection'),
      ),
      id_connector_source: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the related connector source'),
      ),
      last_update: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Last successful update'),
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of the connection source')),
      next_try: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of next synchronization'),
        ),
      ),
      state: v.optional(
        v.pipe(v.string(), v.description('If the last update has failed, the state code')),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ConnectionSource' }),
)

export type ConnectionSource = v.InferOutput<typeof ConnectionSourceSchema>

export const ConnectorSchema = v.pipe(
  v.pipe(
    v.object({
      auth_mechanism: v.optional(
        v.pipe(v.string(), v.description('Authentication mechanism to use')),
      ),
      beta: v.pipe(
        v.optional(v.boolean(), false),
        v.description('If true, this connector is perhaps unstable :)'),
      ),
      charged: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Usage of this connector is charged'),
      ),
      code: v.optional(v.pipe(v.string(), v.description('Bank code'))),
      color: v.optional(v.pipe(v.string(), v.description('Main color of the bank or provider'))),
      hidden: v.pipe(
        v.optional(v.boolean(), false),
        v.description('This connector is hidden from your users'),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the connector')),
      months_to_fetch: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('How many months of history to fetch'),
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of the bank or provider')),
      restricted: v.pipe(
        v.optional(v.boolean(), false),
        v.description('If true, new connections cannot be added with this connector'),
      ),
      siret: v.optional(v.pipe(v.string(), v.description('SIRET code for Bill modules'))),
      slug: v.optional(v.string()),
      sync_frequency: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('How many days to wait between syncs'),
        ),
      ),
      uuid: v.pipe(v.string(), v.description('Unique connector identifier')),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Connector' }),
)

export type Connector = v.InferOutput<typeof ConnectorSchema>

export const ConnectorCategorySchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the bank category')),
      name: v.pipe(v.optional(v.string(), 'false'), v.description('Name of the category')),
    }),
    v.metadata({ examples: [{ id: 0, name: false }] }),
  ),
  v.metadata({ ref: 'ConnectorCategory' }),
)

export type ConnectorCategory = v.InferOutput<typeof ConnectorCategorySchema>

export const ConnectorLogoSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      id_connector: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the connector')),
      id_file: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Id of the Bank/Provider Logo'),
      ),
      type: v.optional(v.pipe(v.string(), v.description("Logo's type"))),
    }),
    v.metadata({ examples: [{ id: 0, id_connector: 0, id_file: 0, type: '' }] }),
  ),
  v.metadata({ ref: 'ConnectorLogo' }),
)

export type ConnectorLogo = v.InferOutput<typeof ConnectorLogoSchema>

export const ConnectorSourceSchema = v.pipe(
  v.pipe(
    v.object({
      auth_mechanism: v.optional(
        v.pipe(v.string(), v.description('Authentication mechanism to use')),
      ),
      disabled: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('This source is not used to synchronize the connection'),
        ),
      ),
      disabled_capabilities: v.optional(
        v.pipe(
          v.string(),
          v.description('Comma separated list of capabilities disabled on this connector source'),
        ),
      ),
      fallback: v.optional(
        v.pipe(v.string(), v.description('Name of the source this fallback is for')),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the connector source')),
      id_connector: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the connector')),
      id_weboob: v.string(),
      name: v.pipe(v.string(), v.description('Name of the source')),
      priority: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The source priority order for the synchronization'),
        ),
      ),
      stability: v.optional(v.pipe(v.string(), v.description('last known stability'))),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ConnectorSource' }),
)

export type ConnectorSource = v.InferOutput<typeof ConnectorSourceSchema>

export const ConnectorSourceFieldSchema = v.pipe(
  v.pipe(
    v.object({
      id_connector_source: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the related connector source'),
      ),
      label: v.pipe(v.string(), v.description('Label to display to user')),
      name: v.pipe(v.string(), v.description('Name of the config')),
      regex: v.optional(
        v.pipe(v.string(), v.description('If set, the value must match this regexp')),
      ),
      required: v.pipe(
        v.optional(v.boolean(), true),
        v.description('If true, config has to be set to use this source'),
      ),
      secret: v.pipe(
        v.optional(v.boolean(), true),
        v.description('If true, value must be hidden on fronts'),
      ),
      type: v.pipe(v.optional(v.string(), 'text'), v.description('Type of config')),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ConnectorSourceField' }),
)

export type ConnectorSourceField = v.InferOutput<typeof ConnectorSourceFieldSchema>

export const CurrencySchema = v.pipe(
  v.pipe(
    v.object({
      crypto: v.pipe(
        v.optional(v.boolean(), false),
        v.description('It is a crypto currency or not'),
      ),
      datetime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time and date of Market Cap (for cryptos)'),
        ),
      ),
      id: v.pipe(v.string(), v.description('ISO 4217 code used as ID')),
      marketcap: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Market Capitalization in EUR'),
        ),
      ),
      precision: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 2),
        v.description('Numbers of significant digits'),
      ),
      prefix: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Amount is prefixed or not by the currency'),
      ),
      symbol: v.pipe(v.string(), v.description('Symbol representing the currency')),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Currency' }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const DeviceSchema = v.pipe(
  v.pipe(
    v.object({
      debug: v.optional(v.boolean(), false),
      id: v.pipe(v.number(), v.integer()),
      id_token: v.pipe(v.number(), v.integer()),
      last_update: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        '<function datetime.now at 0x7f5740d2bd90>',
      ),
      notification_token: v.string(),
      type: v.string(),
      version: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const DocumentSchema = v.pipe(
  v.pipe(
    v.object({
      currency: v.optional(v.pipe(v.object({}), v.description('Document currency'))),
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      duedate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      has_file_on_website: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Boolean to set if file is available on website'),
      ),
      id: v.pipe(v.number(), v.integer()),
      id_category: v.optional(v.pipe(v.number(), v.integer())),
      id_file: v.optional(v.pipe(v.number(), v.integer())),
      id_subscription: v.optional(v.pipe(v.number(), v.integer())),
      id_thumbnail: v.optional(v.pipe(v.number(), v.integer())),
      id_type: v.optional(v.pipe(v.number(), v.integer())),
      id_user: v.pipe(v.number(), v.integer()),
      income: v.optional(v.boolean(), true),
      issuer: v.optional(v.string()),
      last_update: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Last successful update of the document'),
        ),
      ),
      name: v.optional(v.string()),
      number: v.optional(v.string()),
      readonly: v.optional(v.boolean(), true),
      timestamp: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        '<function datetime.now at 0x7f5740bab6a8>',
      ),
      total_amount: v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      untaxed_amount: v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      vat: v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      webid: v.optional(v.string()),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentTypeSchema = v.pipe(
  v.pipe(
    v.object({
      attacheable: v.optional(v.boolean(), true),
      id: v.pipe(v.number(), v.integer()),
      name: v.string(),
    }),
    v.metadata({ examples: [{ attacheable: true, id: 0, name: '' }] }),
  ),
  v.metadata({ ref: 'DocumentType' }),
)

export type DocumentType = v.InferOutput<typeof DocumentTypeSchema>

export const FieldSchema = v.pipe(
  v.pipe(
    v.object({
      auth_mechanisms: v.optional(
        v.pipe(v.string(), v.description('Authentication mechanisms this field is used for')),
      ),
      connector_sources: v.optional(
        v.pipe(v.string(), v.description('Sources this field is used for')),
      ),
      ephemeral: v.pipe(
        v.optional(v.boolean(), false),
        v.description('This field will not be saved in database'),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the field')),
      id_connector: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the related connector'),
      ),
      label: v.pipe(v.string(), v.description('Label to display to user')),
      name: v.pipe(v.string(), v.description('Name of the field')),
      regex: v.optional(
        v.pipe(v.string(), v.description('If set, the value must match this regexp')),
      ),
      required: v.pipe(
        v.optional(v.boolean(), true),
        v.description('If true, field has to be set to synchronize the connection'),
      ),
      type: v.pipe(
        v.optional(v.string(), 'text'),
        v.description('Type of field (text, password, list, hidden)'),
      ),
      value: v.optional(v.pipe(v.string(), v.description('Default value of the field'))),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Field' }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const FileSchema = v.pipe(
  v.pipe(
    v.object({
      content_type: v.string(),
      file_size: v.pipe(v.number(), v.integer()),
      filename: v.string(),
      id: v.pipe(v.number(), v.integer()),
    }),
    v.metadata({ examples: [{ content_type: '', file_size: 0, filename: '', id: 0 }] }),
  ),
  v.metadata({ ref: 'File' }),
)

export type File = v.InferOutput<typeof FileSchema>

export const GroupSchema = v.pipe(
  v.pipe(
    v.object({
      color: v.optional(v.string()),
      conf: v.optional(v.string()),
      email: v.optional(v.string()),
      id: v.pipe(v.number(), v.integer()),
      id_logo: v.optional(v.pipe(v.number(), v.integer())),
      id_parent_group: v.optional(v.pipe(v.number(), v.integer())),
      name: v.optional(v.string()),
      url: v.optional(v.string()),
    }),
    v.metadata({
      examples: [
        {
          color: '',
          conf: '',
          email: '',
          id: 0,
          id_logo: 0,
          id_parent_group: 0,
          name: '',
          url: '',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const HashTableSchema = v.pipe(
  v.pipe(
    v.object({
      display: v.optional(v.boolean(), true),
      income: v.boolean(),
      nature: v.string(),
      wording: v.string(),
    }),
    v.metadata({ examples: [{ display: true, income: false, nature: '', wording: '' }] }),
  ),
  v.metadata({ ref: 'HashTable' }),
)

export type HashTable = v.InferOutput<typeof HashTableSchema>

export const IdentityInfoSchema = v.pipe(
  v.pipe(
    v.object({
      external_ref: v.optional(
        v.pipe(v.string(), v.description('Label associated with the beneficiary account')),
      ),
      id: v.pipe(v.number(), v.integer()),
      id_user: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of a related user')),
      ),
      identification: v.optional(v.pipe(v.string(), v.description('Identification number'))),
      issuer: v.optional(v.pipe(v.string(), v.description('issuer of the identification'))),
      kind: v.optional(v.pipe(v.string(), v.description('Kind of the entity'))),
      scheme_name: v.optional(v.pipe(v.string(), v.description('Identification number type'))),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'IdentityInfo' }),
)

export type IdentityInfo = v.InferOutput<typeof IdentityInfoSchema>

export const InvestmentSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(v.string(), v.description('Investment code')),
      code_type: v.optional(v.pipe(v.string(), v.description('Code type (ISIN of AMF)'))),
      deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('If set, this investment has been removed from the website'),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.description('Description of the investment'))),
      diff: v.pipe(
        v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        v.description('Capital gain'),
      ),
      diff_percent: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Capital gain in percent (between 0 and 1)'),
        ),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the investment')),
      id_account: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the related account'),
      ),
      id_security: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related security')),
      ),
      label: v.pipe(v.string(), v.description('Label of the investment')),
      last_update: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Last update of the investment'),
        ),
      ),
      original_currency: v.optional(v.pipe(v.object({}), v.description('Original currency'))),
      original_diff: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Capital gain in the original currency'),
        ),
      ),
      original_unitprice: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Current unit value in the original currency'),
        ),
      ),
      original_unitvalue: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Average buy price in the original currency'),
        ),
      ),
      original_valuation: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Valuation in original currency'),
        ),
      ),
      portfolio_share: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Percent of the portfolio'),
        ),
      ),
      prev_diff: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Capital gain from previous value'),
        ),
      ),
      prev_vdate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Value date of the previous value (prev_diff)'),
        ),
      ),
      quantity: v.pipe(
        v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        v.description('Quantity'),
      ),
      source: v.optional(
        v.pipe(v.string(), v.description('Source of the ISIN code (website, notFound)')),
      ),
      unitprice: v.pipe(
        v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        v.description('Average buy price'),
      ),
      unitvalue: v.pipe(
        v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        v.description('Current unit value'),
      ),
      valuation: v.pipe(
        v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        v.description('Current valuation'),
      ),
      vdate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Value date'),
        ),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Investment' }),
)

export type Investment = v.InferOutput<typeof InvestmentSchema>

export const InvestmentValueSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the value')),
      id_investment: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the related investment'),
      ),
      original_currency: v.optional(v.pipe(v.object({}), v.description('Original currency'))),
      original_unitvalue: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Value on this date, in the original currency'),
        ),
      ),
      unitvalue: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Value on this date'),
      ),
      vdate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Date of this value'),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'InvestmentValue' }),
)

export type InvestmentValue = v.InferOutput<typeof InvestmentValueSchema>

export const KeywordSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      id_category: v.pipe(v.number(), v.integer()),
      income: v.boolean(),
      keyword: v.string(),
      priority: v.pipe(v.number(), v.integer()),
    }),
    v.metadata({ examples: [{ id: 0, id_category: 0, income: false, keyword: '', priority: 0 }] }),
  ),
  v.metadata({ ref: 'Keyword' }),
)

export type Keyword = v.InferOutput<typeof KeywordSchema>

export const LockedUserSchema = v.pipe(
  v.pipe(
    v.object({
      id_user: v.pipe(v.number(), v.integer()),
      timestamp: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        '<function datetime.now at 0x7f5740d00c80>',
      ),
      worker: v.optional(v.string()),
    }),
    v.metadata({
      examples: [
        { id_user: 0, timestamp: '<function datetime.now at 0x7f5740d00c80>', worker: '' },
      ],
    }),
  ),
  v.metadata({ ref: 'LockedUser' }),
)

export type LockedUser = v.InferOutput<typeof LockedUserSchema>

export const MarketOrderSchema = v.pipe(
  v.pipe(
    v.object({
      amount: v.pipe(
        v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        v.description('Total amount of the market order'),
      ),
      code: v.optional(
        v.pipe(
          v.string(),
          v.description('ISIN code of the investment associated with the market order'),
        ),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Insertion date of the market order in bi_market_order'),
      ),
      date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Creation date of the market order'),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('If set, this market order has been removed from the website'),
        ),
      ),
      execution_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Execution date of the market order'),
        ),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the market order')),
      id_account: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the related account'),
      ),
      label: v.pipe(
        v.string(),
        v.description('Label of the investment associated with the market order'),
      ),
      last_update: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Last update of the market order'),
        ),
      ),
      ordervalue: v.pipe(
        v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        v.description(
          'Limit value or trigger value, only relevant if the order type is LIMIT or TRIGGER',
        ),
      ),
      payment_method: v.optional(
        v.pipe(
          v.string(),
          v.description("Payment method for the market order (usually 'SRD' or 'Comptant')"),
        ),
      ),
      quantity: v.pipe(
        v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        v.description('Quantity of stock shares in the market order'),
      ),
      state: v.optional(v.pipe(v.string(), v.description('Current state of the market order'))),
      stock_market: v.optional(
        v.pipe(v.string(), v.description('Stock market on which the order was executed')),
      ),
      unitprice: v.pipe(
        v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        v.description('Value of the stock at the moment of the market order'),
      ),
      unitvalue: v.pipe(
        v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        v.description('Current value of the stock associated with the market order'),
      ),
      validity_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Validity date of the market order'),
        ),
      ),
      webid: v.optional(v.pipe(v.string(), v.description('Weboob ID of the market order'))),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'MarketOrder' }),
)

export type MarketOrder = v.InferOutput<typeof MarketOrderSchema>

export const OidcWhitelistSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      redirect_uri: v.pipe(v.string(), v.description('authorized redirect uri')),
    }),
    v.metadata({ examples: [{ id: 0, redirect_uri: '' }] }),
  ),
  v.metadata({ ref: 'OidcWhitelist' }),
)

export type OidcWhitelist = v.InferOutput<typeof OidcWhitelistSchema>

export const PaymentSchema = v.pipe(
  v.pipe(
    v.object({
      client_redirect_uri: v.optional(
        v.pipe(v.string(), v.description('URL to redirecting to client')),
      ),
      error_code: v.optional(v.pipe(v.string(), v.description('In case of error, the error code'))),
      error_description: v.optional(v.pipe(v.string(), v.description('Error message'))),
      id: v.pipe(v.number(), v.integer()),
      register_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of payment registration'),
        ),
      ),
      state: v.optional(v.pipe(v.string(), v.description('State of the payment'))),
      validate_uri: v.optional(v.pipe(v.string(), v.description('URL to validate payment'))),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Payment' }),
)

export type Payment = v.InferOutput<typeof PaymentSchema>

export const PaymentAccountSchema = v.pipe(
  v.pipe(
    v.object({
      disabled_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date at which the entry was disabled'),
        ),
      ),
      id: v.pipe(v.number(), v.integer()),
      id_account: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of a related account')),
      ),
      identification: v.optional(
        v.pipe(v.string(), v.description('Account identification number')),
      ),
      issuer: v.optional(
        v.pipe(v.string(), v.description('Issuer or bic associated with the account')),
      ),
      label: v.optional(
        v.pipe(v.string(), v.description('Label associated with the beneficiary account')),
      ),
      scheme_name: v.optional(v.pipe(v.string(), v.description('Account number type'))),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'PaymentAccount' }),
)

export type PaymentAccount = v.InferOutput<typeof PaymentAccountSchema>

export const PaymentLogSchema = v.pipe(
  v.pipe(
    v.object({
      error_code: v.optional(v.pipe(v.string(), v.description('In case of error, the error code'))),
      error_description: v.optional(v.pipe(v.string(), v.description('Error message'))),
      id: v.pipe(v.number(), v.integer()),
      id_file: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related payment file')),
      ),
      id_payment: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related payment')),
      ),
      state: v.optional(v.pipe(v.string(), v.description('State of the payment'))),
      timestamp: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '<function datetime.now at 0x7f5740047f28>',
        ),
        v.description('Timestamp of the log'),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'PaymentLog' }),
)

export type PaymentLog = v.InferOutput<typeof PaymentLogSchema>

export const PocketSchema = v.pipe(
  v.pipe(
    v.object({
      availability_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Availability date of the pocket'),
        ),
      ),
      condition: v.pipe(
        v.optional(v.string(), 'inconnu'),
        v.description('Withdrawal condition of the pocket'),
      ),
      deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('If set, this pocket has been removed from the website'),
        ),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the pocket')),
      id_account: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the related account'),
      ),
      id_investment: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the related investment'),
      ),
      label: v.optional(v.pipe(v.string(), v.description('Label of the pocket'))),
      last_update: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Last update of the pocket'),
        ),
      ),
      quantity: v.pipe(
        v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        v.description('Quantity of stocks'),
      ),
      value: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Value of the pocket'),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Pocket' }),
)

export type Pocket = v.InferOutput<typeof PocketSchema>

export const ProfileSchema = v.pipe(
  v.pipe(
    v.object({
      admin: v.optional(v.boolean(), false),
      conf: v.optional(v.string()),
      email: v.string(),
      id: v.pipe(v.number(), v.integer()),
      id_user: v.pipe(v.number(), v.integer()),
      lang: v.optional(v.string()),
      role: v.optional(v.picklist(['admin', 'ser']), 'admin'),
      statut: v.optional(v.pipe(v.number(), v.integer()), 0),
    }),
    v.metadata({
      examples: [{ admin: false, conf: '', id: 0, id_user: 0, lang: '', role: 'admin', statut: 0 }],
    }),
  ),
  v.metadata({ ref: 'Profile' }),
)

export type Profile = v.InferOutput<typeof ProfileSchema>

export const Psd2RegistrationSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      id_connector_source: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the connector source')),
      ),
      status: v.pipe(v.string(), v.description('Current status: created/updated/error')),
    }),
    v.metadata({ examples: [{ id: 0, id_connector_source: 0, status: '' }] }),
  ),
  v.metadata({ ref: 'Psd2Registration' }),
)

export type Psd2Registration = v.InferOutput<typeof Psd2RegistrationSchema>

export const Psd2RegistrationLogSchema = v.pipe(
  v.pipe(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When this row was created'),
      ),
      error_message: v.optional(
        v.pipe(v.string(), v.description('If fail, error message received from connector')),
      ),
      id: v.pipe(v.number(), v.integer()),
      id_psd2registration: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the psd2 registration')),
      ),
      type: v.pipe(v.string(), v.description('Action done: create, update, delete')),
    }),
    v.description(
      'Keep traces of PSD2 registration calls.\n    The table is used by the plugin `psd2registration` to know:\n     - whether it must call `update` or `create` routes on the PSD2 APIs when the config is updated\n     - the list of PSD2 API to create (needed when a new connector is added)\n     - the list of broken connectors',
    ),
    v.metadata({
      examples: [
        {
          created_at: '2021-08-23 10:35:44.620718',
          error_message: '',
          id: 0,
          id_psd2registration: 0,
          type: '',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Psd2RegistrationLog' }),
)

export type Psd2RegistrationLog = v.InferOutput<typeof Psd2RegistrationLogSchema>

export const RecipientSchema = v.pipe(
  v.pipe(
    v.object({
      add_verified: v.optional(
        v.pipe(v.boolean(), v.description('Was the recipient adding authorized')),
      ),
      bank_name: v.optional(v.pipe(v.string(), v.description('Bank of the recipient'))),
      category: v.pipe(v.string(), v.description('Category in which the recipient is')),
      currency: v.optional(v.pipe(v.object({}), v.description('Currency of the object'))),
      deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description("The recipient isn't found anymore on the bank"),
        ),
      ),
      enabled_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('It will be possible to do transfers to this recipient at this date'),
        ),
      ),
      error: v.optional(v.pipe(v.string(), v.description('Error message'))),
      expire: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.string(),
          v.description('Fields for recipient with additionalInformationNeeded state'),
        ),
      ),
      iban: v.optional(v.pipe(v.string(), v.description('IBAN of the recipient'))),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the recipient')),
      id_account: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the related account'),
      ),
      id_target_account: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the target account, in case of internal recipient'),
        ),
      ),
      label: v.pipe(v.string(), v.description('Label of the recipient')),
      last_update: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last time we have fetched this recipient'),
      ),
      state: v.optional(v.pipe(v.string(), v.description('State of recipient'))),
      time_scraped: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description("First time we've seen this recipient"),
        ),
      ),
      webid: v.optional(v.pipe(v.string(), v.description('Webid of the recipient'))),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Recipient' }),
)

export type Recipient = v.InferOutput<typeof RecipientSchema>

export const RecipientLogSchema = v.pipe(
  v.pipe(
    v.object({
      error: v.optional(
        v.pipe(v.string(), v.description('Error message during recipient addition, if any')),
      ),
      fields: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Fields for recipient in additionalInformationNeeded state with background option',
          ),
        ),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the transfer log entry')),
      id_file: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related file')),
      ),
      id_recipient: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related recipient')),
      ),
      request_data: v.optional(
        v.pipe(
          v.string(),
          v.description('Data stored related to user who has requested the recipient addition'),
        ),
      ),
      step: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Step of recipient addition, (add_recipient, asking_field, recipient addition validated, creation, storing_files)',
          ),
        ),
      ),
      timestamp: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '<function datetime.now at 0x7f5740ef61e0>',
        ),
        v.description('Timestamp of the log'),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'RecipientLog' }),
)

export type RecipientLog = v.InferOutput<typeof RecipientLogSchema>

export const SecuritySchema = v.pipe(
  v.pipe(
    v.object({
      code: v.optional(v.pipe(v.string(), v.description('ISIN code of the security'))),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the security')),
      id_type: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the security type')),
      ),
      last_update: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Last update of the security'),
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of the security')),
    }),
    v.metadata({
      examples: [
        { code: '', id: 0, id_type: 0, last_update: '2021-08-23 10:35:44.162155', name: '' },
      ],
    }),
  ),
  v.metadata({ ref: 'Security' }),
)

export type Security = v.InferOutput<typeof SecuritySchema>

export const SubscriptionSchema = v.pipe(
  v.pipe(
    v.object({
      deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('This subscription is not found on the website anymore'),
        ),
      ),
      disabled: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'This subscription has been deleted by user and will not be synchronized anymore',
          ),
        ),
      ),
      error: v.optional(
        v.pipe(v.string(), v.description('If the last update has failed, the error code')),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of subscription')),
      id_connection: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of related connection')),
      ),
      id_source: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the related connection source'),
        ),
      ),
      id_user: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of related user')),
      ),
      label: v.pipe(v.string(), v.description('Label of the subscription')),
      last_update: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Last successful update of the subscription'),
        ),
      ),
      number: v.pipe(v.string(), v.description("Subscription's number")),
      renewdate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Next renew date, if any'),
        ),
      ),
      subscriber: v.optional(v.pipe(v.string(), v.description('Name of the subscriber'))),
      validity: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The subscription is valid until this date, if any'),
        ),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Subscription' }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionLogSchema = v.pipe(
  v.pipe(
    v.object({
      error: v.optional(v.pipe(v.string(), v.description('If fail, contains the error code'))),
      error_message: v.optional(
        v.pipe(v.string(), v.description('If fail, error message received from provider')),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the log')),
      id_connection_log: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related connection log')),
      ),
      id_source: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the related connection source'),
        ),
      ),
      id_subscription: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the related subscription'),
      ),
      nb_docs: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of docs on the subscription'),
        ),
      ),
      timestamp: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '<function datetime.now at 0x7f5740bab400>',
        ),
        v.description('Timestamp of log'),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'SubscriptionLog' }),
)

export type SubscriptionLog = v.InferOutput<typeof SubscriptionLogSchema>

export const TermsOfServiceSchema = v.pipe(
  v.pipe(
    v.object({
      created: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      id: v.pipe(v.number(), v.integer()),
      version: v.string(),
    }),
    v.metadata({
      examples: [
        {
          created: '2021-08-23 10:35:44.452486',
          deleted: '2021-08-23 10:35:44.452561',
          id: 0,
          version: '',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'TermsOfService' }),
)

export type TermsOfService = v.InferOutput<typeof TermsOfServiceSchema>

export const TransactionSchema = v.pipe(
  v.pipe(
    v.object({
      active: v.pipe(
        v.optional(v.boolean(), true),
        v.description('If false, PFM services will ignore this transaction'),
      ),
      application_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'Date considered by PFM services. It is used to change the month of a transaction, for example.',
          ),
        ),
      ),
      bdate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date used by the bank for the transaction'),
        ),
      ),
      bdatetime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Datetime used by the bank'),
        ),
      ),
      card: v.optional(
        v.pipe(v.string(), v.description('Card number associated to the transaction')),
      ),
      coming: v.pipe(
        v.boolean(),
        v.description("If true, this transaction hasn't been yet debited"),
      ),
      comment: v.optional(v.pipe(v.string(), v.description('User comment'))),
      commission: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Commission taken on the transaction'),
        ),
      ),
      commission_currency: v.optional(v.pipe(v.object({}), v.description('Commission currency'))),
      counterparty: v.optional(v.pipe(v.string(), v.description('Counterparty'))),
      country: v.optional(v.pipe(v.string(), v.description('Original country'))),
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Debit date'),
      ),
      date_scraped: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date when the transaction has been seen'),
      ),
      datetime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Datetime of the debit of the transaction'),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('If set, this transaction has been removed from the bank'),
        ),
      ),
      gross_value: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Gross value of the transaction'),
        ),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the transaction')),
      id_account: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the related account'),
      ),
      id_category: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related category')),
      ),
      id_cluster: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('If the transaction is part of a cluster'),
        ),
      ),
      last_update: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Last update of the transaction'),
        ),
      ),
      nature: v.pipe(v.optional(v.string(), 'inconnu'), v.description('Type of transaction')),
      original_currency: v.optional(v.pipe(v.object({}), v.description('Original currency'))),
      original_gross_value: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Gross value in the original currency'),
        ),
      ),
      original_value: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Value in the original currency'),
        ),
      ),
      original_wording: v.pipe(v.string(), v.description('Full label of the transaction')),
      rdate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Realization of the transaction'),
      ),
      rdatetime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Datetime of the realization of the transaction'),
        ),
      ),
      simplified_wording: v.pipe(v.string(), v.description('Simplified label of the transaction')),
      state: v.pipe(
        v.optional(v.string(), 'new'),
        v.description('Internal state of the transaction'),
      ),
      stemmed_wording: v.pipe(v.string(), v.description('Do not use it')),
      value: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Value of the transaction'),
        ),
      ),
      vdate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Value date of the transaction'),
        ),
      ),
      vdatetime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Datetime of the Value of the transaction'),
        ),
      ),
      webid: v.optional(v.pipe(v.string(), v.description('Webid of the transaction'))),
      wording: v.optional(v.pipe(v.string(), v.description('Label set by the user'))),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Transaction' }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const TransactionInformationSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of this transaction information'),
      ),
      id_transaction: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the related transaction'),
      ),
      key: v.pipe(v.string(), v.description('Key of the transaction information')),
      value: v.optional(v.pipe(v.string(), v.description('Value of the transaction information'))),
    }),
    v.metadata({ examples: [{ id: 0, id_transaction: 0, key: '', value: '' }] }),
  ),
  v.metadata({ ref: 'TransactionInformation' }),
)

export type TransactionInformation = v.InferOutput<typeof TransactionInformationSchema>

export const TransactionsClusterSchema = v.pipe(
  v.pipe(
    v.object({
      created_by: v.optional(v.string()),
      enabled: v.optional(v.boolean(), true),
      id: v.pipe(v.number(), v.integer()),
      id_account: v.pipe(v.number(), v.integer()),
      id_category: v.optional(v.pipe(v.number(), v.integer())),
      mean_amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      median_increment: v.optional(v.pipe(v.number(), v.integer())),
      next_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      wording: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'TransactionsCluster' }),
)

export type TransactionsCluster = v.InferOutput<typeof TransactionsClusterSchema>

export const TransferSchema = v.pipe(
  v.pipe(
    v.object({
      account_balance: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Balance of the account just before the transfer'),
        ),
      ),
      account_iban: v.optional(v.pipe(v.string(), v.description('IBAN of the debited account'))),
      amount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Amount of the transfer'),
      ),
      beneficiary_label: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Label of the beneficiary (needed for transfer to other beneficiary type than 'recipient')",
          ),
        ),
      ),
      beneficiary_number: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Beneficiary bank identifier value like recipient webid, iban: EX6713281847025300290000062 or phone_number: 06XXXXXX',
          ),
        ),
      ),
      beneficiary_type: v.pipe(
        v.optional(v.string(), 'recipient'),
        v.description(
          "Type of beneficiary number, for example: 'recipient' (in bank recipient list), 'iban' or 'phone_number'",
        ),
      ),
      currency: v.optional(v.pipe(v.object({}), v.description('Currency of the object'))),
      error: v.optional(v.pipe(v.string(), v.description('Error message during transfer, if any'))),
      exec_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Date when the transfer will be operated by the bank'),
      ),
      fees: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Fees taken by the bank'),
        ),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of transfer')),
      id_account: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the debited account')),
      ),
      id_recipient: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the recipient')),
      ),
      id_transaction: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('If found, ID of the related transaction'),
        ),
      ),
      id_user: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related user')),
      ),
      label: v.optional(v.pipe(v.string(), v.description('Label of the transfer'))),
      recipient_iban: v.optional(
        v.pipe(v.string(), v.description('IBAN of the recipient in bank recipient list')),
      ),
      register_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date when the transfer has been registered'),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'State of the transfer (created, scheduled, validating, pending, coming, done, canceled, transactionNotFound, deleted, error, bug)',
        ),
      ),
      validate_mechanism: v.optional(
        v.pipe(
          v.string(),
          v.description('Authentication method used to validate transfer (credentials or webauth)'),
        ),
      ),
      webid: v.optional(v.pipe(v.string(), v.description('WebID of the transfer'))),
    }),
    v.description('This is a representation of a transfer.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Transfer' }),
)

export type Transfer = v.InferOutput<typeof TransferSchema>

export const TransferLogSchema = v.pipe(
  v.pipe(
    v.object({
      error: v.optional(v.pipe(v.string(), v.description('Error message during transfer, if any'))),
      fields: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Fields for transfer in additionalInformationNeeded state with background option',
          ),
        ),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the transfer log entry')),
      id_file: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related file')),
      ),
      id_transfer: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the related transfer')),
      ),
      request_data: v.optional(
        v.pipe(
          v.string(),
          v.description('Data stored related to user who has requested the transfer'),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'State of the transfer (created, scheduled, validating, pending, done, canceled, error, bug)',
          ),
        ),
      ),
      timestamp: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          '<function datetime.now at 0x7f5740ef6510>',
        ),
        v.description('Timestamp of the log'),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'TransferLog' }),
)

export type TransferLog = v.InferOutput<typeof TransferLogSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      platform: v.picklist([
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
      signin: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        '<function datetime.now at 0x7f5740c71620>',
      ),
    }),
    v.metadata({
      examples: [{ id: 0, platform: '', signin: '<function datetime.now at 0x7f5740c71620>' }],
    }),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserAlertSchema = v.pipe(
  v.pipe(
    v.object({
      apply: v.optional(v.string()),
      balance_max: v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        10000,
      ),
      balance_min1: v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        500,
      ),
      balance_min2: v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        0,
      ),
      date_range: v.optional(v.pipe(v.number(), v.integer())),
      enabled: v.optional(v.boolean(), true),
      expense_max: v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        500,
      ),
      id: v.pipe(v.number(), v.integer()),
      income_max: v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        500,
      ),
      resume_enabled: v.optional(v.boolean(), true),
      resume_frequency: v.optional(v.pipe(v.number(), v.integer()), 7),
      transaction_types: v.optional(v.string()),
      type: v.optional(v.string(), 'transactions'),
      value_type: v.optional(v.string(), 'flat'),
    }),
    v.description(
      '/!\\ Careful we use default value from database if present\n\n    For more information see AlertsPlugin.init',
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'UserAlert' }),
)

export type UserAlert = v.InferOutput<typeof UserAlertSchema>

export const WebhookSchema = v.pipe(
  v.pipe(
    v.object({
      add_to_data: v.optional(
        v.pipe(v.string(), v.description('json value to describe data to add')),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date of the webhook creation'),
      ),
      deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of the webhook deletion'),
        ),
      ),
      flush_fail: v.optional(
        v.pipe(
          v.string(),
          v.description('json value to store last related webhook data flushing fail'),
        ),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the webhook')),
      id_auth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the authentication process')),
      ),
      id_event: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the webhook event')),
      ),
      id_service: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the service')),
      ),
      id_user: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the emitter user')),
      ),
      updated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date of the webhook last update'),
      ),
      url: v.optional(v.pipe(v.string(), v.description('URL of the webhook'))),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhookDataSchema = v.pipe(
  v.pipe(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the hook data was generated'),
      ),
      data: v.optional(v.pipe(v.string(), v.description('Data emitted'))),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the webhook data')),
      id_resource: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'a changing ID used to filter webhookdata depending on the event triggered',
          ),
        ),
      ),
      id_service: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the recipient service')),
      ),
      id_user: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the emitter user')),
      ),
      id_webhook: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the webhook')),
      ),
      mimetype: v.optional(v.pipe(v.string(), v.description('Mimetype of the data'))),
      success: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when the hook has been successfully called'),
        ),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'WebhookData' }),
)

export type WebhookData = v.InferOutput<typeof WebhookDataSchema>

export const WebhookLogSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the log')),
      id_service: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the service')),
      ),
      id_user: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the user'))),
      id_webhook_data: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the webhook data')),
      ),
      next_try: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('If the log is an error, do not retry to push before this timestamp'),
        ),
      ),
      response_code: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Return code of the reply to the hook'),
        ),
      ),
      response_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of the reply to the hook'),
        ),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the hook was sent'),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'WebhookLog' }),
)

export type WebhookLog = v.InferOutput<typeof WebhookLogSchema>

export const PostConnectionsIdConnectionSourcesIdSourceRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        v.partial(
          v.object({
            disabled: v.pipe(v.boolean(), v.description('to enable or disable connector source')),
            synchronize: v.pipe(
              v.boolean(),
              v.description(
                "whether to force a synchronization on the source if it's not disabled",
              ),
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
        v.partial(
          v.object({
            deleted: v.pipe(
              v.string(),
              v.description("a date to delete the webhook or 'null' to enable it"),
            ),
            event: v.pipe(v.string(), v.description('The webhook event')),
            id_auth: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The webhook authentication process to use'),
            ),
            id_service: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The service ID to associate with the webhook'),
            ),
            id_user: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The user ID to associate with the webhook'),
            ),
            url: v.pipe(v.string(), v.description('The webhook callback url')),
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
        v.partial(
          v.object({
            disabled: v.pipe(v.boolean(), v.description('to enable or disable connector source')),
            force: v.pipe(
              v.boolean(),
              v.description("whether to force the synchronization on the source if it's in error"),
            ),
            synchronize: v.pipe(
              v.boolean(),
              v.description(
                "whether to force a synchronization on the source if it's not disabled",
              ),
            ),
          }),
        ),
      ),
    },
  },
}
