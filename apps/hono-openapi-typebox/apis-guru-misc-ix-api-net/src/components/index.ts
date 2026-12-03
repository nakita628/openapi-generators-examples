import { Type, type Static } from 'typebox'

export const AddressPartialSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        maxLength: 2,
        description: 'ISO 3166-1 alpha-2 country code, for example DE',
        examples: ['US'],
      }),
    ),
    locality: Type.Optional(
      Type.String({
        maxLength: 40,
        description: 'The locality/city. For example, Mountain View.',
        examples: ['Mountain View'],
      }),
    ),
    post_office_box_number: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 80,
          description: 'The post office box number for PO box addresses.',
          examples: ['2335232'],
        }),
        Type.Null(),
      ]),
    ),
    postal_code: Type.Optional(
      Type.String({
        maxLength: 24,
        description: 'A postal code. For example, 9404',
        examples: ['9409'],
      }),
    ),
    region: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 80,
          description: 'The region. For example, CA',
          examples: ['CA'],
        }),
        Type.Null(),
      ]),
    ),
    street_address: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'The street address. For example, 1600 Amphitheatre Pkwy.',
        examples: ['1600 Amphitheatre Pkwy.'],
      }),
    ),
  },
  { ref: 'AddressPartial', description: '' },
)

export type AddressPartial = Static<typeof AddressPartialSchema>

export const AddressSchema = Type.Intersect(
  [
    AddressPartialSchema,
    Type.Object({}, { required: ['country', 'locality', 'postal_code', 'street_address'] }),
  ],
  { ref: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const BillingInformationPartialSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    name: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Name of the organisation receiving invoices.\n',
        examples: ['Moonoc Network Services LLS.'],
      }),
    ),
    vat_number: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 2,
          maxLength: 20,
          description: 'Value-added tax number, required for\neuropean reverse charge system.\n',
          examples: ['UK2300000042'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'BillingInformationPartial',
    description:
      'Optional information required for issuing invoices.\nOnly accounts with `billing_information` present can be used\nas a `billing_account`.',
  },
)

export type BillingInformationPartial = Static<typeof BillingInformationPartialSchema>

export const BillingInformationSchema = Type.Intersect(
  [BillingInformationPartialSchema, Type.Object({}, { required: ['name', 'address'] })],
  { ref: 'BillingInformation' },
)

export type BillingInformation = Static<typeof BillingInformationSchema>

export const StatusPartialSchema = Type.Object(
  {
    attrs: Type.Optional(Type.Object({})),
    message: Type.Optional(Type.String()),
    severity: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 7,
        description:
          'We are using syslog severity levels: 0 = Emergency,\n1 = Alert, 2 = Critical, 3 = Error, 4 = Warning,\n5 = Notice, 6 = Informational, 7 = Debug.\n',
        examples: [2],
      }),
    ),
    tag: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'StatusPartial', description: 'Status Message' },
)

export type StatusPartial = Static<typeof StatusPartialSchema>

export const StatusSchema = Type.Intersect(
  [
    StatusPartialSchema,
    Type.Object({}, { required: ['severity', 'tag', 'message', 'attrs', 'timestamp'] }),
  ],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const AccountPartialSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    billing_information: Type.Optional(BillingInformationSchema),
    discoverable: Type.Optional(
      Type.Boolean({
        description:
          'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
        default: false,
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 80,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    legal_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 80,
          description:
            "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
          examples: ['Moon Network Services LLS.'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
          examples: ['IX:Account:231'],
        }),
        Type.Null(),
      ]),
    ),
    metro_area_network_presence: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
        examples: [['14021', '12939']],
      }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
        examples: ['Moonpeer Inc.'],
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('requested'),
        Type.Literal('allocated'),
        Type.Literal('testing'),
        Type.Literal('production'),
        Type.Literal('production_change_pending'),
        Type.Literal('decommission_requested'),
        Type.Literal('decommissioned'),
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('operator'),
        Type.Literal('scheduled'),
      ]),
    ),
    status: Type.Optional(Type.Array(StatusSchema)),
  },
  { ref: 'AccountPartial', description: 'Account' },
)

export type AccountPartial = Static<typeof AccountPartialSchema>

export const AccountSchema = Type.Intersect(
  [
    AccountPartialSchema,
    Type.Object({}, { required: ['state', 'name', 'metro_area_network_presence', 'id'] }),
  ],
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const AccountRequestPartialSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    billing_information: Type.Optional(BillingInformationSchema),
    discoverable: Type.Optional(
      Type.Boolean({
        description:
          'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
        default: false,
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 80,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    legal_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 80,
          description:
            "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
          examples: ['Moon Network Services LLS.'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
          examples: ['IX:Account:231'],
        }),
        Type.Null(),
      ]),
    ),
    metro_area_network_presence: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
        examples: [['14021', '12939']],
        default: [],
      }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
        examples: ['Moonpeer Inc.'],
      }),
    ),
  },
  { ref: 'AccountRequestPartial', description: 'Account Request' },
)

export type AccountRequestPartial = Static<typeof AccountRequestPartialSchema>

export const AccountRequestSchema = Type.Intersect(
  [AccountRequestPartialSchema, Type.Object({}, { required: ['name', 'address'] })],
  { ref: 'AccountRequest' },
)

export type AccountRequest = Static<typeof AccountRequestSchema>

export const AccountUpdatePartialSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    billing_information: Type.Optional(BillingInformationSchema),
    discoverable: Type.Optional(
      Type.Boolean({
        description:
          'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
        default: false,
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 80,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    legal_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 80,
          description:
            "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
          examples: ['Moon Network Services LLS.'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
          examples: ['IX:Account:231'],
        }),
        Type.Null(),
      ]),
    ),
    metro_area_network_presence: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
        examples: [['14021', '12939']],
      }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
        examples: ['Moonpeer Inc.'],
      }),
    ),
  },
  { ref: 'AccountUpdatePartial', description: 'Account Update Request' },
)

export type AccountUpdatePartial = Static<typeof AccountUpdatePartialSchema>

export const AccountUpdateSchema = Type.Intersect(
  [
    AccountUpdatePartialSchema,
    Type.Object({}, { required: ['name', 'metro_area_network_presence', 'address'] }),
  ],
  { ref: 'AccountUpdate' },
)

export type AccountUpdate = Static<typeof AccountUpdateSchema>

export const AllowMemberJoiningRulePartialSchema = Type.Object(
  {
    capacity_max: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
        }),
        Type.Null(),
      ]),
    ),
    capacity_min: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Require an optional minimum capacity to join\nthe network service.',
        }),
        Type.Null(),
      ]),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
        examples: ['2381982'],
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String()),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_service: Type.Optional(Type.String()),
    type: Type.String({ examples: ['allow'] }),
  },
  {
    ref: 'AllowMemberJoiningRulePartial',
    description: 'A rule for members joining a private vlan',
  },
)

export type AllowMemberJoiningRulePartial = Static<typeof AllowMemberJoiningRulePartialSchema>

export const AllowMemberJoiningRuleSchema = Type.Intersect(
  [
    AllowMemberJoiningRulePartialSchema,
    Type.Object(
      {},
      { required: ['managing_account', 'consuming_account', 'id', 'network_service', 'type'] },
    ),
  ],
  { ref: 'AllowMemberJoiningRule' },
)

export type AllowMemberJoiningRule = Static<typeof AllowMemberJoiningRuleSchema>

export const AllowMemberJoiningRuleRequestPartialSchema = Type.Object(
  {
    capacity_max: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
        }),
        Type.Null(),
      ]),
    ),
    capacity_min: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Require an optional minimum capacity to join\nthe network service.',
        }),
        Type.Null(),
      ]),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
        examples: ['2381982'],
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_service: Type.Optional(Type.String()),
    type: Type.String({ examples: ['allow'] }),
  },
  { ref: 'AllowMemberJoiningRuleRequestPartial', description: 'A new vlan member joining rule' },
)

export type AllowMemberJoiningRuleRequestPartial = Static<
  typeof AllowMemberJoiningRuleRequestPartialSchema
>

export const AllowMemberJoiningRuleRequestSchema = Type.Intersect(
  [
    AllowMemberJoiningRuleRequestPartialSchema,
    Type.Object(
      {},
      { required: ['managing_account', 'consuming_account', 'network_service', 'type'] },
    ),
  ],
  { ref: 'AllowMemberJoiningRuleRequest' },
)

export type AllowMemberJoiningRuleRequest = Static<typeof AllowMemberJoiningRuleRequestSchema>

export const AllowMemberJoiningRuleUpdatePartialSchema = Type.Object(
  {
    capacity_max: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
        }),
        Type.Null(),
      ]),
    ),
    capacity_min: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Require an optional minimum capacity to join\nthe network service.',
        }),
        Type.Null(),
      ]),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
        examples: ['2381982'],
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    type: Type.String({ examples: ['allow'] }),
  },
  { ref: 'AllowMemberJoiningRuleUpdatePartial', description: 'A vlan member joining rule update' },
)

export type AllowMemberJoiningRuleUpdatePartial = Static<
  typeof AllowMemberJoiningRuleUpdatePartialSchema
>

export const AllowMemberJoiningRuleUpdateSchema = Type.Intersect(
  [
    AllowMemberJoiningRuleUpdatePartialSchema,
    Type.Object({}, { required: ['managing_account', 'consuming_account', 'type'] }),
  ],
  { ref: 'AllowMemberJoiningRuleUpdate' },
)

export type AllowMemberJoiningRuleUpdate = Static<typeof AllowMemberJoiningRuleUpdateSchema>

export const AuthTokenPartialSchema = Type.Object(
  { access_token: Type.Optional(Type.String()), refresh_token: Type.Optional(Type.String()) },
  { ref: 'AuthTokenPartial', description: 'AuthToken' },
)

export type AuthTokenPartial = Static<typeof AuthTokenPartialSchema>

export const AuthTokenSchema = Type.Intersect(
  [AuthTokenPartialSchema, Type.Object({}, { required: ['access_token', 'refresh_token'] })],
  { ref: 'AuthToken' },
)

export type AuthToken = Static<typeof AuthTokenSchema>

export const AuthTokenRequestPartialSchema = Type.Object(
  {
    api_key: Type.Optional(Type.String({ minLength: 16, maxLength: 16 })),
    api_secret: Type.Optional(Type.String({ minLength: 86, maxLength: 86 })),
  },
  { ref: 'AuthTokenRequestPartial', description: 'AuthTokenRequest' },
)

export type AuthTokenRequestPartial = Static<typeof AuthTokenRequestPartialSchema>

export const AuthTokenRequestSchema = Type.Intersect(
  [AuthTokenRequestPartialSchema, Type.Object({}, { required: ['api_key', 'api_secret'] })],
  { ref: 'AuthTokenRequest' },
)

export type AuthTokenRequest = Static<typeof AuthTokenRequestSchema>

export const CancelablePartialSchema = Type.Object(
  {
    charged_until: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    decommission_at: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
  },
  { ref: 'CancelablePartial', description: 'Service or config can be canceled' },
)

export type CancelablePartial = Static<typeof CancelablePartialSchema>

export const CancelableSchema = Type.Intersect([CancelablePartialSchema, Type.Object({})], {
  ref: 'Cancelable',
})

export type Cancelable = Static<typeof CancelableSchema>

export const CancellationPolicyPartialSchema = Type.Object(
  {
    charged_until: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.',
      }),
    ),
    decommission_at: Type.Optional(
      Type.String({
        format: 'date',
        description: 'This field denotes the first possible cancellation\ndate of the service.',
      }),
    ),
  },
  { ref: 'CancellationPolicyPartial', description: 'Cancellation Policy' },
)

export type CancellationPolicyPartial = Static<typeof CancellationPolicyPartialSchema>

export const CancellationPolicySchema = Type.Intersect(
  [
    CancellationPolicyPartialSchema,
    Type.Object({}, { required: ['decommission_at', 'charged_until'] }),
  ],
  { ref: 'CancellationPolicy' },
)

export type CancellationPolicy = Static<typeof CancellationPolicySchema>

export const CancellationRequestPartialSchema = Type.Object(
  {
    decommission_at: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'An optional date for scheduling the cancellation\nand service decommissioning.',
      }),
    ),
  },
  { ref: 'CancellationRequestPartial', description: 'Service Cancellation Request' },
)

export type CancellationRequestPartial = Static<typeof CancellationRequestPartialSchema>

export const CancellationRequestSchema = Type.Intersect(
  [CancellationRequestPartialSchema, Type.Object({})],
  { ref: 'CancellationRequest' },
)

export type CancellationRequest = Static<typeof CancellationRequestSchema>

export const CloudNetworkProductOfferingPartialSchema = Type.Object(
  {
    bandwidth_max: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
        }),
        Type.Null(),
      ]),
    ),
    bandwidth_min: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'When configuring access to the network service, at least\nthis `capacity` must be provided.',
        }),
        Type.Null(),
      ]),
    ),
    delivery_method: Type.Optional(
      Type.Union([Type.Literal('dedicated'), Type.Literal('shared')], {
        description: 'The exchange delivers the service over a `shared` or `dedicated` NNI.',
      }),
    ),
    display_name: Type.Optional(Type.String({ maxLength: 256 })),
    diversity: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The service can be delivered over multiple handovers from\nthe exchange to the `service_provider`.\nThe `diversity` denotes the number of handovers between the\nexchange and the service provider. A value of two signals a\nredundant service.\n\nOnly one network service configuration for each `handover` and\n`cloud_vlan` can be created.',
      }),
    ),
    downgrade_allowed: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the service can be migrated to\na lower bandwidth.',
      }),
    ),
    handover_metro_area: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
        examples: ['met:29381993:NYC'],
      }),
    ),
    handover_metro_area_network: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
        examples: ['191239810'],
      }),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    name: Type.Optional(Type.String({ maxLength: 160, description: 'Name of the product' })),
    physical_port_speed: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
        }),
        Type.Null(),
      ]),
    ),
    provider_vlans: Type.Optional(
      Type.Union([Type.Literal('single'), Type.Literal('multi')], {
        description: 'The `NetworkService` provides `single` or `multi`ple vlans.',
      }),
    ),
    resource_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('connection'),
          Type.Literal('demarc'),
          Type.Literal('network_service'),
          Type.Literal('network_service_config'),
        ],
        {
          description: 'The resource type refers to an ix-api resource.\n',
          examples: ['network_service'],
        },
      ),
    ),
    service_metro_area: Type.Optional(
      Type.String({
        description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
        examples: ['met:213913485:LON'],
      }),
    ),
    service_metro_area_network: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
        examples: ['9123843'],
      }),
    ),
    service_provider: Type.Optional(
      Type.String({
        description: 'The name of the provider providing the service.\n',
        examples: ['AWS'],
      }),
    ),
    service_provider_pop: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 16,
          description: 'The datacenter description of the partner NNI to the\nservice provider.\n',
          examples: ['INX6'],
        }),
        Type.Null(),
      ]),
    ),
    service_provider_region: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The service provider offers the network service for a\nspecific region.\n',
          examples: ['eu-central-1'],
        }),
        Type.Null(),
      ]),
    ),
    service_provider_workflow: Type.Optional(
      Type.Union([Type.Literal('exchange_first'), Type.Literal('provider_first')], {
        description:
          'When the workflow is `provider_first` the subscriber creates\na circuit with the cloud provider and provides a `cloud_key` for filtering\nthe product-offerings.\n\nIf the workflow is `exchange_first` the IX will create\nthe cloud circuit on the provider side.\n',
        examples: ['exchange_first'],
      }),
    ),
    type: Type.String({ examples: ['cloud_vc'] }),
    upgrade_allowed: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the service can be migrated to\na higher bandwidth.',
      }),
    ),
  },
  { ref: 'CloudNetworkProductOfferingPartial', description: 'Cloud Network Product Offering' },
)

export type CloudNetworkProductOfferingPartial = Static<
  typeof CloudNetworkProductOfferingPartialSchema
>

export const CloudNetworkProductOfferingSchema = Type.Intersect(
  [
    CloudNetworkProductOfferingPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'CloudNetworkProductOffering' },
)

export type CloudNetworkProductOffering = Static<typeof CloudNetworkProductOfferingSchema>

export const CloudNetworkServicePartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
        }),
        Type.Null(),
      ]),
    ),
    charged_until: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    cloud_key: Type.Optional(Type.String()),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    decommission_at: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    diversity: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Same value as the corresponding `ProductOffering`.\n\nThe service can be delivered over multiple handovers from\nthe exchange to the `service_provider`.\n\nThe `diversity` denotes the number of handovers between the\nexchange and the service provider. A value of two signals a\nredundant service.\n\nOnly one network service configuration for each `handover` and\n`cloud_vlan` can be created.',
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String()),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    nsc_required_contact_roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
        readOnly: true,
      }),
    ),
    product_offering: Type.Optional(Type.String()),
    provider_ref: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'For a cloud network service with the exchange first\nworkflow, the `provider_ref` will be a reference\nto a resource of the cloud provider. (E.g. the UUID of\na virtual circuit.)\n\nThe `provider_ref` is managed by the exchange and its\nmeaning may vary between different cloud services.\n',
          examples: ['331050d5-76fb-498b-b72a-248520278fbd'],
        }),
        Type.Null(),
      ]),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('requested'),
        Type.Literal('allocated'),
        Type.Literal('testing'),
        Type.Literal('production'),
        Type.Literal('production_change_pending'),
        Type.Literal('decommission_requested'),
        Type.Literal('decommissioned'),
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('operator'),
        Type.Literal('scheduled'),
      ]),
    ),
    status: Type.Optional(Type.Array(StatusSchema)),
    type: Type.String({ examples: ['cloud_vc'] }),
  },
  { ref: 'CloudNetworkServicePartial', description: 'Cloud Network Service' },
)

export type CloudNetworkServicePartial = Static<typeof CloudNetworkServicePartialSchema>

export const CloudNetworkServiceSchema = Type.Intersect(
  [
    CloudNetworkServicePartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'CloudNetworkService' },
)

export type CloudNetworkService = Static<typeof CloudNetworkServiceSchema>

export const VLanConfigDot1QPartialSchema = Type.Object(
  {
    vlan: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 4094, description: 'A VLAN tag\n', examples: [23] }),
    ),
    vlan_ethertype: Type.Optional(
      Type.Union([Type.Literal('0x8100'), Type.Literal('0x88a8'), Type.Literal('0x9100')], {
        description: 'The ethertype of the vlan in hexadecimal notation.',
        default: '0x8100',
      }),
    ),
    vlan_type: Type.String({ examples: ['dot1q'] }),
  },
  { ref: 'VLanConfigDot1QPartial', description: 'A Dot1Q vlan configuration' },
)

export type VLanConfigDot1QPartial = Static<typeof VLanConfigDot1QPartialSchema>

export const VLanConfigDot1QSchema = Type.Intersect(
  [VLanConfigDot1QPartialSchema, Type.Object({}, { required: ['vlan', 'vlan_type'] })],
  { ref: 'VLanConfigDot1Q' },
)

export type VLanConfigDot1Q = Static<typeof VLanConfigDot1QSchema>

export const VLanConfigQinQPartialSchema = Type.Object(
  {
    inner_vlan: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 4094,
        description: 'The inner VLAN id.\n',
        examples: [200],
      }),
    ),
    outer_vlan: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 4094,
        description: 'The outer VLAN id.\n',
        examples: [200],
      }),
    ),
    outer_vlan_ethertype: Type.Optional(
      Type.Union([Type.Literal('0x8100'), Type.Literal('0x88a8'), Type.Literal('0x9100')], {
        description: 'The ethertype of the outer tag in hexadecimal notation.',
        default: '0x8100',
      }),
    ),
    vlan_type: Type.String({ examples: ['dot1q'] }),
  },
  { ref: 'VLanConfigQinQPartial', description: 'A QinQ vlan configuration' },
)

export type VLanConfigQinQPartial = Static<typeof VLanConfigQinQPartialSchema>

export const VLanConfigQinQSchema = Type.Intersect(
  [
    VLanConfigQinQPartialSchema,
    Type.Object({}, { required: ['outer_vlan', 'inner_vlan', 'vlan_type'] }),
  ],
  { ref: 'VLanConfigQinQ' },
)

export type VLanConfigQinQ = Static<typeof VLanConfigQinQSchema>

export const VLanConfigPortPartialSchema = Type.Object(
  { vlan_type: Type.String({ examples: ['port'] }) },
  { ref: 'VLanConfigPortPartial', description: 'A Port vlan configuration' },
)

export type VLanConfigPortPartial = Static<typeof VLanConfigPortPartialSchema>

export const VLanConfigPortSchema = Type.Intersect(
  [VLanConfigPortPartialSchema, Type.Object({}, { required: ['vlan_type'] })],
  { ref: 'VLanConfigPort' },
)

export type VLanConfigPort = Static<typeof VLanConfigPortSchema>

export const VlanConfigSchema = Type.Union(
  [
    Type.Intersect([VLanConfigDot1QSchema, Type.Object({ vlan_type: Type.Literal('dot1q') })]),
    Type.Intersect([VLanConfigQinQSchema, Type.Object({ vlan_type: Type.Literal('qinq') })]),
    Type.Intersect([VLanConfigPortSchema, Type.Object({ vlan_type: Type.Literal('port') })]),
  ],
  {
    ref: 'VlanConfig',
    description:
      'The vlan configuration defines how the service\nis made available on the connection.',
  },
)

export type VlanConfig = Static<typeof VlanConfigSchema>

export const CloudNetworkServiceConfigPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    charged_until: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    cloud_vlan: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 4094,
          description:
            'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
        }),
        Type.Null(),
      ]),
    ),
    connection: Type.Optional(
      Type.String({
        description: 'The id of the connection to use for this `NetworkServiceConfig`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    decommission_at: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    handover: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
        examples: [1],
      }),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_feature_configs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      }),
    ),
    network_service: Type.Optional(
      Type.String({ description: 'The id of the configured network service.' }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('requested'),
        Type.Literal('allocated'),
        Type.Literal('testing'),
        Type.Literal('production'),
        Type.Literal('production_change_pending'),
        Type.Literal('decommission_requested'),
        Type.Literal('decommissioned'),
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('operator'),
        Type.Literal('scheduled'),
      ]),
    ),
    status: Type.Optional(Type.Array(StatusSchema)),
    type: Type.String({ examples: ['cloud_vc'] }),
    vlan_config: Type.Optional(VlanConfigSchema),
  },
  { ref: 'CloudNetworkServiceConfigPartial', description: 'Cloud Network Service Config' },
)

export type CloudNetworkServiceConfigPartial = Static<typeof CloudNetworkServiceConfigPartialSchema>

export const CloudNetworkServiceConfigSchema = Type.Intersect(
  [
    CloudNetworkServiceConfigPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'CloudNetworkServiceConfig' },
)

export type CloudNetworkServiceConfig = Static<typeof CloudNetworkServiceConfigSchema>

export const CloudNetworkServiceConfigRequestPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    cloud_vlan: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 4094,
          description:
            'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
        }),
        Type.Null(),
      ]),
    ),
    connection: Type.Optional(
      Type.String({
        description: 'The id of the connection to use for this `NetworkServiceConfig`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    handover: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
        examples: [1],
      }),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_feature_configs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      }),
    ),
    network_service: Type.Optional(
      Type.String({ description: 'The id of the `NetworkService` to configure.' }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    type: Type.String({ examples: ['cloud_vc'] }),
    vlan_config: Type.Optional(VlanConfigSchema),
  },
  {
    ref: 'CloudNetworkServiceConfigRequestPartial',
    description: 'Cloud Network Service Config Request',
  },
)

export type CloudNetworkServiceConfigRequestPartial = Static<
  typeof CloudNetworkServiceConfigRequestPartialSchema
>

export const CloudNetworkServiceConfigRequestSchema = Type.Intersect(
  [
    CloudNetworkServiceConfigRequestPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'CloudNetworkServiceConfigRequest' },
)

export type CloudNetworkServiceConfigRequest = Static<typeof CloudNetworkServiceConfigRequestSchema>

export const CloudNetworkServiceConfigUpdatePartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    cloud_vlan: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 4094,
          description:
            'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
        }),
        Type.Null(),
      ]),
    ),
    connection: Type.Optional(
      Type.String({
        description: 'The id of the connection to use for this `NetworkServiceConfig`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    handover: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
        examples: [1],
      }),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_feature_configs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    type: Type.String({ examples: ['cloud_vc'] }),
    vlan_config: Type.Optional(VlanConfigSchema),
  },
  {
    ref: 'CloudNetworkServiceConfigUpdatePartial',
    description: 'Cloud Network Service Config Update',
  },
)

export type CloudNetworkServiceConfigUpdatePartial = Static<
  typeof CloudNetworkServiceConfigUpdatePartialSchema
>

export const CloudNetworkServiceConfigUpdateSchema = Type.Intersect(
  [
    CloudNetworkServiceConfigUpdatePartialSchema,
    Type.Object(
      {},
      {
        required: [
          'managing_account',
          'consuming_account',
          'vlan_config',
          'billing_account',
          'role_assignments',
          'connection',
          'handover',
          'cloud_vlan',
          'type',
        ],
      },
    ),
  ],
  { ref: 'CloudNetworkServiceConfigUpdate' },
)

export type CloudNetworkServiceConfigUpdate = Static<typeof CloudNetworkServiceConfigUpdateSchema>

export const CloudNetworkServiceRequestPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
        }),
        Type.Null(),
      ]),
    ),
    cloud_key: Type.Optional(Type.String()),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    product_offering: Type.Optional(Type.String()),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    type: Type.String({ examples: ['cloud_vc'] }),
  },
  { ref: 'CloudNetworkServiceRequestPartial', description: 'Cloud Network Service Request' },
)

export type CloudNetworkServiceRequestPartial = Static<
  typeof CloudNetworkServiceRequestPartialSchema
>

export const CloudNetworkServiceRequestSchema = Type.Intersect(
  [
    CloudNetworkServiceRequestPartialSchema,
    Type.Object(
      {},
      {
        required: [
          'product_offering',
          'managing_account',
          'consuming_account',
          'billing_account',
          'cloud_key',
          'type',
        ],
      },
    ),
  ],
  { ref: 'CloudNetworkServiceRequest' },
)

export type CloudNetworkServiceRequest = Static<typeof CloudNetworkServiceRequestSchema>

export const ConnectionPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    lacp_timeout: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('slow'), Type.Literal('fast')], {
          description:
            'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
          examples: ['slow'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('lag_lacp'),
          Type.Literal('lag_static'),
          Type.Literal('flex_ethernet'),
          Type.Literal('standalone'),
        ],
        {
          description:
            'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
          examples: ['lag_lacp'],
        },
      ),
    ),
    name: Type.Optional(Type.String({ maxLength: 80 })),
    outer_vlan_ethertypes: Type.Optional(
      Type.Array(
        Type.Optional(
          Type.Union([Type.Literal('0x8100'), Type.Literal('0x88a8'), Type.Literal('0x9100')], {
            default: '0x8100',
          }),
        ),
        {
          description: 'The ethertype of the outer tag in hexadecimal notation.\n',
          examples: [['0x8100']],
        },
      ),
    ),
    ports: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'References to the port belonging to this connection. Typically\nall ports within one connection are distributed over the same\ndevice.\n',
        examples: [['ID23', '42', '5']],
      }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    speed: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Shows the total bandwidth of the connection in Mbit/s.\n',
          examples: [20000],
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('requested'),
        Type.Literal('allocated'),
        Type.Literal('testing'),
        Type.Literal('production'),
        Type.Literal('production_change_pending'),
        Type.Literal('decommission_requested'),
        Type.Literal('decommissioned'),
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('operator'),
        Type.Literal('scheduled'),
      ]),
    ),
    status: Type.Optional(Type.Array(StatusSchema)),
    vlan_types: Type.Optional(
      Type.Array(Type.Union([Type.Literal('port'), Type.Literal('dot1q'), Type.Literal('qinq')]), {
        description: 'A list of vlan config types you can configure using\nthis connection.',
      }),
    ),
  },
  { ref: 'ConnectionPartial', description: 'Connection' },
)

export type ConnectionPartial = Static<typeof ConnectionPartialSchema>

export const ConnectionSchema = Type.Intersect(
  [
    ConnectionPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'Connection' },
)

export type Connection = Static<typeof ConnectionSchema>

export const ConnectionRequestPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    lacp_timeout: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('slow'), Type.Literal('fast')], {
          description:
            'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
          examples: ['slow'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('lag_lacp'),
          Type.Literal('lag_static'),
          Type.Literal('flex_ethernet'),
          Type.Literal('standalone'),
        ],
        {
          description:
            'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
          examples: ['lag_lacp'],
        },
      ),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    speed: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Shows the total bandwidth of the connection in Mbit/s.\n',
          examples: [20000],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ConnectionRequestPartial', description: 'Connection Request' },
)

export type ConnectionRequestPartial = Static<typeof ConnectionRequestPartialSchema>

export const ConnectionRequestSchema = Type.Intersect(
  [
    ConnectionRequestPartialSchema,
    Type.Object(
      {},
      {
        required: [
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'mode',
        ],
      },
    ),
  ],
  { ref: 'ConnectionRequest' },
)

export type ConnectionRequest = Static<typeof ConnectionRequestSchema>

export const ConnectionUpdatePartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    lacp_timeout: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('slow'), Type.Literal('fast')], {
          description:
            'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
          examples: ['slow'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('lag_lacp'),
          Type.Literal('lag_static'),
          Type.Literal('flex_ethernet'),
          Type.Literal('standalone'),
        ],
        {
          description:
            'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
          examples: ['lag_lacp'],
        },
      ),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    speed: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Shows the total bandwidth of the connection in Mbit/s.\n',
          examples: [20000],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ConnectionUpdatePartial', description: 'Connection Update' },
)

export type ConnectionUpdatePartial = Static<typeof ConnectionUpdatePartialSchema>

export const ConnectionUpdateSchema = Type.Intersect(
  [
    ConnectionUpdatePartialSchema,
    Type.Object(
      {},
      {
        required: [
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'mode',
        ],
      },
    ),
  ],
  { ref: 'ConnectionUpdate' },
)

export type ConnectionUpdate = Static<typeof ConnectionUpdateSchema>

export const ConsumablePartialSchema = Type.Object(
  {
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
  },
  { ref: 'ConsumablePartial', description: 'Consumable' },
)

export type ConsumablePartial = Static<typeof ConsumablePartialSchema>

export const ConsumableSchema = Type.Intersect(
  [ConsumablePartialSchema, Type.Object({}, { required: ['consuming_account'] })],
  { ref: 'Consumable' },
)

export type Consumable = Static<typeof ConsumableSchema>

export const ContactPartialSchema = Type.Object(
  {
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 80,
          description: 'The email of the legal company entity.\n',
          examples: ['info@moon-peer.net'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String()),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'A name of a person or an organisation',
          examples: ['Some A. Name'],
        }),
        Type.Null(),
      ]),
    ),
    telephone: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 40,
          description: 'The telephone number in E.164 Phone Number Formatting',
          examples: ['+442071838750'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ContactPartial', description: 'Contact' },
)

export type ContactPartial = Static<typeof ContactPartialSchema>

export const ContactSchema = Type.Intersect(
  [
    ContactPartialSchema,
    Type.Object({}, { required: ['managing_account', 'consuming_account', 'id'] }),
  ],
  { ref: 'Contact' },
)

export type Contact = Static<typeof ContactSchema>

export const ContactRequestPartialSchema = Type.Object(
  {
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 80,
          description: 'The email of the legal company entity.\n',
          examples: ['info@moon-peer.net'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'A name of a person or an organisation',
          examples: ['Some A. Name'],
        }),
        Type.Null(),
      ]),
    ),
    telephone: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 40,
          description: 'The telephone number in E.164 Phone Number Formatting',
          examples: ['+442071838750'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ContactRequestPartial', description: 'A contact creation request' },
)

export type ContactRequestPartial = Static<typeof ContactRequestPartialSchema>

export const ContactRequestSchema = Type.Intersect(
  [
    ContactRequestPartialSchema,
    Type.Object({}, { required: ['managing_account', 'consuming_account'] }),
  ],
  { ref: 'ContactRequest' },
)

export type ContactRequest = Static<typeof ContactRequestSchema>

export const ContactUpdatePartialSchema = Type.Object(
  {
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 80,
          description: 'The email of the legal company entity.\n',
          examples: ['info@moon-peer.net'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'A name of a person or an organisation',
          examples: ['Some A. Name'],
        }),
        Type.Null(),
      ]),
    ),
    telephone: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 40,
          description: 'The telephone number in E.164 Phone Number Formatting',
          examples: ['+442071838750'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ContactUpdatePartial', description: 'A contact update' },
)

export type ContactUpdatePartial = Static<typeof ContactUpdatePartialSchema>

export const ContactUpdateSchema = Type.Intersect(
  [
    ContactUpdatePartialSchema,
    Type.Object({}, { required: ['managing_account', 'consuming_account'] }),
  ],
  { ref: 'ContactUpdate' },
)

export type ContactUpdate = Static<typeof ContactUpdateSchema>

export const ContactablePartialSchema = Type.Object(
  {
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
  },
  { ref: 'ContactablePartial', description: 'Contactable' },
)

export type ContactablePartial = Static<typeof ContactablePartialSchema>

export const ContactableSchema = Type.Intersect(
  [ContactablePartialSchema, Type.Object({}, { required: ['role_assignments'] })],
  { ref: 'Contactable' },
)

export type Contactable = Static<typeof ContactableSchema>

export const DenyMemberJoiningRulePartialSchema = Type.Object(
  {
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
        examples: ['2381982'],
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String()),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_service: Type.Optional(Type.String()),
    type: Type.String({ examples: ['deny'] }),
  },
  { ref: 'DenyMemberJoiningRulePartial', description: 'A rule for members joining a private vlan' },
)

export type DenyMemberJoiningRulePartial = Static<typeof DenyMemberJoiningRulePartialSchema>

export const DenyMemberJoiningRuleSchema = Type.Intersect(
  [
    DenyMemberJoiningRulePartialSchema,
    Type.Object(
      {},
      { required: ['managing_account', 'consuming_account', 'id', 'network_service', 'type'] },
    ),
  ],
  { ref: 'DenyMemberJoiningRule' },
)

export type DenyMemberJoiningRule = Static<typeof DenyMemberJoiningRuleSchema>

export const DenyMemberJoiningRuleRequestPartialSchema = Type.Object(
  {
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
        examples: ['2381982'],
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_service: Type.Optional(Type.String()),
    type: Type.String({ examples: ['deny'] }),
  },
  { ref: 'DenyMemberJoiningRuleRequestPartial', description: 'A new vlan member joining rule' },
)

export type DenyMemberJoiningRuleRequestPartial = Static<
  typeof DenyMemberJoiningRuleRequestPartialSchema
>

export const DenyMemberJoiningRuleRequestSchema = Type.Intersect(
  [
    DenyMemberJoiningRuleRequestPartialSchema,
    Type.Object(
      {},
      { required: ['managing_account', 'consuming_account', 'network_service', 'type'] },
    ),
  ],
  { ref: 'DenyMemberJoiningRuleRequest' },
)

export type DenyMemberJoiningRuleRequest = Static<typeof DenyMemberJoiningRuleRequestSchema>

export const DenyMemberJoiningRuleUpdatePartialSchema = Type.Object(
  {
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
        examples: ['2381982'],
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    type: Type.String({ examples: ['deny'] }),
  },
  { ref: 'DenyMemberJoiningRuleUpdatePartial', description: 'A vlan member joining rule update' },
)

export type DenyMemberJoiningRuleUpdatePartial = Static<
  typeof DenyMemberJoiningRuleUpdatePartialSchema
>

export const DenyMemberJoiningRuleUpdateSchema = Type.Intersect(
  [
    DenyMemberJoiningRuleUpdatePartialSchema,
    Type.Object({}, { required: ['managing_account', 'consuming_account', 'type'] }),
  ],
  { ref: 'DenyMemberJoiningRuleUpdate' },
)

export type DenyMemberJoiningRuleUpdate = Static<typeof DenyMemberJoiningRuleUpdateSchema>

export const DeviceCapabilityPartialSchema = Type.Object(
  {
    availability: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Count of available ports on device\n',
        examples: [23],
        readOnly: true,
      }),
    ),
    max_lag: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 32767,
        description: 'Maximum count of ports which can be bundled to a max_lag',
        examples: [8],
        readOnly: true,
      }),
    ),
    media_type: Type.Optional(
      Type.String({
        maxLength: 20,
        description: 'The media type of the port (e.g. 1000BASE-LX, 10GBASE-LR, ...)\n',
        examples: ['1000BASE-LX'],
        readOnly: true,
      }),
    ),
    speed: Type.Optional(
      Type.Integer({ description: 'Speed of port in Mbit/s\n', examples: [1000], readOnly: true }),
    ),
  },
  { ref: 'DeviceCapabilityPartial', description: 'Device Capability' },
)

export type DeviceCapabilityPartial = Static<typeof DeviceCapabilityPartialSchema>

export const DeviceCapabilitySchema = Type.Intersect(
  [DeviceCapabilityPartialSchema, Type.Object({})],
  { ref: 'DeviceCapability' },
)

export type DeviceCapability = Static<typeof DeviceCapabilitySchema>

export const DevicePartialSchema = Type.Object(
  {
    capabilities: Type.Optional(Type.Array(DeviceCapabilitySchema)),
    facility: Type.Optional(
      Type.String({
        description: 'Identifier of the facility where the device\nis physically based.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    name: Type.Optional(
      Type.String({
        maxLength: 180,
        description: 'Name of the device\n',
        examples: ['edge2.moon.space-ix.net'],
      }),
    ),
    pop: Type.Optional(Type.String({ description: 'The `PointOfPresence` the device is in.' })),
  },
  { ref: 'DevicePartial', description: 'Device' },
)

export type DevicePartial = Static<typeof DevicePartialSchema>

export const DeviceSchema = Type.Intersect(
  [DevicePartialSchema, Type.Object({}, { required: ['name', 'pop', 'id'] })],
  { ref: 'Device' },
)

export type Device = Static<typeof DeviceSchema>

export const DeviceConnectionPartialSchema = Type.Object(
  {
    capacity_max: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    connected_device: Type.Optional(Type.String()),
    device: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ maxLength: 80 })),
  },
  { ref: 'DeviceConnectionPartial', description: 'Device Connection' },
)

export type DeviceConnectionPartial = Static<typeof DeviceConnectionPartialSchema>

export const DeviceConnectionSchema = Type.Intersect(
  [
    DeviceConnectionPartialSchema,
    Type.Object({}, { required: ['capacity_max', 'device', 'connected_device', 'id'] }),
  ],
  { ref: 'DeviceConnection' },
)

export type DeviceConnection = Static<typeof DeviceConnectionSchema>

export const EventPartialSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ readOnly: true })),
    payload: Type.Optional(Type.Object({})),
    serial: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    type: Type.Optional(Type.String()),
  },
  { ref: 'EventPartial', description: 'Event' },
)

export type EventPartial = Static<typeof EventPartialSchema>

export const EventSchema = Type.Intersect(
  [EventPartialSchema, Type.Object({}, { required: ['serial', 'type', 'payload', 'timestamp'] })],
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const ExchangeLanNetworkProductOfferingPartialSchema = Type.Object(
  {
    bandwidth_max: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
        }),
        Type.Null(),
      ]),
    ),
    bandwidth_min: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'When configuring access to the network service, at least\nthis `capacity` must be provided.',
        }),
        Type.Null(),
      ]),
    ),
    display_name: Type.Optional(Type.String({ maxLength: 256 })),
    downgrade_allowed: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the service can be migrated to\na lower bandwidth.',
      }),
    ),
    exchange_lan_network_service: Type.Optional(
      Type.String({ description: 'The id of the exchange lan network service.' }),
    ),
    handover_metro_area: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
        examples: ['met:29381993:NYC'],
      }),
    ),
    handover_metro_area_network: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
        examples: ['191239810'],
      }),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    name: Type.Optional(Type.String({ maxLength: 160, description: 'Name of the product' })),
    physical_port_speed: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
        }),
        Type.Null(),
      ]),
    ),
    provider_vlans: Type.Optional(
      Type.Union([Type.Literal('single'), Type.Literal('multi')], {
        description: 'The `NetworkService` provides `single` or `multi`ple vlans.',
      }),
    ),
    resource_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('connection'),
          Type.Literal('demarc'),
          Type.Literal('network_service'),
          Type.Literal('network_service_config'),
        ],
        {
          description: 'The resource type refers to an ix-api resource.\n',
          examples: ['network_service'],
        },
      ),
    ),
    service_metro_area: Type.Optional(
      Type.String({
        description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
        examples: ['met:213913485:LON'],
      }),
    ),
    service_metro_area_network: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
        examples: ['9123843'],
      }),
    ),
    service_provider: Type.Optional(
      Type.String({
        description: 'The name of the provider providing the service.\n',
        examples: ['AWS'],
      }),
    ),
    type: Type.String({ examples: ['exchange_lan'] }),
    upgrade_allowed: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the service can be migrated to\na higher bandwidth.',
      }),
    ),
  },
  {
    ref: 'ExchangeLanNetworkProductOfferingPartial',
    description: 'Exchange Lan Network Product Offering',
  },
)

export type ExchangeLanNetworkProductOfferingPartial = Static<
  typeof ExchangeLanNetworkProductOfferingPartialSchema
>

export const ExchangeLanNetworkProductOfferingSchema = Type.Intersect(
  [
    ExchangeLanNetworkProductOfferingPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'ExchangeLanNetworkProductOffering' },
)

export type ExchangeLanNetworkProductOffering = Static<
  typeof ExchangeLanNetworkProductOfferingSchema
>

export const ExchangeLanNetworkServicePartialSchema = Type.Object(
  {
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String()),
    ixfdb_ixid: Type.Optional(
      Type.Union([Type.Integer({ description: 'id of ixfdb' }), Type.Null()]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    metro_area_network: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroAreaNetwork` where\nthe exchange lan network service is directly provided.\n\nSame as `service_metro_area_network` on the related\n`ProductOffering`.\n',
        examples: ['man:293225:LON2'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 40,
        description: 'Exchange-dependent service name, will be shown on the invoice.',
      }),
    ),
    network_features: Type.Optional(Type.Array(Type.String())),
    nsc_required_contact_roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
        readOnly: true,
      }),
    ),
    peeringdb_ixid: Type.Optional(
      Type.Union([Type.Integer({ description: 'PeeringDB ixid' }), Type.Null()]),
    ),
    product_offering: Type.Optional(Type.String({ description: '*deprecation notice*' })),
    state: Type.Optional(
      Type.Union([
        Type.Literal('requested'),
        Type.Literal('allocated'),
        Type.Literal('testing'),
        Type.Literal('production'),
        Type.Literal('production_change_pending'),
        Type.Literal('decommission_requested'),
        Type.Literal('decommissioned'),
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('operator'),
        Type.Literal('scheduled'),
      ]),
    ),
    status: Type.Optional(Type.Array(StatusSchema)),
    subnet_v4: Type.Optional(
      Type.String({
        description:
          'IPv4 subnet in [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\nCIDR notation.\n',
        examples: ['23.142.52.0/21'],
      }),
    ),
    subnet_v6: Type.Optional(
      Type.String({
        description: 'IPv6 subnet in hexadecimal colon separated CIDR notation.\n',
        examples: ['2001:23:42::/48'],
      }),
    ),
    type: Type.String({ examples: ['exchange_lan'] }),
  },
  { ref: 'ExchangeLanNetworkServicePartial', description: 'Exchange Lan Network Service' },
)

export type ExchangeLanNetworkServicePartial = Static<typeof ExchangeLanNetworkServicePartialSchema>

export const ExchangeLanNetworkServiceSchema = Type.Intersect(
  [
    ExchangeLanNetworkServicePartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'ExchangeLanNetworkService' },
)

export type ExchangeLanNetworkService = Static<typeof ExchangeLanNetworkServiceSchema>

export const ExchangeLanNetworkServiceConfigPartialSchema = Type.Object(
  {
    asns: Type.Optional(Type.Array(Type.Integer({ minimum: 0, maximum: 4294967295 }))),
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        Type.Null(),
      ]),
    ),
    charged_until: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    connection: Type.Optional(
      Type.String({
        description: 'The id of the connection to use for this `NetworkServiceConfig`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    decommission_at: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    ips: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
        readOnly: true,
      }),
    ),
    listed: Type.Optional(
      Type.Boolean({ description: 'The customer wants to be featured on the member list' }),
    ),
    macs: Type.Optional(Type.Array(Type.String(), { description: 'A list of mac-address IDs.' })),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_feature_configs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      }),
    ),
    network_service: Type.Optional(
      Type.String({ description: 'The id of the configured network service.' }),
    ),
    product_offering: Type.Optional(
      Type.String({
        description:
          'The product offering must match the type `exchange_lan`\nand must refer to the related network service through\nthe `exchange_lan_network_service` property.',
      }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('requested'),
        Type.Literal('allocated'),
        Type.Literal('testing'),
        Type.Literal('production'),
        Type.Literal('production_change_pending'),
        Type.Literal('decommission_requested'),
        Type.Literal('decommissioned'),
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('operator'),
        Type.Literal('scheduled'),
      ]),
    ),
    status: Type.Optional(Type.Array(StatusSchema)),
    type: Type.String({ examples: ['exchange_lan'] }),
    vlan_config: Type.Optional(VlanConfigSchema),
  },
  {
    ref: 'ExchangeLanNetworkServiceConfigPartial',
    description: 'Exchange Lan Network Service Config',
  },
)

export type ExchangeLanNetworkServiceConfigPartial = Static<
  typeof ExchangeLanNetworkServiceConfigPartialSchema
>

export const ExchangeLanNetworkServiceConfigSchema = Type.Intersect(
  [
    ExchangeLanNetworkServiceConfigPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'ExchangeLanNetworkServiceConfig' },
)

export type ExchangeLanNetworkServiceConfig = Static<typeof ExchangeLanNetworkServiceConfigSchema>

export const ExchangeLanNetworkServiceConfigRequestPartialSchema = Type.Object(
  {
    asns: Type.Optional(Type.Array(Type.Integer({ minimum: 0, maximum: 4294967295 }))),
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        Type.Null(),
      ]),
    ),
    connection: Type.Optional(
      Type.String({
        description: 'The id of the connection to use for this `NetworkServiceConfig`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    ips: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
        readOnly: true,
      }),
    ),
    listed: Type.Optional(
      Type.Boolean({ description: 'The customer wants to be featured on the member list' }),
    ),
    macs: Type.Optional(Type.Array(Type.String(), { description: 'A list of mac-address IDs.' })),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_feature_configs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      }),
    ),
    network_service: Type.Optional(
      Type.String({ description: 'The id of the `NetworkService` to configure.' }),
    ),
    product_offering: Type.Optional(
      Type.String({
        description:
          'The product offering must match the type `exchange_lan`\nand must refer to the related network service through\nthe `exchange_lan_network_service` property.',
      }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    type: Type.String({ examples: ['exchange_lan'] }),
    vlan_config: Type.Optional(VlanConfigSchema),
  },
  {
    ref: 'ExchangeLanNetworkServiceConfigRequestPartial',
    description: 'Exchange Lan Network Service Config Request',
  },
)

export type ExchangeLanNetworkServiceConfigRequestPartial = Static<
  typeof ExchangeLanNetworkServiceConfigRequestPartialSchema
>

export const ExchangeLanNetworkServiceConfigRequestSchema = Type.Intersect(
  [
    ExchangeLanNetworkServiceConfigRequestPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'ExchangeLanNetworkServiceConfigRequest' },
)

export type ExchangeLanNetworkServiceConfigRequest = Static<
  typeof ExchangeLanNetworkServiceConfigRequestSchema
>

export const ExchangeLanNetworkServiceConfigUpdatePartialSchema = Type.Object(
  {
    asns: Type.Optional(Type.Array(Type.Integer({ minimum: 0, maximum: 4294967295 }))),
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        Type.Null(),
      ]),
    ),
    connection: Type.Optional(
      Type.String({
        description: 'The id of the connection to use for this `NetworkServiceConfig`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    ips: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
        readOnly: true,
      }),
    ),
    listed: Type.Optional(
      Type.Boolean({ description: 'The customer wants to be featured on the member list' }),
    ),
    macs: Type.Optional(Type.Array(Type.String(), { description: 'A list of mac-address IDs.' })),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_feature_configs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    type: Type.String({ examples: ['exchange_lan'] }),
    vlan_config: Type.Optional(VlanConfigSchema),
  },
  {
    ref: 'ExchangeLanNetworkServiceConfigUpdatePartial',
    description: 'Exchange Lan Network Service Config Update',
  },
)

export type ExchangeLanNetworkServiceConfigUpdatePartial = Static<
  typeof ExchangeLanNetworkServiceConfigUpdatePartialSchema
>

export const ExchangeLanNetworkServiceConfigUpdateSchema = Type.Intersect(
  [
    ExchangeLanNetworkServiceConfigUpdatePartialSchema,
    Type.Object(
      {},
      {
        required: [
          'managing_account',
          'consuming_account',
          'vlan_config',
          'billing_account',
          'role_assignments',
          'connection',
          'asns',
          'listed',
          'type',
        ],
      },
    ),
  ],
  { ref: 'ExchangeLanNetworkServiceConfigUpdate' },
)

export type ExchangeLanNetworkServiceConfigUpdate = Static<
  typeof ExchangeLanNetworkServiceConfigUpdateSchema
>

export const ExternalReferencePartialSchema = Type.Object(
  {
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ExternalReferencePartial', description: 'External Reference' },
)

export type ExternalReferencePartial = Static<typeof ExternalReferencePartialSchema>

export const ExternalReferenceSchema = Type.Intersect(
  [ExternalReferencePartialSchema, Type.Object({})],
  { ref: 'ExternalReference' },
)

export type ExternalReference = Static<typeof ExternalReferenceSchema>

export const FacilityPartialSchema = Type.Object(
  {
    address_country: Type.Optional(
      Type.String({
        maxLength: 2,
        description: 'ISO 3166-1 alpha-2 country code, for example DE\n',
        examples: ['US'],
      }),
    ),
    address_locality: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'The locality/city. For example, Mountain View.',
        examples: ['Mountain View'],
      }),
    ),
    address_region: Type.Optional(
      Type.String({ maxLength: 80, description: 'The region. For example, CA', examples: ['CA'] }),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    metro_area: Type.Optional(
      Type.String({
        description: 'Id of the `MetroArea` the DC is located in.\n',
        examples: ['met:93214980:BER'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Name of the Datacenter as called by the operator\n',
        examples: ['Crater DC Moon 1'],
      }),
    ),
    organisation_name: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Name of Datacenter operator\n',
        examples: ['Moon Datacenters'],
      }),
    ),
    peeringdb_facility_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description:
            '[PeeringDB](https://www.peeringdb.com) facitlity ID,\ncan be extracted from the url https://www.peeringdb.com/fac/$id\n',
          examples: [103],
        }),
        Type.Null(),
      ]),
    ),
    pops: Type.Optional(
      Type.Array(Type.String(), { description: 'List of pops in the `Facility`.' }),
    ),
    postal_code: Type.Optional(
      Type.String({
        maxLength: 18,
        description: 'A postal code. For example, 9404',
        examples: ['9409'],
      }),
    ),
    street_address: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'The street address. For example, 1600 Amphitheatre Pkwy.',
        examples: ['1600 Amphitheatre Pkwy.'],
      }),
    ),
  },
  { ref: 'FacilityPartial', description: 'Facility' },
)

export type FacilityPartial = Static<typeof FacilityPartialSchema>

export const FacilitySchema = Type.Intersect(
  [
    FacilityPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'Facility' },
)

export type Facility = Static<typeof FacilitySchema>

export const HealthResponsePartialSchema = Type.Object(
  {
    checks: Type.Optional(
      Type.Record(Type.String(), Type.Record(Type.String(), Type.String()), {
        description:
          'The "checks" object MAY have a number of unique keys,\none for each logical downstream dependency or sub-component.\n\nSince each sub-component may be backed by several nodes\nwith varying health statuses, these keys point to arrays\nof objects. In case of a single-node sub-component\n(or if presence of nodes is not relevant), a single-element\narray SHOULD be used as the value, for consistency.\n\nPlease see\nhttps://tools.ietf.org/id/draft-inadarei-api-health-check-04.html#the-checks-object\nfor details.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A human-friendly description of the service.' }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Is an object containing link relations and URIs [RFC3986]\nfor external links that MAY contain more information about\nthe health of the endpoint.',
      }),
    ),
    notes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array of notes relevant to current state of health.',
      }),
    ),
    output: Type.Optional(
      Type.String({ description: 'Raw error output, in case of "fail" or "warn" states.' }),
    ),
    releaseId: Type.Optional(
      Type.String({
        description: 'Release version of the api implementation.\n',
        examples: ['1.23.0'],
      }),
    ),
    serviceId: Type.Optional(
      Type.String({ description: 'A unique identifier of the service, in the application scope.' }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('pass'), Type.Literal('fail'), Type.Literal('warn')], {
        description: 'status indicates whether the service status is\nacceptable or not.',
      }),
    ),
    version: Type.Optional(
      Type.String({ description: 'Public version of the service.\n', examples: ['1'] }),
    ),
  },
  { ref: 'HealthResponsePartial', description: 'Health Status Response' },
)

export type HealthResponsePartial = Static<typeof HealthResponsePartialSchema>

export const HealthResponseSchema = Type.Intersect(
  [HealthResponsePartialSchema, Type.Object({}, { required: ['status'] })],
  { ref: 'HealthResponse' },
)

export type HealthResponse = Static<typeof HealthResponseSchema>

export const IXPSpecificFeatureFlagPartialSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'The description of the feature flag.\n',
        examples: ['RPKI reject invalid filtering is available'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 20,
        description: 'The name of the feature flag.\n',
        examples: ['RPKI'],
      }),
    ),
  },
  { ref: 'IXPSpecificFeatureFlagPartial', description: 'IXP-Specific Feature Flag' },
)

export type IXPSpecificFeatureFlagPartial = Static<typeof IXPSpecificFeatureFlagPartialSchema>

export const IXPSpecificFeatureFlagSchema = Type.Intersect(
  [IXPSpecificFeatureFlagPartialSchema, Type.Object({}, { required: ['name', 'description'] })],
  { ref: 'IXPSpecificFeatureFlag' },
)

export type IXPSpecificFeatureFlag = Static<typeof IXPSpecificFeatureFlagSchema>

export const ImplementationResponsePartialSchema = Type.Object(
  {
    schema_version: Type.Optional(
      Type.String({
        description: 'Version of the implemented IX-API schema.\n',
        examples: ['2.0.0'],
      }),
    ),
    service_version: Type.Optional(
      Type.String({ description: 'Version of the API service.\n', examples: ['1.23.0'] }),
    ),
    supported_network_feature_config_types: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array of supported network feature config types.\n',
        examples: [['route_server']],
      }),
    ),
    supported_network_feature_types: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array of supported network feature types.\n',
        examples: [['route_server']],
      }),
    ),
    supported_network_service_config_types: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array of supported network service config types.\n',
        examples: [['exchange_lan', 'p2p_vc', 'cloud_vc']],
      }),
    ),
    supported_network_service_types: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array of network service types, supported by the IX.\n',
        examples: [['exchange_lan', 'p2p_vc', 'cloud_vc']],
      }),
    ),
    supported_operations: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array of implemented operations of the ix-api schema.\n',
        examples: [['connections_list', 'connections_read', 'network_service_configs_create']],
      }),
    ),
  },
  { ref: 'ImplementationResponsePartial', description: 'API Implementation' },
)

export type ImplementationResponsePartial = Static<typeof ImplementationResponsePartialSchema>

export const ImplementationResponseSchema = Type.Intersect(
  [
    ImplementationResponsePartialSchema,
    Type.Object(
      {},
      {
        required: [
          'schema_version',
          'supported_network_service_types',
          'supported_network_service_config_types',
          'supported_network_feature_types',
          'supported_network_feature_config_types',
          'supported_operations',
        ],
      },
    ),
  ],
  { ref: 'ImplementationResponse' },
)

export type ImplementationResponse = Static<typeof ImplementationResponseSchema>

export const InvoiceablePartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
  },
  { ref: 'InvoiceablePartial', description: 'Invoiceable' },
)

export type InvoiceablePartial = Static<typeof InvoiceablePartialSchema>

export const InvoiceableSchema = Type.Intersect(
  [InvoiceablePartialSchema, Type.Object({}, { required: ['billing_account'] })],
  { ref: 'Invoiceable' },
)

export type Invoiceable = Static<typeof InvoiceableSchema>

export const IpAddressPartialSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description:
          'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
        examples: ['23.142.52.0'],
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    fqdn: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    prefix_length: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 128,
        description: 'The CIDR ip prefix length\n',
        examples: [23],
      }),
    ),
    valid_not_after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    valid_not_before: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    version: Type.Optional(
      Type.Integer({ description: 'The version of the internet protocol.\n', examples: [4] }),
    ),
  },
  { ref: 'IpAddressPartial', description: 'IP-Address' },
)

export type IpAddressPartial = Static<typeof IpAddressPartialSchema>

export const IpAddressSchema = Type.Intersect(
  [
    IpAddressPartialSchema,
    Type.Object(
      {},
      {
        required: [
          'managing_account',
          'consuming_account',
          'version',
          'address',
          'prefix_length',
          'id',
        ],
      },
    ),
  ],
  { ref: 'IpAddress' },
)

export type IpAddress = Static<typeof IpAddressSchema>

export const IpAddressRequestPartialSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description:
          'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
        examples: ['23.142.52.0'],
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    fqdn: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    prefix_length: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 128,
        description: 'The CIDR ip prefix length\n',
        examples: [23],
      }),
    ),
    valid_not_after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    valid_not_before: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    version: Type.Optional(
      Type.Integer({ description: 'The version of the internet protocol.\n', examples: [4] }),
    ),
  },
  { ref: 'IpAddressRequestPartial', description: 'IP-Address / Prefix allocation Request' },
)

export type IpAddressRequestPartial = Static<typeof IpAddressRequestPartialSchema>

export const IpAddressRequestSchema = Type.Intersect(
  [
    IpAddressRequestPartialSchema,
    Type.Object(
      {},
      {
        required: ['managing_account', 'consuming_account', 'version', 'address', 'prefix_length'],
      },
    ),
  ],
  { ref: 'IpAddressRequest' },
)

export type IpAddressRequest = Static<typeof IpAddressRequestSchema>

export const IpAddressUpdatePartialSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description:
          'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
        examples: ['23.142.52.0'],
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    fqdn: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    prefix_length: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 128,
        description: 'The CIDR ip prefix length\n',
        examples: [23],
      }),
    ),
    valid_not_after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    valid_not_before: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    version: Type.Optional(
      Type.Integer({ description: 'The version of the internet protocol.\n', examples: [4] }),
    ),
  },
  { ref: 'IpAddressUpdatePartial', description: 'IP-Address Update' },
)

export type IpAddressUpdatePartial = Static<typeof IpAddressUpdatePartialSchema>

export const IpAddressUpdateSchema = Type.Intersect(
  [
    IpAddressUpdatePartialSchema,
    Type.Object(
      {},
      {
        required: ['managing_account', 'consuming_account', 'version', 'address', 'prefix_length'],
      },
    ),
  ],
  { ref: 'IpAddressUpdate' },
)

export type IpAddressUpdate = Static<typeof IpAddressUpdateSchema>

export const MP2MPNetworkProductOfferingPartialSchema = Type.Object(
  {
    bandwidth_max: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
        }),
        Type.Null(),
      ]),
    ),
    bandwidth_min: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'When configuring access to the network service, at least\nthis `capacity` must be provided.',
        }),
        Type.Null(),
      ]),
    ),
    display_name: Type.Optional(Type.String({ maxLength: 256 })),
    downgrade_allowed: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the service can be migrated to\na lower bandwidth.',
      }),
    ),
    handover_metro_area: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
        examples: ['met:29381993:NYC'],
      }),
    ),
    handover_metro_area_network: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
        examples: ['191239810'],
      }),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    name: Type.Optional(Type.String({ maxLength: 160, description: 'Name of the product' })),
    physical_port_speed: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
        }),
        Type.Null(),
      ]),
    ),
    provider_vlans: Type.Optional(
      Type.Union([Type.Literal('single'), Type.Literal('multi')], {
        description: 'The `NetworkService` provides `single` or `multi`ple vlans.',
      }),
    ),
    resource_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('connection'),
          Type.Literal('demarc'),
          Type.Literal('network_service'),
          Type.Literal('network_service_config'),
        ],
        {
          description: 'The resource type refers to an ix-api resource.\n',
          examples: ['network_service'],
        },
      ),
    ),
    service_metro_area: Type.Optional(
      Type.String({
        description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
        examples: ['met:213913485:LON'],
      }),
    ),
    service_metro_area_network: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
        examples: ['9123843'],
      }),
    ),
    service_provider: Type.Optional(
      Type.String({
        description: 'The name of the provider providing the service.\n',
        examples: ['AWS'],
      }),
    ),
    type: Type.String({ examples: ['mp2mp_vc'] }),
    upgrade_allowed: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the service can be migrated to\na higher bandwidth.',
      }),
    ),
  },
  { ref: 'MP2MPNetworkProductOfferingPartial', description: 'MP2MP Network Product Offering' },
)

export type MP2MPNetworkProductOfferingPartial = Static<
  typeof MP2MPNetworkProductOfferingPartialSchema
>

export const MP2MPNetworkProductOfferingSchema = Type.Intersect(
  [
    MP2MPNetworkProductOfferingPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'MP2MPNetworkProductOffering' },
)

export type MP2MPNetworkProductOffering = Static<typeof MP2MPNetworkProductOfferingSchema>

export const MP2MPNetworkServicePartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    charged_until: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    decommission_at: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String()),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    member_joining_rules: Type.Optional(Type.Array(Type.String())),
    name: Type.Optional(
      Type.String({
        maxLength: 40,
        description: 'Name of the multi-point to multi-point\nvirtual circuit.',
      }),
    ),
    network_features: Type.Optional(Type.Array(Type.String())),
    nsc_required_contact_roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
        readOnly: true,
      }),
    ),
    product_offering: Type.Optional(Type.String()),
    public: Type.Optional(
      Type.Boolean({
        description:
          'A public mp2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made available.\n\nOther required fields are redacted.',
        default: false,
      }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('requested'),
        Type.Literal('allocated'),
        Type.Literal('testing'),
        Type.Literal('production'),
        Type.Literal('production_change_pending'),
        Type.Literal('decommission_requested'),
        Type.Literal('decommissioned'),
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('operator'),
        Type.Literal('scheduled'),
      ]),
    ),
    status: Type.Optional(Type.Array(StatusSchema)),
    type: Type.String({ examples: ['mp2mp_vc'] }),
  },
  { ref: 'MP2MPNetworkServicePartial', description: 'MP2MP Network Service' },
)

export type MP2MPNetworkServicePartial = Static<typeof MP2MPNetworkServicePartialSchema>

export const MP2MPNetworkServiceSchema = Type.Intersect(
  [
    MP2MPNetworkServicePartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'MP2MPNetworkService' },
)

export type MP2MPNetworkService = Static<typeof MP2MPNetworkServiceSchema>

export const MP2MPNetworkServiceConfigPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        Type.Null(),
      ]),
    ),
    charged_until: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    connection: Type.Optional(
      Type.String({
        description: 'The id of the connection to use for this `NetworkServiceConfig`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    decommission_at: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    macs: Type.Optional(Type.Array(Type.String())),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_feature_configs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      }),
    ),
    network_service: Type.Optional(
      Type.String({ description: 'The id of the configured network service.' }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('requested'),
        Type.Literal('allocated'),
        Type.Literal('testing'),
        Type.Literal('production'),
        Type.Literal('production_change_pending'),
        Type.Literal('decommission_requested'),
        Type.Literal('decommissioned'),
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('operator'),
        Type.Literal('scheduled'),
      ]),
    ),
    status: Type.Optional(Type.Array(StatusSchema)),
    type: Type.String({ examples: ['mp2mp_vc'] }),
    vlan_config: Type.Optional(VlanConfigSchema),
  },
  { ref: 'MP2MPNetworkServiceConfigPartial', description: 'MP2MP Network Service Config' },
)

export type MP2MPNetworkServiceConfigPartial = Static<typeof MP2MPNetworkServiceConfigPartialSchema>

export const MP2MPNetworkServiceConfigSchema = Type.Intersect(
  [
    MP2MPNetworkServiceConfigPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'MP2MPNetworkServiceConfig' },
)

export type MP2MPNetworkServiceConfig = Static<typeof MP2MPNetworkServiceConfigSchema>

export const MP2MPNetworkServiceConfigRequestPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        Type.Null(),
      ]),
    ),
    connection: Type.Optional(
      Type.String({
        description: 'The id of the connection to use for this `NetworkServiceConfig`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    macs: Type.Optional(Type.Array(Type.String())),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_feature_configs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      }),
    ),
    network_service: Type.Optional(
      Type.String({ description: 'The id of the `NetworkService` to configure.' }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    type: Type.String({ examples: ['mp2mp_vc'] }),
    vlan_config: Type.Optional(VlanConfigSchema),
  },
  {
    ref: 'MP2MPNetworkServiceConfigRequestPartial',
    description: 'MP2MP Network Service Config Request',
  },
)

export type MP2MPNetworkServiceConfigRequestPartial = Static<
  typeof MP2MPNetworkServiceConfigRequestPartialSchema
>

export const MP2MPNetworkServiceConfigRequestSchema = Type.Intersect(
  [
    MP2MPNetworkServiceConfigRequestPartialSchema,
    Type.Object(
      {},
      {
        required: [
          'managing_account',
          'consuming_account',
          'network_service',
          'billing_account',
          'role_assignments',
          'connection',
          'vlan_config',
          'type',
        ],
      },
    ),
  ],
  { ref: 'MP2MPNetworkServiceConfigRequest' },
)

export type MP2MPNetworkServiceConfigRequest = Static<typeof MP2MPNetworkServiceConfigRequestSchema>

export const MP2MPNetworkServiceConfigUpdatePartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        Type.Null(),
      ]),
    ),
    connection: Type.Optional(
      Type.String({
        description: 'The id of the connection to use for this `NetworkServiceConfig`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    macs: Type.Optional(Type.Array(Type.String())),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_feature_configs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    type: Type.String({ examples: ['mp2mp_vc'] }),
    vlan_config: Type.Optional(VlanConfigSchema),
  },
  {
    ref: 'MP2MPNetworkServiceConfigUpdatePartial',
    description: 'MP2MP Network Service Config Update',
  },
)

export type MP2MPNetworkServiceConfigUpdatePartial = Static<
  typeof MP2MPNetworkServiceConfigUpdatePartialSchema
>

export const MP2MPNetworkServiceConfigUpdateSchema = Type.Intersect(
  [
    MP2MPNetworkServiceConfigUpdatePartialSchema,
    Type.Object(
      {},
      {
        required: [
          'managing_account',
          'consuming_account',
          'vlan_config',
          'billing_account',
          'role_assignments',
          'connection',
          'type',
        ],
      },
    ),
  ],
  { ref: 'MP2MPNetworkServiceConfigUpdate' },
)

export type MP2MPNetworkServiceConfigUpdate = Static<typeof MP2MPNetworkServiceConfigUpdateSchema>

export const MP2MPNetworkServiceRequestPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 40,
        description: 'Name of the multi-point to multi-point\nvirtual circuit.',
      }),
    ),
    product_offering: Type.Optional(Type.String()),
    public: Type.Optional(
      Type.Boolean({
        description:
          'A public mp2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made available.\n\nOther required fields are redacted.',
        default: false,
      }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    type: Type.String({ examples: ['mp2mp_vc'] }),
  },
  { ref: 'MP2MPNetworkServiceRequestPartial', description: 'MP2MP Network Service Request' },
)

export type MP2MPNetworkServiceRequestPartial = Static<
  typeof MP2MPNetworkServiceRequestPartialSchema
>

export const MP2MPNetworkServiceRequestSchema = Type.Intersect(
  [
    MP2MPNetworkServiceRequestPartialSchema,
    Type.Object(
      {},
      {
        required: [
          'product_offering',
          'managing_account',
          'consuming_account',
          'billing_account',
          'name',
          'type',
        ],
      },
    ),
  ],
  { ref: 'MP2MPNetworkServiceRequest' },
)

export type MP2MPNetworkServiceRequest = Static<typeof MP2MPNetworkServiceRequestSchema>

export const MacAddressPartialSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description: 'Unicast MAC address, formatted hexadecimal values with colons.\n',
        examples: ['42:23:bc:8e:b8:b0'],
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    valid_not_after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    valid_not_before: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
  },
  { ref: 'MacAddressPartial', description: 'MAC-Address' },
)

export type MacAddressPartial = Static<typeof MacAddressPartialSchema>

export const MacAddressSchema = Type.Intersect(
  [
    MacAddressPartialSchema,
    Type.Object({}, { required: ['managing_account', 'consuming_account', 'address', 'id'] }),
  ],
  { ref: 'MacAddress' },
)

export type MacAddress = Static<typeof MacAddressSchema>

export const MacAddressRequestPartialSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description: 'Unicast MAC address, formatted hexadecimal values with colons.\n',
        examples: ['42:23:bc:8e:b8:b0'],
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    valid_not_after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    valid_not_before: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
  },
  { ref: 'MacAddressRequestPartial', description: 'MAC-Address Request' },
)

export type MacAddressRequestPartial = Static<typeof MacAddressRequestPartialSchema>

export const MacAddressRequestSchema = Type.Intersect(
  [
    MacAddressRequestPartialSchema,
    Type.Object({}, { required: ['managing_account', 'consuming_account', 'address'] }),
  ],
  { ref: 'MacAddressRequest' },
)

export type MacAddressRequest = Static<typeof MacAddressRequestSchema>

export const ManageablePartialSchema = Type.Object(
  {
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
  },
  { ref: 'ManageablePartial', description: 'Managed' },
)

export type ManageablePartial = Static<typeof ManageablePartialSchema>

export const ManageableSchema = Type.Intersect(
  [ManageablePartialSchema, Type.Object({}, { required: ['managing_account'] })],
  { ref: 'Manageable' },
)

export type Manageable = Static<typeof ManageableSchema>

export const MemberJoiningRuleSchema = Type.Union(
  [
    Type.Intersect([AllowMemberJoiningRuleSchema, Type.Object({ type: Type.Literal('allow') })]),
    Type.Intersect([DenyMemberJoiningRuleSchema, Type.Object({ type: Type.Literal('deny') })]),
  ],
  { ref: 'MemberJoiningRule', description: 'Polymorphic Member Joining Rule' },
)

export type MemberJoiningRule = Static<typeof MemberJoiningRuleSchema>

export const MemberJoiningRulePartialSchema = Type.Union(
  [
    Type.Intersect([
      AllowMemberJoiningRulePartialSchema,
      Type.Object({ type: Type.Literal('allow') }),
    ]),
    Type.Intersect([
      DenyMemberJoiningRulePartialSchema,
      Type.Object({ type: Type.Literal('deny') }),
    ]),
  ],
  { ref: 'MemberJoiningRulePartial', description: 'Polymorphic Member Joining Rule' },
)

export type MemberJoiningRulePartial = Static<typeof MemberJoiningRulePartialSchema>

export const MemberJoiningRuleRequestSchema = Type.Union(
  [
    Type.Intersect([
      AllowMemberJoiningRuleRequestSchema,
      Type.Object({ type: Type.Literal('allow') }),
    ]),
    Type.Intersect([
      DenyMemberJoiningRuleRequestSchema,
      Type.Object({ type: Type.Literal('deny') }),
    ]),
  ],
  { ref: 'MemberJoiningRuleRequest', description: 'Polymorphic Member Joining Rule Request' },
)

export type MemberJoiningRuleRequest = Static<typeof MemberJoiningRuleRequestSchema>

export const MemberJoiningRuleRequestPartialSchema = Type.Union(
  [
    Type.Intersect([
      AllowMemberJoiningRuleRequestPartialSchema,
      Type.Object({ type: Type.Literal('allow') }),
    ]),
    Type.Intersect([
      DenyMemberJoiningRuleRequestPartialSchema,
      Type.Object({ type: Type.Literal('deny') }),
    ]),
  ],
  {
    ref: 'MemberJoiningRuleRequestPartial',
    description: 'Polymorphic Member Joining Rule Request',
  },
)

export type MemberJoiningRuleRequestPartial = Static<typeof MemberJoiningRuleRequestPartialSchema>

export const MemberJoiningRuleUpdateSchema = Type.Union(
  [
    Type.Intersect([
      AllowMemberJoiningRuleUpdateSchema,
      Type.Object({ type: Type.Literal('allow') }),
    ]),
    Type.Intersect([
      DenyMemberJoiningRuleUpdateSchema,
      Type.Object({ type: Type.Literal('deny') }),
    ]),
  ],
  { ref: 'MemberJoiningRuleUpdate', description: 'Polymorphic Member Joining Rule Update' },
)

export type MemberJoiningRuleUpdate = Static<typeof MemberJoiningRuleUpdateSchema>

export const MemberJoiningRuleUpdatePartialSchema = Type.Union(
  [
    Type.Intersect([
      AllowMemberJoiningRuleUpdatePartialSchema,
      Type.Object({ type: Type.Literal('allow') }),
    ]),
    Type.Intersect([
      DenyMemberJoiningRuleUpdatePartialSchema,
      Type.Object({ type: Type.Literal('deny') }),
    ]),
  ],
  { ref: 'MemberJoiningRuleUpdatePartial', description: 'Polymorphic Member Joining Rule Update' },
)

export type MemberJoiningRuleUpdatePartial = Static<typeof MemberJoiningRuleUpdatePartialSchema>

export const MetroAreaPartialSchema = Type.Object(
  {
    display_name: Type.Optional(
      Type.String({
        maxLength: 64,
        description: 'The name of the metro area. Likely the same as the IATA code.\n',
        examples: ['FRA'],
      }),
    ),
    facilities: Type.Optional(
      Type.Array(Type.String(), { description: 'List of facilities the metro area network.' }),
    ),
    iata_code: Type.Optional(
      Type.String({
        maxLength: 3,
        description: 'The three letter IATA airport code for identiying the\nmetro area.\n',
        examples: ['FRA'],
      }),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    metro_area_networks: Type.Optional(
      Type.Array(Type.String(), { description: 'List of networks in the metro area.' }),
    ),
    un_locode: Type.Optional(
      Type.String({
        maxLength: 6,
        description: 'The UN/LOCODE for identifying the metro area.\n',
        examples: ['DE FRA'],
      }),
    ),
  },
  { ref: 'MetroAreaPartial', description: 'MetroArea' },
)

export type MetroAreaPartial = Static<typeof MetroAreaPartialSchema>

export const MetroAreaSchema = Type.Intersect(
  [
    MetroAreaPartialSchema,
    Type.Object(
      {},
      {
        required: [
          'id',
          'un_locode',
          'iata_code',
          'display_name',
          'facilities',
          'metro_area_networks',
        ],
      },
    ),
  ],
  { ref: 'MetroArea' },
)

export type MetroArea = Static<typeof MetroAreaSchema>

export const MetroAreaNetworkPartialSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ maxLength: 80 })),
    metro_area: Type.Optional(
      Type.String({ description: 'The id of the metro area.\n', examples: ['met:199399:FRA'] }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 32,
        description: 'The name of the metro area network.\n',
        examples: ['MY-IX-FRA1'],
      }),
    ),
    pops: Type.Optional(
      Type.Array(Type.String(), { description: 'List of pops in the metro area network.' }),
    ),
    service_provider: Type.Optional(
      Type.String({
        maxLength: 128,
        description: 'The service provider is operating the network.\nUsually the exchange.\n',
        examples: ['MY-IX'],
      }),
    ),
  },
  { ref: 'MetroAreaNetworkPartial', description: 'MetroAreaNetwork' },
)

export type MetroAreaNetworkPartial = Static<typeof MetroAreaNetworkPartialSchema>

export const MetroAreaNetworkSchema = Type.Intersect(
  [
    MetroAreaNetworkPartialSchema,
    Type.Object({}, { required: ['name', 'metro_area', 'service_provider', 'pops', 'id'] }),
  ],
  { ref: 'MetroAreaNetwork' },
)

export type MetroAreaNetwork = Static<typeof MetroAreaNetworkSchema>

export const RouteServerNetworkFeaturePartialSchema = Type.Object(
  {
    address_families: Type.Optional(
      Type.Array(Type.Union([Type.Literal('af_inet'), Type.Literal('af_inet6')]), {
        description:
          'When creating a route server feature config, remember\nto specify which address family or families to use:\n\nIf the route server network feature only supports `af_inet`,\nthen the `as_set_v4` in the network feature config is required.\n\nIf only `af_inet6` is supported, then the `as_set_v6` is required.\n\nIf both `af_inet` and `af_inet6` are supported, either\n`as_set_v4` or `as_set_v6` is required, but both can be provided\nin the network service config.\n',
        examples: [['af_inet']],
      }),
    ),
    asn: Type.Optional(Type.Integer({ minimum: 0 })),
    available_bgp_session_types: Type.Optional(
      Type.Array(Type.Union([Type.Literal('active'), Type.Literal('passive')]), {
        description: 'The route server provides the following session modes.\n',
        examples: [['passive']],
      }),
    ),
    flags: Type.Optional(
      Type.Array(IXPSpecificFeatureFlagSchema, {
        description:
          'A list of IXP specific feature flags. This can be used\nto see if e.g. RPKI hard filtering is available.',
      }),
    ),
    fqdn: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'The FQDN of the route server.\n',
        examples: ['rs1.moon-ix.net'],
      }),
    ),
    id: Type.Optional(Type.String()),
    ip_v4: Type.Optional(
      Type.String({
        description:
          'IPv4 address in [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\nnotation.\n',
        examples: ['23.42.0.1'],
      }),
    ),
    ip_v6: Type.Optional(
      Type.String({
        description: 'IPv6 address in hexadecimal colon separated notation.\n',
        examples: ['2001:23:42::1'],
      }),
    ),
    looking_glass_url: Type.Optional(
      Type.String({
        description: 'The url of the looking glass.\n',
        examples: ['https://lg.moon-ix.net/rs1'],
      }),
    ),
    name: Type.Optional(Type.String({ maxLength: 80 })),
    network_service: Type.Optional(Type.String()),
    nfc_required_contact_roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe role assignments is associated with the network feature\nconfig through the `role_assignments` list property.',
        readOnly: true,
      }),
    ),
    required: Type.Optional(Type.Boolean()),
    session_mode: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('collector')], {
        description:
          'When creating a route server feature config, remember\nto specify the same session_mode as the route server.\n',
        examples: ['public'],
      }),
    ),
    type: Type.String({ examples: ['route_server'] }),
  },
  { ref: 'RouteServerNetworkFeaturePartial', description: 'Route Server Network Feature' },
)

export type RouteServerNetworkFeaturePartial = Static<typeof RouteServerNetworkFeaturePartialSchema>

export const RouteServerNetworkFeatureSchema = Type.Intersect(
  [
    RouteServerNetworkFeaturePartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'RouteServerNetworkFeature' },
)

export type RouteServerNetworkFeature = Static<typeof RouteServerNetworkFeatureSchema>

export const NetworkFeatureSchema = Type.Union(
  [
    Type.Intersect([
      RouteServerNetworkFeatureSchema,
      Type.Object({ type: Type.Literal('route_server') }),
    ]),
  ],
  { ref: 'NetworkFeature', description: 'Polymorphic Network Feature' },
)

export type NetworkFeature = Static<typeof NetworkFeatureSchema>

export const RouteServerNetworkFeatureConfigPartialSchema = Type.Object(
  {
    as_set_v4: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
          examples: ['MOON-AS@RIPE'],
        }),
        Type.Null(),
      ]),
    ),
    as_set_v6: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
          examples: ['MOON-AS@RIPE'],
        }),
        Type.Null(),
      ]),
    ),
    asn: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 4294967295,
        description: 'The ASN of the peer.\n',
        examples: [4200000023],
      }),
    ),
    bgp_session_type: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('passive')], {
        description:
          'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
        examples: ['passive'],
      }),
    ),
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    insert_ixp_asn: Type.Optional(
      Type.Boolean({
        description:
          'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
        default: true,
      }),
    ),
    ip: Type.Optional(
      Type.String({
        description:
          'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
      }),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    max_prefix_v4: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
          examples: [5000],
        }),
        Type.Null(),
      ]),
    ),
    max_prefix_v6: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
          examples: [5000],
        }),
        Type.Null(),
      ]),
    ),
    network_feature: Type.Optional(Type.String()),
    network_service_config: Type.Optional(Type.String()),
    password: Type.Optional(
      Type.String({
        maxLength: 128,
        description: 'The cleartext BGP session password',
        examples: ['bgp-session-test-23'],
        default: '',
      }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    session_mode: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('collector')], {
        description: 'Set the session mode with the routeserver.\n',
        examples: ['public'],
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('requested'),
        Type.Literal('allocated'),
        Type.Literal('testing'),
        Type.Literal('production'),
        Type.Literal('production_change_pending'),
        Type.Literal('decommission_requested'),
        Type.Literal('decommissioned'),
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('operator'),
        Type.Literal('scheduled'),
      ]),
    ),
    status: Type.Optional(Type.Array(StatusSchema)),
    type: Type.String({ examples: ['route_server'] }),
  },
  {
    ref: 'RouteServerNetworkFeatureConfigPartial',
    description: 'Route Server Network Feature Config',
  },
)

export type RouteServerNetworkFeatureConfigPartial = Static<
  typeof RouteServerNetworkFeatureConfigPartialSchema
>

export const RouteServerNetworkFeatureConfigSchema = Type.Intersect(
  [
    RouteServerNetworkFeatureConfigPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'RouteServerNetworkFeatureConfig' },
)

export type RouteServerNetworkFeatureConfig = Static<typeof RouteServerNetworkFeatureConfigSchema>

export const NetworkFeatureConfigSchema = Type.Union(
  [
    Type.Intersect([
      RouteServerNetworkFeatureConfigSchema,
      Type.Object({ type: Type.Literal('route_server') }),
    ]),
  ],
  { ref: 'NetworkFeatureConfig', description: 'Polymorphic Network Feature Config' },
)

export type NetworkFeatureConfig = Static<typeof NetworkFeatureConfigSchema>

export const NetworkFeatureConfigPartialSchema = Type.Union(
  [
    Type.Intersect([
      RouteServerNetworkFeatureConfigPartialSchema,
      Type.Object({ type: Type.Literal('route_server') }),
    ]),
  ],
  { ref: 'NetworkFeatureConfigPartial', description: 'Polymorphic Network Feature Config' },
)

export type NetworkFeatureConfigPartial = Static<typeof NetworkFeatureConfigPartialSchema>

export const RouteServerNetworkFeatureConfigRequestPartialSchema = Type.Object(
  {
    as_set_v4: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
          examples: ['MOON-AS@RIPE'],
        }),
        Type.Null(),
      ]),
    ),
    as_set_v6: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
          examples: ['MOON-AS@RIPE'],
        }),
        Type.Null(),
      ]),
    ),
    asn: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 4294967295,
        description: 'The ASN of the peer.\n',
        examples: [4200000023],
      }),
    ),
    bgp_session_type: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('passive')], {
        description:
          'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
        examples: ['passive'],
      }),
    ),
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    insert_ixp_asn: Type.Optional(
      Type.Boolean({
        description:
          'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
        default: true,
      }),
    ),
    ip: Type.Optional(
      Type.String({
        description:
          'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
      }),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    max_prefix_v4: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
          examples: [5000],
        }),
        Type.Null(),
      ]),
    ),
    max_prefix_v6: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
          examples: [5000],
        }),
        Type.Null(),
      ]),
    ),
    network_feature: Type.Optional(Type.String()),
    network_service_config: Type.Optional(Type.String()),
    password: Type.Optional(
      Type.String({
        maxLength: 128,
        description: 'The cleartext BGP session password',
        examples: ['bgp-session-test-23'],
        default: '',
      }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    session_mode: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('collector')], {
        description: 'Set the session mode with the routeserver.\n',
        examples: ['public'],
      }),
    ),
    type: Type.String({ examples: ['route_server'] }),
  },
  {
    ref: 'RouteServerNetworkFeatureConfigRequestPartial',
    description: 'Route Server Network Feature Config Request',
  },
)

export type RouteServerNetworkFeatureConfigRequestPartial = Static<
  typeof RouteServerNetworkFeatureConfigRequestPartialSchema
>

export const RouteServerNetworkFeatureConfigRequestSchema = Type.Intersect(
  [
    RouteServerNetworkFeatureConfigRequestPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'RouteServerNetworkFeatureConfigRequest' },
)

export type RouteServerNetworkFeatureConfigRequest = Static<
  typeof RouteServerNetworkFeatureConfigRequestSchema
>

export const NetworkFeatureConfigRequestSchema = Type.Union(
  [
    Type.Intersect([
      RouteServerNetworkFeatureConfigRequestSchema,
      Type.Object({ type: Type.Literal('route_server') }),
    ]),
  ],
  { ref: 'NetworkFeatureConfigRequest', description: 'Polymorphic Network Feature Config Request' },
)

export type NetworkFeatureConfigRequest = Static<typeof NetworkFeatureConfigRequestSchema>

export const NetworkFeatureConfigRequestPartialSchema = Type.Union(
  [
    Type.Intersect([
      RouteServerNetworkFeatureConfigRequestPartialSchema,
      Type.Object({ type: Type.Literal('route_server') }),
    ]),
  ],
  {
    ref: 'NetworkFeatureConfigRequestPartial',
    description: 'Polymorphic Network Feature Config Request',
  },
)

export type NetworkFeatureConfigRequestPartial = Static<
  typeof NetworkFeatureConfigRequestPartialSchema
>

export const RouteServerNetworkFeatureConfigUpdatePartialSchema = Type.Object(
  {
    as_set_v4: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
          examples: ['MOON-AS@RIPE'],
        }),
        Type.Null(),
      ]),
    ),
    as_set_v6: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
          examples: ['MOON-AS@RIPE'],
        }),
        Type.Null(),
      ]),
    ),
    asn: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 4294967295,
        description: 'The ASN of the peer.\n',
        examples: [4200000023],
      }),
    ),
    bgp_session_type: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('passive')], {
        description:
          'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
        examples: ['passive'],
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    insert_ixp_asn: Type.Optional(
      Type.Boolean({
        description:
          'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
        default: true,
      }),
    ),
    ip: Type.Optional(
      Type.String({
        description:
          'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
      }),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    max_prefix_v4: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
          examples: [5000],
        }),
        Type.Null(),
      ]),
    ),
    max_prefix_v6: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
          examples: [5000],
        }),
        Type.Null(),
      ]),
    ),
    password: Type.Optional(
      Type.String({
        maxLength: 128,
        description: 'The cleartext BGP session password',
        examples: ['bgp-session-test-23'],
        default: '',
      }),
    ),
    session_mode: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('collector')], {
        description: 'Set the session mode with the routeserver.\n',
        examples: ['public'],
      }),
    ),
    type: Type.String({ examples: ['route_server'] }),
  },
  {
    ref: 'RouteServerNetworkFeatureConfigUpdatePartial',
    description: 'Route Server Network Feature Config Update',
  },
)

export type RouteServerNetworkFeatureConfigUpdatePartial = Static<
  typeof RouteServerNetworkFeatureConfigUpdatePartialSchema
>

export const RouteServerNetworkFeatureConfigUpdateSchema = Type.Intersect(
  [
    RouteServerNetworkFeatureConfigUpdatePartialSchema,
    Type.Object(
      {},
      {
        required: [
          'managing_account',
          'consuming_account',
          'asn',
          'session_mode',
          'bgp_session_type',
          'ip',
          'type',
        ],
      },
    ),
  ],
  { ref: 'RouteServerNetworkFeatureConfigUpdate' },
)

export type RouteServerNetworkFeatureConfigUpdate = Static<
  typeof RouteServerNetworkFeatureConfigUpdateSchema
>

export const NetworkFeatureConfigUpdateSchema = Type.Union(
  [
    Type.Intersect([
      RouteServerNetworkFeatureConfigUpdateSchema,
      Type.Object({ type: Type.Literal('route_server') }),
    ]),
  ],
  { ref: 'NetworkFeatureConfigUpdate', description: 'Polymorphic Network Feauture Config Update' },
)

export type NetworkFeatureConfigUpdate = Static<typeof NetworkFeatureConfigUpdateSchema>

export const NetworkFeatureConfigUpdatePartialSchema = Type.Union(
  [
    Type.Intersect([
      RouteServerNetworkFeatureConfigUpdatePartialSchema,
      Type.Object({ type: Type.Literal('route_server') }),
    ]),
  ],
  {
    ref: 'NetworkFeatureConfigUpdatePartial',
    description: 'Polymorphic Network Feauture Config Update',
  },
)

export type NetworkFeatureConfigUpdatePartial = Static<
  typeof NetworkFeatureConfigUpdatePartialSchema
>

export const NetworkFeaturePartialSchema = Type.Union(
  [
    Type.Intersect([
      RouteServerNetworkFeaturePartialSchema,
      Type.Object({ type: Type.Literal('route_server') }),
    ]),
  ],
  { ref: 'NetworkFeaturePartial', description: 'Polymorphic Network Feature' },
)

export type NetworkFeaturePartial = Static<typeof NetworkFeaturePartialSchema>

export const P2PNetworkServicePartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
        }),
        Type.Null(),
      ]),
    ),
    charged_until: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    decommission_at: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String()),
    joining_member_account: Type.Optional(
      Type.String({
        description: 'The account of the B-side member joining the virtual circuit.\n',
        examples: ['231829'],
      }),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    nsc_required_contact_roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
        readOnly: true,
      }),
    ),
    product_offering: Type.Optional(Type.String()),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('requested'),
        Type.Literal('allocated'),
        Type.Literal('testing'),
        Type.Literal('production'),
        Type.Literal('production_change_pending'),
        Type.Literal('decommission_requested'),
        Type.Literal('decommissioned'),
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('operator'),
        Type.Literal('scheduled'),
      ]),
    ),
    status: Type.Optional(Type.Array(StatusSchema)),
    type: Type.String({ examples: ['p2p_vc'] }),
  },
  { ref: 'P2PNetworkServicePartial', description: 'P2P Network Service' },
)

export type P2PNetworkServicePartial = Static<typeof P2PNetworkServicePartialSchema>

export const P2PNetworkServiceSchema = Type.Intersect(
  [
    P2PNetworkServicePartialSchema,
    Type.Object(
      {},
      {
        required: [
          'state',
          'id',
          'product_offering',
          'managing_account',
          'consuming_account',
          'billing_account',
          'joining_member_account',
          'type',
        ],
      },
    ),
  ],
  { ref: 'P2PNetworkService' },
)

export type P2PNetworkService = Static<typeof P2PNetworkServiceSchema>

export const P2MPNetworkServicePartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    charged_until: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    decommission_at: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String()),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    member_joining_rules: Type.Optional(Type.Array(Type.String())),
    name: Type.Optional(
      Type.String({
        maxLength: 40,
        description: 'Name of the point to multi-point virtual circuit.',
      }),
    ),
    network_features: Type.Optional(Type.Array(Type.String())),
    nsc_required_contact_roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
        readOnly: true,
      }),
    ),
    product_offering: Type.Optional(Type.String()),
    public: Type.Optional(
      Type.Boolean({
        description:
          'A public p2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made\navailable.\n\nOther required fields are redacted.',
        default: false,
      }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('requested'),
        Type.Literal('allocated'),
        Type.Literal('testing'),
        Type.Literal('production'),
        Type.Literal('production_change_pending'),
        Type.Literal('decommission_requested'),
        Type.Literal('decommissioned'),
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('operator'),
        Type.Literal('scheduled'),
      ]),
    ),
    status: Type.Optional(Type.Array(StatusSchema)),
    type: Type.String({ examples: ['p2mp_vc'] }),
  },
  { ref: 'P2MPNetworkServicePartial', description: 'P2MP Network Service' },
)

export type P2MPNetworkServicePartial = Static<typeof P2MPNetworkServicePartialSchema>

export const P2MPNetworkServiceSchema = Type.Intersect(
  [
    P2MPNetworkServicePartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'P2MPNetworkService' },
)

export type P2MPNetworkService = Static<typeof P2MPNetworkServiceSchema>

export const NetworkServiceSchema = Type.Union(
  [
    Type.Intersect([
      ExchangeLanNetworkServiceSchema,
      Type.Object({ type: Type.Literal('exchange_lan') }),
    ]),
    Type.Intersect([P2PNetworkServiceSchema, Type.Object({ type: Type.Literal('p2p_vc') })]),
    Type.Intersect([P2MPNetworkServiceSchema, Type.Object({ type: Type.Literal('p2mp_vc') })]),
    Type.Intersect([MP2MPNetworkServiceSchema, Type.Object({ type: Type.Literal('mp2mp_vc') })]),
    Type.Intersect([CloudNetworkServiceSchema, Type.Object({ type: Type.Literal('cloud_vc') })]),
  ],
  { ref: 'NetworkService', description: 'Polymorphic Network Services' },
)

export type NetworkService = Static<typeof NetworkServiceSchema>

export const NetworkServiceChangeRequestPartialSchema = Type.Object(
  {
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The desired capacity of the service in Mbps.\n\nMust be within the range of `bandwidth_min` and\n`bandwidth_max` of the `ProductOffering`.\n\nWhen `null` the maximum capacity wil be used.',
        }),
        Type.Null(),
      ]),
    ),
    product_offering: Type.Optional(
      Type.String({
        description:
          'Migrate to a diffrent product offering. Please note, that\nthe offering only may differ in bandwidth.',
      }),
    ),
  },
  { ref: 'NetworkServiceChangeRequestPartial', description: 'NetworkServiceChangeRequest' },
)

export type NetworkServiceChangeRequestPartial = Static<
  typeof NetworkServiceChangeRequestPartialSchema
>

export const NetworkServiceChangeRequestSchema = Type.Intersect(
  [NetworkServiceChangeRequestPartialSchema, Type.Object({}, { required: ['product_offering'] })],
  { ref: 'NetworkServiceChangeRequest' },
)

export type NetworkServiceChangeRequest = Static<typeof NetworkServiceChangeRequestSchema>

export const P2PNetworkServiceConfigPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        Type.Null(),
      ]),
    ),
    charged_until: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    connection: Type.Optional(
      Type.String({
        description: 'The id of the connection to use for this `NetworkServiceConfig`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    decommission_at: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_feature_configs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      }),
    ),
    network_service: Type.Optional(
      Type.String({ description: 'The id of the configured network service.' }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('requested'),
        Type.Literal('allocated'),
        Type.Literal('testing'),
        Type.Literal('production'),
        Type.Literal('production_change_pending'),
        Type.Literal('decommission_requested'),
        Type.Literal('decommissioned'),
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('operator'),
        Type.Literal('scheduled'),
      ]),
    ),
    status: Type.Optional(Type.Array(StatusSchema)),
    type: Type.String({ examples: ['p2p_vc'] }),
    vlan_config: Type.Optional(VlanConfigSchema),
  },
  { ref: 'P2PNetworkServiceConfigPartial', description: 'P2P Network Service Config' },
)

export type P2PNetworkServiceConfigPartial = Static<typeof P2PNetworkServiceConfigPartialSchema>

export const P2PNetworkServiceConfigSchema = Type.Intersect(
  [
    P2PNetworkServiceConfigPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'P2PNetworkServiceConfig' },
)

export type P2PNetworkServiceConfig = Static<typeof P2PNetworkServiceConfigSchema>

export const P2MPNetworkServiceConfigPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        Type.Null(),
      ]),
    ),
    charged_until: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    connection: Type.Optional(
      Type.String({
        description: 'The id of the connection to use for this `NetworkServiceConfig`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    decommission_at: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_feature_configs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      }),
    ),
    network_service: Type.Optional(
      Type.String({ description: 'The id of the configured network service.' }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role: Type.Optional(
      Type.Union([Type.Literal('root'), Type.Literal('leaf')], {
        description:
          'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
        default: 'leaf',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('requested'),
        Type.Literal('allocated'),
        Type.Literal('testing'),
        Type.Literal('production'),
        Type.Literal('production_change_pending'),
        Type.Literal('decommission_requested'),
        Type.Literal('decommissioned'),
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('operator'),
        Type.Literal('scheduled'),
      ]),
    ),
    status: Type.Optional(Type.Array(StatusSchema)),
    type: Type.String({ examples: ['p2mp_vc'] }),
    vlan_config: Type.Optional(VlanConfigSchema),
  },
  { ref: 'P2MPNetworkServiceConfigPartial', description: 'P2MP Network Service Config' },
)

export type P2MPNetworkServiceConfigPartial = Static<typeof P2MPNetworkServiceConfigPartialSchema>

export const P2MPNetworkServiceConfigSchema = Type.Intersect(
  [
    P2MPNetworkServiceConfigPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'P2MPNetworkServiceConfig' },
)

export type P2MPNetworkServiceConfig = Static<typeof P2MPNetworkServiceConfigSchema>

export const NetworkServiceConfigSchema = Type.Union(
  [
    Type.Intersect([
      ExchangeLanNetworkServiceConfigSchema,
      Type.Object({ type: Type.Literal('exchange_lan') }),
    ]),
    Type.Intersect([P2PNetworkServiceConfigSchema, Type.Object({ type: Type.Literal('p2p_vc') })]),
    Type.Intersect([
      P2MPNetworkServiceConfigSchema,
      Type.Object({ type: Type.Literal('p2mp_vc') }),
    ]),
    Type.Intersect([
      MP2MPNetworkServiceConfigSchema,
      Type.Object({ type: Type.Literal('mp2mp_vc') }),
    ]),
    Type.Intersect([
      CloudNetworkServiceConfigSchema,
      Type.Object({ type: Type.Literal('cloud_vc') }),
    ]),
  ],
  { ref: 'NetworkServiceConfig', description: 'Polymorphic Network Service Config' },
)

export type NetworkServiceConfig = Static<typeof NetworkServiceConfigSchema>

export const NetworkServiceConfigPartialSchema = Type.Union(
  [
    Type.Intersect([
      ExchangeLanNetworkServiceConfigPartialSchema,
      Type.Object({ type: Type.Literal('exchange_lan') }),
    ]),
    Type.Intersect([
      P2PNetworkServiceConfigPartialSchema,
      Type.Object({ type: Type.Literal('p2p_vc') }),
    ]),
    Type.Intersect([
      P2MPNetworkServiceConfigPartialSchema,
      Type.Object({ type: Type.Literal('p2mp_vc') }),
    ]),
    Type.Intersect([
      MP2MPNetworkServiceConfigPartialSchema,
      Type.Object({ type: Type.Literal('mp2mp_vc') }),
    ]),
    Type.Intersect([
      CloudNetworkServiceConfigPartialSchema,
      Type.Object({ type: Type.Literal('cloud_vc') }),
    ]),
  ],
  { ref: 'NetworkServiceConfigPartial', description: 'Polymorphic Network Service Config' },
)

export type NetworkServiceConfigPartial = Static<typeof NetworkServiceConfigPartialSchema>

export const P2PNetworkServiceConfigRequestPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        Type.Null(),
      ]),
    ),
    connection: Type.Optional(
      Type.String({
        description: 'The id of the connection to use for this `NetworkServiceConfig`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_feature_configs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      }),
    ),
    network_service: Type.Optional(
      Type.String({ description: 'The id of the `NetworkService` to configure.' }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    type: Type.String({ examples: ['p2p_vc'] }),
    vlan_config: Type.Optional(VlanConfigSchema),
  },
  {
    ref: 'P2PNetworkServiceConfigRequestPartial',
    description: 'P2P Network Service Config Request',
  },
)

export type P2PNetworkServiceConfigRequestPartial = Static<
  typeof P2PNetworkServiceConfigRequestPartialSchema
>

export const P2PNetworkServiceConfigRequestSchema = Type.Intersect(
  [
    P2PNetworkServiceConfigRequestPartialSchema,
    Type.Object(
      {},
      {
        required: [
          'managing_account',
          'consuming_account',
          'network_service',
          'billing_account',
          'role_assignments',
          'connection',
          'vlan_config',
          'type',
        ],
      },
    ),
  ],
  { ref: 'P2PNetworkServiceConfigRequest' },
)

export type P2PNetworkServiceConfigRequest = Static<typeof P2PNetworkServiceConfigRequestSchema>

export const P2MPNetworkServiceConfigRequestPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        Type.Null(),
      ]),
    ),
    connection: Type.Optional(
      Type.String({
        description: 'The id of the connection to use for this `NetworkServiceConfig`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_feature_configs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      }),
    ),
    network_service: Type.Optional(
      Type.String({ description: 'The id of the `NetworkService` to configure.' }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role: Type.Optional(
      Type.Union([Type.Literal('root'), Type.Literal('leaf')], {
        description:
          'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
        default: 'leaf',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    type: Type.String({ examples: ['p2mp_vc'] }),
    vlan_config: Type.Optional(VlanConfigSchema),
  },
  {
    ref: 'P2MPNetworkServiceConfigRequestPartial',
    description: 'P2MP Network Service Config Request',
  },
)

export type P2MPNetworkServiceConfigRequestPartial = Static<
  typeof P2MPNetworkServiceConfigRequestPartialSchema
>

export const P2MPNetworkServiceConfigRequestSchema = Type.Intersect(
  [
    P2MPNetworkServiceConfigRequestPartialSchema,
    Type.Object(
      {},
      {
        required: [
          'managing_account',
          'consuming_account',
          'network_service',
          'billing_account',
          'role_assignments',
          'connection',
          'vlan_config',
          'type',
        ],
      },
    ),
  ],
  { ref: 'P2MPNetworkServiceConfigRequest' },
)

export type P2MPNetworkServiceConfigRequest = Static<typeof P2MPNetworkServiceConfigRequestSchema>

export const NetworkServiceConfigRequestSchema = Type.Union(
  [
    Type.Intersect([
      ExchangeLanNetworkServiceConfigRequestSchema,
      Type.Object({ type: Type.Literal('exchange_lan') }),
    ]),
    Type.Intersect([
      P2PNetworkServiceConfigRequestSchema,
      Type.Object({ type: Type.Literal('p2p_vc') }),
    ]),
    Type.Intersect([
      P2MPNetworkServiceConfigRequestSchema,
      Type.Object({ type: Type.Literal('p2mp_vc') }),
    ]),
    Type.Intersect([
      MP2MPNetworkServiceConfigRequestSchema,
      Type.Object({ type: Type.Literal('mp2mp_vc') }),
    ]),
    Type.Intersect([
      CloudNetworkServiceConfigRequestSchema,
      Type.Object({ type: Type.Literal('cloud_vc') }),
    ]),
  ],
  { ref: 'NetworkServiceConfigRequest', description: 'Polymorhic Network Service Config Request' },
)

export type NetworkServiceConfigRequest = Static<typeof NetworkServiceConfigRequestSchema>

export const NetworkServiceConfigRequestPartialSchema = Type.Union(
  [
    Type.Intersect([
      ExchangeLanNetworkServiceConfigRequestPartialSchema,
      Type.Object({ type: Type.Literal('exchange_lan') }),
    ]),
    Type.Intersect([
      P2PNetworkServiceConfigRequestPartialSchema,
      Type.Object({ type: Type.Literal('p2p_vc') }),
    ]),
    Type.Intersect([
      P2MPNetworkServiceConfigRequestPartialSchema,
      Type.Object({ type: Type.Literal('p2mp_vc') }),
    ]),
    Type.Intersect([
      MP2MPNetworkServiceConfigRequestPartialSchema,
      Type.Object({ type: Type.Literal('mp2mp_vc') }),
    ]),
    Type.Intersect([
      CloudNetworkServiceConfigRequestPartialSchema,
      Type.Object({ type: Type.Literal('cloud_vc') }),
    ]),
  ],
  {
    ref: 'NetworkServiceConfigRequestPartial',
    description: 'Polymorhic Network Service Config Request',
  },
)

export type NetworkServiceConfigRequestPartial = Static<
  typeof NetworkServiceConfigRequestPartialSchema
>

export const P2PNetworkServiceConfigUpdatePartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        Type.Null(),
      ]),
    ),
    connection: Type.Optional(
      Type.String({
        description: 'The id of the connection to use for this `NetworkServiceConfig`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_feature_configs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    type: Type.String({ examples: ['p2p_vc'] }),
    vlan_config: Type.Optional(VlanConfigSchema),
  },
  { ref: 'P2PNetworkServiceConfigUpdatePartial', description: 'P2P Network Service Config Update' },
)

export type P2PNetworkServiceConfigUpdatePartial = Static<
  typeof P2PNetworkServiceConfigUpdatePartialSchema
>

export const P2PNetworkServiceConfigUpdateSchema = Type.Intersect(
  [
    P2PNetworkServiceConfigUpdatePartialSchema,
    Type.Object(
      {},
      {
        required: [
          'managing_account',
          'consuming_account',
          'vlan_config',
          'billing_account',
          'role_assignments',
          'connection',
          'type',
        ],
      },
    ),
  ],
  { ref: 'P2PNetworkServiceConfigUpdate' },
)

export type P2PNetworkServiceConfigUpdate = Static<typeof P2PNetworkServiceConfigUpdateSchema>

export const NetworkServiceConfigUpdateSchema = Type.Union(
  [
    Type.Intersect([
      ExchangeLanNetworkServiceConfigUpdateSchema,
      Type.Object({ type: Type.Literal('exchange_lan') }),
    ]),
    Type.Intersect([
      P2PNetworkServiceConfigUpdateSchema,
      Type.Object({ type: Type.Literal('p2p_vc') }),
    ]),
    Type.Intersect([
      P2MPNetworkServiceConfigRequestSchema,
      Type.Object({ type: Type.Literal('p2mp_vc') }),
    ]),
    Type.Intersect([
      MP2MPNetworkServiceConfigRequestSchema,
      Type.Object({ type: Type.Literal('mp2mp_vc') }),
    ]),
    Type.Intersect([
      CloudNetworkServiceConfigUpdateSchema,
      Type.Object({ type: Type.Literal('cloud_vc') }),
    ]),
  ],
  { ref: 'NetworkServiceConfigUpdate', description: 'Polymorphic Network Service Config' },
)

export type NetworkServiceConfigUpdate = Static<typeof NetworkServiceConfigUpdateSchema>

export const NetworkServiceConfigUpdatePartialSchema = Type.Union(
  [
    Type.Intersect([
      ExchangeLanNetworkServiceConfigUpdatePartialSchema,
      Type.Object({ type: Type.Literal('exchange_lan') }),
    ]),
    Type.Intersect([
      P2PNetworkServiceConfigUpdatePartialSchema,
      Type.Object({ type: Type.Literal('p2p_vc') }),
    ]),
    Type.Intersect([
      P2MPNetworkServiceConfigRequestPartialSchema,
      Type.Object({ type: Type.Literal('p2mp_vc') }),
    ]),
    Type.Intersect([
      MP2MPNetworkServiceConfigRequestPartialSchema,
      Type.Object({ type: Type.Literal('mp2mp_vc') }),
    ]),
    Type.Intersect([
      CloudNetworkServiceConfigUpdatePartialSchema,
      Type.Object({ type: Type.Literal('cloud_vc') }),
    ]),
  ],
  { ref: 'NetworkServiceConfigUpdatePartial', description: 'Polymorphic Network Service Config' },
)

export type NetworkServiceConfigUpdatePartial = Static<
  typeof NetworkServiceConfigUpdatePartialSchema
>

export const NetworkServiceDeleteResponseSchema = Type.Union(
  [
    Type.Intersect([P2PNetworkServiceSchema, Type.Object({ type: Type.Literal('p2p_vc') })]),
    Type.Intersect([P2MPNetworkServiceSchema, Type.Object({ type: Type.Literal('p2mp_vc') })]),
    Type.Intersect([MP2MPNetworkServiceSchema, Type.Object({ type: Type.Literal('mp2mp_vc') })]),
    Type.Intersect([CloudNetworkServiceSchema, Type.Object({ type: Type.Literal('cloud_vc') })]),
  ],
  { ref: 'NetworkServiceDeleteResponse', description: 'Polymorphic Network Service Request' },
)

export type NetworkServiceDeleteResponse = Static<typeof NetworkServiceDeleteResponseSchema>

export const NetworkServiceDeleteResponsePartialSchema = Type.Union(
  [
    Type.Intersect([P2PNetworkServicePartialSchema, Type.Object({ type: Type.Literal('p2p_vc') })]),
    Type.Intersect([
      P2MPNetworkServicePartialSchema,
      Type.Object({ type: Type.Literal('p2mp_vc') }),
    ]),
    Type.Intersect([
      MP2MPNetworkServicePartialSchema,
      Type.Object({ type: Type.Literal('mp2mp_vc') }),
    ]),
    Type.Intersect([
      CloudNetworkServicePartialSchema,
      Type.Object({ type: Type.Literal('cloud_vc') }),
    ]),
  ],
  {
    ref: 'NetworkServiceDeleteResponsePartial',
    description: 'Polymorphic Network Service Request',
  },
)

export type NetworkServiceDeleteResponsePartial = Static<
  typeof NetworkServiceDeleteResponsePartialSchema
>

export const NetworkServicePartialSchema = Type.Union(
  [
    Type.Intersect([
      ExchangeLanNetworkServicePartialSchema,
      Type.Object({ type: Type.Literal('exchange_lan') }),
    ]),
    Type.Intersect([P2PNetworkServicePartialSchema, Type.Object({ type: Type.Literal('p2p_vc') })]),
    Type.Intersect([
      P2MPNetworkServicePartialSchema,
      Type.Object({ type: Type.Literal('p2mp_vc') }),
    ]),
    Type.Intersect([
      MP2MPNetworkServicePartialSchema,
      Type.Object({ type: Type.Literal('mp2mp_vc') }),
    ]),
    Type.Intersect([
      CloudNetworkServicePartialSchema,
      Type.Object({ type: Type.Literal('cloud_vc') }),
    ]),
  ],
  { ref: 'NetworkServicePartial', description: 'Polymorphic Network Services' },
)

export type NetworkServicePartial = Static<typeof NetworkServicePartialSchema>

export const P2PNetworkServiceRequestPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    joining_member_account: Type.Optional(
      Type.String({
        description: 'The account of the B-side member joining the virtual circuit.\n',
        examples: ['231829'],
      }),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    product_offering: Type.Optional(Type.String()),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    type: Type.String({ examples: ['p2p_vc'] }),
  },
  { ref: 'P2PNetworkServiceRequestPartial', description: 'P2P Network Service Request' },
)

export type P2PNetworkServiceRequestPartial = Static<typeof P2PNetworkServiceRequestPartialSchema>

export const P2PNetworkServiceRequestSchema = Type.Intersect(
  [
    P2PNetworkServiceRequestPartialSchema,
    Type.Object(
      {},
      {
        required: [
          'product_offering',
          'managing_account',
          'consuming_account',
          'billing_account',
          'joining_member_account',
          'type',
        ],
      },
    ),
  ],
  { ref: 'P2PNetworkServiceRequest' },
)

export type P2PNetworkServiceRequest = Static<typeof P2PNetworkServiceRequestSchema>

export const P2MPNetworkServiceRequestPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 40,
        description: 'Name of the point to multi-point virtual circuit.',
      }),
    ),
    product_offering: Type.Optional(Type.String()),
    public: Type.Optional(
      Type.Boolean({
        description:
          'A public p2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made\navailable.\n\nOther required fields are redacted.',
        default: false,
      }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    type: Type.String({ examples: ['p2mp_vc'] }),
  },
  { ref: 'P2MPNetworkServiceRequestPartial', description: 'P2MP Network Service Request' },
)

export type P2MPNetworkServiceRequestPartial = Static<typeof P2MPNetworkServiceRequestPartialSchema>

export const P2MPNetworkServiceRequestSchema = Type.Intersect(
  [
    P2MPNetworkServiceRequestPartialSchema,
    Type.Object(
      {},
      {
        required: [
          'product_offering',
          'managing_account',
          'consuming_account',
          'billing_account',
          'name',
          'type',
        ],
      },
    ),
  ],
  { ref: 'P2MPNetworkServiceRequest' },
)

export type P2MPNetworkServiceRequest = Static<typeof P2MPNetworkServiceRequestSchema>

export const NetworkServiceRequestSchema = Type.Union(
  [
    Type.Intersect([P2PNetworkServiceRequestSchema, Type.Object({ type: Type.Literal('p2p_vc') })]),
    Type.Intersect([
      P2MPNetworkServiceRequestSchema,
      Type.Object({ type: Type.Literal('p2mp_vc') }),
    ]),
    Type.Intersect([
      MP2MPNetworkServiceRequestSchema,
      Type.Object({ type: Type.Literal('mp2mp_vc') }),
    ]),
    Type.Intersect([
      CloudNetworkServiceRequestSchema,
      Type.Object({ type: Type.Literal('cloud_vc') }),
    ]),
  ],
  { ref: 'NetworkServiceRequest', description: 'Polymorphic Network Service Request' },
)

export type NetworkServiceRequest = Static<typeof NetworkServiceRequestSchema>

export const NetworkServiceRequestPartialSchema = Type.Union(
  [
    Type.Intersect([
      P2PNetworkServiceRequestPartialSchema,
      Type.Object({ type: Type.Literal('p2p_vc') }),
    ]),
    Type.Intersect([
      P2MPNetworkServiceRequestPartialSchema,
      Type.Object({ type: Type.Literal('p2mp_vc') }),
    ]),
    Type.Intersect([
      MP2MPNetworkServiceRequestPartialSchema,
      Type.Object({ type: Type.Literal('mp2mp_vc') }),
    ]),
    Type.Intersect([
      CloudNetworkServiceRequestPartialSchema,
      Type.Object({ type: Type.Literal('cloud_vc') }),
    ]),
  ],
  { ref: 'NetworkServiceRequestPartial', description: 'Polymorphic Network Service Request' },
)

export type NetworkServiceRequestPartial = Static<typeof NetworkServiceRequestPartialSchema>

export const OwnablePartialSchema = Type.Object(
  {
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
  },
  { ref: 'OwnablePartial', description: 'Ownable' },
)

export type OwnablePartial = Static<typeof OwnablePartialSchema>

export const OwnableSchema = Type.Intersect(
  [OwnablePartialSchema, Type.Object({}, { required: ['managing_account', 'consuming_account'] })],
  { ref: 'Ownable' },
)

export type Ownable = Static<typeof OwnableSchema>

export const P2MPNetworkProductOfferingPartialSchema = Type.Object(
  {
    bandwidth_max: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
        }),
        Type.Null(),
      ]),
    ),
    bandwidth_min: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'When configuring access to the network service, at least\nthis `capacity` must be provided.',
        }),
        Type.Null(),
      ]),
    ),
    display_name: Type.Optional(Type.String({ maxLength: 256 })),
    downgrade_allowed: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the service can be migrated to\na lower bandwidth.',
      }),
    ),
    handover_metro_area: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
        examples: ['met:29381993:NYC'],
      }),
    ),
    handover_metro_area_network: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
        examples: ['191239810'],
      }),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    name: Type.Optional(Type.String({ maxLength: 160, description: 'Name of the product' })),
    physical_port_speed: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
        }),
        Type.Null(),
      ]),
    ),
    provider_vlans: Type.Optional(
      Type.Union([Type.Literal('single'), Type.Literal('multi')], {
        description: 'The `NetworkService` provides `single` or `multi`ple vlans.',
      }),
    ),
    resource_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('connection'),
          Type.Literal('demarc'),
          Type.Literal('network_service'),
          Type.Literal('network_service_config'),
        ],
        {
          description: 'The resource type refers to an ix-api resource.\n',
          examples: ['network_service'],
        },
      ),
    ),
    service_metro_area: Type.Optional(
      Type.String({
        description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
        examples: ['met:213913485:LON'],
      }),
    ),
    service_metro_area_network: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
        examples: ['9123843'],
      }),
    ),
    service_provider: Type.Optional(
      Type.String({
        description: 'The name of the provider providing the service.\n',
        examples: ['AWS'],
      }),
    ),
    type: Type.String({ examples: ['p2mp_vc'] }),
    upgrade_allowed: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the service can be migrated to\na higher bandwidth.',
      }),
    ),
  },
  { ref: 'P2MPNetworkProductOfferingPartial', description: 'P2MP Network Product Offering' },
)

export type P2MPNetworkProductOfferingPartial = Static<
  typeof P2MPNetworkProductOfferingPartialSchema
>

export const P2MPNetworkProductOfferingSchema = Type.Intersect(
  [
    P2MPNetworkProductOfferingPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'P2MPNetworkProductOffering' },
)

export type P2MPNetworkProductOffering = Static<typeof P2MPNetworkProductOfferingSchema>

export const P2MPNetworkServiceConfigUpdatePartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        Type.Null(),
      ]),
    ),
    connection: Type.Optional(
      Type.String({
        description: 'The id of the connection to use for this `NetworkServiceConfig`.',
      }),
    ),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    network_feature_configs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role: Type.Optional(
      Type.Union([Type.Literal('root'), Type.Literal('leaf')], {
        description:
          'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
        default: 'leaf',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    type: Type.String({ examples: ['p2mp_vc'] }),
    vlan_config: Type.Optional(VlanConfigSchema),
  },
  {
    ref: 'P2MPNetworkServiceConfigUpdatePartial',
    description: 'P2MP Network Service Config Update',
  },
)

export type P2MPNetworkServiceConfigUpdatePartial = Static<
  typeof P2MPNetworkServiceConfigUpdatePartialSchema
>

export const P2MPNetworkServiceConfigUpdateSchema = Type.Intersect(
  [
    P2MPNetworkServiceConfigUpdatePartialSchema,
    Type.Object(
      {},
      {
        required: [
          'managing_account',
          'consuming_account',
          'vlan_config',
          'billing_account',
          'role_assignments',
          'connection',
          'type',
        ],
      },
    ),
  ],
  { ref: 'P2MPNetworkServiceConfigUpdate' },
)

export type P2MPNetworkServiceConfigUpdate = Static<typeof P2MPNetworkServiceConfigUpdateSchema>

export const P2PNetworkProductOfferingPartialSchema = Type.Object(
  {
    bandwidth_max: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
        }),
        Type.Null(),
      ]),
    ),
    bandwidth_min: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'When configuring access to the network service, at least\nthis `capacity` must be provided.',
        }),
        Type.Null(),
      ]),
    ),
    display_name: Type.Optional(Type.String({ maxLength: 256 })),
    downgrade_allowed: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the service can be migrated to\na lower bandwidth.',
      }),
    ),
    handover_metro_area: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
        examples: ['met:29381993:NYC'],
      }),
    ),
    handover_metro_area_network: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
        examples: ['191239810'],
      }),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    name: Type.Optional(Type.String({ maxLength: 160, description: 'Name of the product' })),
    physical_port_speed: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
        }),
        Type.Null(),
      ]),
    ),
    provider_vlans: Type.Optional(
      Type.Union([Type.Literal('single'), Type.Literal('multi')], {
        description: 'The `NetworkService` provides `single` or `multi`ple vlans.',
      }),
    ),
    resource_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('connection'),
          Type.Literal('demarc'),
          Type.Literal('network_service'),
          Type.Literal('network_service_config'),
        ],
        {
          description: 'The resource type refers to an ix-api resource.\n',
          examples: ['network_service'],
        },
      ),
    ),
    service_metro_area: Type.Optional(
      Type.String({
        description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
        examples: ['met:213913485:LON'],
      }),
    ),
    service_metro_area_network: Type.Optional(
      Type.String({
        description:
          'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
        examples: ['9123843'],
      }),
    ),
    service_provider: Type.Optional(
      Type.String({
        description: 'The name of the provider providing the service.\n',
        examples: ['AWS'],
      }),
    ),
    type: Type.String({ examples: ['p2p_vc'] }),
    upgrade_allowed: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the service can be migrated to\na higher bandwidth.',
      }),
    ),
  },
  { ref: 'P2PNetworkProductOfferingPartial', description: 'P2P Network Product Offering' },
)

export type P2PNetworkProductOfferingPartial = Static<typeof P2PNetworkProductOfferingPartialSchema>

export const P2PNetworkProductOfferingSchema = Type.Intersect(
  [
    P2PNetworkProductOfferingPartialSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'P2PNetworkProductOffering' },
)

export type P2PNetworkProductOffering = Static<typeof P2PNetworkProductOfferingSchema>

export const PointOfPresencePartialSchema = Type.Object(
  {
    devices: Type.Optional(Type.Array(Type.String())),
    facility: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    metro_area_network: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ maxLength: 40 })),
  },
  { ref: 'PointOfPresencePartial', description: 'Point Of Presence' },
)

export type PointOfPresencePartial = Static<typeof PointOfPresencePartialSchema>

export const PointOfPresenceSchema = Type.Intersect(
  [
    PointOfPresencePartialSchema,
    Type.Object({}, { required: ['name', 'facility', 'metro_area_network', 'devices', 'id'] }),
  ],
  { ref: 'PointOfPresence' },
)

export type PointOfPresence = Static<typeof PointOfPresenceSchema>

export const PortPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    connection: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    device: Type.Optional(
      Type.String({ description: 'The device the port.\n', examples: ['device:29139871'] }),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ maxLength: 80 })),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    media_type: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          "The media type of the port.\nQuery the device's capabilities for available types.\n",
        examples: ['10GBASE-LR'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Name of the port (set by the exchange)',
        readOnly: true,
        default: '',
      }),
    ),
    pop: Type.Optional(
      Type.String({ description: 'Same as the `pop` of the `device`.\n', examples: ['pop:2913'] }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    speed: Type.Optional(Type.Union([Type.Integer({ minimum: 0, readOnly: true }), Type.Null()])),
    state: Type.Optional(
      Type.Union([
        Type.Literal('requested'),
        Type.Literal('allocated'),
        Type.Literal('testing'),
        Type.Literal('production'),
        Type.Literal('production_change_pending'),
        Type.Literal('decommission_requested'),
        Type.Literal('decommissioned'),
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('operator'),
        Type.Literal('scheduled'),
      ]),
    ),
    status: Type.Optional(Type.Array(StatusSchema)),
  },
  { ref: 'PortPartial', description: 'Port' },
)

export type PortPartial = Static<typeof PortPartialSchema>

export const PortSchema = Type.Intersect(
  [
    PortPartialSchema,
    Type.Object(
      {},
      {
        required: [
          'state',
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'id',
          'media_type',
          'device',
          'pop',
        ],
      },
    ),
  ],
  { ref: 'Port' },
)

export type Port = Static<typeof PortSchema>

export const PortRequestPartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    connection: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    media_type: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          "The media type of the interface.\nSee the device's capabilities to see what types\nare available.\n",
        examples: ['10GBASE-LR'],
      }),
    ),
    pop: Type.Optional(
      Type.String({ description: 'Same as the `pop` of the `device`.\n', examples: ['pop:2913'] }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    speed: Type.Optional(Type.Union([Type.Integer({ minimum: 0, readOnly: true }), Type.Null()])),
  },
  { ref: 'PortRequestPartial', description: 'Port Request' },
)

export type PortRequestPartial = Static<typeof PortRequestPartialSchema>

export const PortRequestSchema = Type.Intersect(
  [
    PortRequestPartialSchema,
    Type.Object(
      {},
      {
        required: [
          'managing_account',
          'consuming_account',
          'billing_account',
          'role_assignments',
          'pop',
          'media_type',
        ],
      },
    ),
  ],
  { ref: 'PortRequest' },
)

export type PortRequest = Static<typeof PortRequestSchema>

export const PortUpdatePartialSchema = Type.Object(
  {
    billing_account: Type.Optional(
      Type.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    connection: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    consuming_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      }),
    ),
    contract_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
          examples: ['contract:31824'],
        }),
        Type.Null(),
      ]),
    ),
    external_ref: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 128,
          description: 'Reference field, free to use for the API user.',
          examples: ['IX:Service:23042'],
        }),
        Type.Null(),
      ]),
    ),
    managing_account: Type.Optional(
      Type.String({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      }),
    ),
    purchase_order: Type.Optional(
      Type.String({
        maxLength: 80,
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
        default: '',
      }),
    ),
    role_assignments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      }),
    ),
    speed: Type.Optional(Type.Union([Type.Integer({ minimum: 0, readOnly: true }), Type.Null()])),
  },
  { ref: 'PortUpdatePartial', description: 'Port Update' },
)

export type PortUpdatePartial = Static<typeof PortUpdatePartialSchema>

export const PortUpdateSchema = Type.Intersect(
  [
    PortUpdatePartialSchema,
    Type.Object(
      {},
      {
        required: ['managing_account', 'consuming_account', 'billing_account', 'role_assignments'],
      },
    ),
  ],
  { ref: 'PortUpdate' },
)

export type PortUpdate = Static<typeof PortUpdateSchema>

export const ProblemResponsePartialSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'A human-readable explanation specific to this\noccurrence of the problem.',
      }),
    ),
    instance: Type.Optional(
      Type.String({
        description:
          'A URI reference that identifies the specific\noccurrence of the problem.  It may or may not yield\nfurther information if dereferenced.',
      }),
    ),
    status: Type.Optional(
      Type.Integer({
        minimum: 100,
        description:
          'The HTTP status code ([RFC7231], Section 6)\ngenerated by the origin server for this occurrence\nof the problem.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'A short, human-readable summary of the problem type.\n\nIt SHOULD NOT change from occurrence to\noccurrence of the problem, except for purposes\nof localization (e.g., using proactive content\nnegotiation; see [RFC7231], Section 3.4).\n',
        examples: ['Some fields have validation errors.'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'A URI reference (see RFC3986) that identifies the\nproblem type.\n\nThis specification encourages that, when\ndereferenced, it provide human-readable documentation\nfor the problem type (e.g., using HTML\n[W3C.REC-html5-20141028]).\n\nWhen this member is not present, its value is assumed\nto be "about:blank".\n',
        examples: ['about:blank'],
      }),
    ),
  },
  {
    ref: 'ProblemResponsePartial',
    description: 'Encodes a problem into an appropriate response body.',
  },
)

export type ProblemResponsePartial = Static<typeof ProblemResponsePartialSchema>

export const ProblemResponseSchema = Type.Intersect(
  [ProblemResponsePartialSchema, Type.Object({}, { required: ['type'] })],
  { ref: 'ProblemResponse' },
)

export type ProblemResponse = Static<typeof ProblemResponseSchema>

export const ProductOfferingSchema = Type.Union(
  [
    Type.Intersect([
      ExchangeLanNetworkProductOfferingSchema,
      Type.Object({ type: Type.Literal('exchange_lan') }),
    ]),
    Type.Intersect([
      P2PNetworkProductOfferingSchema,
      Type.Object({ type: Type.Literal('p2p_vc') }),
    ]),
    Type.Intersect([
      MP2MPNetworkProductOfferingSchema,
      Type.Object({ type: Type.Literal('mp2mp_vc') }),
    ]),
    Type.Intersect([
      P2MPNetworkProductOfferingSchema,
      Type.Object({ type: Type.Literal('p2mp_vc') }),
    ]),
    Type.Intersect([
      CloudNetworkProductOfferingSchema,
      Type.Object({ type: Type.Literal('cloud_vc') }),
    ]),
  ],
  { ref: 'ProductOffering', description: 'Polymorphic Product Offering' },
)

export type ProductOffering = Static<typeof ProductOfferingSchema>

export const ProductOfferingPartialSchema = Type.Union(
  [
    Type.Intersect([
      ExchangeLanNetworkProductOfferingPartialSchema,
      Type.Object({ type: Type.Literal('exchange_lan') }),
    ]),
    Type.Intersect([
      P2PNetworkProductOfferingPartialSchema,
      Type.Object({ type: Type.Literal('p2p_vc') }),
    ]),
    Type.Intersect([
      MP2MPNetworkProductOfferingPartialSchema,
      Type.Object({ type: Type.Literal('mp2mp_vc') }),
    ]),
    Type.Intersect([
      P2MPNetworkProductOfferingPartialSchema,
      Type.Object({ type: Type.Literal('p2mp_vc') }),
    ]),
    Type.Intersect([
      CloudNetworkProductOfferingPartialSchema,
      Type.Object({ type: Type.Literal('cloud_vc') }),
    ]),
  ],
  { ref: 'ProductOfferingPartial', description: 'Polymorphic Product Offering' },
)

export type ProductOfferingPartial = Static<typeof ProductOfferingPartialSchema>

export const RateLimitedNetworkServiceConfigPartialSchema = Type.Object(
  {
    capacity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'RateLimitedNetworkServiceConfigPartial',
    description: 'Rate limited network services include a capacity\nproperty.',
  },
)

export type RateLimitedNetworkServiceConfigPartial = Static<
  typeof RateLimitedNetworkServiceConfigPartialSchema
>

export const RateLimitedNetworkServiceConfigSchema = Type.Intersect(
  [RateLimitedNetworkServiceConfigPartialSchema, Type.Object({})],
  { ref: 'RateLimitedNetworkServiceConfig' },
)

export type RateLimitedNetworkServiceConfig = Static<typeof RateLimitedNetworkServiceConfigSchema>

export const RefreshTokenRequestPartialSchema = Type.Object(
  { refresh_token: Type.Optional(Type.String()) },
  { ref: 'RefreshTokenRequestPartial', description: 'RefreshTokenRequest' },
)

export type RefreshTokenRequestPartial = Static<typeof RefreshTokenRequestPartialSchema>

export const RefreshTokenRequestSchema = Type.Intersect(
  [RefreshTokenRequestPartialSchema, Type.Object({}, { required: ['refresh_token'] })],
  { ref: 'RefreshTokenRequest' },
)

export type RefreshTokenRequest = Static<typeof RefreshTokenRequestSchema>

export const RolePartialSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(
      Type.String({ maxLength: 80, description: 'The name of the role.\n', examples: ['noc'] }),
    ),
    required_fields: Type.Optional(
      Type.Array(Type.String({ maxLength: 80 }), {
        description: 'A list of required field names.\n',
        examples: [['name', 'email']],
      }),
    ),
  },
  { ref: 'RolePartial', description: 'A role for a contact' },
)

export type RolePartial = Static<typeof RolePartialSchema>

export const RoleSchema = Type.Intersect(
  [RolePartialSchema, Type.Object({}, { required: ['name', 'required_fields', 'id'] })],
  { ref: 'Role' },
)

export type Role = Static<typeof RoleSchema>

export const RoleAssignmentPartialSchema = Type.Object(
  {
    contact: Type.Optional(
      Type.String({
        description: 'The `id` of a contact the role is assigned to.\n',
        examples: ['contact:42b'],
      }),
    ),
    id: Type.Optional(Type.String()),
    role: Type.Optional(
      Type.String({
        description: 'The `id` of a role the contact is assigned to.\n',
        examples: ['role:23'],
      }),
    ),
  },
  { ref: 'RoleAssignmentPartial', description: 'A role assignment for a contact' },
)

export type RoleAssignmentPartial = Static<typeof RoleAssignmentPartialSchema>

export const RoleAssignmentSchema = Type.Intersect(
  [RoleAssignmentPartialSchema, Type.Object({}, { required: ['role', 'contact', 'id'] })],
  { ref: 'RoleAssignment' },
)

export type RoleAssignment = Static<typeof RoleAssignmentSchema>

export const RoleAssignmentRequestPartialSchema = Type.Object(
  {
    contact: Type.Optional(
      Type.String({
        description: 'The `id` of a contact the role is assigned to.\n',
        examples: ['contact:42b'],
      }),
    ),
    role: Type.Optional(
      Type.String({
        description: 'The `id` of a role the contact is assigned to.\n',
        examples: ['role:23'],
      }),
    ),
  },
  { ref: 'RoleAssignmentRequestPartial', description: 'A role assignment request' },
)

export type RoleAssignmentRequestPartial = Static<typeof RoleAssignmentRequestPartialSchema>

export const RoleAssignmentRequestSchema = Type.Intersect(
  [RoleAssignmentRequestPartialSchema, Type.Object({}, { required: ['role', 'contact'] })],
  { ref: 'RoleAssignmentRequest' },
)

export type RoleAssignmentRequest = Static<typeof RoleAssignmentRequestSchema>

export const RoleAssignmentUpdatePartialSchema = Type.Object(
  {
    contact: Type.Optional(
      Type.String({
        description: 'The `id` of a contact the role is assigned to.\n',
        examples: ['contact:42b'],
      }),
    ),
    role: Type.Optional(
      Type.String({
        description: 'The `id` of a role the contact is assigned to.\n',
        examples: ['role:23'],
      }),
    ),
  },
  { ref: 'RoleAssignmentUpdatePartial', description: 'A role assignemnt update' },
)

export type RoleAssignmentUpdatePartial = Static<typeof RoleAssignmentUpdatePartialSchema>

export const RoleAssignmentUpdateSchema = Type.Intersect(
  [RoleAssignmentUpdatePartialSchema, Type.Object({}, { required: ['role', 'contact'] })],
  { ref: 'RoleAssignmentUpdate' },
)

export type RoleAssignmentUpdate = Static<typeof RoleAssignmentUpdateSchema>

export const RoleRequestPartialSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ maxLength: 80, description: 'The name of the role.\n', examples: ['noc'] }),
    ),
    required_fields: Type.Optional(
      Type.Array(Type.String({ maxLength: 80 }), {
        description: 'A list of required field names.\n',
        examples: [['name', 'email']],
      }),
    ),
  },
  { ref: 'RoleRequestPartial', description: 'A new role' },
)

export type RoleRequestPartial = Static<typeof RoleRequestPartialSchema>

export const RoleRequestSchema = Type.Intersect(
  [RoleRequestPartialSchema, Type.Object({}, { required: ['name', 'required_fields'] })],
  { ref: 'RoleRequest' },
)

export type RoleRequest = Static<typeof RoleRequestSchema>

export const RoleUpdatePartialSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ maxLength: 80, description: 'The name of the role.\n', examples: ['noc'] }),
    ),
    required_fields: Type.Optional(
      Type.Array(Type.String({ maxLength: 80 }), {
        description: 'A list of required field names.\n',
        examples: [['name', 'email']],
      }),
    ),
  },
  { ref: 'RoleUpdatePartial', description: 'A role update' },
)

export type RoleUpdatePartial = Static<typeof RoleUpdatePartialSchema>

export const RoleUpdateSchema = Type.Intersect(
  [RoleUpdatePartialSchema, Type.Object({}, { required: ['name', 'required_fields'] })],
  { ref: 'RoleUpdate' },
)

export type RoleUpdate = Static<typeof RoleUpdateSchema>

export const StatefulPartialSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union([
        Type.Literal('requested'),
        Type.Literal('allocated'),
        Type.Literal('testing'),
        Type.Literal('production'),
        Type.Literal('production_change_pending'),
        Type.Literal('decommission_requested'),
        Type.Literal('decommissioned'),
        Type.Literal('archived'),
        Type.Literal('error'),
        Type.Literal('operator'),
        Type.Literal('scheduled'),
      ]),
    ),
    status: Type.Optional(Type.Array(StatusSchema)),
  },
  { ref: 'StatefulPartial', description: 'A stateful object' },
)

export type StatefulPartial = Static<typeof StatefulPartialSchema>

export const StatefulSchema = Type.Intersect(
  [StatefulPartialSchema, Type.Object({}, { required: ['state'] })],
  { ref: 'Stateful' },
)

export type Stateful = Static<typeof StatefulSchema>

export const VlanConfigPartialSchema = Type.Union(
  [
    Type.Intersect([
      VLanConfigDot1QPartialSchema,
      Type.Object({ vlan_type: Type.Literal('dot1q') }),
    ]),
    Type.Intersect([VLanConfigQinQPartialSchema, Type.Object({ vlan_type: Type.Literal('qinq') })]),
    Type.Intersect([VLanConfigPortPartialSchema, Type.Object({ vlan_type: Type.Literal('port') })]),
  ],
  {
    ref: 'VlanConfigPartial',
    description:
      'The vlan configuration defines how the service\nis made available on the connection.',
  },
)

export type VlanConfigPartial = Static<typeof VlanConfigPartialSchema>

export const BearerSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
