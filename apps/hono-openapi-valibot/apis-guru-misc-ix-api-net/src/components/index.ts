import * as v from 'valibot'

export const AddressPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        country: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2)),
          v.description('ISO 3166-1 alpha-2 country code, for example DE'),
          v.metadata({ examples: ['US'] }),
        ),
        locality: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description('The locality/city. For example, Mountain View.'),
          v.metadata({ examples: ['Mountain View'] }),
        ),
        post_office_box_number: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
          v.description('The post office box number for PO box addresses.'),
          v.metadata({ examples: ['2335232'] }),
        ),
        postal_code: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(24)),
          v.description('A postal code. For example, 9404'),
          v.metadata({ examples: ['9409'] }),
        ),
        region: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
          v.description('The region. For example, CA'),
          v.metadata({ examples: ['CA'] }),
        ),
        street_address: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description('The street address. For example, 1600 Amphitheatre Pkwy.'),
          v.metadata({ examples: ['1600 Amphitheatre Pkwy.'] }),
        ),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'AddressPartial' }),
)

export type AddressPartial = v.InferOutput<typeof AddressPartialSchema>

export const AddressSchema = v.pipe(
  v.intersect([
    AddressPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['country', 'locality', 'postal_code', 'street_address'].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const BillingInformationPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: AddressSchema,
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description('Name of the organisation receiving invoices.\n'),
          v.metadata({ examples: ['Moonoc Network Services LLS.'] }),
        ),
        vat_number: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(20))),
          v.description('Value-added tax number, required for\neuropean reverse charge system.\n'),
          v.metadata({ examples: ['UK2300000042'] }),
        ),
      }),
    ),
    v.description(
      'Optional information required for issuing invoices.\nOnly accounts with `billing_information` present can be used\nas a `billing_account`.',
    ),
  ),
  v.metadata({ ref: 'BillingInformationPartial' }),
)

export type BillingInformationPartial = v.InferOutput<typeof BillingInformationPartialSchema>

export const BillingInformationSchema = v.pipe(
  v.intersect([
    BillingInformationPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['name', 'address'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'BillingInformation' }),
)

export type BillingInformation = v.InferOutput<typeof BillingInformationSchema>

export const StatusPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attrs: v.object({}),
        message: v.string(),
        severity: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7),
          ),
          v.description(
            'We are using syslog severity levels: 0 = Emergency,\n1 = Alert, 2 = Critical, 3 = Error, 4 = Warning,\n5 = Notice, 6 = Informational, 7 = Debug.\n',
          ),
          v.metadata({ examples: [2] }),
        ),
        tag: v.string(),
        timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    v.description('Status Message'),
  ),
  v.metadata({ ref: 'StatusPartial' }),
)

export type StatusPartial = v.InferOutput<typeof StatusPartialSchema>

export const StatusSchema = v.pipe(
  v.intersect([
    StatusPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['severity', 'tag', 'message', 'attrs', 'timestamp'].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const AccountPartialSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.optional(AddressSchema),
      billing_information: v.optional(BillingInformationSchema),
      discoverable: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      legal_name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
          v.description(
            "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
          ),
          v.metadata({ examples: ['Moon Network Services LLS.'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
          ),
          v.metadata({ examples: ['IX:Account:231'] }),
        ),
      ),
      metro_area_network_presence: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
          ),
          v.metadata({ examples: [['14021', '12939']] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description(
            'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
          ),
          v.metadata({ examples: ['Moonpeer Inc.'] }),
        ),
      ),
      state: v.optional(
        v.picklist([
          'requested',
          'allocated',
          'testing',
          'production',
          'production_change_pending',
          'decommission_requested',
          'decommissioned',
          'archived',
          'error',
          'operator',
          'scheduled',
        ]),
      ),
      status: v.optional(v.array(StatusSchema)),
    }),
    v.description('Account'),
  ),
  v.metadata({ ref: 'AccountPartial' }),
)

export type AccountPartial = v.InferOutput<typeof AccountPartialSchema>

export const AccountSchema = v.pipe(
  v.intersect([
    AccountPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['state', 'name', 'metro_area_network_presence', 'id'].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountRequestPartialSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.optional(AddressSchema),
      billing_information: v.optional(BillingInformationSchema),
      discoverable: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      legal_name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
          v.description(
            "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
          ),
          v.metadata({ examples: ['Moon Network Services LLS.'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
          ),
          v.metadata({ examples: ['IX:Account:231'] }),
        ),
      ),
      metro_area_network_presence: v.pipe(
        v.optional(v.array(v.string()), []),
        v.description(
          'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
        ),
        v.metadata({ examples: [['14021', '12939']] }),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description(
            'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
          ),
          v.metadata({ examples: ['Moonpeer Inc.'] }),
        ),
      ),
    }),
    v.description('Account Request'),
  ),
  v.metadata({ ref: 'AccountRequestPartial' }),
)

export type AccountRequestPartial = v.InferOutput<typeof AccountRequestPartialSchema>

export const AccountRequestSchema = v.pipe(
  v.intersect([
    AccountRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['name', 'address'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'AccountRequest' }),
)

export type AccountRequest = v.InferOutput<typeof AccountRequestSchema>

export const AccountUpdatePartialSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.optional(AddressSchema),
      billing_information: v.optional(BillingInformationSchema),
      discoverable: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      legal_name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
          v.description(
            "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
          ),
          v.metadata({ examples: ['Moon Network Services LLS.'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
          ),
          v.metadata({ examples: ['IX:Account:231'] }),
        ),
      ),
      metro_area_network_presence: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
          ),
          v.metadata({ examples: [['14021', '12939']] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description(
            'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
          ),
          v.metadata({ examples: ['Moonpeer Inc.'] }),
        ),
      ),
    }),
    v.description('Account Update Request'),
  ),
  v.metadata({ ref: 'AccountUpdatePartial' }),
)

export type AccountUpdatePartial = v.InferOutput<typeof AccountUpdatePartialSchema>

export const AccountUpdateSchema = v.pipe(
  v.intersect([
    AccountUpdatePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['name', 'metro_area_network_presence', 'address'].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'AccountUpdate' }),
)

export type AccountUpdate = v.InferOutput<typeof AccountUpdateSchema>

export const AllowMemberJoiningRulePartialSchema = v.pipe(
  v.pipe(
    v.object({
      capacity_max: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
          ),
        ),
      ),
      capacity_min: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description('Require an optional minimum capacity to join\nthe network service.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      id: v.optional(v.string()),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_service: v.optional(v.string()),
      type: v.pipe(v.string(), v.metadata({ examples: ['allow'] })),
    }),
    v.description('A rule for members joining a private vlan'),
  ),
  v.metadata({ ref: 'AllowMemberJoiningRulePartial' }),
)

export type AllowMemberJoiningRulePartial = v.InferOutput<
  typeof AllowMemberJoiningRulePartialSchema
>

export const AllowMemberJoiningRuleSchema = v.pipe(
  v.intersect([
    AllowMemberJoiningRulePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['managing_account', 'consuming_account', 'id', 'network_service', 'type'].every(
          (key) => key in input,
        ),
      ),
    ),
  ]),
  v.metadata({ ref: 'AllowMemberJoiningRule' }),
)

export type AllowMemberJoiningRule = v.InferOutput<typeof AllowMemberJoiningRuleSchema>

export const AllowMemberJoiningRuleRequestPartialSchema = v.pipe(
  v.pipe(
    v.object({
      capacity_max: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
          ),
        ),
      ),
      capacity_min: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description('Require an optional minimum capacity to join\nthe network service.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_service: v.optional(v.string()),
      type: v.pipe(v.string(), v.metadata({ examples: ['allow'] })),
    }),
    v.description('A new vlan member joining rule'),
  ),
  v.metadata({ ref: 'AllowMemberJoiningRuleRequestPartial' }),
)

export type AllowMemberJoiningRuleRequestPartial = v.InferOutput<
  typeof AllowMemberJoiningRuleRequestPartialSchema
>

export const AllowMemberJoiningRuleRequestSchema = v.pipe(
  v.intersect([
    AllowMemberJoiningRuleRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['managing_account', 'consuming_account', 'network_service', 'type'].every(
          (key) => key in input,
        ),
      ),
    ),
  ]),
  v.metadata({ ref: 'AllowMemberJoiningRuleRequest' }),
)

export type AllowMemberJoiningRuleRequest = v.InferOutput<
  typeof AllowMemberJoiningRuleRequestSchema
>

export const AllowMemberJoiningRuleUpdatePartialSchema = v.pipe(
  v.pipe(
    v.object({
      capacity_max: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
          ),
        ),
      ),
      capacity_min: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description('Require an optional minimum capacity to join\nthe network service.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['allow'] })),
    }),
    v.description('A vlan member joining rule update'),
  ),
  v.metadata({ ref: 'AllowMemberJoiningRuleUpdatePartial' }),
)

export type AllowMemberJoiningRuleUpdatePartial = v.InferOutput<
  typeof AllowMemberJoiningRuleUpdatePartialSchema
>

export const AllowMemberJoiningRuleUpdateSchema = v.pipe(
  v.intersect([
    AllowMemberJoiningRuleUpdatePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['managing_account', 'consuming_account', 'type'].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'AllowMemberJoiningRuleUpdate' }),
)

export type AllowMemberJoiningRuleUpdate = v.InferOutput<typeof AllowMemberJoiningRuleUpdateSchema>

export const AuthTokenPartialSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ access_token: v.string(), refresh_token: v.string() })),
    v.description('AuthToken'),
  ),
  v.metadata({ ref: 'AuthTokenPartial' }),
)

export type AuthTokenPartial = v.InferOutput<typeof AuthTokenPartialSchema>

export const AuthTokenSchema = v.pipe(
  v.intersect([
    AuthTokenPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['access_token', 'refresh_token'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'AuthToken' }),
)

export type AuthToken = v.InferOutput<typeof AuthTokenSchema>

export const AuthTokenRequestPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        api_key: v.pipe(v.string(), v.codePoints(16)),
        api_secret: v.pipe(v.string(), v.codePoints(86)),
      }),
    ),
    v.description('AuthTokenRequest'),
  ),
  v.metadata({ ref: 'AuthTokenRequestPartial' }),
)

export type AuthTokenRequestPartial = v.InferOutput<typeof AuthTokenRequestPartialSchema>

export const AuthTokenRequestSchema = v.pipe(
  v.intersect([
    AuthTokenRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['api_key', 'api_secret'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'AuthTokenRequest' }),
)

export type AuthTokenRequest = v.InferOutput<typeof AuthTokenRequestSchema>

export const CancelablePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        charged_until: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
        decommission_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      }),
    ),
    v.description('Service or config can be canceled'),
  ),
  v.metadata({ ref: 'CancelablePartial' }),
)

export type CancelablePartial = v.InferOutput<typeof CancelablePartialSchema>

export const CancelableSchema = v.pipe(
  v.intersect([CancelablePartialSchema, v.object({})]),
  v.metadata({ ref: 'Cancelable' }),
)

export type Cancelable = v.InferOutput<typeof CancelableSchema>

export const CancellationPolicyPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        charged_until: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.',
          ),
        ),
        decommission_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('This field denotes the first possible cancellation\ndate of the service.'),
        ),
      }),
    ),
    v.description('Cancellation Policy'),
  ),
  v.metadata({ ref: 'CancellationPolicyPartial' }),
)

export type CancellationPolicyPartial = v.InferOutput<typeof CancellationPolicyPartialSchema>

export const CancellationPolicySchema = v.pipe(
  v.intersect([
    CancellationPolicyPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['decommission_at', 'charged_until'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'CancellationPolicy' }),
)

export type CancellationPolicy = v.InferOutput<typeof CancellationPolicySchema>

export const CancellationRequestPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        decommission_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'An optional date for scheduling the cancellation\nand service decommissioning.',
          ),
        ),
      }),
    ),
    v.description('Service Cancellation Request'),
  ),
  v.metadata({ ref: 'CancellationRequestPartial' }),
)

export type CancellationRequestPartial = v.InferOutput<typeof CancellationRequestPartialSchema>

export const CancellationRequestSchema = v.pipe(
  v.intersect([CancellationRequestPartialSchema, v.object({})]),
  v.metadata({ ref: 'CancellationRequest' }),
)

export type CancellationRequest = v.InferOutput<typeof CancellationRequestSchema>

export const CloudNetworkProductOfferingPartialSchema = v.pipe(
  v.pipe(
    v.object({
      bandwidth_max: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
          ),
        ),
      ),
      bandwidth_min: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'When configuring access to the network service, at least\nthis `capacity` must be provided.',
          ),
        ),
      ),
      delivery_method: v.optional(
        v.pipe(
          v.picklist(['dedicated', 'shared']),
          v.description('The exchange delivers the service over a `shared` or `dedicated` NNI.'),
        ),
      ),
      display_name: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
      diversity: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The service can be delivered over multiple handovers from\nthe exchange to the `service_provider`.\nThe `diversity` denotes the number of handovers between the\nexchange and the service provider. A value of two signals a\nredundant service.\n\nOnly one network service configuration for each `handover` and\n`cloud_vlan` can be created.',
          ),
        ),
      ),
      downgrade_allowed: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if the service can be migrated to\na lower bandwidth.'),
        ),
      ),
      handover_metro_area: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
          ),
          v.metadata({ examples: ['met:29381993:NYC'] }),
        ),
      ),
      handover_metro_area_network: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
          ),
          v.metadata({ examples: ['191239810'] }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(160)), v.description('Name of the product')),
      ),
      physical_port_speed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
          ),
        ),
      ),
      provider_vlans: v.optional(
        v.pipe(
          v.picklist(['single', 'multi']),
          v.description('The `NetworkService` provides `single` or `multi`ple vlans.'),
        ),
      ),
      resource_type: v.optional(
        v.pipe(
          v.picklist(['connection', 'demarc', 'network_service', 'network_service_config']),
          v.description('The resource type refers to an ix-api resource.\n'),
          v.metadata({ examples: ['network_service'] }),
        ),
      ),
      service_metro_area: v.optional(
        v.pipe(
          v.string(),
          v.description('Id of the `MetroArea`. The service is delivered\nin this metro area.\n'),
          v.metadata({ examples: ['met:213913485:LON'] }),
        ),
      ),
      service_metro_area_network: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
          ),
          v.metadata({ examples: ['9123843'] }),
        ),
      ),
      service_provider: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the provider providing the service.\n'),
          v.metadata({ examples: ['AWS'] }),
        ),
      ),
      service_provider_pop: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(16))),
          v.description(
            'The datacenter description of the partner NNI to the\nservice provider.\n',
          ),
          v.metadata({ examples: ['INX6'] }),
        ),
      ),
      service_provider_region: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The service provider offers the network service for a\nspecific region.\n',
          ),
          v.metadata({ examples: ['eu-central-1'] }),
        ),
      ),
      service_provider_workflow: v.optional(
        v.pipe(
          v.picklist(['exchange_first', 'provider_first']),
          v.description(
            'When the workflow is `provider_first` the subscriber creates\na circuit with the cloud provider and provides a `cloud_key` for filtering\nthe product-offerings.\n\nIf the workflow is `exchange_first` the IX will create\nthe cloud circuit on the provider side.\n',
          ),
          v.metadata({ examples: ['exchange_first'] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['cloud_vc'] })),
      upgrade_allowed: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if the service can be migrated to\na higher bandwidth.'),
        ),
      ),
    }),
    v.description('Cloud Network Product Offering'),
  ),
  v.metadata({ ref: 'CloudNetworkProductOfferingPartial' }),
)

export type CloudNetworkProductOfferingPartial = v.InferOutput<
  typeof CloudNetworkProductOfferingPartialSchema
>

export const CloudNetworkProductOfferingSchema = v.pipe(
  v.intersect([
    CloudNetworkProductOfferingPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'id',
          'name',
          'display_name',
          'provider_vlans',
          'resource_type',
          'handover_metro_area_network',
          'handover_metro_area',
          'service_metro_area_network',
          'service_metro_area',
          'bandwidth_min',
          'bandwidth_max',
          'physical_port_speed',
          'service_provider',
          'downgrade_allowed',
          'upgrade_allowed',
          'service_provider_region',
          'service_provider_pop',
          'service_provider_workflow',
          'delivery_method',
          'diversity',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'CloudNetworkProductOffering' }),
)

export type CloudNetworkProductOffering = v.InferOutput<typeof CloudNetworkProductOfferingSchema>

export const CloudNetworkServicePartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
          ),
        ),
      ),
      charged_until: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      cloud_key: v.optional(v.string()),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      decommission_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      diversity: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Same value as the corresponding `ProductOffering`.\n\nThe service can be delivered over multiple handovers from\nthe exchange to the `service_provider`.\n\nThe `diversity` denotes the number of handovers between the\nexchange and the service provider. A value of two signals a\nredundant service.\n\nOnly one network service configuration for each `handover` and\n`cloud_vlan` can be created.',
          ),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      id: v.optional(v.string()),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      nsc_required_contact_roles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      product_offering: v.optional(v.string()),
      provider_ref: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'For a cloud network service with the exchange first\nworkflow, the `provider_ref` will be a reference\nto a resource of the cloud provider. (E.g. the UUID of\na virtual circuit.)\n\nThe `provider_ref` is managed by the exchange and its\nmeaning may vary between different cloud services.\n',
          ),
          v.metadata({ examples: ['331050d5-76fb-498b-b72a-248520278fbd'] }),
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      state: v.optional(
        v.picklist([
          'requested',
          'allocated',
          'testing',
          'production',
          'production_change_pending',
          'decommission_requested',
          'decommissioned',
          'archived',
          'error',
          'operator',
          'scheduled',
        ]),
      ),
      status: v.optional(v.array(StatusSchema)),
      type: v.pipe(v.string(), v.metadata({ examples: ['cloud_vc'] })),
    }),
    v.description('Cloud Network Service'),
  ),
  v.metadata({ ref: 'CloudNetworkServicePartial' }),
)

export type CloudNetworkServicePartial = v.InferOutput<typeof CloudNetworkServicePartialSchema>

export const CloudNetworkServiceSchema = v.pipe(
  v.intersect([
    CloudNetworkServicePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'state',
          'id',
          'product_offering',
          'managing_account',
          'consuming_account',
          'billing_account',
          'cloud_key',
          'diversity',
          'provider_ref',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'CloudNetworkService' }),
)

export type CloudNetworkService = v.InferOutput<typeof CloudNetworkServiceSchema>

export const VLanConfigDot1QPartialSchema = v.pipe(
  v.pipe(
    v.object({
      vlan: v.optional(
        v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(4094),
          ),
          v.description('A VLAN tag\n'),
          v.metadata({ examples: [23] }),
        ),
      ),
      vlan_ethertype: v.pipe(
        v.optional(v.picklist(['0x8100', '0x88a8', '0x9100']), '0x8100'),
        v.description('The ethertype of the vlan in hexadecimal notation.'),
      ),
      vlan_type: v.pipe(v.string(), v.metadata({ examples: ['dot1q'] })),
    }),
    v.description('A Dot1Q vlan configuration'),
  ),
  v.metadata({ ref: 'VLanConfigDot1QPartial' }),
)

export type VLanConfigDot1QPartial = v.InferOutput<typeof VLanConfigDot1QPartialSchema>

export const VLanConfigDot1QSchema = v.pipe(
  v.intersect([
    VLanConfigDot1QPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['vlan', 'vlan_type'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'VLanConfigDot1Q' }),
)

export type VLanConfigDot1Q = v.InferOutput<typeof VLanConfigDot1QSchema>

export const VLanConfigQinQPartialSchema = v.pipe(
  v.pipe(
    v.object({
      inner_vlan: v.optional(
        v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(4094),
          ),
          v.description('The inner VLAN id.\n'),
          v.metadata({ examples: [200] }),
        ),
      ),
      outer_vlan: v.optional(
        v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(4094),
          ),
          v.description('The outer VLAN id.\n'),
          v.metadata({ examples: [200] }),
        ),
      ),
      outer_vlan_ethertype: v.pipe(
        v.optional(v.picklist(['0x8100', '0x88a8', '0x9100']), '0x8100'),
        v.description('The ethertype of the outer tag in hexadecimal notation.'),
      ),
      vlan_type: v.pipe(v.string(), v.metadata({ examples: ['dot1q'] })),
    }),
    v.description('A QinQ vlan configuration'),
  ),
  v.metadata({ ref: 'VLanConfigQinQPartial' }),
)

export type VLanConfigQinQPartial = v.InferOutput<typeof VLanConfigQinQPartialSchema>

export const VLanConfigQinQSchema = v.pipe(
  v.intersect([
    VLanConfigQinQPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['outer_vlan', 'inner_vlan', 'vlan_type'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'VLanConfigQinQ' }),
)

export type VLanConfigQinQ = v.InferOutput<typeof VLanConfigQinQSchema>

export const VLanConfigPortPartialSchema = v.pipe(
  v.pipe(
    v.object({ vlan_type: v.pipe(v.string(), v.metadata({ examples: ['port'] })) }),
    v.description('A Port vlan configuration'),
  ),
  v.metadata({ ref: 'VLanConfigPortPartial' }),
)

export type VLanConfigPortPartial = v.InferOutput<typeof VLanConfigPortPartialSchema>

export const VLanConfigPortSchema = v.pipe(
  v.intersect([
    VLanConfigPortPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['vlan_type'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'VLanConfigPort' }),
)

export type VLanConfigPort = v.InferOutput<typeof VLanConfigPortSchema>

export const VlanConfigSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([VLanConfigDot1QSchema, v.object({ vlan_type: v.literal('dot1q') })]),
      v.intersect([VLanConfigQinQSchema, v.object({ vlan_type: v.literal('qinq') })]),
      v.intersect([VLanConfigPortSchema, v.object({ vlan_type: v.literal('port') })]),
    ]),
    v.description(
      'The vlan configuration defines how the service\nis made available on the connection.',
    ),
  ),
  v.metadata({ ref: 'VlanConfig' }),
)

export type VlanConfig = v.InferOutput<typeof VlanConfigSchema>

export const CloudNetworkServiceConfigPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      charged_until: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      cloud_vlan: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(4094),
            ),
          ),
          v.description(
            'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
          ),
        ),
      ),
      connection: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the connection to use for this `NetworkServiceConfig`.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      decommission_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      handover: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_feature_configs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of ids of `NetworkFeatureConfig`s.\n'),
          v.metadata({ examples: [['12356', '43829']], readOnly: true }),
        ),
      ),
      network_service: v.optional(
        v.pipe(v.string(), v.description('The id of the configured network service.')),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      state: v.optional(
        v.picklist([
          'requested',
          'allocated',
          'testing',
          'production',
          'production_change_pending',
          'decommission_requested',
          'decommissioned',
          'archived',
          'error',
          'operator',
          'scheduled',
        ]),
      ),
      status: v.optional(v.array(StatusSchema)),
      type: v.pipe(v.string(), v.metadata({ examples: ['cloud_vc'] })),
      vlan_config: v.optional(VlanConfigSchema),
    }),
    v.description('Cloud Network Service Config'),
  ),
  v.metadata({ ref: 'CloudNetworkServiceConfigPartial' }),
)

export type CloudNetworkServiceConfigPartial = v.InferOutput<
  typeof CloudNetworkServiceConfigPartialSchema
>

export const CloudNetworkServiceConfigSchema = v.pipe(
  v.intersect([
    CloudNetworkServiceConfigPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'state',
          'id',
          'network_service',
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'connection',
          'vlan_config',
          'handover',
          'cloud_vlan',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'CloudNetworkServiceConfig' }),
)

export type CloudNetworkServiceConfig = v.InferOutput<typeof CloudNetworkServiceConfigSchema>

export const CloudNetworkServiceConfigRequestPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      cloud_vlan: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(4094),
            ),
          ),
          v.description(
            'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
          ),
        ),
      ),
      connection: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the connection to use for this `NetworkServiceConfig`.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      handover: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_feature_configs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of ids of `NetworkFeatureConfig`s.\n'),
          v.metadata({ examples: [['12356', '43829']], readOnly: true }),
        ),
      ),
      network_service: v.optional(
        v.pipe(v.string(), v.description('The id of the `NetworkService` to configure.')),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['cloud_vc'] })),
      vlan_config: v.optional(VlanConfigSchema),
    }),
    v.description('Cloud Network Service Config Request'),
  ),
  v.metadata({ ref: 'CloudNetworkServiceConfigRequestPartial' }),
)

export type CloudNetworkServiceConfigRequestPartial = v.InferOutput<
  typeof CloudNetworkServiceConfigRequestPartialSchema
>

export const CloudNetworkServiceConfigRequestSchema = v.pipe(
  v.intersect([
    CloudNetworkServiceConfigRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'network_service',
          'billing_account',
          'role_assignments',
          'connection',
          'vlan_config',
          'handover',
          'cloud_vlan',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'CloudNetworkServiceConfigRequest' }),
)

export type CloudNetworkServiceConfigRequest = v.InferOutput<
  typeof CloudNetworkServiceConfigRequestSchema
>

export const CloudNetworkServiceConfigUpdatePartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      cloud_vlan: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(4094),
            ),
          ),
          v.description(
            'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
          ),
        ),
      ),
      connection: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the connection to use for this `NetworkServiceConfig`.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      handover: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_feature_configs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of ids of `NetworkFeatureConfig`s.\n'),
          v.metadata({ examples: [['12356', '43829']], readOnly: true }),
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['cloud_vc'] })),
      vlan_config: v.optional(VlanConfigSchema),
    }),
    v.description('Cloud Network Service Config Update'),
  ),
  v.metadata({ ref: 'CloudNetworkServiceConfigUpdatePartial' }),
)

export type CloudNetworkServiceConfigUpdatePartial = v.InferOutput<
  typeof CloudNetworkServiceConfigUpdatePartialSchema
>

export const CloudNetworkServiceConfigUpdateSchema = v.pipe(
  v.intersect([
    CloudNetworkServiceConfigUpdatePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'vlan_config',
          'billing_account',
          'role_assignments',
          'connection',
          'handover',
          'cloud_vlan',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'CloudNetworkServiceConfigUpdate' }),
)

export type CloudNetworkServiceConfigUpdate = v.InferOutput<
  typeof CloudNetworkServiceConfigUpdateSchema
>

export const CloudNetworkServiceRequestPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
          ),
        ),
      ),
      cloud_key: v.optional(v.string()),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      product_offering: v.optional(v.string()),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['cloud_vc'] })),
    }),
    v.description('Cloud Network Service Request'),
  ),
  v.metadata({ ref: 'CloudNetworkServiceRequestPartial' }),
)

export type CloudNetworkServiceRequestPartial = v.InferOutput<
  typeof CloudNetworkServiceRequestPartialSchema
>

export const CloudNetworkServiceRequestSchema = v.pipe(
  v.intersect([
    CloudNetworkServiceRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'product_offering',
          'managing_account',
          'consuming_account',
          'billing_account',
          'cloud_key',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'CloudNetworkServiceRequest' }),
)

export type CloudNetworkServiceRequest = v.InferOutput<typeof CloudNetworkServiceRequestSchema>

export const ConnectionPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      lacp_timeout: v.optional(
        v.pipe(
          v.nullable(v.picklist(['slow', 'fast'])),
          v.description(
            'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
          ),
          v.metadata({ examples: ['slow'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      mode: v.optional(
        v.pipe(
          v.picklist(['lag_lacp', 'lag_static', 'flex_ethernet', 'standalone']),
          v.description(
            'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
          ),
          v.metadata({ examples: ['lag_lacp'] }),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      outer_vlan_ethertypes: v.optional(
        v.pipe(
          v.array(v.optional(v.picklist(['0x8100', '0x88a8', '0x9100']), '0x8100')),
          v.description('The ethertype of the outer tag in hexadecimal notation.\n'),
          v.metadata({ examples: [['0x8100']] }),
        ),
      ),
      ports: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'References to the port belonging to this connection. Typically\nall ports within one connection are distributed over the same\ndevice.\n',
          ),
          v.metadata({ examples: [['ID23', '42', '5']] }),
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      speed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('Shows the total bandwidth of the connection in Mbit/s.\n'),
          v.metadata({ examples: [20000] }),
        ),
      ),
      state: v.optional(
        v.picklist([
          'requested',
          'allocated',
          'testing',
          'production',
          'production_change_pending',
          'decommission_requested',
          'decommissioned',
          'archived',
          'error',
          'operator',
          'scheduled',
        ]),
      ),
      status: v.optional(v.array(StatusSchema)),
      vlan_types: v.optional(
        v.pipe(
          v.array(v.picklist(['port', 'dot1q', 'qinq'])),
          v.description('A list of vlan config types you can configure using\nthis connection.'),
        ),
      ),
    }),
    v.description('Connection'),
  ),
  v.metadata({ ref: 'ConnectionPartial' }),
)

export type ConnectionPartial = v.InferOutput<typeof ConnectionPartialSchema>

export const ConnectionSchema = v.pipe(
  v.intersect([
    ConnectionPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'state',
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'mode',
          'id',
          'name',
          'vlan_types',
          'outer_vlan_ethertypes',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'Connection' }),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const ConnectionRequestPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      lacp_timeout: v.optional(
        v.pipe(
          v.nullable(v.picklist(['slow', 'fast'])),
          v.description(
            'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
          ),
          v.metadata({ examples: ['slow'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      mode: v.optional(
        v.pipe(
          v.picklist(['lag_lacp', 'lag_static', 'flex_ethernet', 'standalone']),
          v.description(
            'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
          ),
          v.metadata({ examples: ['lag_lacp'] }),
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      speed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('Shows the total bandwidth of the connection in Mbit/s.\n'),
          v.metadata({ examples: [20000] }),
        ),
      ),
    }),
    v.description('Connection Request'),
  ),
  v.metadata({ ref: 'ConnectionRequestPartial' }),
)

export type ConnectionRequestPartial = v.InferOutput<typeof ConnectionRequestPartialSchema>

export const ConnectionRequestSchema = v.pipe(
  v.intersect([
    ConnectionRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'mode',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'ConnectionRequest' }),
)

export type ConnectionRequest = v.InferOutput<typeof ConnectionRequestSchema>

export const ConnectionUpdatePartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      lacp_timeout: v.optional(
        v.pipe(
          v.nullable(v.picklist(['slow', 'fast'])),
          v.description(
            'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
          ),
          v.metadata({ examples: ['slow'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      mode: v.optional(
        v.pipe(
          v.picklist(['lag_lacp', 'lag_static', 'flex_ethernet', 'standalone']),
          v.description(
            'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
          ),
          v.metadata({ examples: ['lag_lacp'] }),
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      speed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('Shows the total bandwidth of the connection in Mbit/s.\n'),
          v.metadata({ examples: [20000] }),
        ),
      ),
    }),
    v.description('Connection Update'),
  ),
  v.metadata({ ref: 'ConnectionUpdatePartial' }),
)

export type ConnectionUpdatePartial = v.InferOutput<typeof ConnectionUpdatePartialSchema>

export const ConnectionUpdateSchema = v.pipe(
  v.intersect([
    ConnectionUpdatePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'mode',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'ConnectionUpdate' }),
)

export type ConnectionUpdate = v.InferOutput<typeof ConnectionUpdateSchema>

export const ConsumablePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        consuming_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      }),
    ),
    v.description('Consumable'),
  ),
  v.metadata({ ref: 'ConsumablePartial' }),
)

export type ConsumablePartial = v.InferOutput<typeof ConsumablePartialSchema>

export const ConsumableSchema = v.pipe(
  v.intersect([
    ConsumablePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['consuming_account'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'Consumable' }),
)

export type Consumable = v.InferOutput<typeof ConsumableSchema>

export const ContactPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        consuming_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
        email: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
          v.description('The email of the legal company entity.\n'),
          v.metadata({ examples: ['info@moon-peer.net'] }),
        ),
        external_ref: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
        id: v.string(),
        managing_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
        name: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('A name of a person or an organisation'),
          v.metadata({ examples: ['Some A. Name'] }),
        ),
        telephone: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(40))),
          v.description('The telephone number in E.164 Phone Number Formatting'),
          v.metadata({ examples: ['+442071838750'] }),
        ),
      }),
    ),
    v.description('Contact'),
  ),
  v.metadata({ ref: 'ContactPartial' }),
)

export type ContactPartial = v.InferOutput<typeof ContactPartialSchema>

export const ContactSchema = v.pipe(
  v.intersect([
    ContactPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['managing_account', 'consuming_account', 'id'].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'Contact' }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const ContactRequestPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        consuming_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
        email: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
          v.description('The email of the legal company entity.\n'),
          v.metadata({ examples: ['info@moon-peer.net'] }),
        ),
        external_ref: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
        managing_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
        name: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('A name of a person or an organisation'),
          v.metadata({ examples: ['Some A. Name'] }),
        ),
        telephone: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(40))),
          v.description('The telephone number in E.164 Phone Number Formatting'),
          v.metadata({ examples: ['+442071838750'] }),
        ),
      }),
    ),
    v.description('A contact creation request'),
  ),
  v.metadata({ ref: 'ContactRequestPartial' }),
)

export type ContactRequestPartial = v.InferOutput<typeof ContactRequestPartialSchema>

export const ContactRequestSchema = v.pipe(
  v.intersect([
    ContactRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['managing_account', 'consuming_account'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'ContactRequest' }),
)

export type ContactRequest = v.InferOutput<typeof ContactRequestSchema>

export const ContactUpdatePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        consuming_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
        email: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
          v.description('The email of the legal company entity.\n'),
          v.metadata({ examples: ['info@moon-peer.net'] }),
        ),
        external_ref: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
        managing_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
        name: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('A name of a person or an organisation'),
          v.metadata({ examples: ['Some A. Name'] }),
        ),
        telephone: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(40))),
          v.description('The telephone number in E.164 Phone Number Formatting'),
          v.metadata({ examples: ['+442071838750'] }),
        ),
      }),
    ),
    v.description('A contact update'),
  ),
  v.metadata({ ref: 'ContactUpdatePartial' }),
)

export type ContactUpdatePartial = v.InferOutput<typeof ContactUpdatePartialSchema>

export const ContactUpdateSchema = v.pipe(
  v.intersect([
    ContactUpdatePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['managing_account', 'consuming_account'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'ContactUpdate' }),
)

export type ContactUpdate = v.InferOutput<typeof ContactUpdateSchema>

export const ContactablePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        role_assignments: v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      }),
    ),
    v.description('Contactable'),
  ),
  v.metadata({ ref: 'ContactablePartial' }),
)

export type ContactablePartial = v.InferOutput<typeof ContactablePartialSchema>

export const ContactableSchema = v.pipe(
  v.intersect([
    ContactablePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['role_assignments'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'Contactable' }),
)

export type Contactable = v.InferOutput<typeof ContactableSchema>

export const DenyMemberJoiningRulePartialSchema = v.pipe(
  v.pipe(
    v.object({
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      id: v.optional(v.string()),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_service: v.optional(v.string()),
      type: v.pipe(v.string(), v.metadata({ examples: ['deny'] })),
    }),
    v.description('A rule for members joining a private vlan'),
  ),
  v.metadata({ ref: 'DenyMemberJoiningRulePartial' }),
)

export type DenyMemberJoiningRulePartial = v.InferOutput<typeof DenyMemberJoiningRulePartialSchema>

export const DenyMemberJoiningRuleSchema = v.pipe(
  v.intersect([
    DenyMemberJoiningRulePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['managing_account', 'consuming_account', 'id', 'network_service', 'type'].every(
          (key) => key in input,
        ),
      ),
    ),
  ]),
  v.metadata({ ref: 'DenyMemberJoiningRule' }),
)

export type DenyMemberJoiningRule = v.InferOutput<typeof DenyMemberJoiningRuleSchema>

export const DenyMemberJoiningRuleRequestPartialSchema = v.pipe(
  v.pipe(
    v.object({
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_service: v.optional(v.string()),
      type: v.pipe(v.string(), v.metadata({ examples: ['deny'] })),
    }),
    v.description('A new vlan member joining rule'),
  ),
  v.metadata({ ref: 'DenyMemberJoiningRuleRequestPartial' }),
)

export type DenyMemberJoiningRuleRequestPartial = v.InferOutput<
  typeof DenyMemberJoiningRuleRequestPartialSchema
>

export const DenyMemberJoiningRuleRequestSchema = v.pipe(
  v.intersect([
    DenyMemberJoiningRuleRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['managing_account', 'consuming_account', 'network_service', 'type'].every(
          (key) => key in input,
        ),
      ),
    ),
  ]),
  v.metadata({ ref: 'DenyMemberJoiningRuleRequest' }),
)

export type DenyMemberJoiningRuleRequest = v.InferOutput<typeof DenyMemberJoiningRuleRequestSchema>

export const DenyMemberJoiningRuleUpdatePartialSchema = v.pipe(
  v.pipe(
    v.object({
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['deny'] })),
    }),
    v.description('A vlan member joining rule update'),
  ),
  v.metadata({ ref: 'DenyMemberJoiningRuleUpdatePartial' }),
)

export type DenyMemberJoiningRuleUpdatePartial = v.InferOutput<
  typeof DenyMemberJoiningRuleUpdatePartialSchema
>

export const DenyMemberJoiningRuleUpdateSchema = v.pipe(
  v.intersect([
    DenyMemberJoiningRuleUpdatePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['managing_account', 'consuming_account', 'type'].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'DenyMemberJoiningRuleUpdate' }),
)

export type DenyMemberJoiningRuleUpdate = v.InferOutput<typeof DenyMemberJoiningRuleUpdateSchema>

export const DeviceCapabilityPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        availability: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          v.description('Count of available ports on device\n'),
          v.metadata({ examples: [23], readOnly: true }),
        ),
        max_lag: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(32767),
          ),
          v.description('Maximum count of ports which can be bundled to a max_lag'),
          v.metadata({ examples: [8], readOnly: true }),
        ),
        media_type: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(20)),
          v.description('The media type of the port (e.g. 1000BASE-LX, 10GBASE-LR, ...)\n'),
          v.metadata({ examples: ['1000BASE-LX'], readOnly: true }),
        ),
        speed: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Speed of port in Mbit/s\n'),
          v.metadata({ examples: [1000], readOnly: true }),
        ),
      }),
    ),
    v.description('Device Capability'),
  ),
  v.metadata({ ref: 'DeviceCapabilityPartial' }),
)

export type DeviceCapabilityPartial = v.InferOutput<typeof DeviceCapabilityPartialSchema>

export const DeviceCapabilitySchema = v.pipe(
  v.intersect([DeviceCapabilityPartialSchema, v.object({})]),
  v.metadata({ ref: 'DeviceCapability' }),
)

export type DeviceCapability = v.InferOutput<typeof DeviceCapabilitySchema>

export const DevicePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        capabilities: v.array(DeviceCapabilitySchema),
        facility: v.pipe(
          v.string(),
          v.description('Identifier of the facility where the device\nis physically based.'),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(v.string(), v.maxCodePoints(80)),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(180)),
          v.description('Name of the device\n'),
          v.metadata({ examples: ['edge2.moon.space-ix.net'] }),
        ),
        pop: v.pipe(v.string(), v.description('The `PointOfPresence` the device is in.')),
      }),
    ),
    v.description('Device'),
  ),
  v.metadata({ ref: 'DevicePartial' }),
)

export type DevicePartial = v.InferOutput<typeof DevicePartialSchema>

export const DeviceSchema = v.pipe(
  v.intersect([
    DevicePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['name', 'pop', 'id'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'Device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const DeviceConnectionPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        capacity_max: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
        connected_device: v.string(),
        device: v.string(),
        id: v.pipe(v.string(), v.maxCodePoints(80)),
      }),
    ),
    v.description('Device Connection'),
  ),
  v.metadata({ ref: 'DeviceConnectionPartial' }),
)

export type DeviceConnectionPartial = v.InferOutput<typeof DeviceConnectionPartialSchema>

export const DeviceConnectionSchema = v.pipe(
  v.intersect([
    DeviceConnectionPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['capacity_max', 'device', 'connected_device', 'id'].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'DeviceConnection' }),
)

export type DeviceConnection = v.InferOutput<typeof DeviceConnectionSchema>

export const EventPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        account: v.pipe(v.string(), v.metadata({ readOnly: true })),
        payload: v.object({}),
        serial: v.pipe(v.number(), v.integer()),
        timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        type: v.string(),
      }),
    ),
    v.description('Event'),
  ),
  v.metadata({ ref: 'EventPartial' }),
)

export type EventPartial = v.InferOutput<typeof EventPartialSchema>

export const EventSchema = v.pipe(
  v.intersect([
    EventPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['serial', 'type', 'payload', 'timestamp'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const ExchangeLanNetworkProductOfferingPartialSchema = v.pipe(
  v.pipe(
    v.object({
      bandwidth_max: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
          ),
        ),
      ),
      bandwidth_min: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'When configuring access to the network service, at least\nthis `capacity` must be provided.',
          ),
        ),
      ),
      display_name: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
      downgrade_allowed: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if the service can be migrated to\na lower bandwidth.'),
        ),
      ),
      exchange_lan_network_service: v.optional(
        v.pipe(v.string(), v.description('The id of the exchange lan network service.')),
      ),
      handover_metro_area: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
          ),
          v.metadata({ examples: ['met:29381993:NYC'] }),
        ),
      ),
      handover_metro_area_network: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
          ),
          v.metadata({ examples: ['191239810'] }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(160)), v.description('Name of the product')),
      ),
      physical_port_speed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
          ),
        ),
      ),
      provider_vlans: v.optional(
        v.pipe(
          v.picklist(['single', 'multi']),
          v.description('The `NetworkService` provides `single` or `multi`ple vlans.'),
        ),
      ),
      resource_type: v.optional(
        v.pipe(
          v.picklist(['connection', 'demarc', 'network_service', 'network_service_config']),
          v.description('The resource type refers to an ix-api resource.\n'),
          v.metadata({ examples: ['network_service'] }),
        ),
      ),
      service_metro_area: v.optional(
        v.pipe(
          v.string(),
          v.description('Id of the `MetroArea`. The service is delivered\nin this metro area.\n'),
          v.metadata({ examples: ['met:213913485:LON'] }),
        ),
      ),
      service_metro_area_network: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
          ),
          v.metadata({ examples: ['9123843'] }),
        ),
      ),
      service_provider: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the provider providing the service.\n'),
          v.metadata({ examples: ['AWS'] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['exchange_lan'] })),
      upgrade_allowed: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if the service can be migrated to\na higher bandwidth.'),
        ),
      ),
    }),
    v.description('Exchange Lan Network Product Offering'),
  ),
  v.metadata({ ref: 'ExchangeLanNetworkProductOfferingPartial' }),
)

export type ExchangeLanNetworkProductOfferingPartial = v.InferOutput<
  typeof ExchangeLanNetworkProductOfferingPartialSchema
>

export const ExchangeLanNetworkProductOfferingSchema = v.pipe(
  v.intersect([
    ExchangeLanNetworkProductOfferingPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'id',
          'name',
          'display_name',
          'provider_vlans',
          'resource_type',
          'handover_metro_area_network',
          'handover_metro_area',
          'service_metro_area_network',
          'service_metro_area',
          'bandwidth_min',
          'bandwidth_max',
          'physical_port_speed',
          'service_provider',
          'downgrade_allowed',
          'upgrade_allowed',
          'exchange_lan_network_service',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'ExchangeLanNetworkProductOffering' }),
)

export type ExchangeLanNetworkProductOffering = v.InferOutput<
  typeof ExchangeLanNetworkProductOfferingSchema
>

export const ExchangeLanNetworkServicePartialSchema = v.pipe(
  v.pipe(
    v.object({
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      id: v.optional(v.string()),
      ixfdb_ixid: v.optional(
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('id of ixfdb')),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      metro_area_network: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroAreaNetwork` where\nthe exchange lan network service is directly provided.\n\nSame as `service_metro_area_network` on the related\n`ProductOffering`.\n',
          ),
          v.metadata({ examples: ['man:293225:LON2'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description('Exchange-dependent service name, will be shown on the invoice.'),
        ),
      ),
      network_features: v.optional(v.array(v.string())),
      nsc_required_contact_roles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      peeringdb_ixid: v.optional(
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('PeeringDB ixid')),
      ),
      product_offering: v.optional(v.pipe(v.string(), v.description('*deprecation notice*'))),
      state: v.optional(
        v.picklist([
          'requested',
          'allocated',
          'testing',
          'production',
          'production_change_pending',
          'decommission_requested',
          'decommissioned',
          'archived',
          'error',
          'operator',
          'scheduled',
        ]),
      ),
      status: v.optional(v.array(StatusSchema)),
      subnet_v4: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'IPv4 subnet in [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\nCIDR notation.\n',
          ),
          v.metadata({ examples: ['23.142.52.0/21'] }),
        ),
      ),
      subnet_v6: v.optional(
        v.pipe(
          v.string(),
          v.description('IPv6 subnet in hexadecimal colon separated CIDR notation.\n'),
          v.metadata({ examples: ['2001:23:42::/48'] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['exchange_lan'] })),
    }),
    v.description('Exchange Lan Network Service'),
  ),
  v.metadata({ ref: 'ExchangeLanNetworkServicePartial' }),
)

export type ExchangeLanNetworkServicePartial = v.InferOutput<
  typeof ExchangeLanNetworkServicePartialSchema
>

export const ExchangeLanNetworkServiceSchema = v.pipe(
  v.intersect([
    ExchangeLanNetworkServicePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'state',
          'id',
          'managing_account',
          'consuming_account',
          'name',
          'metro_area_network',
          'network_features',
          'subnet_v4',
          'subnet_v6',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'ExchangeLanNetworkService' }),
)

export type ExchangeLanNetworkService = v.InferOutput<typeof ExchangeLanNetworkServiceSchema>

export const ExchangeLanNetworkServiceConfigPartialSchema = v.pipe(
  v.pipe(
    v.object({
      asns: v.optional(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(4294967295n),
          ),
        ),
      ),
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
          ),
        ),
      ),
      charged_until: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      connection: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the connection to use for this `NetworkServiceConfig`.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      decommission_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      ips: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      listed: v.optional(
        v.pipe(v.boolean(), v.description('The customer wants to be featured on the member list')),
      ),
      macs: v.optional(v.pipe(v.array(v.string()), v.description('A list of mac-address IDs.'))),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_feature_configs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of ids of `NetworkFeatureConfig`s.\n'),
          v.metadata({ examples: [['12356', '43829']], readOnly: true }),
        ),
      ),
      network_service: v.optional(
        v.pipe(v.string(), v.description('The id of the configured network service.')),
      ),
      product_offering: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The product offering must match the type `exchange_lan`\nand must refer to the related network service through\nthe `exchange_lan_network_service` property.',
          ),
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      state: v.optional(
        v.picklist([
          'requested',
          'allocated',
          'testing',
          'production',
          'production_change_pending',
          'decommission_requested',
          'decommissioned',
          'archived',
          'error',
          'operator',
          'scheduled',
        ]),
      ),
      status: v.optional(v.array(StatusSchema)),
      type: v.pipe(v.string(), v.metadata({ examples: ['exchange_lan'] })),
      vlan_config: v.optional(VlanConfigSchema),
    }),
    v.description('Exchange Lan Network Service Config'),
  ),
  v.metadata({ ref: 'ExchangeLanNetworkServiceConfigPartial' }),
)

export type ExchangeLanNetworkServiceConfigPartial = v.InferOutput<
  typeof ExchangeLanNetworkServiceConfigPartialSchema
>

export const ExchangeLanNetworkServiceConfigSchema = v.pipe(
  v.intersect([
    ExchangeLanNetworkServiceConfigPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'state',
          'id',
          'network_service',
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'connection',
          'vlan_config',
          'asns',
          'listed',
          'product_offering',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'ExchangeLanNetworkServiceConfig' }),
)

export type ExchangeLanNetworkServiceConfig = v.InferOutput<
  typeof ExchangeLanNetworkServiceConfigSchema
>

export const ExchangeLanNetworkServiceConfigRequestPartialSchema = v.pipe(
  v.pipe(
    v.object({
      asns: v.optional(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(4294967295n),
          ),
        ),
      ),
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
          ),
        ),
      ),
      connection: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the connection to use for this `NetworkServiceConfig`.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      ips: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      listed: v.optional(
        v.pipe(v.boolean(), v.description('The customer wants to be featured on the member list')),
      ),
      macs: v.optional(v.pipe(v.array(v.string()), v.description('A list of mac-address IDs.'))),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_feature_configs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of ids of `NetworkFeatureConfig`s.\n'),
          v.metadata({ examples: [['12356', '43829']], readOnly: true }),
        ),
      ),
      network_service: v.optional(
        v.pipe(v.string(), v.description('The id of the `NetworkService` to configure.')),
      ),
      product_offering: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The product offering must match the type `exchange_lan`\nand must refer to the related network service through\nthe `exchange_lan_network_service` property.',
          ),
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['exchange_lan'] })),
      vlan_config: v.optional(VlanConfigSchema),
    }),
    v.description('Exchange Lan Network Service Config Request'),
  ),
  v.metadata({ ref: 'ExchangeLanNetworkServiceConfigRequestPartial' }),
)

export type ExchangeLanNetworkServiceConfigRequestPartial = v.InferOutput<
  typeof ExchangeLanNetworkServiceConfigRequestPartialSchema
>

export const ExchangeLanNetworkServiceConfigRequestSchema = v.pipe(
  v.intersect([
    ExchangeLanNetworkServiceConfigRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'network_service',
          'billing_account',
          'role_assignments',
          'connection',
          'vlan_config',
          'asns',
          'listed',
          'product_offering',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'ExchangeLanNetworkServiceConfigRequest' }),
)

export type ExchangeLanNetworkServiceConfigRequest = v.InferOutput<
  typeof ExchangeLanNetworkServiceConfigRequestSchema
>

export const ExchangeLanNetworkServiceConfigUpdatePartialSchema = v.pipe(
  v.pipe(
    v.object({
      asns: v.optional(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(4294967295n),
          ),
        ),
      ),
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
          ),
        ),
      ),
      connection: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the connection to use for this `NetworkServiceConfig`.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      ips: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      listed: v.optional(
        v.pipe(v.boolean(), v.description('The customer wants to be featured on the member list')),
      ),
      macs: v.optional(v.pipe(v.array(v.string()), v.description('A list of mac-address IDs.'))),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_feature_configs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of ids of `NetworkFeatureConfig`s.\n'),
          v.metadata({ examples: [['12356', '43829']], readOnly: true }),
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['exchange_lan'] })),
      vlan_config: v.optional(VlanConfigSchema),
    }),
    v.description('Exchange Lan Network Service Config Update'),
  ),
  v.metadata({ ref: 'ExchangeLanNetworkServiceConfigUpdatePartial' }),
)

export type ExchangeLanNetworkServiceConfigUpdatePartial = v.InferOutput<
  typeof ExchangeLanNetworkServiceConfigUpdatePartialSchema
>

export const ExchangeLanNetworkServiceConfigUpdateSchema = v.pipe(
  v.intersect([
    ExchangeLanNetworkServiceConfigUpdatePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'vlan_config',
          'billing_account',
          'role_assignments',
          'connection',
          'asns',
          'listed',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'ExchangeLanNetworkServiceConfigUpdate' }),
)

export type ExchangeLanNetworkServiceConfigUpdate = v.InferOutput<
  typeof ExchangeLanNetworkServiceConfigUpdateSchema
>

export const ExternalReferencePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        external_ref: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      }),
    ),
    v.description('External Reference'),
  ),
  v.metadata({ ref: 'ExternalReferencePartial' }),
)

export type ExternalReferencePartial = v.InferOutput<typeof ExternalReferencePartialSchema>

export const ExternalReferenceSchema = v.pipe(
  v.intersect([ExternalReferencePartialSchema, v.object({})]),
  v.metadata({ ref: 'ExternalReference' }),
)

export type ExternalReference = v.InferOutput<typeof ExternalReferenceSchema>

export const FacilityPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address_country: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2)),
          v.description('ISO 3166-1 alpha-2 country code, for example DE\n'),
          v.metadata({ examples: ['US'] }),
        ),
        address_locality: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description('The locality/city. For example, Mountain View.'),
          v.metadata({ examples: ['Mountain View'] }),
        ),
        address_region: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description('The region. For example, CA'),
          v.metadata({ examples: ['CA'] }),
        ),
        id: v.pipe(v.string(), v.maxCodePoints(80)),
        metro_area: v.pipe(
          v.string(),
          v.description('Id of the `MetroArea` the DC is located in.\n'),
          v.metadata({ examples: ['met:93214980:BER'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description('Name of the Datacenter as called by the operator\n'),
          v.metadata({ examples: ['Crater DC Moon 1'] }),
        ),
        organisation_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description('Name of Datacenter operator\n'),
          v.metadata({ examples: ['Moon Datacenters'] }),
        ),
        peeringdb_facility_id: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(2147483647),
            ),
          ),
          v.description(
            '[PeeringDB](https://www.peeringdb.com) facitlity ID,\ncan be extracted from the url https://www.peeringdb.com/fac/$id\n',
          ),
          v.metadata({ examples: [103] }),
        ),
        pops: v.pipe(v.array(v.string()), v.description('List of pops in the `Facility`.')),
        postal_code: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(18)),
          v.description('A postal code. For example, 9404'),
          v.metadata({ examples: ['9409'] }),
        ),
        street_address: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description('The street address. For example, 1600 Amphitheatre Pkwy.'),
          v.metadata({ examples: ['1600 Amphitheatre Pkwy.'] }),
        ),
      }),
    ),
    v.description('Facility'),
  ),
  v.metadata({ ref: 'FacilityPartial' }),
)

export type FacilityPartial = v.InferOutput<typeof FacilityPartialSchema>

export const FacilitySchema = v.pipe(
  v.intersect([
    FacilityPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'name',
          'metro_area',
          'address_country',
          'address_locality',
          'address_region',
          'postal_code',
          'street_address',
          'organisation_name',
          'pops',
          'id',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'Facility' }),
)

export type Facility = v.InferOutput<typeof FacilitySchema>

export const HealthResponsePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        checks: v.pipe(
          v.record(v.string(), v.record(v.string(), v.string())),
          v.description(
            'The "checks" object MAY have a number of unique keys,\none for each logical downstream dependency or sub-component.\n\nSince each sub-component may be backed by several nodes\nwith varying health statuses, these keys point to arrays\nof objects. In case of a single-node sub-component\n(or if presence of nodes is not relevant), a single-element\narray SHOULD be used as the value, for consistency.\n\nPlease see\nhttps://tools.ietf.org/id/draft-inadarei-api-health-check-04.html#the-checks-object\nfor details.',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('A human-friendly description of the service.'),
        ),
        links: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Is an object containing link relations and URIs [RFC3986]\nfor external links that MAY contain more information about\nthe health of the endpoint.',
          ),
        ),
        notes: v.pipe(
          v.array(v.string()),
          v.description('Array of notes relevant to current state of health.'),
        ),
        output: v.pipe(
          v.string(),
          v.description('Raw error output, in case of "fail" or "warn" states.'),
        ),
        releaseId: v.pipe(
          v.string(),
          v.description('Release version of the api implementation.\n'),
          v.metadata({ examples: ['1.23.0'] }),
        ),
        serviceId: v.pipe(
          v.string(),
          v.description('A unique identifier of the service, in the application scope.'),
        ),
        status: v.pipe(
          v.picklist(['pass', 'fail', 'warn']),
          v.description('status indicates whether the service status is\nacceptable or not.'),
        ),
        version: v.pipe(
          v.string(),
          v.description('Public version of the service.\n'),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Health Status Response'),
  ),
  v.metadata({ ref: 'HealthResponsePartial' }),
)

export type HealthResponsePartial = v.InferOutput<typeof HealthResponsePartialSchema>

export const HealthResponseSchema = v.pipe(
  v.intersect([
    HealthResponsePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['status'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'HealthResponse' }),
)

export type HealthResponse = v.InferOutput<typeof HealthResponseSchema>

export const IXPSpecificFeatureFlagPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description('The description of the feature flag.\n'),
          v.metadata({ examples: ['RPKI reject invalid filtering is available'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(20)),
          v.description('The name of the feature flag.\n'),
          v.metadata({ examples: ['RPKI'] }),
        ),
      }),
    ),
    v.description('IXP-Specific Feature Flag'),
  ),
  v.metadata({ ref: 'IXPSpecificFeatureFlagPartial' }),
)

export type IXPSpecificFeatureFlagPartial = v.InferOutput<
  typeof IXPSpecificFeatureFlagPartialSchema
>

export const IXPSpecificFeatureFlagSchema = v.pipe(
  v.intersect([
    IXPSpecificFeatureFlagPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['name', 'description'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'IXPSpecificFeatureFlag' }),
)

export type IXPSpecificFeatureFlag = v.InferOutput<typeof IXPSpecificFeatureFlagSchema>

export const ImplementationResponsePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        schema_version: v.pipe(
          v.string(),
          v.description('Version of the implemented IX-API schema.\n'),
          v.metadata({ examples: ['2.0.0'] }),
        ),
        service_version: v.pipe(
          v.string(),
          v.description('Version of the API service.\n'),
          v.metadata({ examples: ['1.23.0'] }),
        ),
        supported_network_feature_config_types: v.pipe(
          v.array(v.string()),
          v.description('Array of supported network feature config types.\n'),
          v.metadata({ examples: [['route_server']] }),
        ),
        supported_network_feature_types: v.pipe(
          v.array(v.string()),
          v.description('Array of supported network feature types.\n'),
          v.metadata({ examples: [['route_server']] }),
        ),
        supported_network_service_config_types: v.pipe(
          v.array(v.string()),
          v.description('Array of supported network service config types.\n'),
          v.metadata({ examples: [['exchange_lan', 'p2p_vc', 'cloud_vc']] }),
        ),
        supported_network_service_types: v.pipe(
          v.array(v.string()),
          v.description('Array of network service types, supported by the IX.\n'),
          v.metadata({ examples: [['exchange_lan', 'p2p_vc', 'cloud_vc']] }),
        ),
        supported_operations: v.pipe(
          v.array(v.string()),
          v.description('Array of implemented operations of the ix-api schema.\n'),
          v.metadata({
            examples: [['connections_list', 'connections_read', 'network_service_configs_create']],
          }),
        ),
      }),
    ),
    v.description('API Implementation'),
  ),
  v.metadata({ ref: 'ImplementationResponsePartial' }),
)

export type ImplementationResponsePartial = v.InferOutput<
  typeof ImplementationResponsePartialSchema
>

export const ImplementationResponseSchema = v.pipe(
  v.intersect([
    ImplementationResponsePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'schema_version',
          'supported_network_service_types',
          'supported_network_service_config_types',
          'supported_network_feature_types',
          'supported_network_feature_config_types',
          'supported_operations',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'ImplementationResponse' }),
)

export type ImplementationResponse = v.InferOutput<typeof ImplementationResponseSchema>

export const InvoiceablePartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
    }),
    v.description('Invoiceable'),
  ),
  v.metadata({ ref: 'InvoiceablePartial' }),
)

export type InvoiceablePartial = v.InferOutput<typeof InvoiceablePartialSchema>

export const InvoiceableSchema = v.pipe(
  v.intersect([
    InvoiceablePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['billing_account'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'Invoiceable' }),
)

export type Invoiceable = v.InferOutput<typeof InvoiceableSchema>

export const IpAddressPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(
          v.string(),
          v.description(
            'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
          ),
          v.metadata({ examples: ['23.142.52.0'] }),
        ),
        consuming_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
        external_ref: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
        fqdn: v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
        id: v.pipe(v.string(), v.maxCodePoints(80)),
        managing_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
        prefix_length: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(128),
          ),
          v.description('The CIDR ip prefix length\n'),
          v.metadata({ examples: [23] }),
        ),
        valid_not_after: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        valid_not_before: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        version: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The version of the internet protocol.\n'),
          v.metadata({ examples: [4] }),
        ),
      }),
    ),
    v.description('IP-Address'),
  ),
  v.metadata({ ref: 'IpAddressPartial' }),
)

export type IpAddressPartial = v.InferOutput<typeof IpAddressPartialSchema>

export const IpAddressSchema = v.pipe(
  v.intersect([
    IpAddressPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'version',
          'address',
          'prefix_length',
          'id',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'IpAddress' }),
)

export type IpAddress = v.InferOutput<typeof IpAddressSchema>

export const IpAddressRequestPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(
          v.string(),
          v.description(
            'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
          ),
          v.metadata({ examples: ['23.142.52.0'] }),
        ),
        consuming_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
        external_ref: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
        fqdn: v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
        managing_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
        prefix_length: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(128),
          ),
          v.description('The CIDR ip prefix length\n'),
          v.metadata({ examples: [23] }),
        ),
        valid_not_after: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        valid_not_before: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        version: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The version of the internet protocol.\n'),
          v.metadata({ examples: [4] }),
        ),
      }),
    ),
    v.description('IP-Address / Prefix allocation Request'),
  ),
  v.metadata({ ref: 'IpAddressRequestPartial' }),
)

export type IpAddressRequestPartial = v.InferOutput<typeof IpAddressRequestPartialSchema>

export const IpAddressRequestSchema = v.pipe(
  v.intersect([
    IpAddressRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['managing_account', 'consuming_account', 'version', 'address', 'prefix_length'].every(
          (key) => key in input,
        ),
      ),
    ),
  ]),
  v.metadata({ ref: 'IpAddressRequest' }),
)

export type IpAddressRequest = v.InferOutput<typeof IpAddressRequestSchema>

export const IpAddressUpdatePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(
          v.string(),
          v.description(
            'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
          ),
          v.metadata({ examples: ['23.142.52.0'] }),
        ),
        consuming_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
        external_ref: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
        fqdn: v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
        managing_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
        prefix_length: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(128),
          ),
          v.description('The CIDR ip prefix length\n'),
          v.metadata({ examples: [23] }),
        ),
        valid_not_after: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        valid_not_before: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        version: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The version of the internet protocol.\n'),
          v.metadata({ examples: [4] }),
        ),
      }),
    ),
    v.description('IP-Address Update'),
  ),
  v.metadata({ ref: 'IpAddressUpdatePartial' }),
)

export type IpAddressUpdatePartial = v.InferOutput<typeof IpAddressUpdatePartialSchema>

export const IpAddressUpdateSchema = v.pipe(
  v.intersect([
    IpAddressUpdatePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['managing_account', 'consuming_account', 'version', 'address', 'prefix_length'].every(
          (key) => key in input,
        ),
      ),
    ),
  ]),
  v.metadata({ ref: 'IpAddressUpdate' }),
)

export type IpAddressUpdate = v.InferOutput<typeof IpAddressUpdateSchema>

export const MP2MPNetworkProductOfferingPartialSchema = v.pipe(
  v.pipe(
    v.object({
      bandwidth_max: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
          ),
        ),
      ),
      bandwidth_min: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'When configuring access to the network service, at least\nthis `capacity` must be provided.',
          ),
        ),
      ),
      display_name: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
      downgrade_allowed: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if the service can be migrated to\na lower bandwidth.'),
        ),
      ),
      handover_metro_area: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
          ),
          v.metadata({ examples: ['met:29381993:NYC'] }),
        ),
      ),
      handover_metro_area_network: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
          ),
          v.metadata({ examples: ['191239810'] }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(160)), v.description('Name of the product')),
      ),
      physical_port_speed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
          ),
        ),
      ),
      provider_vlans: v.optional(
        v.pipe(
          v.picklist(['single', 'multi']),
          v.description('The `NetworkService` provides `single` or `multi`ple vlans.'),
        ),
      ),
      resource_type: v.optional(
        v.pipe(
          v.picklist(['connection', 'demarc', 'network_service', 'network_service_config']),
          v.description('The resource type refers to an ix-api resource.\n'),
          v.metadata({ examples: ['network_service'] }),
        ),
      ),
      service_metro_area: v.optional(
        v.pipe(
          v.string(),
          v.description('Id of the `MetroArea`. The service is delivered\nin this metro area.\n'),
          v.metadata({ examples: ['met:213913485:LON'] }),
        ),
      ),
      service_metro_area_network: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
          ),
          v.metadata({ examples: ['9123843'] }),
        ),
      ),
      service_provider: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the provider providing the service.\n'),
          v.metadata({ examples: ['AWS'] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['mp2mp_vc'] })),
      upgrade_allowed: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if the service can be migrated to\na higher bandwidth.'),
        ),
      ),
    }),
    v.description('MP2MP Network Product Offering'),
  ),
  v.metadata({ ref: 'MP2MPNetworkProductOfferingPartial' }),
)

export type MP2MPNetworkProductOfferingPartial = v.InferOutput<
  typeof MP2MPNetworkProductOfferingPartialSchema
>

export const MP2MPNetworkProductOfferingSchema = v.pipe(
  v.intersect([
    MP2MPNetworkProductOfferingPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'id',
          'name',
          'display_name',
          'provider_vlans',
          'resource_type',
          'handover_metro_area_network',
          'handover_metro_area',
          'service_metro_area_network',
          'service_metro_area',
          'bandwidth_min',
          'bandwidth_max',
          'physical_port_speed',
          'service_provider',
          'downgrade_allowed',
          'upgrade_allowed',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'MP2MPNetworkProductOffering' }),
)

export type MP2MPNetworkProductOffering = v.InferOutput<typeof MP2MPNetworkProductOfferingSchema>

export const MP2MPNetworkServicePartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      charged_until: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      decommission_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      id: v.optional(v.string()),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      member_joining_rules: v.optional(v.array(v.string())),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description('Name of the multi-point to multi-point\nvirtual circuit.'),
        ),
      ),
      network_features: v.optional(v.array(v.string())),
      nsc_required_contact_roles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      product_offering: v.optional(v.string()),
      public: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'A public mp2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made available.\n\nOther required fields are redacted.',
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      state: v.optional(
        v.picklist([
          'requested',
          'allocated',
          'testing',
          'production',
          'production_change_pending',
          'decommission_requested',
          'decommissioned',
          'archived',
          'error',
          'operator',
          'scheduled',
        ]),
      ),
      status: v.optional(v.array(StatusSchema)),
      type: v.pipe(v.string(), v.metadata({ examples: ['mp2mp_vc'] })),
    }),
    v.description('MP2MP Network Service'),
  ),
  v.metadata({ ref: 'MP2MPNetworkServicePartial' }),
)

export type MP2MPNetworkServicePartial = v.InferOutput<typeof MP2MPNetworkServicePartialSchema>

export const MP2MPNetworkServiceSchema = v.pipe(
  v.intersect([
    MP2MPNetworkServicePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'state',
          'id',
          'product_offering',
          'managing_account',
          'consuming_account',
          'billing_account',
          'name',
          'member_joining_rules',
          'network_features',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'MP2MPNetworkService' }),
)

export type MP2MPNetworkService = v.InferOutput<typeof MP2MPNetworkServiceSchema>

export const MP2MPNetworkServiceConfigPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
          ),
        ),
      ),
      charged_until: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      connection: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the connection to use for this `NetworkServiceConfig`.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      decommission_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      macs: v.optional(v.array(v.string())),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_feature_configs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of ids of `NetworkFeatureConfig`s.\n'),
          v.metadata({ examples: [['12356', '43829']], readOnly: true }),
        ),
      ),
      network_service: v.optional(
        v.pipe(v.string(), v.description('The id of the configured network service.')),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      state: v.optional(
        v.picklist([
          'requested',
          'allocated',
          'testing',
          'production',
          'production_change_pending',
          'decommission_requested',
          'decommissioned',
          'archived',
          'error',
          'operator',
          'scheduled',
        ]),
      ),
      status: v.optional(v.array(StatusSchema)),
      type: v.pipe(v.string(), v.metadata({ examples: ['mp2mp_vc'] })),
      vlan_config: v.optional(VlanConfigSchema),
    }),
    v.description('MP2MP Network Service Config'),
  ),
  v.metadata({ ref: 'MP2MPNetworkServiceConfigPartial' }),
)

export type MP2MPNetworkServiceConfigPartial = v.InferOutput<
  typeof MP2MPNetworkServiceConfigPartialSchema
>

export const MP2MPNetworkServiceConfigSchema = v.pipe(
  v.intersect([
    MP2MPNetworkServiceConfigPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'state',
          'id',
          'network_service',
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'connection',
          'vlan_config',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'MP2MPNetworkServiceConfig' }),
)

export type MP2MPNetworkServiceConfig = v.InferOutput<typeof MP2MPNetworkServiceConfigSchema>

export const MP2MPNetworkServiceConfigRequestPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
          ),
        ),
      ),
      connection: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the connection to use for this `NetworkServiceConfig`.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      macs: v.optional(v.array(v.string())),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_feature_configs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of ids of `NetworkFeatureConfig`s.\n'),
          v.metadata({ examples: [['12356', '43829']], readOnly: true }),
        ),
      ),
      network_service: v.optional(
        v.pipe(v.string(), v.description('The id of the `NetworkService` to configure.')),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['mp2mp_vc'] })),
      vlan_config: v.optional(VlanConfigSchema),
    }),
    v.description('MP2MP Network Service Config Request'),
  ),
  v.metadata({ ref: 'MP2MPNetworkServiceConfigRequestPartial' }),
)

export type MP2MPNetworkServiceConfigRequestPartial = v.InferOutput<
  typeof MP2MPNetworkServiceConfigRequestPartialSchema
>

export const MP2MPNetworkServiceConfigRequestSchema = v.pipe(
  v.intersect([
    MP2MPNetworkServiceConfigRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'network_service',
          'billing_account',
          'role_assignments',
          'connection',
          'vlan_config',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'MP2MPNetworkServiceConfigRequest' }),
)

export type MP2MPNetworkServiceConfigRequest = v.InferOutput<
  typeof MP2MPNetworkServiceConfigRequestSchema
>

export const MP2MPNetworkServiceConfigUpdatePartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
          ),
        ),
      ),
      connection: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the connection to use for this `NetworkServiceConfig`.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      macs: v.optional(v.array(v.string())),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_feature_configs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of ids of `NetworkFeatureConfig`s.\n'),
          v.metadata({ examples: [['12356', '43829']], readOnly: true }),
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['mp2mp_vc'] })),
      vlan_config: v.optional(VlanConfigSchema),
    }),
    v.description('MP2MP Network Service Config Update'),
  ),
  v.metadata({ ref: 'MP2MPNetworkServiceConfigUpdatePartial' }),
)

export type MP2MPNetworkServiceConfigUpdatePartial = v.InferOutput<
  typeof MP2MPNetworkServiceConfigUpdatePartialSchema
>

export const MP2MPNetworkServiceConfigUpdateSchema = v.pipe(
  v.intersect([
    MP2MPNetworkServiceConfigUpdatePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'vlan_config',
          'billing_account',
          'role_assignments',
          'connection',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'MP2MPNetworkServiceConfigUpdate' }),
)

export type MP2MPNetworkServiceConfigUpdate = v.InferOutput<
  typeof MP2MPNetworkServiceConfigUpdateSchema
>

export const MP2MPNetworkServiceRequestPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description('Name of the multi-point to multi-point\nvirtual circuit.'),
        ),
      ),
      product_offering: v.optional(v.string()),
      public: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'A public mp2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made available.\n\nOther required fields are redacted.',
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['mp2mp_vc'] })),
    }),
    v.description('MP2MP Network Service Request'),
  ),
  v.metadata({ ref: 'MP2MPNetworkServiceRequestPartial' }),
)

export type MP2MPNetworkServiceRequestPartial = v.InferOutput<
  typeof MP2MPNetworkServiceRequestPartialSchema
>

export const MP2MPNetworkServiceRequestSchema = v.pipe(
  v.intersect([
    MP2MPNetworkServiceRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'product_offering',
          'managing_account',
          'consuming_account',
          'billing_account',
          'name',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'MP2MPNetworkServiceRequest' }),
)

export type MP2MPNetworkServiceRequest = v.InferOutput<typeof MP2MPNetworkServiceRequestSchema>

export const MacAddressPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(
          v.string(),
          v.description('Unicast MAC address, formatted hexadecimal values with colons.\n'),
          v.metadata({ examples: ['42:23:bc:8e:b8:b0'] }),
        ),
        consuming_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
        external_ref: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
        id: v.pipe(v.string(), v.maxCodePoints(80)),
        managing_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
        valid_not_after: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        valid_not_before: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    v.description('MAC-Address'),
  ),
  v.metadata({ ref: 'MacAddressPartial' }),
)

export type MacAddressPartial = v.InferOutput<typeof MacAddressPartialSchema>

export const MacAddressSchema = v.pipe(
  v.intersect([
    MacAddressPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['managing_account', 'consuming_account', 'address', 'id'].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'MacAddress' }),
)

export type MacAddress = v.InferOutput<typeof MacAddressSchema>

export const MacAddressRequestPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(
          v.string(),
          v.description('Unicast MAC address, formatted hexadecimal values with colons.\n'),
          v.metadata({ examples: ['42:23:bc:8e:b8:b0'] }),
        ),
        consuming_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
        external_ref: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
        managing_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
        valid_not_after: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        valid_not_before: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    v.description('MAC-Address Request'),
  ),
  v.metadata({ ref: 'MacAddressRequestPartial' }),
)

export type MacAddressRequestPartial = v.InferOutput<typeof MacAddressRequestPartialSchema>

export const MacAddressRequestSchema = v.pipe(
  v.intersect([
    MacAddressRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['managing_account', 'consuming_account', 'address'].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'MacAddressRequest' }),
)

export type MacAddressRequest = v.InferOutput<typeof MacAddressRequestSchema>

export const ManageablePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        managing_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      }),
    ),
    v.description('Managed'),
  ),
  v.metadata({ ref: 'ManageablePartial' }),
)

export type ManageablePartial = v.InferOutput<typeof ManageablePartialSchema>

export const ManageableSchema = v.pipe(
  v.intersect([
    ManageablePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['managing_account'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'Manageable' }),
)

export type Manageable = v.InferOutput<typeof ManageableSchema>

export const MemberJoiningRuleSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([AllowMemberJoiningRuleSchema, v.object({ type: v.literal('allow') })]),
      v.intersect([DenyMemberJoiningRuleSchema, v.object({ type: v.literal('deny') })]),
    ]),
    v.description('Polymorphic Member Joining Rule'),
  ),
  v.metadata({ ref: 'MemberJoiningRule' }),
)

export type MemberJoiningRule = v.InferOutput<typeof MemberJoiningRuleSchema>

export const MemberJoiningRulePartialSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([AllowMemberJoiningRulePartialSchema, v.object({ type: v.literal('allow') })]),
      v.intersect([DenyMemberJoiningRulePartialSchema, v.object({ type: v.literal('deny') })]),
    ]),
    v.description('Polymorphic Member Joining Rule'),
  ),
  v.metadata({ ref: 'MemberJoiningRulePartial' }),
)

export type MemberJoiningRulePartial = v.InferOutput<typeof MemberJoiningRulePartialSchema>

export const MemberJoiningRuleRequestSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([AllowMemberJoiningRuleRequestSchema, v.object({ type: v.literal('allow') })]),
      v.intersect([DenyMemberJoiningRuleRequestSchema, v.object({ type: v.literal('deny') })]),
    ]),
    v.description('Polymorphic Member Joining Rule Request'),
  ),
  v.metadata({ ref: 'MemberJoiningRuleRequest' }),
)

export type MemberJoiningRuleRequest = v.InferOutput<typeof MemberJoiningRuleRequestSchema>

export const MemberJoiningRuleRequestPartialSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        AllowMemberJoiningRuleRequestPartialSchema,
        v.object({ type: v.literal('allow') }),
      ]),
      v.intersect([
        DenyMemberJoiningRuleRequestPartialSchema,
        v.object({ type: v.literal('deny') }),
      ]),
    ]),
    v.description('Polymorphic Member Joining Rule Request'),
  ),
  v.metadata({ ref: 'MemberJoiningRuleRequestPartial' }),
)

export type MemberJoiningRuleRequestPartial = v.InferOutput<
  typeof MemberJoiningRuleRequestPartialSchema
>

export const MemberJoiningRuleUpdateSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([AllowMemberJoiningRuleUpdateSchema, v.object({ type: v.literal('allow') })]),
      v.intersect([DenyMemberJoiningRuleUpdateSchema, v.object({ type: v.literal('deny') })]),
    ]),
    v.description('Polymorphic Member Joining Rule Update'),
  ),
  v.metadata({ ref: 'MemberJoiningRuleUpdate' }),
)

export type MemberJoiningRuleUpdate = v.InferOutput<typeof MemberJoiningRuleUpdateSchema>

export const MemberJoiningRuleUpdatePartialSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        AllowMemberJoiningRuleUpdatePartialSchema,
        v.object({ type: v.literal('allow') }),
      ]),
      v.intersect([
        DenyMemberJoiningRuleUpdatePartialSchema,
        v.object({ type: v.literal('deny') }),
      ]),
    ]),
    v.description('Polymorphic Member Joining Rule Update'),
  ),
  v.metadata({ ref: 'MemberJoiningRuleUpdatePartial' }),
)

export type MemberJoiningRuleUpdatePartial = v.InferOutput<
  typeof MemberJoiningRuleUpdatePartialSchema
>

export const MetroAreaPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        display_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('The name of the metro area. Likely the same as the IATA code.\n'),
          v.metadata({ examples: ['FRA'] }),
        ),
        facilities: v.pipe(
          v.array(v.string()),
          v.description('List of facilities the metro area network.'),
        ),
        iata_code: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(3)),
          v.description('The three letter IATA airport code for identiying the\nmetro area.\n'),
          v.metadata({ examples: ['FRA'] }),
        ),
        id: v.pipe(v.string(), v.maxCodePoints(80)),
        metro_area_networks: v.pipe(
          v.array(v.string()),
          v.description('List of networks in the metro area.'),
        ),
        un_locode: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(6)),
          v.description('The UN/LOCODE for identifying the metro area.\n'),
          v.metadata({ examples: ['DE FRA'] }),
        ),
      }),
    ),
    v.description('MetroArea'),
  ),
  v.metadata({ ref: 'MetroAreaPartial' }),
)

export type MetroAreaPartial = v.InferOutput<typeof MetroAreaPartialSchema>

export const MetroAreaSchema = v.pipe(
  v.intersect([
    MetroAreaPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['id', 'un_locode', 'iata_code', 'display_name', 'facilities', 'metro_area_networks'].every(
          (key) => key in input,
        ),
      ),
    ),
  ]),
  v.metadata({ ref: 'MetroArea' }),
)

export type MetroArea = v.InferOutput<typeof MetroAreaSchema>

export const MetroAreaNetworkPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.maxCodePoints(80)),
        metro_area: v.pipe(
          v.string(),
          v.description('The id of the metro area.\n'),
          v.metadata({ examples: ['met:199399:FRA'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(32)),
          v.description('The name of the metro area network.\n'),
          v.metadata({ examples: ['MY-IX-FRA1'] }),
        ),
        pops: v.pipe(v.array(v.string()), v.description('List of pops in the metro area network.')),
        service_provider: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('The service provider is operating the network.\nUsually the exchange.\n'),
          v.metadata({ examples: ['MY-IX'] }),
        ),
      }),
    ),
    v.description('MetroAreaNetwork'),
  ),
  v.metadata({ ref: 'MetroAreaNetworkPartial' }),
)

export type MetroAreaNetworkPartial = v.InferOutput<typeof MetroAreaNetworkPartialSchema>

export const MetroAreaNetworkSchema = v.pipe(
  v.intersect([
    MetroAreaNetworkPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['name', 'metro_area', 'service_provider', 'pops', 'id'].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'MetroAreaNetwork' }),
)

export type MetroAreaNetwork = v.InferOutput<typeof MetroAreaNetworkSchema>

export const RouteServerNetworkFeaturePartialSchema = v.pipe(
  v.pipe(
    v.object({
      address_families: v.optional(
        v.pipe(
          v.array(v.picklist(['af_inet', 'af_inet6'])),
          v.description(
            'When creating a route server feature config, remember\nto specify which address family or families to use:\n\nIf the route server network feature only supports `af_inet`,\nthen the `as_set_v4` in the network feature config is required.\n\nIf only `af_inet6` is supported, then the `as_set_v6` is required.\n\nIf both `af_inet` and `af_inet6` are supported, either\n`as_set_v4` or `as_set_v6` is required, but both can be provided\nin the network service config.\n',
          ),
          v.metadata({ examples: [['af_inet']] }),
        ),
      ),
      asn: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      available_bgp_session_types: v.optional(
        v.pipe(
          v.array(v.picklist(['active', 'passive'])),
          v.description('The route server provides the following session modes.\n'),
          v.metadata({ examples: [['passive']] }),
        ),
      ),
      flags: v.optional(
        v.pipe(
          v.array(IXPSpecificFeatureFlagSchema),
          v.description(
            'A list of IXP specific feature flags. This can be used\nto see if e.g. RPKI hard filtering is available.',
          ),
        ),
      ),
      fqdn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description('The FQDN of the route server.\n'),
          v.metadata({ examples: ['rs1.moon-ix.net'] }),
        ),
      ),
      id: v.optional(v.string()),
      ip_v4: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'IPv4 address in [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\nnotation.\n',
          ),
          v.metadata({ examples: ['23.42.0.1'] }),
        ),
      ),
      ip_v6: v.optional(
        v.pipe(
          v.string(),
          v.description('IPv6 address in hexadecimal colon separated notation.\n'),
          v.metadata({ examples: ['2001:23:42::1'] }),
        ),
      ),
      looking_glass_url: v.optional(
        v.pipe(
          v.string(),
          v.description('The url of the looking glass.\n'),
          v.metadata({ examples: ['https://lg.moon-ix.net/rs1'] }),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      network_service: v.optional(v.string()),
      nfc_required_contact_roles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe role assignments is associated with the network feature\nconfig through the `role_assignments` list property.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      required: v.optional(v.boolean()),
      session_mode: v.optional(
        v.pipe(
          v.picklist(['public', 'collector']),
          v.description(
            'When creating a route server feature config, remember\nto specify the same session_mode as the route server.\n',
          ),
          v.metadata({ examples: ['public'] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['route_server'] })),
    }),
    v.description('Route Server Network Feature'),
  ),
  v.metadata({ ref: 'RouteServerNetworkFeaturePartial' }),
)

export type RouteServerNetworkFeaturePartial = v.InferOutput<
  typeof RouteServerNetworkFeaturePartialSchema
>

export const RouteServerNetworkFeatureSchema = v.pipe(
  v.intersect([
    RouteServerNetworkFeaturePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'id',
          'name',
          'required',
          'flags',
          'network_service',
          'asn',
          'fqdn',
          'address_families',
          'session_mode',
          'available_bgp_session_types',
          'ip_v4',
          'ip_v6',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'RouteServerNetworkFeature' }),
)

export type RouteServerNetworkFeature = v.InferOutput<typeof RouteServerNetworkFeatureSchema>

export const NetworkFeatureSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([RouteServerNetworkFeatureSchema, v.object({ type: v.literal('route_server') })]),
    ]),
    v.description('Polymorphic Network Feature'),
  ),
  v.metadata({ ref: 'NetworkFeature' }),
)

export type NetworkFeature = v.InferOutput<typeof NetworkFeatureSchema>

export const RouteServerNetworkFeatureConfigPartialSchema = v.pipe(
  v.pipe(
    v.object({
      as_set_v4: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
          v.description(
            'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
          ),
          v.metadata({ examples: ['MOON-AS@RIPE'] }),
        ),
      ),
      as_set_v6: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
          v.description(
            'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
          ),
          v.metadata({ examples: ['MOON-AS@RIPE'] }),
        ),
      ),
      asn: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(4294967295n),
          ),
          v.description('The ASN of the peer.\n'),
          v.metadata({ examples: [4200000023] }),
        ),
      ),
      bgp_session_type: v.optional(
        v.pipe(
          v.picklist(['active', 'passive']),
          v.description(
            'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
          ),
          v.metadata({ examples: ['passive'] }),
        ),
      ),
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      insert_ixp_asn: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
        ),
      ),
      ip: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
          ),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      max_prefix_v4: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      max_prefix_v6: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      network_feature: v.optional(v.string()),
      network_service_config: v.optional(v.string()),
      password: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(128)), ''),
        v.description('The cleartext BGP session password'),
        v.metadata({ examples: ['bgp-session-test-23'] }),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      session_mode: v.optional(
        v.pipe(
          v.picklist(['public', 'collector']),
          v.description('Set the session mode with the routeserver.\n'),
          v.metadata({ examples: ['public'] }),
        ),
      ),
      state: v.optional(
        v.picklist([
          'requested',
          'allocated',
          'testing',
          'production',
          'production_change_pending',
          'decommission_requested',
          'decommissioned',
          'archived',
          'error',
          'operator',
          'scheduled',
        ]),
      ),
      status: v.optional(v.array(StatusSchema)),
      type: v.pipe(v.string(), v.metadata({ examples: ['route_server'] })),
    }),
    v.description('Route Server Network Feature Config'),
  ),
  v.metadata({ ref: 'RouteServerNetworkFeatureConfigPartial' }),
)

export type RouteServerNetworkFeatureConfigPartial = v.InferOutput<
  typeof RouteServerNetworkFeatureConfigPartialSchema
>

export const RouteServerNetworkFeatureConfigSchema = v.pipe(
  v.intersect([
    RouteServerNetworkFeatureConfigPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'state',
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'network_feature',
          'network_service_config',
          'asn',
          'session_mode',
          'bgp_session_type',
          'ip',
          'id',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'RouteServerNetworkFeatureConfig' }),
)

export type RouteServerNetworkFeatureConfig = v.InferOutput<
  typeof RouteServerNetworkFeatureConfigSchema
>

export const NetworkFeatureConfigSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        RouteServerNetworkFeatureConfigSchema,
        v.object({ type: v.literal('route_server') }),
      ]),
    ]),
    v.description('Polymorphic Network Feature Config'),
  ),
  v.metadata({ ref: 'NetworkFeatureConfig' }),
)

export type NetworkFeatureConfig = v.InferOutput<typeof NetworkFeatureConfigSchema>

export const NetworkFeatureConfigPartialSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        RouteServerNetworkFeatureConfigPartialSchema,
        v.object({ type: v.literal('route_server') }),
      ]),
    ]),
    v.description('Polymorphic Network Feature Config'),
  ),
  v.metadata({ ref: 'NetworkFeatureConfigPartial' }),
)

export type NetworkFeatureConfigPartial = v.InferOutput<typeof NetworkFeatureConfigPartialSchema>

export const RouteServerNetworkFeatureConfigRequestPartialSchema = v.pipe(
  v.pipe(
    v.object({
      as_set_v4: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
          v.description(
            'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
          ),
          v.metadata({ examples: ['MOON-AS@RIPE'] }),
        ),
      ),
      as_set_v6: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
          v.description(
            'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
          ),
          v.metadata({ examples: ['MOON-AS@RIPE'] }),
        ),
      ),
      asn: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(4294967295n),
          ),
          v.description('The ASN of the peer.\n'),
          v.metadata({ examples: [4200000023] }),
        ),
      ),
      bgp_session_type: v.optional(
        v.pipe(
          v.picklist(['active', 'passive']),
          v.description(
            'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
          ),
          v.metadata({ examples: ['passive'] }),
        ),
      ),
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      insert_ixp_asn: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
        ),
      ),
      ip: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
          ),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      max_prefix_v4: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      max_prefix_v6: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      network_feature: v.optional(v.string()),
      network_service_config: v.optional(v.string()),
      password: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(128)), ''),
        v.description('The cleartext BGP session password'),
        v.metadata({ examples: ['bgp-session-test-23'] }),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      session_mode: v.optional(
        v.pipe(
          v.picklist(['public', 'collector']),
          v.description('Set the session mode with the routeserver.\n'),
          v.metadata({ examples: ['public'] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['route_server'] })),
    }),
    v.description('Route Server Network Feature Config Request'),
  ),
  v.metadata({ ref: 'RouteServerNetworkFeatureConfigRequestPartial' }),
)

export type RouteServerNetworkFeatureConfigRequestPartial = v.InferOutput<
  typeof RouteServerNetworkFeatureConfigRequestPartialSchema
>

export const RouteServerNetworkFeatureConfigRequestSchema = v.pipe(
  v.intersect([
    RouteServerNetworkFeatureConfigRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'network_feature',
          'network_service_config',
          'asn',
          'session_mode',
          'bgp_session_type',
          'ip',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'RouteServerNetworkFeatureConfigRequest' }),
)

export type RouteServerNetworkFeatureConfigRequest = v.InferOutput<
  typeof RouteServerNetworkFeatureConfigRequestSchema
>

export const NetworkFeatureConfigRequestSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        RouteServerNetworkFeatureConfigRequestSchema,
        v.object({ type: v.literal('route_server') }),
      ]),
    ]),
    v.description('Polymorphic Network Feature Config Request'),
  ),
  v.metadata({ ref: 'NetworkFeatureConfigRequest' }),
)

export type NetworkFeatureConfigRequest = v.InferOutput<typeof NetworkFeatureConfigRequestSchema>

export const NetworkFeatureConfigRequestPartialSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        RouteServerNetworkFeatureConfigRequestPartialSchema,
        v.object({ type: v.literal('route_server') }),
      ]),
    ]),
    v.description('Polymorphic Network Feature Config Request'),
  ),
  v.metadata({ ref: 'NetworkFeatureConfigRequestPartial' }),
)

export type NetworkFeatureConfigRequestPartial = v.InferOutput<
  typeof NetworkFeatureConfigRequestPartialSchema
>

export const RouteServerNetworkFeatureConfigUpdatePartialSchema = v.pipe(
  v.pipe(
    v.object({
      as_set_v4: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
          v.description(
            'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
          ),
          v.metadata({ examples: ['MOON-AS@RIPE'] }),
        ),
      ),
      as_set_v6: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
          v.description(
            'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
          ),
          v.metadata({ examples: ['MOON-AS@RIPE'] }),
        ),
      ),
      asn: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(4294967295n),
          ),
          v.description('The ASN of the peer.\n'),
          v.metadata({ examples: [4200000023] }),
        ),
      ),
      bgp_session_type: v.optional(
        v.pipe(
          v.picklist(['active', 'passive']),
          v.description(
            'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
          ),
          v.metadata({ examples: ['passive'] }),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      insert_ixp_asn: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
        ),
      ),
      ip: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
          ),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      max_prefix_v4: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      max_prefix_v6: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
          ),
          v.metadata({ examples: [5000] }),
        ),
      ),
      password: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(128)), ''),
        v.description('The cleartext BGP session password'),
        v.metadata({ examples: ['bgp-session-test-23'] }),
      ),
      session_mode: v.optional(
        v.pipe(
          v.picklist(['public', 'collector']),
          v.description('Set the session mode with the routeserver.\n'),
          v.metadata({ examples: ['public'] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['route_server'] })),
    }),
    v.description('Route Server Network Feature Config Update'),
  ),
  v.metadata({ ref: 'RouteServerNetworkFeatureConfigUpdatePartial' }),
)

export type RouteServerNetworkFeatureConfigUpdatePartial = v.InferOutput<
  typeof RouteServerNetworkFeatureConfigUpdatePartialSchema
>

export const RouteServerNetworkFeatureConfigUpdateSchema = v.pipe(
  v.intersect([
    RouteServerNetworkFeatureConfigUpdatePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'asn',
          'session_mode',
          'bgp_session_type',
          'ip',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'RouteServerNetworkFeatureConfigUpdate' }),
)

export type RouteServerNetworkFeatureConfigUpdate = v.InferOutput<
  typeof RouteServerNetworkFeatureConfigUpdateSchema
>

export const NetworkFeatureConfigUpdateSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        RouteServerNetworkFeatureConfigUpdateSchema,
        v.object({ type: v.literal('route_server') }),
      ]),
    ]),
    v.description('Polymorphic Network Feauture Config Update'),
  ),
  v.metadata({ ref: 'NetworkFeatureConfigUpdate' }),
)

export type NetworkFeatureConfigUpdate = v.InferOutput<typeof NetworkFeatureConfigUpdateSchema>

export const NetworkFeatureConfigUpdatePartialSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        RouteServerNetworkFeatureConfigUpdatePartialSchema,
        v.object({ type: v.literal('route_server') }),
      ]),
    ]),
    v.description('Polymorphic Network Feauture Config Update'),
  ),
  v.metadata({ ref: 'NetworkFeatureConfigUpdatePartial' }),
)

export type NetworkFeatureConfigUpdatePartial = v.InferOutput<
  typeof NetworkFeatureConfigUpdatePartialSchema
>

export const NetworkFeaturePartialSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        RouteServerNetworkFeaturePartialSchema,
        v.object({ type: v.literal('route_server') }),
      ]),
    ]),
    v.description('Polymorphic Network Feature'),
  ),
  v.metadata({ ref: 'NetworkFeaturePartial' }),
)

export type NetworkFeaturePartial = v.InferOutput<typeof NetworkFeaturePartialSchema>

export const P2PNetworkServicePartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
          ),
        ),
      ),
      charged_until: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      decommission_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      id: v.optional(v.string()),
      joining_member_account: v.optional(
        v.pipe(
          v.string(),
          v.description('The account of the B-side member joining the virtual circuit.\n'),
          v.metadata({ examples: ['231829'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      nsc_required_contact_roles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      product_offering: v.optional(v.string()),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      state: v.optional(
        v.picklist([
          'requested',
          'allocated',
          'testing',
          'production',
          'production_change_pending',
          'decommission_requested',
          'decommissioned',
          'archived',
          'error',
          'operator',
          'scheduled',
        ]),
      ),
      status: v.optional(v.array(StatusSchema)),
      type: v.pipe(v.string(), v.metadata({ examples: ['p2p_vc'] })),
    }),
    v.description('P2P Network Service'),
  ),
  v.metadata({ ref: 'P2PNetworkServicePartial' }),
)

export type P2PNetworkServicePartial = v.InferOutput<typeof P2PNetworkServicePartialSchema>

export const P2PNetworkServiceSchema = v.pipe(
  v.intersect([
    P2PNetworkServicePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'state',
          'id',
          'product_offering',
          'managing_account',
          'consuming_account',
          'billing_account',
          'joining_member_account',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'P2PNetworkService' }),
)

export type P2PNetworkService = v.InferOutput<typeof P2PNetworkServiceSchema>

export const P2MPNetworkServicePartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      charged_until: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      decommission_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      id: v.optional(v.string()),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      member_joining_rules: v.optional(v.array(v.string())),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description('Name of the point to multi-point virtual circuit.'),
        ),
      ),
      network_features: v.optional(v.array(v.string())),
      nsc_required_contact_roles: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      product_offering: v.optional(v.string()),
      public: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'A public p2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made\navailable.\n\nOther required fields are redacted.',
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      state: v.optional(
        v.picklist([
          'requested',
          'allocated',
          'testing',
          'production',
          'production_change_pending',
          'decommission_requested',
          'decommissioned',
          'archived',
          'error',
          'operator',
          'scheduled',
        ]),
      ),
      status: v.optional(v.array(StatusSchema)),
      type: v.pipe(v.string(), v.metadata({ examples: ['p2mp_vc'] })),
    }),
    v.description('P2MP Network Service'),
  ),
  v.metadata({ ref: 'P2MPNetworkServicePartial' }),
)

export type P2MPNetworkServicePartial = v.InferOutput<typeof P2MPNetworkServicePartialSchema>

export const P2MPNetworkServiceSchema = v.pipe(
  v.intersect([
    P2MPNetworkServicePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'state',
          'id',
          'product_offering',
          'managing_account',
          'consuming_account',
          'billing_account',
          'name',
          'network_features',
          'member_joining_rules',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'P2MPNetworkService' }),
)

export type P2MPNetworkService = v.InferOutput<typeof P2MPNetworkServiceSchema>

export const NetworkServiceSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([ExchangeLanNetworkServiceSchema, v.object({ type: v.literal('exchange_lan') })]),
      v.intersect([P2PNetworkServiceSchema, v.object({ type: v.literal('p2p_vc') })]),
      v.intersect([P2MPNetworkServiceSchema, v.object({ type: v.literal('p2mp_vc') })]),
      v.intersect([MP2MPNetworkServiceSchema, v.object({ type: v.literal('mp2mp_vc') })]),
      v.intersect([CloudNetworkServiceSchema, v.object({ type: v.literal('cloud_vc') })]),
    ]),
    v.description('Polymorphic Network Services'),
  ),
  v.metadata({ ref: 'NetworkService' }),
)

export type NetworkService = v.InferOutput<typeof NetworkServiceSchema>

export const NetworkServiceChangeRequestPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        capacity: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The desired capacity of the service in Mbps.\n\nMust be within the range of `bandwidth_min` and\n`bandwidth_max` of the `ProductOffering`.\n\nWhen `null` the maximum capacity wil be used.',
          ),
        ),
        product_offering: v.pipe(
          v.string(),
          v.description(
            'Migrate to a diffrent product offering. Please note, that\nthe offering only may differ in bandwidth.',
          ),
        ),
      }),
    ),
    v.description('NetworkServiceChangeRequest'),
  ),
  v.metadata({ ref: 'NetworkServiceChangeRequestPartial' }),
)

export type NetworkServiceChangeRequestPartial = v.InferOutput<
  typeof NetworkServiceChangeRequestPartialSchema
>

export const NetworkServiceChangeRequestSchema = v.pipe(
  v.intersect([
    NetworkServiceChangeRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['product_offering'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'NetworkServiceChangeRequest' }),
)

export type NetworkServiceChangeRequest = v.InferOutput<typeof NetworkServiceChangeRequestSchema>

export const P2PNetworkServiceConfigPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
          ),
        ),
      ),
      charged_until: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      connection: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the connection to use for this `NetworkServiceConfig`.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      decommission_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_feature_configs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of ids of `NetworkFeatureConfig`s.\n'),
          v.metadata({ examples: [['12356', '43829']], readOnly: true }),
        ),
      ),
      network_service: v.optional(
        v.pipe(v.string(), v.description('The id of the configured network service.')),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      state: v.optional(
        v.picklist([
          'requested',
          'allocated',
          'testing',
          'production',
          'production_change_pending',
          'decommission_requested',
          'decommissioned',
          'archived',
          'error',
          'operator',
          'scheduled',
        ]),
      ),
      status: v.optional(v.array(StatusSchema)),
      type: v.pipe(v.string(), v.metadata({ examples: ['p2p_vc'] })),
      vlan_config: v.optional(VlanConfigSchema),
    }),
    v.description('P2P Network Service Config'),
  ),
  v.metadata({ ref: 'P2PNetworkServiceConfigPartial' }),
)

export type P2PNetworkServiceConfigPartial = v.InferOutput<
  typeof P2PNetworkServiceConfigPartialSchema
>

export const P2PNetworkServiceConfigSchema = v.pipe(
  v.intersect([
    P2PNetworkServiceConfigPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'state',
          'id',
          'network_service',
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'connection',
          'vlan_config',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'P2PNetworkServiceConfig' }),
)

export type P2PNetworkServiceConfig = v.InferOutput<typeof P2PNetworkServiceConfigSchema>

export const P2MPNetworkServiceConfigPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
          ),
        ),
      ),
      charged_until: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      connection: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the connection to use for this `NetworkServiceConfig`.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      decommission_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
          ),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_feature_configs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of ids of `NetworkFeatureConfig`s.\n'),
          v.metadata({ examples: [['12356', '43829']], readOnly: true }),
        ),
      ),
      network_service: v.optional(
        v.pipe(v.string(), v.description('The id of the configured network service.')),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role: v.pipe(
        v.optional(v.picklist(['root', 'leaf']), 'leaf'),
        v.description(
          'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
        ),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      state: v.optional(
        v.picklist([
          'requested',
          'allocated',
          'testing',
          'production',
          'production_change_pending',
          'decommission_requested',
          'decommissioned',
          'archived',
          'error',
          'operator',
          'scheduled',
        ]),
      ),
      status: v.optional(v.array(StatusSchema)),
      type: v.pipe(v.string(), v.metadata({ examples: ['p2mp_vc'] })),
      vlan_config: v.optional(VlanConfigSchema),
    }),
    v.description('P2MP Network Service Config'),
  ),
  v.metadata({ ref: 'P2MPNetworkServiceConfigPartial' }),
)

export type P2MPNetworkServiceConfigPartial = v.InferOutput<
  typeof P2MPNetworkServiceConfigPartialSchema
>

export const P2MPNetworkServiceConfigSchema = v.pipe(
  v.intersect([
    P2MPNetworkServiceConfigPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'state',
          'id',
          'network_service',
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'connection',
          'vlan_config',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'P2MPNetworkServiceConfig' }),
)

export type P2MPNetworkServiceConfig = v.InferOutput<typeof P2MPNetworkServiceConfigSchema>

export const NetworkServiceConfigSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        ExchangeLanNetworkServiceConfigSchema,
        v.object({ type: v.literal('exchange_lan') }),
      ]),
      v.intersect([P2PNetworkServiceConfigSchema, v.object({ type: v.literal('p2p_vc') })]),
      v.intersect([P2MPNetworkServiceConfigSchema, v.object({ type: v.literal('p2mp_vc') })]),
      v.intersect([MP2MPNetworkServiceConfigSchema, v.object({ type: v.literal('mp2mp_vc') })]),
      v.intersect([CloudNetworkServiceConfigSchema, v.object({ type: v.literal('cloud_vc') })]),
    ]),
    v.description('Polymorphic Network Service Config'),
  ),
  v.metadata({ ref: 'NetworkServiceConfig' }),
)

export type NetworkServiceConfig = v.InferOutput<typeof NetworkServiceConfigSchema>

export const NetworkServiceConfigPartialSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        ExchangeLanNetworkServiceConfigPartialSchema,
        v.object({ type: v.literal('exchange_lan') }),
      ]),
      v.intersect([P2PNetworkServiceConfigPartialSchema, v.object({ type: v.literal('p2p_vc') })]),
      v.intersect([
        P2MPNetworkServiceConfigPartialSchema,
        v.object({ type: v.literal('p2mp_vc') }),
      ]),
      v.intersect([
        MP2MPNetworkServiceConfigPartialSchema,
        v.object({ type: v.literal('mp2mp_vc') }),
      ]),
      v.intersect([
        CloudNetworkServiceConfigPartialSchema,
        v.object({ type: v.literal('cloud_vc') }),
      ]),
    ]),
    v.description('Polymorphic Network Service Config'),
  ),
  v.metadata({ ref: 'NetworkServiceConfigPartial' }),
)

export type NetworkServiceConfigPartial = v.InferOutput<typeof NetworkServiceConfigPartialSchema>

export const P2PNetworkServiceConfigRequestPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
          ),
        ),
      ),
      connection: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the connection to use for this `NetworkServiceConfig`.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_feature_configs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of ids of `NetworkFeatureConfig`s.\n'),
          v.metadata({ examples: [['12356', '43829']], readOnly: true }),
        ),
      ),
      network_service: v.optional(
        v.pipe(v.string(), v.description('The id of the `NetworkService` to configure.')),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['p2p_vc'] })),
      vlan_config: v.optional(VlanConfigSchema),
    }),
    v.description('P2P Network Service Config Request'),
  ),
  v.metadata({ ref: 'P2PNetworkServiceConfigRequestPartial' }),
)

export type P2PNetworkServiceConfigRequestPartial = v.InferOutput<
  typeof P2PNetworkServiceConfigRequestPartialSchema
>

export const P2PNetworkServiceConfigRequestSchema = v.pipe(
  v.intersect([
    P2PNetworkServiceConfigRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'network_service',
          'billing_account',
          'role_assignments',
          'connection',
          'vlan_config',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'P2PNetworkServiceConfigRequest' }),
)

export type P2PNetworkServiceConfigRequest = v.InferOutput<
  typeof P2PNetworkServiceConfigRequestSchema
>

export const P2MPNetworkServiceConfigRequestPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
          ),
        ),
      ),
      connection: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the connection to use for this `NetworkServiceConfig`.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_feature_configs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of ids of `NetworkFeatureConfig`s.\n'),
          v.metadata({ examples: [['12356', '43829']], readOnly: true }),
        ),
      ),
      network_service: v.optional(
        v.pipe(v.string(), v.description('The id of the `NetworkService` to configure.')),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role: v.pipe(
        v.optional(v.picklist(['root', 'leaf']), 'leaf'),
        v.description(
          'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
        ),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['p2mp_vc'] })),
      vlan_config: v.optional(VlanConfigSchema),
    }),
    v.description('P2MP Network Service Config Request'),
  ),
  v.metadata({ ref: 'P2MPNetworkServiceConfigRequestPartial' }),
)

export type P2MPNetworkServiceConfigRequestPartial = v.InferOutput<
  typeof P2MPNetworkServiceConfigRequestPartialSchema
>

export const P2MPNetworkServiceConfigRequestSchema = v.pipe(
  v.intersect([
    P2MPNetworkServiceConfigRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'network_service',
          'billing_account',
          'role_assignments',
          'connection',
          'vlan_config',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'P2MPNetworkServiceConfigRequest' }),
)

export type P2MPNetworkServiceConfigRequest = v.InferOutput<
  typeof P2MPNetworkServiceConfigRequestSchema
>

export const NetworkServiceConfigRequestSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        ExchangeLanNetworkServiceConfigRequestSchema,
        v.object({ type: v.literal('exchange_lan') }),
      ]),
      v.intersect([P2PNetworkServiceConfigRequestSchema, v.object({ type: v.literal('p2p_vc') })]),
      v.intersect([
        P2MPNetworkServiceConfigRequestSchema,
        v.object({ type: v.literal('p2mp_vc') }),
      ]),
      v.intersect([
        MP2MPNetworkServiceConfigRequestSchema,
        v.object({ type: v.literal('mp2mp_vc') }),
      ]),
      v.intersect([
        CloudNetworkServiceConfigRequestSchema,
        v.object({ type: v.literal('cloud_vc') }),
      ]),
    ]),
    v.description('Polymorhic Network Service Config Request'),
  ),
  v.metadata({ ref: 'NetworkServiceConfigRequest' }),
)

export type NetworkServiceConfigRequest = v.InferOutput<typeof NetworkServiceConfigRequestSchema>

export const NetworkServiceConfigRequestPartialSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        ExchangeLanNetworkServiceConfigRequestPartialSchema,
        v.object({ type: v.literal('exchange_lan') }),
      ]),
      v.intersect([
        P2PNetworkServiceConfigRequestPartialSchema,
        v.object({ type: v.literal('p2p_vc') }),
      ]),
      v.intersect([
        P2MPNetworkServiceConfigRequestPartialSchema,
        v.object({ type: v.literal('p2mp_vc') }),
      ]),
      v.intersect([
        MP2MPNetworkServiceConfigRequestPartialSchema,
        v.object({ type: v.literal('mp2mp_vc') }),
      ]),
      v.intersect([
        CloudNetworkServiceConfigRequestPartialSchema,
        v.object({ type: v.literal('cloud_vc') }),
      ]),
    ]),
    v.description('Polymorhic Network Service Config Request'),
  ),
  v.metadata({ ref: 'NetworkServiceConfigRequestPartial' }),
)

export type NetworkServiceConfigRequestPartial = v.InferOutput<
  typeof NetworkServiceConfigRequestPartialSchema
>

export const P2PNetworkServiceConfigUpdatePartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
          ),
        ),
      ),
      connection: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the connection to use for this `NetworkServiceConfig`.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_feature_configs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of ids of `NetworkFeatureConfig`s.\n'),
          v.metadata({ examples: [['12356', '43829']], readOnly: true }),
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['p2p_vc'] })),
      vlan_config: v.optional(VlanConfigSchema),
    }),
    v.description('P2P Network Service Config Update'),
  ),
  v.metadata({ ref: 'P2PNetworkServiceConfigUpdatePartial' }),
)

export type P2PNetworkServiceConfigUpdatePartial = v.InferOutput<
  typeof P2PNetworkServiceConfigUpdatePartialSchema
>

export const P2PNetworkServiceConfigUpdateSchema = v.pipe(
  v.intersect([
    P2PNetworkServiceConfigUpdatePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'vlan_config',
          'billing_account',
          'role_assignments',
          'connection',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'P2PNetworkServiceConfigUpdate' }),
)

export type P2PNetworkServiceConfigUpdate = v.InferOutput<
  typeof P2PNetworkServiceConfigUpdateSchema
>

export const NetworkServiceConfigUpdateSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        ExchangeLanNetworkServiceConfigUpdateSchema,
        v.object({ type: v.literal('exchange_lan') }),
      ]),
      v.intersect([P2PNetworkServiceConfigUpdateSchema, v.object({ type: v.literal('p2p_vc') })]),
      v.intersect([
        P2MPNetworkServiceConfigRequestSchema,
        v.object({ type: v.literal('p2mp_vc') }),
      ]),
      v.intersect([
        MP2MPNetworkServiceConfigRequestSchema,
        v.object({ type: v.literal('mp2mp_vc') }),
      ]),
      v.intersect([
        CloudNetworkServiceConfigUpdateSchema,
        v.object({ type: v.literal('cloud_vc') }),
      ]),
    ]),
    v.description('Polymorphic Network Service Config'),
  ),
  v.metadata({ ref: 'NetworkServiceConfigUpdate' }),
)

export type NetworkServiceConfigUpdate = v.InferOutput<typeof NetworkServiceConfigUpdateSchema>

export const NetworkServiceConfigUpdatePartialSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        ExchangeLanNetworkServiceConfigUpdatePartialSchema,
        v.object({ type: v.literal('exchange_lan') }),
      ]),
      v.intersect([
        P2PNetworkServiceConfigUpdatePartialSchema,
        v.object({ type: v.literal('p2p_vc') }),
      ]),
      v.intersect([
        P2MPNetworkServiceConfigRequestPartialSchema,
        v.object({ type: v.literal('p2mp_vc') }),
      ]),
      v.intersect([
        MP2MPNetworkServiceConfigRequestPartialSchema,
        v.object({ type: v.literal('mp2mp_vc') }),
      ]),
      v.intersect([
        CloudNetworkServiceConfigUpdatePartialSchema,
        v.object({ type: v.literal('cloud_vc') }),
      ]),
    ]),
    v.description('Polymorphic Network Service Config'),
  ),
  v.metadata({ ref: 'NetworkServiceConfigUpdatePartial' }),
)

export type NetworkServiceConfigUpdatePartial = v.InferOutput<
  typeof NetworkServiceConfigUpdatePartialSchema
>

export const NetworkServiceDeleteResponseSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([P2PNetworkServiceSchema, v.object({ type: v.literal('p2p_vc') })]),
      v.intersect([P2MPNetworkServiceSchema, v.object({ type: v.literal('p2mp_vc') })]),
      v.intersect([MP2MPNetworkServiceSchema, v.object({ type: v.literal('mp2mp_vc') })]),
      v.intersect([CloudNetworkServiceSchema, v.object({ type: v.literal('cloud_vc') })]),
    ]),
    v.description('Polymorphic Network Service Request'),
  ),
  v.metadata({ ref: 'NetworkServiceDeleteResponse' }),
)

export type NetworkServiceDeleteResponse = v.InferOutput<typeof NetworkServiceDeleteResponseSchema>

export const NetworkServiceDeleteResponsePartialSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([P2PNetworkServicePartialSchema, v.object({ type: v.literal('p2p_vc') })]),
      v.intersect([P2MPNetworkServicePartialSchema, v.object({ type: v.literal('p2mp_vc') })]),
      v.intersect([MP2MPNetworkServicePartialSchema, v.object({ type: v.literal('mp2mp_vc') })]),
      v.intersect([CloudNetworkServicePartialSchema, v.object({ type: v.literal('cloud_vc') })]),
    ]),
    v.description('Polymorphic Network Service Request'),
  ),
  v.metadata({ ref: 'NetworkServiceDeleteResponsePartial' }),
)

export type NetworkServiceDeleteResponsePartial = v.InferOutput<
  typeof NetworkServiceDeleteResponsePartialSchema
>

export const NetworkServicePartialSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        ExchangeLanNetworkServicePartialSchema,
        v.object({ type: v.literal('exchange_lan') }),
      ]),
      v.intersect([P2PNetworkServicePartialSchema, v.object({ type: v.literal('p2p_vc') })]),
      v.intersect([P2MPNetworkServicePartialSchema, v.object({ type: v.literal('p2mp_vc') })]),
      v.intersect([MP2MPNetworkServicePartialSchema, v.object({ type: v.literal('mp2mp_vc') })]),
      v.intersect([CloudNetworkServicePartialSchema, v.object({ type: v.literal('cloud_vc') })]),
    ]),
    v.description('Polymorphic Network Services'),
  ),
  v.metadata({ ref: 'NetworkServicePartial' }),
)

export type NetworkServicePartial = v.InferOutput<typeof NetworkServicePartialSchema>

export const P2PNetworkServiceRequestPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      joining_member_account: v.optional(
        v.pipe(
          v.string(),
          v.description('The account of the B-side member joining the virtual circuit.\n'),
          v.metadata({ examples: ['231829'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      product_offering: v.optional(v.string()),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['p2p_vc'] })),
    }),
    v.description('P2P Network Service Request'),
  ),
  v.metadata({ ref: 'P2PNetworkServiceRequestPartial' }),
)

export type P2PNetworkServiceRequestPartial = v.InferOutput<
  typeof P2PNetworkServiceRequestPartialSchema
>

export const P2PNetworkServiceRequestSchema = v.pipe(
  v.intersect([
    P2PNetworkServiceRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'product_offering',
          'managing_account',
          'consuming_account',
          'billing_account',
          'joining_member_account',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'P2PNetworkServiceRequest' }),
)

export type P2PNetworkServiceRequest = v.InferOutput<typeof P2PNetworkServiceRequestSchema>

export const P2MPNetworkServiceRequestPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description('Name of the point to multi-point virtual circuit.'),
        ),
      ),
      product_offering: v.optional(v.string()),
      public: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'A public p2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made\navailable.\n\nOther required fields are redacted.',
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['p2mp_vc'] })),
    }),
    v.description('P2MP Network Service Request'),
  ),
  v.metadata({ ref: 'P2MPNetworkServiceRequestPartial' }),
)

export type P2MPNetworkServiceRequestPartial = v.InferOutput<
  typeof P2MPNetworkServiceRequestPartialSchema
>

export const P2MPNetworkServiceRequestSchema = v.pipe(
  v.intersect([
    P2MPNetworkServiceRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'product_offering',
          'managing_account',
          'consuming_account',
          'billing_account',
          'name',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'P2MPNetworkServiceRequest' }),
)

export type P2MPNetworkServiceRequest = v.InferOutput<typeof P2MPNetworkServiceRequestSchema>

export const NetworkServiceRequestSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([P2PNetworkServiceRequestSchema, v.object({ type: v.literal('p2p_vc') })]),
      v.intersect([P2MPNetworkServiceRequestSchema, v.object({ type: v.literal('p2mp_vc') })]),
      v.intersect([MP2MPNetworkServiceRequestSchema, v.object({ type: v.literal('mp2mp_vc') })]),
      v.intersect([CloudNetworkServiceRequestSchema, v.object({ type: v.literal('cloud_vc') })]),
    ]),
    v.description('Polymorphic Network Service Request'),
  ),
  v.metadata({ ref: 'NetworkServiceRequest' }),
)

export type NetworkServiceRequest = v.InferOutput<typeof NetworkServiceRequestSchema>

export const NetworkServiceRequestPartialSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([P2PNetworkServiceRequestPartialSchema, v.object({ type: v.literal('p2p_vc') })]),
      v.intersect([
        P2MPNetworkServiceRequestPartialSchema,
        v.object({ type: v.literal('p2mp_vc') }),
      ]),
      v.intersect([
        MP2MPNetworkServiceRequestPartialSchema,
        v.object({ type: v.literal('mp2mp_vc') }),
      ]),
      v.intersect([
        CloudNetworkServiceRequestPartialSchema,
        v.object({ type: v.literal('cloud_vc') }),
      ]),
    ]),
    v.description('Polymorphic Network Service Request'),
  ),
  v.metadata({ ref: 'NetworkServiceRequestPartial' }),
)

export type NetworkServiceRequestPartial = v.InferOutput<typeof NetworkServiceRequestPartialSchema>

export const OwnablePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        consuming_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
        external_ref: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
        managing_account: v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      }),
    ),
    v.description('Ownable'),
  ),
  v.metadata({ ref: 'OwnablePartial' }),
)

export type OwnablePartial = v.InferOutput<typeof OwnablePartialSchema>

export const OwnableSchema = v.pipe(
  v.intersect([
    OwnablePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['managing_account', 'consuming_account'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'Ownable' }),
)

export type Ownable = v.InferOutput<typeof OwnableSchema>

export const P2MPNetworkProductOfferingPartialSchema = v.pipe(
  v.pipe(
    v.object({
      bandwidth_max: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
          ),
        ),
      ),
      bandwidth_min: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'When configuring access to the network service, at least\nthis `capacity` must be provided.',
          ),
        ),
      ),
      display_name: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
      downgrade_allowed: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if the service can be migrated to\na lower bandwidth.'),
        ),
      ),
      handover_metro_area: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
          ),
          v.metadata({ examples: ['met:29381993:NYC'] }),
        ),
      ),
      handover_metro_area_network: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
          ),
          v.metadata({ examples: ['191239810'] }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(160)), v.description('Name of the product')),
      ),
      physical_port_speed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
          ),
        ),
      ),
      provider_vlans: v.optional(
        v.pipe(
          v.picklist(['single', 'multi']),
          v.description('The `NetworkService` provides `single` or `multi`ple vlans.'),
        ),
      ),
      resource_type: v.optional(
        v.pipe(
          v.picklist(['connection', 'demarc', 'network_service', 'network_service_config']),
          v.description('The resource type refers to an ix-api resource.\n'),
          v.metadata({ examples: ['network_service'] }),
        ),
      ),
      service_metro_area: v.optional(
        v.pipe(
          v.string(),
          v.description('Id of the `MetroArea`. The service is delivered\nin this metro area.\n'),
          v.metadata({ examples: ['met:213913485:LON'] }),
        ),
      ),
      service_metro_area_network: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
          ),
          v.metadata({ examples: ['9123843'] }),
        ),
      ),
      service_provider: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the provider providing the service.\n'),
          v.metadata({ examples: ['AWS'] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['p2mp_vc'] })),
      upgrade_allowed: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if the service can be migrated to\na higher bandwidth.'),
        ),
      ),
    }),
    v.description('P2MP Network Product Offering'),
  ),
  v.metadata({ ref: 'P2MPNetworkProductOfferingPartial' }),
)

export type P2MPNetworkProductOfferingPartial = v.InferOutput<
  typeof P2MPNetworkProductOfferingPartialSchema
>

export const P2MPNetworkProductOfferingSchema = v.pipe(
  v.intersect([
    P2MPNetworkProductOfferingPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'id',
          'name',
          'display_name',
          'provider_vlans',
          'resource_type',
          'handover_metro_area_network',
          'handover_metro_area',
          'service_metro_area_network',
          'service_metro_area',
          'bandwidth_min',
          'bandwidth_max',
          'physical_port_speed',
          'service_provider',
          'downgrade_allowed',
          'upgrade_allowed',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'P2MPNetworkProductOffering' }),
)

export type P2MPNetworkProductOffering = v.InferOutput<typeof P2MPNetworkProductOfferingSchema>

export const P2MPNetworkServiceConfigUpdatePartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      capacity: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
          ),
        ),
      ),
      connection: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the connection to use for this `NetworkServiceConfig`.'),
        ),
      ),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      network_feature_configs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of ids of `NetworkFeatureConfig`s.\n'),
          v.metadata({ examples: [['12356', '43829']], readOnly: true }),
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role: v.pipe(
        v.optional(v.picklist(['root', 'leaf']), 'leaf'),
        v.description(
          'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
        ),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['p2mp_vc'] })),
      vlan_config: v.optional(VlanConfigSchema),
    }),
    v.description('P2MP Network Service Config Update'),
  ),
  v.metadata({ ref: 'P2MPNetworkServiceConfigUpdatePartial' }),
)

export type P2MPNetworkServiceConfigUpdatePartial = v.InferOutput<
  typeof P2MPNetworkServiceConfigUpdatePartialSchema
>

export const P2MPNetworkServiceConfigUpdateSchema = v.pipe(
  v.intersect([
    P2MPNetworkServiceConfigUpdatePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'vlan_config',
          'billing_account',
          'role_assignments',
          'connection',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'P2MPNetworkServiceConfigUpdate' }),
)

export type P2MPNetworkServiceConfigUpdate = v.InferOutput<
  typeof P2MPNetworkServiceConfigUpdateSchema
>

export const P2PNetworkProductOfferingPartialSchema = v.pipe(
  v.pipe(
    v.object({
      bandwidth_max: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
          ),
        ),
      ),
      bandwidth_min: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'When configuring access to the network service, at least\nthis `capacity` must be provided.',
          ),
        ),
      ),
      display_name: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
      downgrade_allowed: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if the service can be migrated to\na lower bandwidth.'),
        ),
      ),
      handover_metro_area: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
          ),
          v.metadata({ examples: ['met:29381993:NYC'] }),
        ),
      ),
      handover_metro_area_network: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
          ),
          v.metadata({ examples: ['191239810'] }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(160)), v.description('Name of the product')),
      ),
      physical_port_speed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
          ),
        ),
      ),
      provider_vlans: v.optional(
        v.pipe(
          v.picklist(['single', 'multi']),
          v.description('The `NetworkService` provides `single` or `multi`ple vlans.'),
        ),
      ),
      resource_type: v.optional(
        v.pipe(
          v.picklist(['connection', 'demarc', 'network_service', 'network_service_config']),
          v.description('The resource type refers to an ix-api resource.\n'),
          v.metadata({ examples: ['network_service'] }),
        ),
      ),
      service_metro_area: v.optional(
        v.pipe(
          v.string(),
          v.description('Id of the `MetroArea`. The service is delivered\nin this metro area.\n'),
          v.metadata({ examples: ['met:213913485:LON'] }),
        ),
      ),
      service_metro_area_network: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
          ),
          v.metadata({ examples: ['9123843'] }),
        ),
      ),
      service_provider: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the provider providing the service.\n'),
          v.metadata({ examples: ['AWS'] }),
        ),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['p2p_vc'] })),
      upgrade_allowed: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if the service can be migrated to\na higher bandwidth.'),
        ),
      ),
    }),
    v.description('P2P Network Product Offering'),
  ),
  v.metadata({ ref: 'P2PNetworkProductOfferingPartial' }),
)

export type P2PNetworkProductOfferingPartial = v.InferOutput<
  typeof P2PNetworkProductOfferingPartialSchema
>

export const P2PNetworkProductOfferingSchema = v.pipe(
  v.intersect([
    P2PNetworkProductOfferingPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'id',
          'name',
          'display_name',
          'provider_vlans',
          'resource_type',
          'handover_metro_area_network',
          'handover_metro_area',
          'service_metro_area_network',
          'service_metro_area',
          'bandwidth_min',
          'bandwidth_max',
          'physical_port_speed',
          'service_provider',
          'downgrade_allowed',
          'upgrade_allowed',
          'type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'P2PNetworkProductOffering' }),
)

export type P2PNetworkProductOffering = v.InferOutput<typeof P2PNetworkProductOfferingSchema>

export const PointOfPresencePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        devices: v.array(v.string()),
        facility: v.string(),
        id: v.pipe(v.string(), v.maxCodePoints(80)),
        metro_area_network: v.string(),
        name: v.pipe(v.string(), v.maxCodePoints(40)),
      }),
    ),
    v.description('Point Of Presence'),
  ),
  v.metadata({ ref: 'PointOfPresencePartial' }),
)

export type PointOfPresencePartial = v.InferOutput<typeof PointOfPresencePartialSchema>

export const PointOfPresenceSchema = v.pipe(
  v.intersect([
    PointOfPresencePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['name', 'facility', 'metro_area_network', 'devices', 'id'].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'PointOfPresence' }),
)

export type PointOfPresence = v.InferOutput<typeof PointOfPresenceSchema>

export const PortPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      connection: v.optional(v.nullable(v.string())),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      device: v.optional(
        v.pipe(
          v.string(),
          v.description('The device the port.\n'),
          v.metadata({ examples: ['device:29139871'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      media_type: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(20)),
          v.description(
            "The media type of the port.\nQuery the device's capabilities for available types.\n",
          ),
          v.metadata({ examples: ['10GBASE-LR'] }),
        ),
      ),
      name: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Name of the port (set by the exchange)'),
        v.metadata({ readOnly: true }),
      ),
      pop: v.optional(
        v.pipe(
          v.string(),
          v.description('Same as the `pop` of the `device`.\n'),
          v.metadata({ examples: ['pop:2913'] }),
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      speed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.metadata({ readOnly: true }),
        ),
      ),
      state: v.optional(
        v.picklist([
          'requested',
          'allocated',
          'testing',
          'production',
          'production_change_pending',
          'decommission_requested',
          'decommissioned',
          'archived',
          'error',
          'operator',
          'scheduled',
        ]),
      ),
      status: v.optional(v.array(StatusSchema)),
    }),
    v.description('Port'),
  ),
  v.metadata({ ref: 'PortPartial' }),
)

export type PortPartial = v.InferOutput<typeof PortPartialSchema>

export const PortSchema = v.pipe(
  v.intersect([
    PortPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'state',
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'id',
          'media_type',
          'device',
          'pop',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'Port' }),
)

export type Port = v.InferOutput<typeof PortSchema>

export const PortRequestPartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      connection: v.optional(v.nullable(v.string())),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      media_type: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(20)),
          v.description(
            "The media type of the interface.\nSee the device's capabilities to see what types\nare available.\n",
          ),
          v.metadata({ examples: ['10GBASE-LR'] }),
        ),
      ),
      pop: v.optional(
        v.pipe(
          v.string(),
          v.description('Same as the `pop` of the `device`.\n'),
          v.metadata({ examples: ['pop:2913'] }),
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      speed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
    v.description('Port Request'),
  ),
  v.metadata({ ref: 'PortRequestPartial' }),
)

export type PortRequestPartial = v.InferOutput<typeof PortRequestPartialSchema>

export const PortRequestSchema = v.pipe(
  v.intersect([
    PortRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        [
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'pop',
          'media_type',
        ].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'PortRequest' }),
)

export type PortRequest = v.InferOutput<typeof PortRequestSchema>

export const PortUpdatePartialSchema = v.pipe(
  v.pipe(
    v.object({
      billing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An account requires billing_information to be used as a `billing_account`.',
          ),
        ),
      ),
      connection: v.optional(v.nullable(v.string())),
      consuming_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
          ),
          v.metadata({ examples: ['2381982'] }),
        ),
      ),
      contract_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description(
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          ),
          v.metadata({ examples: ['contract:31824'] }),
        ),
      ),
      external_ref: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
          v.description('Reference field, free to use for the API user.'),
          v.metadata({ examples: ['IX:Service:23042'] }),
        ),
      ),
      managing_account: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
          ),
          v.metadata({ examples: ['238189294'] }),
        ),
      ),
      purchase_order: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(80)), ''),
        v.description('Purchase Order ID which will be displayed on the invoice.\n'),
        v.metadata({ examples: ['Project: DC Moon'] }),
      ),
      role_assignments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
          ),
          v.metadata({ examples: [['c-impl:123', 'c-noc:331']] }),
        ),
      ),
      speed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
    v.description('Port Update'),
  ),
  v.metadata({ ref: 'PortUpdatePartial' }),
)

export type PortUpdatePartial = v.InferOutput<typeof PortUpdatePartialSchema>

export const PortUpdateSchema = v.pipe(
  v.intersect([
    PortUpdatePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) =>
        ['managing_account', 'consuming_account', 'billing_account', 'role_assignments'].every(
          (key) => key in input,
        ),
      ),
    ),
  ]),
  v.metadata({ ref: 'PortUpdate' }),
)

export type PortUpdate = v.InferOutput<typeof PortUpdateSchema>

export const ProblemResponsePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detail: v.pipe(
          v.string(),
          v.description(
            'A human-readable explanation specific to this\noccurrence of the problem.',
          ),
        ),
        instance: v.pipe(
          v.string(),
          v.description(
            'A URI reference that identifies the specific\noccurrence of the problem.  It may or may not yield\nfurther information if dereferenced.',
          ),
        ),
        status: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(100)),
          v.description(
            'The HTTP status code ([RFC7231], Section 6)\ngenerated by the origin server for this occurrence\nof the problem.',
          ),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'A short, human-readable summary of the problem type.\n\nIt SHOULD NOT change from occurrence to\noccurrence of the problem, except for purposes\nof localization (e.g., using proactive content\nnegotiation; see [RFC7231], Section 3.4).\n',
          ),
          v.metadata({ examples: ['Some fields have validation errors.'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'A URI reference (see RFC3986) that identifies the\nproblem type.\n\nThis specification encourages that, when\ndereferenced, it provide human-readable documentation\nfor the problem type (e.g., using HTML\n[W3C.REC-html5-20141028]).\n\nWhen this member is not present, its value is assumed\nto be "about:blank".\n',
          ),
          v.metadata({ examples: ['about:blank'] }),
        ),
      }),
    ),
    v.description('Encodes a problem into an appropriate response body.'),
  ),
  v.metadata({ ref: 'ProblemResponsePartial' }),
)

export type ProblemResponsePartial = v.InferOutput<typeof ProblemResponsePartialSchema>

export const ProblemResponseSchema = v.pipe(
  v.intersect([
    ProblemResponsePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['type'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'ProblemResponse' }),
)

export type ProblemResponse = v.InferOutput<typeof ProblemResponseSchema>

export const ProductOfferingSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        ExchangeLanNetworkProductOfferingSchema,
        v.object({ type: v.literal('exchange_lan') }),
      ]),
      v.intersect([P2PNetworkProductOfferingSchema, v.object({ type: v.literal('p2p_vc') })]),
      v.intersect([MP2MPNetworkProductOfferingSchema, v.object({ type: v.literal('mp2mp_vc') })]),
      v.intersect([P2MPNetworkProductOfferingSchema, v.object({ type: v.literal('p2mp_vc') })]),
      v.intersect([CloudNetworkProductOfferingSchema, v.object({ type: v.literal('cloud_vc') })]),
    ]),
    v.description('Polymorphic Product Offering'),
  ),
  v.metadata({ ref: 'ProductOffering' }),
)

export type ProductOffering = v.InferOutput<typeof ProductOfferingSchema>

export const ProductOfferingPartialSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        ExchangeLanNetworkProductOfferingPartialSchema,
        v.object({ type: v.literal('exchange_lan') }),
      ]),
      v.intersect([
        P2PNetworkProductOfferingPartialSchema,
        v.object({ type: v.literal('p2p_vc') }),
      ]),
      v.intersect([
        MP2MPNetworkProductOfferingPartialSchema,
        v.object({ type: v.literal('mp2mp_vc') }),
      ]),
      v.intersect([
        P2MPNetworkProductOfferingPartialSchema,
        v.object({ type: v.literal('p2mp_vc') }),
      ]),
      v.intersect([
        CloudNetworkProductOfferingPartialSchema,
        v.object({ type: v.literal('cloud_vc') }),
      ]),
    ]),
    v.description('Polymorphic Product Offering'),
  ),
  v.metadata({ ref: 'ProductOfferingPartial' }),
)

export type ProductOfferingPartial = v.InferOutput<typeof ProductOfferingPartialSchema>

export const RateLimitedNetworkServiceConfigPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        capacity: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
          ),
        ),
      }),
    ),
    v.description('Rate limited network services include a capacity\nproperty.'),
  ),
  v.metadata({ ref: 'RateLimitedNetworkServiceConfigPartial' }),
)

export type RateLimitedNetworkServiceConfigPartial = v.InferOutput<
  typeof RateLimitedNetworkServiceConfigPartialSchema
>

export const RateLimitedNetworkServiceConfigSchema = v.pipe(
  v.intersect([RateLimitedNetworkServiceConfigPartialSchema, v.object({})]),
  v.metadata({ ref: 'RateLimitedNetworkServiceConfig' }),
)

export type RateLimitedNetworkServiceConfig = v.InferOutput<
  typeof RateLimitedNetworkServiceConfigSchema
>

export const RefreshTokenRequestPartialSchema = v.pipe(
  v.pipe(v.partial(v.object({ refresh_token: v.string() })), v.description('RefreshTokenRequest')),
  v.metadata({ ref: 'RefreshTokenRequestPartial' }),
)

export type RefreshTokenRequestPartial = v.InferOutput<typeof RefreshTokenRequestPartialSchema>

export const RefreshTokenRequestSchema = v.pipe(
  v.intersect([
    RefreshTokenRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['refresh_token'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'RefreshTokenRequest' }),
)

export type RefreshTokenRequest = v.InferOutput<typeof RefreshTokenRequestSchema>

export const RolePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description('The name of the role.\n'),
          v.metadata({ examples: ['noc'] }),
        ),
        required_fields: v.pipe(
          v.array(v.pipe(v.string(), v.maxCodePoints(80))),
          v.description('A list of required field names.\n'),
          v.metadata({ examples: [['name', 'email']] }),
        ),
      }),
    ),
    v.description('A role for a contact'),
  ),
  v.metadata({ ref: 'RolePartial' }),
)

export type RolePartial = v.InferOutput<typeof RolePartialSchema>

export const RoleSchema = v.pipe(
  v.intersect([
    RolePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['name', 'required_fields', 'id'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'Role' }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const RoleAssignmentPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contact: v.pipe(
          v.string(),
          v.description('The `id` of a contact the role is assigned to.\n'),
          v.metadata({ examples: ['contact:42b'] }),
        ),
        id: v.string(),
        role: v.pipe(
          v.string(),
          v.description('The `id` of a role the contact is assigned to.\n'),
          v.metadata({ examples: ['role:23'] }),
        ),
      }),
    ),
    v.description('A role assignment for a contact'),
  ),
  v.metadata({ ref: 'RoleAssignmentPartial' }),
)

export type RoleAssignmentPartial = v.InferOutput<typeof RoleAssignmentPartialSchema>

export const RoleAssignmentSchema = v.pipe(
  v.intersect([
    RoleAssignmentPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['role', 'contact', 'id'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'RoleAssignment' }),
)

export type RoleAssignment = v.InferOutput<typeof RoleAssignmentSchema>

export const RoleAssignmentRequestPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contact: v.pipe(
          v.string(),
          v.description('The `id` of a contact the role is assigned to.\n'),
          v.metadata({ examples: ['contact:42b'] }),
        ),
        role: v.pipe(
          v.string(),
          v.description('The `id` of a role the contact is assigned to.\n'),
          v.metadata({ examples: ['role:23'] }),
        ),
      }),
    ),
    v.description('A role assignment request'),
  ),
  v.metadata({ ref: 'RoleAssignmentRequestPartial' }),
)

export type RoleAssignmentRequestPartial = v.InferOutput<typeof RoleAssignmentRequestPartialSchema>

export const RoleAssignmentRequestSchema = v.pipe(
  v.intersect([
    RoleAssignmentRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['role', 'contact'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'RoleAssignmentRequest' }),
)

export type RoleAssignmentRequest = v.InferOutput<typeof RoleAssignmentRequestSchema>

export const RoleAssignmentUpdatePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contact: v.pipe(
          v.string(),
          v.description('The `id` of a contact the role is assigned to.\n'),
          v.metadata({ examples: ['contact:42b'] }),
        ),
        role: v.pipe(
          v.string(),
          v.description('The `id` of a role the contact is assigned to.\n'),
          v.metadata({ examples: ['role:23'] }),
        ),
      }),
    ),
    v.description('A role assignemnt update'),
  ),
  v.metadata({ ref: 'RoleAssignmentUpdatePartial' }),
)

export type RoleAssignmentUpdatePartial = v.InferOutput<typeof RoleAssignmentUpdatePartialSchema>

export const RoleAssignmentUpdateSchema = v.pipe(
  v.intersect([
    RoleAssignmentUpdatePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['role', 'contact'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'RoleAssignmentUpdate' }),
)

export type RoleAssignmentUpdate = v.InferOutput<typeof RoleAssignmentUpdateSchema>

export const RoleRequestPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description('The name of the role.\n'),
          v.metadata({ examples: ['noc'] }),
        ),
        required_fields: v.pipe(
          v.array(v.pipe(v.string(), v.maxCodePoints(80))),
          v.description('A list of required field names.\n'),
          v.metadata({ examples: [['name', 'email']] }),
        ),
      }),
    ),
    v.description('A new role'),
  ),
  v.metadata({ ref: 'RoleRequestPartial' }),
)

export type RoleRequestPartial = v.InferOutput<typeof RoleRequestPartialSchema>

export const RoleRequestSchema = v.pipe(
  v.intersect([
    RoleRequestPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['name', 'required_fields'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'RoleRequest' }),
)

export type RoleRequest = v.InferOutput<typeof RoleRequestSchema>

export const RoleUpdatePartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description('The name of the role.\n'),
          v.metadata({ examples: ['noc'] }),
        ),
        required_fields: v.pipe(
          v.array(v.pipe(v.string(), v.maxCodePoints(80))),
          v.description('A list of required field names.\n'),
          v.metadata({ examples: [['name', 'email']] }),
        ),
      }),
    ),
    v.description('A role update'),
  ),
  v.metadata({ ref: 'RoleUpdatePartial' }),
)

export type RoleUpdatePartial = v.InferOutput<typeof RoleUpdatePartialSchema>

export const RoleUpdateSchema = v.pipe(
  v.intersect([
    RoleUpdatePartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['name', 'required_fields'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'RoleUpdate' }),
)

export type RoleUpdate = v.InferOutput<typeof RoleUpdateSchema>

export const StatefulPartialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        state: v.picklist([
          'requested',
          'allocated',
          'testing',
          'production',
          'production_change_pending',
          'decommission_requested',
          'decommissioned',
          'archived',
          'error',
          'operator',
          'scheduled',
        ]),
        status: v.array(StatusSchema),
      }),
    ),
    v.description('A stateful object'),
  ),
  v.metadata({ ref: 'StatefulPartial' }),
)

export type StatefulPartial = v.InferOutput<typeof StatefulPartialSchema>

export const StatefulSchema = v.pipe(
  v.intersect([
    StatefulPartialSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['state'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'Stateful' }),
)

export type Stateful = v.InferOutput<typeof StatefulSchema>

export const VlanConfigPartialSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([VLanConfigDot1QPartialSchema, v.object({ vlan_type: v.literal('dot1q') })]),
      v.intersect([VLanConfigQinQPartialSchema, v.object({ vlan_type: v.literal('qinq') })]),
      v.intersect([VLanConfigPortPartialSchema, v.object({ vlan_type: v.literal('port') })]),
    ]),
    v.description(
      'The vlan configuration defines how the service\nis made available on the connection.',
    ),
  ),
  v.metadata({ ref: 'VlanConfigPartial' }),
)

export type VlanConfigPartial = v.InferOutput<typeof VlanConfigPartialSchema>

export const BearerSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
