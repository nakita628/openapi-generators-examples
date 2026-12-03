import { t } from 'elysia'

export const AddressPartialSchema = t.Object(
  {
    country: t.Optional(
      t.String({
        maxLength: 2,
        example: 'US',
        description: 'ISO 3166-1 alpha-2 country code, for example DE',
      }),
    ),
    locality: t.Optional(
      t.String({
        maxLength: 40,
        example: 'Mountain View',
        description: 'The locality/city. For example, Mountain View.',
      }),
    ),
    post_office_box_number: t.Optional(
      t.Union([
        t.String({
          maxLength: 80,
          example: '2335232',
          description: 'The post office box number for PO box addresses.',
        }),
        t.Null(),
      ]),
    ),
    postal_code: t.Optional(
      t.String({ maxLength: 24, example: '9409', description: 'A postal code. For example, 9404' }),
    ),
    region: t.Optional(
      t.Union([
        t.String({ maxLength: 80, example: 'CA', description: 'The region. For example, CA' }),
        t.Null(),
      ]),
    ),
    street_address: t.Optional(
      t.String({
        maxLength: 80,
        example: '1600 Amphitheatre Pkwy.',
        description: 'The street address. For example, 1600 Amphitheatre Pkwy.',
      }),
    ),
  },
  { title: 'PartialAddress', description: '' },
)

export const AddressSchema = t.Intersect([AddressPartialSchema, t.Object({}, { title: 'Address' })])

export const BillingInformationPartialSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    name: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Moonoc Network Services LLS.',
        description: 'Name of the organisation receiving invoices.\n',
      }),
    ),
    vat_number: t.Optional(
      t.Union([
        t.String({
          minLength: 2,
          maxLength: 20,
          example: 'UK2300000042',
          description: 'Value-added tax number, required for\neuropean reverse charge system.\n',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'PartialBillingInformation',
    description:
      'Optional information required for issuing invoices.\nOnly accounts with `billing_information` present can be used\nas a `billing_account`.',
  },
)

export const BillingInformationSchema = t.Intersect([
  BillingInformationPartialSchema,
  t.Object({}, { title: 'BillingInformation' }),
])

export const StatusPartialSchema = t.Object(
  {
    attrs: t.Optional(t.Object({})),
    message: t.Optional(t.String()),
    severity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 7,
        example: 2,
        description:
          'We are using syslog severity levels: 0 = Emergency,\n1 = Alert, 2 = Critical, 3 = Error, 4 = Warning,\n5 = Notice, 6 = Informational, 7 = Debug.\n',
      }),
    ),
    tag: t.Optional(t.String()),
    timestamp: t.Optional(t.Date()),
  },
  { title: 'PartialStatus', description: 'Status Message' },
)

export const StatusSchema = t.Intersect([StatusPartialSchema, t.Object({}, { title: 'Status' })])

export const AccountPartialSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    billing_information: t.Optional(BillingInformationSchema),
    discoverable: t.Optional(
      t.Boolean({
        description:
          'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
        default: false,
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 80,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    legal_name: t.Optional(
      t.Union([
        t.String({
          maxLength: 80,
          example: 'Moon Network Services LLS.',
          description:
            "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.Union([
        t.String({
          example: 'IX:Account:231',
          description:
            'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
        }),
        t.Null(),
      ]),
    ),
    metro_area_network_presence: t.Optional(
      t.Array(t.String(), {
        example: ['14021', '12939'],
        description:
          'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Moonpeer Inc.',
        description: 'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(t.Array(StatusSchema)),
  },
  { title: 'PartialAccount', description: 'Account' },
)

export const AccountSchema = t.Intersect([AccountPartialSchema, t.Object({}, { title: 'Account' })])

export const AccountRequestPartialSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    billing_information: t.Optional(BillingInformationSchema),
    discoverable: t.Optional(
      t.Boolean({
        description:
          'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
        default: false,
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 80,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    legal_name: t.Optional(
      t.Union([
        t.String({
          maxLength: 80,
          example: 'Moon Network Services LLS.',
          description:
            "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.Union([
        t.String({
          example: 'IX:Account:231',
          description:
            'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
        }),
        t.Null(),
      ]),
    ),
    metro_area_network_presence: t.Optional(
      t.Array(t.String(), {
        example: ['14021', '12939'],
        description:
          'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
        default: [],
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Moonpeer Inc.',
        description: 'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
      }),
    ),
  },
  { title: 'PartialAccountRequest', description: 'Account Request' },
)

export const AccountRequestSchema = t.Intersect([
  AccountRequestPartialSchema,
  t.Object({}, { title: 'AccountRequest' }),
])

export const AccountUpdatePartialSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    billing_information: t.Optional(BillingInformationSchema),
    discoverable: t.Optional(
      t.Boolean({
        description:
          'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
        default: false,
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 80,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    legal_name: t.Optional(
      t.Union([
        t.String({
          maxLength: 80,
          example: 'Moon Network Services LLS.',
          description:
            "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.Union([
        t.String({
          example: 'IX:Account:231',
          description:
            'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
        }),
        t.Null(),
      ]),
    ),
    metro_area_network_presence: t.Optional(
      t.Array(t.String(), {
        example: ['14021', '12939'],
        description:
          'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Moonpeer Inc.',
        description: 'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
      }),
    ),
  },
  { title: 'PartialAccountUpdate', description: 'Account Update Request' },
)

export const AccountUpdateSchema = t.Intersect([
  AccountUpdatePartialSchema,
  t.Object({}, { title: 'AccountUpdate' }),
])

export const AllowMemberJoiningRulePartialSchema = t.Object(
  {
    capacity_max: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
        }),
        t.Null(),
      ]),
    ),
    capacity_min: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description: 'Require an optional minimum capacity to join\nthe network service.',
        }),
        t.Null(),
      ]),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String()),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_service: t.Optional(t.String()),
    type: t.String({ example: 'allow' }),
  },
  {
    title: 'PartialAllowMemberJoiningRule',
    description: 'A rule for members joining a private vlan',
  },
)

export const AllowMemberJoiningRuleSchema = t.Intersect([
  AllowMemberJoiningRulePartialSchema,
  t.Object({}, { title: 'AllowMemberJoiningRule' }),
])

export const AllowMemberJoiningRuleRequestPartialSchema = t.Object(
  {
    capacity_max: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
        }),
        t.Null(),
      ]),
    ),
    capacity_min: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description: 'Require an optional minimum capacity to join\nthe network service.',
        }),
        t.Null(),
      ]),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_service: t.Optional(t.String()),
    type: t.String({ example: 'allow' }),
  },
  { title: 'PartialAllowMemberJoiningRuleRequest', description: 'A new vlan member joining rule' },
)

export const AllowMemberJoiningRuleRequestSchema = t.Intersect([
  AllowMemberJoiningRuleRequestPartialSchema,
  t.Object({}, { title: 'AllowMemberJoiningRuleRequest' }),
])

export const AllowMemberJoiningRuleUpdatePartialSchema = t.Object(
  {
    capacity_max: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
        }),
        t.Null(),
      ]),
    ),
    capacity_min: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description: 'Require an optional minimum capacity to join\nthe network service.',
        }),
        t.Null(),
      ]),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    type: t.String({ example: 'allow' }),
  },
  {
    title: 'PartialAllowMemberJoiningRuleUpdate',
    description: 'A vlan member joining rule update',
  },
)

export const AllowMemberJoiningRuleUpdateSchema = t.Intersect([
  AllowMemberJoiningRuleUpdatePartialSchema,
  t.Object({}, { title: 'AllowMemberJoiningRuleUpdate' }),
])

export const AuthTokenPartialSchema = t.Object(
  { access_token: t.Optional(t.String()), refresh_token: t.Optional(t.String()) },
  { title: 'PartialAuthToken', description: 'AuthToken' },
)

export const AuthTokenSchema = t.Intersect([
  AuthTokenPartialSchema,
  t.Object({}, { title: 'AuthToken' }),
])

export const AuthTokenRequestPartialSchema = t.Object(
  {
    api_key: t.Optional(t.String({ minLength: 16, maxLength: 16 })),
    api_secret: t.Optional(t.String({ minLength: 86, maxLength: 86 })),
  },
  { title: 'PartialAuthTokenRequest', description: 'AuthTokenRequest' },
)

export const AuthTokenRequestSchema = t.Intersect([
  AuthTokenRequestPartialSchema,
  t.Object({}, { title: 'AuthTokenRequest' }),
])

export const CancelablePartialSchema = t.Object(
  {
    charged_until: t.Optional(
      t.Date({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    decommission_at: t.Optional(
      t.Date({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
  },
  { title: 'PartialCancelable', description: 'Service or config can be canceled' },
)

export const CancelableSchema = t.Intersect([
  CancelablePartialSchema,
  t.Object({}, { title: 'Cancelable' }),
])

export const CancellationPolicyPartialSchema = t.Object(
  {
    charged_until: t.Optional(
      t.Date({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.',
      }),
    ),
    decommission_at: t.Optional(
      t.Date({
        description: 'This field denotes the first possible cancellation\ndate of the service.',
      }),
    ),
  },
  { title: 'PartialCancellationPolicy', description: 'Cancellation Policy' },
)

export const CancellationPolicySchema = t.Intersect([
  CancellationPolicyPartialSchema,
  t.Object({}, { title: 'CancellationPolicy' }),
])

export const CancellationRequestPartialSchema = t.Object(
  {
    decommission_at: t.Optional(
      t.Date({
        description:
          'An optional date for scheduling the cancellation\nand service decommissioning.',
      }),
    ),
  },
  { title: 'PartialCancellationRequest', description: 'Service Cancellation Request' },
)

export const CancellationRequestSchema = t.Intersect([
  CancellationRequestPartialSchema,
  t.Object({}, { title: 'CancellationRequest' }),
])

export const CloudNetworkProductOfferingPartialSchema = t.Object(
  {
    bandwidth_max: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
        }),
        t.Null(),
      ]),
    ),
    bandwidth_min: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'When configuring access to the network service, at least\nthis `capacity` must be provided.',
        }),
        t.Null(),
      ]),
    ),
    delivery_method: t.Optional(
      t.UnionEnum(['dedicated', 'shared'], {
        description: 'The exchange delivers the service over a `shared` or `dedicated` NNI.',
        default: undefined,
      }),
    ),
    display_name: t.Optional(t.String({ maxLength: 256 })),
    diversity: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The service can be delivered over multiple handovers from\nthe exchange to the `service_provider`.\nThe `diversity` denotes the number of handovers between the\nexchange and the service provider. A value of two signals a\nredundant service.\n\nOnly one network service configuration for each `handover` and\n`cloud_vlan` can be created.',
      }),
    ),
    downgrade_allowed: t.Optional(
      t.Boolean({ description: 'Indicates if the service can be migrated to\na lower bandwidth.' }),
    ),
    handover_metro_area: t.Optional(
      t.String({
        example: 'met:29381993:NYC',
        description:
          'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
      }),
    ),
    handover_metro_area_network: t.Optional(
      t.String({
        example: '191239810',
        description:
          'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
      }),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    name: t.Optional(t.String({ maxLength: 160, description: 'Name of the product' })),
    physical_port_speed: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
        }),
        t.Null(),
      ]),
    ),
    provider_vlans: t.Optional(
      t.UnionEnum(['single', 'multi'], {
        description: 'The `NetworkService` provides `single` or `multi`ple vlans.',
        default: undefined,
      }),
    ),
    resource_type: t.Optional(
      t.UnionEnum(['connection', 'demarc', 'network_service', 'network_service_config'], {
        example: 'network_service',
        description: 'The resource type refers to an ix-api resource.\n',
        default: undefined,
      }),
    ),
    service_metro_area: t.Optional(
      t.String({
        example: 'met:213913485:LON',
        description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
      }),
    ),
    service_metro_area_network: t.Optional(
      t.String({
        example: '9123843',
        description:
          'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
      }),
    ),
    service_provider: t.Optional(
      t.String({
        example: 'AWS',
        description: 'The name of the provider providing the service.\n',
      }),
    ),
    service_provider_pop: t.Optional(
      t.Union([
        t.String({
          maxLength: 16,
          example: 'INX6',
          description: 'The datacenter description of the partner NNI to the\nservice provider.\n',
        }),
        t.Null(),
      ]),
    ),
    service_provider_region: t.Optional(
      t.Union([
        t.String({
          example: 'eu-central-1',
          description: 'The service provider offers the network service for a\nspecific region.\n',
        }),
        t.Null(),
      ]),
    ),
    service_provider_workflow: t.Optional(
      t.UnionEnum(['exchange_first', 'provider_first'], {
        example: 'exchange_first',
        description:
          'When the workflow is `provider_first` the subscriber creates\na circuit with the cloud provider and provides a `cloud_key` for filtering\nthe product-offerings.\n\nIf the workflow is `exchange_first` the IX will create\nthe cloud circuit on the provider side.\n',
        default: undefined,
      }),
    ),
    type: t.String({ example: 'cloud_vc' }),
    upgrade_allowed: t.Optional(
      t.Boolean({
        description: 'Indicates if the service can be migrated to\na higher bandwidth.',
      }),
    ),
  },
  { title: 'PartialCloudNetworkProductOffering', description: 'Cloud Network Product Offering' },
)

export const CloudNetworkProductOfferingSchema = t.Intersect([
  CloudNetworkProductOfferingPartialSchema,
  t.Object({}, { title: 'CloudNetworkProductOffering' }),
])

export const CloudNetworkServicePartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
        }),
        t.Null(),
      ]),
    ),
    charged_until: t.Optional(
      t.Date({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    cloud_key: t.Optional(t.String()),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    decommission_at: t.Optional(
      t.Date({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    diversity: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Same value as the corresponding `ProductOffering`.\n\nThe service can be delivered over multiple handovers from\nthe exchange to the `service_provider`.\n\nThe `diversity` denotes the number of handovers between the\nexchange and the service provider. A value of two signals a\nredundant service.\n\nOnly one network service configuration for each `handover` and\n`cloud_vlan` can be created.',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String()),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    nsc_required_contact_roles: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
        readOnly: true,
      }),
    ),
    product_offering: t.Optional(t.String()),
    provider_ref: t.Optional(
      t.Union([
        t.String({
          example: '331050d5-76fb-498b-b72a-248520278fbd',
          description:
            'For a cloud network service with the exchange first\nworkflow, the `provider_ref` will be a reference\nto a resource of the cloud provider. (E.g. the UUID of\na virtual circuit.)\n\nThe `provider_ref` is managed by the exchange and its\nmeaning may vary between different cloud services.\n',
        }),
        t.Null(),
      ]),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(t.Array(StatusSchema)),
    type: t.String({ example: 'cloud_vc' }),
  },
  { title: 'PartialCloudNetworkService', description: 'Cloud Network Service' },
)

export const CloudNetworkServiceSchema = t.Intersect([
  CloudNetworkServicePartialSchema,
  t.Object({}, { title: 'CloudNetworkService' }),
])

export const VLanConfigDot1QPartialSchema = t.Object(
  {
    vlan: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 4094,
        example: 23,
        description: 'A VLAN tag\n',
      }),
    ),
    vlan_ethertype: t.Optional(
      t.UnionEnum(['0x8100', '0x88a8', '0x9100'], {
        description: 'The ethertype of the vlan in hexadecimal notation.',
        default: '0x8100',
      }),
    ),
    vlan_type: t.String({ example: 'dot1q' }),
  },
  { title: 'PartialVLanConfigDot1Q', description: 'A Dot1Q vlan configuration' },
)

export const VLanConfigDot1QSchema = t.Intersect([
  VLanConfigDot1QPartialSchema,
  t.Object({}, { title: 'VLanConfigDot1Q' }),
])

export const VLanConfigQinQPartialSchema = t.Object(
  {
    inner_vlan: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 4094,
        example: 200,
        description: 'The inner VLAN id.\n',
      }),
    ),
    outer_vlan: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 4094,
        example: 200,
        description: 'The outer VLAN id.\n',
      }),
    ),
    outer_vlan_ethertype: t.Optional(
      t.UnionEnum(['0x8100', '0x88a8', '0x9100'], {
        description: 'The ethertype of the outer tag in hexadecimal notation.',
        default: '0x8100',
      }),
    ),
    vlan_type: t.String({ example: 'dot1q' }),
  },
  { title: 'PartialVLanConfigQinQ', description: 'A QinQ vlan configuration' },
)

export const VLanConfigQinQSchema = t.Intersect([
  VLanConfigQinQPartialSchema,
  t.Object({}, { title: 'VLanConfigQinQ' }),
])

export const VLanConfigPortPartialSchema = t.Object(
  { vlan_type: t.String({ example: 'port' }) },
  { title: 'PartialVLanConfigPort', description: 'A Port vlan configuration' },
)

export const VLanConfigPortSchema = t.Intersect([
  VLanConfigPortPartialSchema,
  t.Object({}, { title: 'VLanConfigPort' }),
])

export const VlanConfigSchema = t.Union(
  [VLanConfigDot1QSchema, VLanConfigQinQSchema, VLanConfigPortSchema],
  {
    title: 'VlanConfig',
    description:
      'The vlan configuration defines how the service\nis made available on the connection.',
  },
)

export const CloudNetworkServiceConfigPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    charged_until: t.Optional(
      t.Date({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    cloud_vlan: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 4094,
          description:
            'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
        }),
        t.Null(),
      ]),
    ),
    connection: t.Optional(
      t.String({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    decommission_at: t.Optional(
      t.Date({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    handover: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
      }),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_feature_configs: t.ReadonlyOptional(
      t.Array(t.String(), {
        example: ['12356', '43829'],
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        readOnly: true,
      }),
    ),
    network_service: t.Optional(
      t.String({ description: 'The id of the configured network service.' }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(t.Array(StatusSchema)),
    type: t.String({ example: 'cloud_vc' }),
    vlan_config: t.Optional(VlanConfigSchema),
  },
  { title: 'PartialCloudNetworkServiceConfig', description: 'Cloud Network Service Config' },
)

export const CloudNetworkServiceConfigSchema = t.Intersect([
  CloudNetworkServiceConfigPartialSchema,
  t.Object({}, { title: 'CloudNetworkServiceConfig' }),
])

export const CloudNetworkServiceConfigRequestPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    cloud_vlan: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 4094,
          description:
            'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
        }),
        t.Null(),
      ]),
    ),
    connection: t.Optional(
      t.String({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    handover: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
      }),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_feature_configs: t.ReadonlyOptional(
      t.Array(t.String(), {
        example: ['12356', '43829'],
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        readOnly: true,
      }),
    ),
    network_service: t.Optional(
      t.String({ description: 'The id of the `NetworkService` to configure.' }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    type: t.String({ example: 'cloud_vc' }),
    vlan_config: t.Optional(VlanConfigSchema),
  },
  {
    title: 'PartialCloudNetworkServiceConfigRequest',
    description: 'Cloud Network Service Config Request',
  },
)

export const CloudNetworkServiceConfigRequestSchema = t.Intersect([
  CloudNetworkServiceConfigRequestPartialSchema,
  t.Object({}, { title: 'CloudNetworkServiceConfigRequest' }),
])

export const CloudNetworkServiceConfigUpdatePartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    cloud_vlan: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 4094,
          description:
            'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
        }),
        t.Null(),
      ]),
    ),
    connection: t.Optional(
      t.String({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    handover: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
      }),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_feature_configs: t.ReadonlyOptional(
      t.Array(t.String(), {
        example: ['12356', '43829'],
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        readOnly: true,
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    type: t.String({ example: 'cloud_vc' }),
    vlan_config: t.Optional(VlanConfigSchema),
  },
  {
    title: 'PartialCloudNetworkServiceConfigUpdate',
    description: 'Cloud Network Service Config Update',
  },
)

export const CloudNetworkServiceConfigUpdateSchema = t.Intersect([
  CloudNetworkServiceConfigUpdatePartialSchema,
  t.Object({}, { title: 'CloudNetworkServiceConfigUpdate' }),
])

export const CloudNetworkServiceRequestPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
        }),
        t.Null(),
      ]),
    ),
    cloud_key: t.Optional(t.String()),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    product_offering: t.Optional(t.String()),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    type: t.String({ example: 'cloud_vc' }),
  },
  { title: 'PartialCloudNetworkServiceRequest', description: 'Cloud Network Service Request' },
)

export const CloudNetworkServiceRequestSchema = t.Intersect([
  CloudNetworkServiceRequestPartialSchema,
  t.Object({}, { title: 'CloudNetworkServiceRequest' }),
])

export const ConnectionPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    lacp_timeout: t.Optional(
      t.Union([
        t.UnionEnum(['slow', 'fast'], {
          example: 'slow',
          description:
            'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['lag_lacp', 'lag_static', 'flex_ethernet', 'standalone'], {
        example: 'lag_lacp',
        description:
          'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
        default: undefined,
      }),
    ),
    name: t.Optional(t.String({ maxLength: 80 })),
    outer_vlan_ethertypes: t.Optional(
      t.Array(t.UnionEnum(['0x8100', '0x88a8', '0x9100'], { default: '0x8100' }), {
        example: ['0x8100'],
        description: 'The ethertype of the outer tag in hexadecimal notation.\n',
      }),
    ),
    ports: t.Optional(
      t.Array(t.String(), {
        example: ['ID23', '42', '5'],
        description:
          'References to the port belonging to this connection. Typically\nall ports within one connection are distributed over the same\ndevice.\n',
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    speed: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 20000,
          description: 'Shows the total bandwidth of the connection in Mbit/s.\n',
        }),
        t.Null(),
      ]),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(t.Array(StatusSchema)),
    vlan_types: t.Optional(
      t.Array(t.UnionEnum(['port', 'dot1q', 'qinq'], { default: undefined }), {
        description: 'A list of vlan config types you can configure using\nthis connection.',
      }),
    ),
  },
  { title: 'PartialConnection', description: 'Connection' },
)

export const ConnectionSchema = t.Intersect([
  ConnectionPartialSchema,
  t.Object({}, { title: 'Connection' }),
])

export const ConnectionRequestPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    lacp_timeout: t.Optional(
      t.Union([
        t.UnionEnum(['slow', 'fast'], {
          example: 'slow',
          description:
            'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['lag_lacp', 'lag_static', 'flex_ethernet', 'standalone'], {
        example: 'lag_lacp',
        description:
          'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
        default: undefined,
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    speed: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 20000,
          description: 'Shows the total bandwidth of the connection in Mbit/s.\n',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'PartialConnectionRequest', description: 'Connection Request' },
)

export const ConnectionRequestSchema = t.Intersect([
  ConnectionRequestPartialSchema,
  t.Object({}, { title: 'ConnectionRequest' }),
])

export const ConnectionUpdatePartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    lacp_timeout: t.Optional(
      t.Union([
        t.UnionEnum(['slow', 'fast'], {
          example: 'slow',
          description:
            'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['lag_lacp', 'lag_static', 'flex_ethernet', 'standalone'], {
        example: 'lag_lacp',
        description:
          'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
        default: undefined,
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    speed: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 20000,
          description: 'Shows the total bandwidth of the connection in Mbit/s.\n',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'PartialConnectionUpdate', description: 'Connection Update' },
)

export const ConnectionUpdateSchema = t.Intersect([
  ConnectionUpdatePartialSchema,
  t.Object({}, { title: 'ConnectionUpdate' }),
])

export const ConsumablePartialSchema = t.Object(
  {
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
  },
  { title: 'PartialConsumable', description: 'Consumable' },
)

export const ConsumableSchema = t.Intersect([
  ConsumablePartialSchema,
  t.Object({}, { title: 'Consumable' }),
])

export const ContactPartialSchema = t.Object(
  {
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    email: t.Optional(
      t.Union([
        t.String({
          maxLength: 80,
          example: 'info@moon-peer.net',
          description: 'The email of the legal company entity.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String()),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'Some A. Name',
          description: 'A name of a person or an organisation',
        }),
        t.Null(),
      ]),
    ),
    telephone: t.Optional(
      t.Union([
        t.String({
          maxLength: 40,
          example: '+442071838750',
          description: 'The telephone number in E.164 Phone Number Formatting',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'PartialContact', description: 'Contact' },
)

export const ContactSchema = t.Intersect([ContactPartialSchema, t.Object({}, { title: 'Contact' })])

export const ContactRequestPartialSchema = t.Object(
  {
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    email: t.Optional(
      t.Union([
        t.String({
          maxLength: 80,
          example: 'info@moon-peer.net',
          description: 'The email of the legal company entity.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'Some A. Name',
          description: 'A name of a person or an organisation',
        }),
        t.Null(),
      ]),
    ),
    telephone: t.Optional(
      t.Union([
        t.String({
          maxLength: 40,
          example: '+442071838750',
          description: 'The telephone number in E.164 Phone Number Formatting',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'PartialContactRequest', description: 'A contact creation request' },
)

export const ContactRequestSchema = t.Intersect([
  ContactRequestPartialSchema,
  t.Object({}, { title: 'ContactRequest' }),
])

export const ContactUpdatePartialSchema = t.Object(
  {
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    email: t.Optional(
      t.Union([
        t.String({
          maxLength: 80,
          example: 'info@moon-peer.net',
          description: 'The email of the legal company entity.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'Some A. Name',
          description: 'A name of a person or an organisation',
        }),
        t.Null(),
      ]),
    ),
    telephone: t.Optional(
      t.Union([
        t.String({
          maxLength: 40,
          example: '+442071838750',
          description: 'The telephone number in E.164 Phone Number Formatting',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'PartialContactUpdate', description: 'A contact update' },
)

export const ContactUpdateSchema = t.Intersect([
  ContactUpdatePartialSchema,
  t.Object({}, { title: 'ContactUpdate' }),
])

export const ContactablePartialSchema = t.Object(
  {
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
  },
  { title: 'PartialContactable', description: 'Contactable' },
)

export const ContactableSchema = t.Intersect([
  ContactablePartialSchema,
  t.Object({}, { title: 'Contactable' }),
])

export const DenyMemberJoiningRulePartialSchema = t.Object(
  {
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String()),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_service: t.Optional(t.String()),
    type: t.String({ example: 'deny' }),
  },
  {
    title: 'PartialDenyMemberJoiningRule',
    description: 'A rule for members joining a private vlan',
  },
)

export const DenyMemberJoiningRuleSchema = t.Intersect([
  DenyMemberJoiningRulePartialSchema,
  t.Object({}, { title: 'DenyMemberJoiningRule' }),
])

export const DenyMemberJoiningRuleRequestPartialSchema = t.Object(
  {
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_service: t.Optional(t.String()),
    type: t.String({ example: 'deny' }),
  },
  { title: 'PartialDenyMemberJoiningRuleRequest', description: 'A new vlan member joining rule' },
)

export const DenyMemberJoiningRuleRequestSchema = t.Intersect([
  DenyMemberJoiningRuleRequestPartialSchema,
  t.Object({}, { title: 'DenyMemberJoiningRuleRequest' }),
])

export const DenyMemberJoiningRuleUpdatePartialSchema = t.Object(
  {
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    type: t.String({ example: 'deny' }),
  },
  { title: 'PartialDenyMemberJoiningRuleUpdate', description: 'A vlan member joining rule update' },
)

export const DenyMemberJoiningRuleUpdateSchema = t.Intersect([
  DenyMemberJoiningRuleUpdatePartialSchema,
  t.Object({}, { title: 'DenyMemberJoiningRuleUpdate' }),
])

export const DeviceCapabilityPartialSchema = t.Object(
  {
    availability: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 23,
        description: 'Count of available ports on device\n',
        readOnly: true,
      }),
    ),
    max_lag: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 32767,
        example: 8,
        description: 'Maximum count of ports which can be bundled to a max_lag',
        readOnly: true,
      }),
    ),
    media_type: t.ReadonlyOptional(
      t.String({
        maxLength: 20,
        example: '1000BASE-LX',
        description: 'The media type of the port (e.g. 1000BASE-LX, 10GBASE-LR, ...)\n',
        readOnly: true,
      }),
    ),
    speed: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description: 'Speed of port in Mbit/s\n',
        readOnly: true,
      }),
    ),
  },
  { title: 'PartialDeviceCapability', description: 'Device Capability' },
)

export const DeviceCapabilitySchema = t.Intersect([
  DeviceCapabilityPartialSchema,
  t.Object({}, { title: 'DeviceCapability' }),
])

export const DevicePartialSchema = t.Object(
  {
    capabilities: t.Optional(t.Array(DeviceCapabilitySchema)),
    facility: t.ReadonlyOptional(
      t.String({
        description: 'Identifier of the facility where the device\nis physically based.',
        readOnly: true,
      }),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    name: t.Optional(
      t.String({
        maxLength: 180,
        example: 'edge2.moon.space-ix.net',
        description: 'Name of the device\n',
      }),
    ),
    pop: t.Optional(t.String({ description: 'The `PointOfPresence` the device is in.' })),
  },
  { title: 'PartialDevice', description: 'Device' },
)

export const DeviceSchema = t.Intersect([DevicePartialSchema, t.Object({}, { title: 'Device' })])

export const DeviceConnectionPartialSchema = t.Object(
  {
    capacity_max: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 })),
    connected_device: t.Optional(t.String()),
    device: t.Optional(t.String()),
    id: t.Optional(t.String({ maxLength: 80 })),
  },
  { title: 'PartialDeviceConnection', description: 'Device Connection' },
)

export const DeviceConnectionSchema = t.Intersect([
  DeviceConnectionPartialSchema,
  t.Object({}, { title: 'DeviceConnection' }),
])

export const EventPartialSchema = t.Object(
  {
    account: t.ReadonlyOptional(t.String({ readOnly: true })),
    payload: t.Optional(t.Object({})),
    serial: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    timestamp: t.Optional(t.Date()),
    type: t.Optional(t.String()),
  },
  { title: 'PartialEvent', description: 'Event' },
)

export const EventSchema = t.Intersect([EventPartialSchema, t.Object({}, { title: 'Event' })])

export const ExchangeLanNetworkProductOfferingPartialSchema = t.Object(
  {
    bandwidth_max: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
        }),
        t.Null(),
      ]),
    ),
    bandwidth_min: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'When configuring access to the network service, at least\nthis `capacity` must be provided.',
        }),
        t.Null(),
      ]),
    ),
    display_name: t.Optional(t.String({ maxLength: 256 })),
    downgrade_allowed: t.Optional(
      t.Boolean({ description: 'Indicates if the service can be migrated to\na lower bandwidth.' }),
    ),
    exchange_lan_network_service: t.Optional(
      t.String({ description: 'The id of the exchange lan network service.' }),
    ),
    handover_metro_area: t.Optional(
      t.String({
        example: 'met:29381993:NYC',
        description:
          'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
      }),
    ),
    handover_metro_area_network: t.Optional(
      t.String({
        example: '191239810',
        description:
          'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
      }),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    name: t.Optional(t.String({ maxLength: 160, description: 'Name of the product' })),
    physical_port_speed: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
        }),
        t.Null(),
      ]),
    ),
    provider_vlans: t.Optional(
      t.UnionEnum(['single', 'multi'], {
        description: 'The `NetworkService` provides `single` or `multi`ple vlans.',
        default: undefined,
      }),
    ),
    resource_type: t.Optional(
      t.UnionEnum(['connection', 'demarc', 'network_service', 'network_service_config'], {
        example: 'network_service',
        description: 'The resource type refers to an ix-api resource.\n',
        default: undefined,
      }),
    ),
    service_metro_area: t.Optional(
      t.String({
        example: 'met:213913485:LON',
        description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
      }),
    ),
    service_metro_area_network: t.Optional(
      t.String({
        example: '9123843',
        description:
          'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
      }),
    ),
    service_provider: t.Optional(
      t.String({
        example: 'AWS',
        description: 'The name of the provider providing the service.\n',
      }),
    ),
    type: t.String({ example: 'exchange_lan' }),
    upgrade_allowed: t.Optional(
      t.Boolean({
        description: 'Indicates if the service can be migrated to\na higher bandwidth.',
      }),
    ),
  },
  {
    title: 'PartialExchangeLanNetworkProductOffering',
    description: 'Exchange Lan Network Product Offering',
  },
)

export const ExchangeLanNetworkProductOfferingSchema = t.Intersect([
  ExchangeLanNetworkProductOfferingPartialSchema,
  t.Object({}, { title: 'ExchangeLanNetworkProductOffering' }),
])

export const ExchangeLanNetworkServicePartialSchema = t.Object(
  {
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String()),
    ixfdb_ixid: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'id of ixfdb' }), t.Null()]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    metro_area_network: t.Optional(
      t.String({
        example: 'man:293225:LON2',
        description:
          'Id of the `MetroAreaNetwork` where\nthe exchange lan network service is directly provided.\n\nSame as `service_metro_area_network` on the related\n`ProductOffering`.\n',
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 40,
        description: 'Exchange-dependent service name, will be shown on the invoice.',
      }),
    ),
    network_features: t.Optional(t.Array(t.String())),
    nsc_required_contact_roles: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
        readOnly: true,
      }),
    ),
    peeringdb_ixid: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'PeeringDB ixid' }), t.Null()]),
    ),
    product_offering: t.Optional(t.String({ description: '*deprecation notice*' })),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(t.Array(StatusSchema)),
    subnet_v4: t.Optional(
      t.String({
        example: '23.142.52.0/21',
        description:
          'IPv4 subnet in [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\nCIDR notation.\n',
      }),
    ),
    subnet_v6: t.Optional(
      t.String({
        example: '2001:23:42::/48',
        description: 'IPv6 subnet in hexadecimal colon separated CIDR notation.\n',
      }),
    ),
    type: t.String({ example: 'exchange_lan' }),
  },
  { title: 'PartialExchangeLanNetworkService', description: 'Exchange Lan Network Service' },
)

export const ExchangeLanNetworkServiceSchema = t.Intersect([
  ExchangeLanNetworkServicePartialSchema,
  t.Object({}, { title: 'ExchangeLanNetworkService' }),
])

export const ExchangeLanNetworkServiceConfigPartialSchema = t.Object(
  {
    asns: t.Optional(t.Array(t.Integer({ format: 'int64', minimum: 0, maximum: 4294967295 }))),
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        t.Null(),
      ]),
    ),
    charged_until: t.Optional(
      t.Date({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    connection: t.Optional(
      t.String({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    decommission_at: t.Optional(
      t.Date({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    ips: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
        readOnly: true,
      }),
    ),
    listed: t.Optional(
      t.Boolean({ description: 'The customer wants to be featured on the member list' }),
    ),
    macs: t.Optional(t.Array(t.String(), { description: 'A list of mac-address IDs.' })),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_feature_configs: t.ReadonlyOptional(
      t.Array(t.String(), {
        example: ['12356', '43829'],
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        readOnly: true,
      }),
    ),
    network_service: t.Optional(
      t.String({ description: 'The id of the configured network service.' }),
    ),
    product_offering: t.Optional(
      t.String({
        description:
          'The product offering must match the type `exchange_lan`\nand must refer to the related network service through\nthe `exchange_lan_network_service` property.',
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(t.Array(StatusSchema)),
    type: t.String({ example: 'exchange_lan' }),
    vlan_config: t.Optional(VlanConfigSchema),
  },
  {
    title: 'PartialExchangeLanNetworkServiceConfig',
    description: 'Exchange Lan Network Service Config',
  },
)

export const ExchangeLanNetworkServiceConfigSchema = t.Intersect([
  ExchangeLanNetworkServiceConfigPartialSchema,
  t.Object({}, { title: 'ExchangeLanNetworkServiceConfig' }),
])

export const ExchangeLanNetworkServiceConfigRequestPartialSchema = t.Object(
  {
    asns: t.Optional(t.Array(t.Integer({ format: 'int64', minimum: 0, maximum: 4294967295 }))),
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        t.Null(),
      ]),
    ),
    connection: t.Optional(
      t.String({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    ips: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
        readOnly: true,
      }),
    ),
    listed: t.Optional(
      t.Boolean({ description: 'The customer wants to be featured on the member list' }),
    ),
    macs: t.Optional(t.Array(t.String(), { description: 'A list of mac-address IDs.' })),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_feature_configs: t.ReadonlyOptional(
      t.Array(t.String(), {
        example: ['12356', '43829'],
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        readOnly: true,
      }),
    ),
    network_service: t.Optional(
      t.String({ description: 'The id of the `NetworkService` to configure.' }),
    ),
    product_offering: t.Optional(
      t.String({
        description:
          'The product offering must match the type `exchange_lan`\nand must refer to the related network service through\nthe `exchange_lan_network_service` property.',
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    type: t.String({ example: 'exchange_lan' }),
    vlan_config: t.Optional(VlanConfigSchema),
  },
  {
    title: 'PartialExchangeLanNetworkServiceConfigRequest',
    description: 'Exchange Lan Network Service Config Request',
  },
)

export const ExchangeLanNetworkServiceConfigRequestSchema = t.Intersect([
  ExchangeLanNetworkServiceConfigRequestPartialSchema,
  t.Object({}, { title: 'ExchangeLanNetworkServiceConfigRequest' }),
])

export const ExchangeLanNetworkServiceConfigUpdatePartialSchema = t.Object(
  {
    asns: t.Optional(t.Array(t.Integer({ format: 'int64', minimum: 0, maximum: 4294967295 }))),
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        t.Null(),
      ]),
    ),
    connection: t.Optional(
      t.String({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    ips: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
        readOnly: true,
      }),
    ),
    listed: t.Optional(
      t.Boolean({ description: 'The customer wants to be featured on the member list' }),
    ),
    macs: t.Optional(t.Array(t.String(), { description: 'A list of mac-address IDs.' })),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_feature_configs: t.ReadonlyOptional(
      t.Array(t.String(), {
        example: ['12356', '43829'],
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        readOnly: true,
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    type: t.String({ example: 'exchange_lan' }),
    vlan_config: t.Optional(VlanConfigSchema),
  },
  {
    title: 'PartialExchangeLanNetworkServiceConfigUpdate',
    description: 'Exchange Lan Network Service Config Update',
  },
)

export const ExchangeLanNetworkServiceConfigUpdateSchema = t.Intersect([
  ExchangeLanNetworkServiceConfigUpdatePartialSchema,
  t.Object({}, { title: 'ExchangeLanNetworkServiceConfigUpdate' }),
])

export const ExternalReferencePartialSchema = t.Object(
  {
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'PartialExternalReference', description: 'External Reference' },
)

export const ExternalReferenceSchema = t.Intersect([
  ExternalReferencePartialSchema,
  t.Object({}, { title: 'ExternalReference' }),
])

export const FacilityPartialSchema = t.Object(
  {
    address_country: t.Optional(
      t.String({
        maxLength: 2,
        example: 'US',
        description: 'ISO 3166-1 alpha-2 country code, for example DE\n',
      }),
    ),
    address_locality: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Mountain View',
        description: 'The locality/city. For example, Mountain View.',
      }),
    ),
    address_region: t.Optional(
      t.String({ maxLength: 80, example: 'CA', description: 'The region. For example, CA' }),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    metro_area: t.Optional(
      t.String({
        example: 'met:93214980:BER',
        description: 'Id of the `MetroArea` the DC is located in.\n',
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Crater DC Moon 1',
        description: 'Name of the Datacenter as called by the operator\n',
      }),
    ),
    organisation_name: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Moon Datacenters',
        description: 'Name of Datacenter operator\n',
      }),
    ),
    peeringdb_facility_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: 0,
          maximum: 2147483647,
          example: 103,
          description:
            '[PeeringDB](https://www.peeringdb.com) facitlity ID,\ncan be extracted from the url https://www.peeringdb.com/fac/$id\n',
        }),
        t.Null(),
      ]),
    ),
    pops: t.Optional(t.Array(t.String(), { description: 'List of pops in the `Facility`.' })),
    postal_code: t.Optional(
      t.String({ maxLength: 18, example: '9409', description: 'A postal code. For example, 9404' }),
    ),
    street_address: t.Optional(
      t.String({
        maxLength: 80,
        example: '1600 Amphitheatre Pkwy.',
        description: 'The street address. For example, 1600 Amphitheatre Pkwy.',
      }),
    ),
  },
  { title: 'PartialFacility', description: 'Facility' },
)

export const FacilitySchema = t.Intersect([
  FacilityPartialSchema,
  t.Object({}, { title: 'Facility' }),
])

export const HealthResponsePartialSchema = t.Object(
  {
    checks: t.Optional(
      t.Record(t.String(), t.Record(t.String(), t.String()), {
        description:
          'The "checks" object MAY have a number of unique keys,\none for each logical downstream dependency or sub-component.\n\nSince each sub-component may be backed by several nodes\nwith varying health statuses, these keys point to arrays\nof objects. In case of a single-node sub-component\n(or if presence of nodes is not relevant), a single-element\narray SHOULD be used as the value, for consistency.\n\nPlease see\nhttps://tools.ietf.org/id/draft-inadarei-api-health-check-04.html#the-checks-object\nfor details.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'A human-friendly description of the service.' }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Is an object containing link relations and URIs [RFC3986]\nfor external links that MAY contain more information about\nthe health of the endpoint.',
      }),
    ),
    notes: t.Optional(
      t.Array(t.String(), { description: 'Array of notes relevant to current state of health.' }),
    ),
    output: t.Optional(
      t.String({ description: 'Raw error output, in case of "fail" or "warn" states.' }),
    ),
    releaseId: t.Optional(
      t.String({ example: '1.23.0', description: 'Release version of the api implementation.\n' }),
    ),
    serviceId: t.Optional(
      t.String({ description: 'A unique identifier of the service, in the application scope.' }),
    ),
    status: t.Optional(
      t.UnionEnum(['pass', 'fail', 'warn'], {
        description: 'status indicates whether the service status is\nacceptable or not.',
        default: undefined,
      }),
    ),
    version: t.Optional(
      t.String({ example: '1', description: 'Public version of the service.\n' }),
    ),
  },
  { title: 'PartialHealthResponse', description: 'Health Status Response' },
)

export const HealthResponseSchema = t.Intersect([
  HealthResponsePartialSchema,
  t.Object({}, { title: 'HealthResponse' }),
])

export const IXPSpecificFeatureFlagPartialSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 80,
        example: 'RPKI reject invalid filtering is available',
        description: 'The description of the feature flag.\n',
      }),
    ),
    name: t.Optional(
      t.String({ maxLength: 20, example: 'RPKI', description: 'The name of the feature flag.\n' }),
    ),
  },
  { title: 'PartialIXPSpecificFeatureFlag', description: 'IXP-Specific Feature Flag' },
)

export const IXPSpecificFeatureFlagSchema = t.Intersect([
  IXPSpecificFeatureFlagPartialSchema,
  t.Object({}, { title: 'IXPSpecificFeatureFlag' }),
])

export const ImplementationResponsePartialSchema = t.Object(
  {
    schema_version: t.Optional(
      t.String({ example: '2.0.0', description: 'Version of the implemented IX-API schema.\n' }),
    ),
    service_version: t.Optional(
      t.String({ example: '1.23.0', description: 'Version of the API service.\n' }),
    ),
    supported_network_feature_config_types: t.Optional(
      t.Array(t.String(), {
        example: ['route_server'],
        description: 'Array of supported network feature config types.\n',
      }),
    ),
    supported_network_feature_types: t.Optional(
      t.Array(t.String(), {
        example: ['route_server'],
        description: 'Array of supported network feature types.\n',
      }),
    ),
    supported_network_service_config_types: t.Optional(
      t.Array(t.String(), {
        example: ['exchange_lan', 'p2p_vc', 'cloud_vc'],
        description: 'Array of supported network service config types.\n',
      }),
    ),
    supported_network_service_types: t.Optional(
      t.Array(t.String(), {
        example: ['exchange_lan', 'p2p_vc', 'cloud_vc'],
        description: 'Array of network service types, supported by the IX.\n',
      }),
    ),
    supported_operations: t.Optional(
      t.Array(t.String(), {
        example: ['connections_list', 'connections_read', 'network_service_configs_create'],
        description: 'Array of implemented operations of the ix-api schema.\n',
      }),
    ),
  },
  { title: 'PartialImplementationResponse', description: 'API Implementation' },
)

export const ImplementationResponseSchema = t.Intersect([
  ImplementationResponsePartialSchema,
  t.Object({}, { title: 'ImplementationResponse' }),
])

export const InvoiceablePartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
  },
  { title: 'PartialInvoiceable', description: 'Invoiceable' },
)

export const InvoiceableSchema = t.Intersect([
  InvoiceablePartialSchema,
  t.Object({}, { title: 'Invoiceable' }),
])

export const IpAddressPartialSchema = t.Object(
  {
    address: t.Optional(
      t.String({
        example: '23.142.52.0',
        description:
          'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    fqdn: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
    id: t.Optional(t.String({ maxLength: 80 })),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    prefix_length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 128,
        example: 23,
        description: 'The CIDR ip prefix length\n',
      }),
    ),
    valid_not_after: t.Optional(t.Union([t.Date(), t.Null()])),
    valid_not_before: t.Optional(t.Union([t.Date(), t.Null()])),
    version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 4,
        description: 'The version of the internet protocol.\n',
      }),
    ),
  },
  { title: 'PartialIpAddress', description: 'IP-Address' },
)

export const IpAddressSchema = t.Intersect([
  IpAddressPartialSchema,
  t.Object({}, { title: 'IpAddress' }),
])

export const IpAddressRequestPartialSchema = t.Object(
  {
    address: t.Optional(
      t.String({
        example: '23.142.52.0',
        description:
          'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    fqdn: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    prefix_length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 128,
        example: 23,
        description: 'The CIDR ip prefix length\n',
      }),
    ),
    valid_not_after: t.Optional(t.Union([t.Date(), t.Null()])),
    valid_not_before: t.Optional(t.Union([t.Date(), t.Null()])),
    version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 4,
        description: 'The version of the internet protocol.\n',
      }),
    ),
  },
  { title: 'PartialIpAddressRequest', description: 'IP-Address / Prefix allocation Request' },
)

export const IpAddressRequestSchema = t.Intersect([
  IpAddressRequestPartialSchema,
  t.Object({}, { title: 'IpAddressRequest' }),
])

export const IpAddressUpdatePartialSchema = t.Object(
  {
    address: t.Optional(
      t.String({
        example: '23.142.52.0',
        description:
          'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    fqdn: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    prefix_length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 128,
        example: 23,
        description: 'The CIDR ip prefix length\n',
      }),
    ),
    valid_not_after: t.Optional(t.Union([t.Date(), t.Null()])),
    valid_not_before: t.Optional(t.Union([t.Date(), t.Null()])),
    version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 4,
        description: 'The version of the internet protocol.\n',
      }),
    ),
  },
  { title: 'PartialIpAddressUpdate', description: 'IP-Address Update' },
)

export const IpAddressUpdateSchema = t.Intersect([
  IpAddressUpdatePartialSchema,
  t.Object({}, { title: 'IpAddressUpdate' }),
])

export const MP2MPNetworkProductOfferingPartialSchema = t.Object(
  {
    bandwidth_max: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
        }),
        t.Null(),
      ]),
    ),
    bandwidth_min: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'When configuring access to the network service, at least\nthis `capacity` must be provided.',
        }),
        t.Null(),
      ]),
    ),
    display_name: t.Optional(t.String({ maxLength: 256 })),
    downgrade_allowed: t.Optional(
      t.Boolean({ description: 'Indicates if the service can be migrated to\na lower bandwidth.' }),
    ),
    handover_metro_area: t.Optional(
      t.String({
        example: 'met:29381993:NYC',
        description:
          'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
      }),
    ),
    handover_metro_area_network: t.Optional(
      t.String({
        example: '191239810',
        description:
          'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
      }),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    name: t.Optional(t.String({ maxLength: 160, description: 'Name of the product' })),
    physical_port_speed: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
        }),
        t.Null(),
      ]),
    ),
    provider_vlans: t.Optional(
      t.UnionEnum(['single', 'multi'], {
        description: 'The `NetworkService` provides `single` or `multi`ple vlans.',
        default: undefined,
      }),
    ),
    resource_type: t.Optional(
      t.UnionEnum(['connection', 'demarc', 'network_service', 'network_service_config'], {
        example: 'network_service',
        description: 'The resource type refers to an ix-api resource.\n',
        default: undefined,
      }),
    ),
    service_metro_area: t.Optional(
      t.String({
        example: 'met:213913485:LON',
        description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
      }),
    ),
    service_metro_area_network: t.Optional(
      t.String({
        example: '9123843',
        description:
          'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
      }),
    ),
    service_provider: t.Optional(
      t.String({
        example: 'AWS',
        description: 'The name of the provider providing the service.\n',
      }),
    ),
    type: t.String({ example: 'mp2mp_vc' }),
    upgrade_allowed: t.Optional(
      t.Boolean({
        description: 'Indicates if the service can be migrated to\na higher bandwidth.',
      }),
    ),
  },
  { title: 'PartialMP2MPNetworkProductOffering', description: 'MP2MP Network Product Offering' },
)

export const MP2MPNetworkProductOfferingSchema = t.Intersect([
  MP2MPNetworkProductOfferingPartialSchema,
  t.Object({}, { title: 'MP2MPNetworkProductOffering' }),
])

export const MP2MPNetworkServicePartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    charged_until: t.Optional(
      t.Date({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    decommission_at: t.Optional(
      t.Date({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String()),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    member_joining_rules: t.Optional(t.Array(t.String())),
    name: t.Optional(
      t.String({
        maxLength: 40,
        description: 'Name of the multi-point to multi-point\nvirtual circuit.',
      }),
    ),
    network_features: t.Optional(t.Array(t.String())),
    nsc_required_contact_roles: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
        readOnly: true,
      }),
    ),
    product_offering: t.Optional(t.String()),
    public: t.Optional(
      t.Boolean({
        description:
          'A public mp2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made available.\n\nOther required fields are redacted.',
        default: false,
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(t.Array(StatusSchema)),
    type: t.String({ example: 'mp2mp_vc' }),
  },
  { title: 'PartialMP2MPNetworkService', description: 'MP2MP Network Service' },
)

export const MP2MPNetworkServiceSchema = t.Intersect([
  MP2MPNetworkServicePartialSchema,
  t.Object({}, { title: 'MP2MPNetworkService' }),
])

export const MP2MPNetworkServiceConfigPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        t.Null(),
      ]),
    ),
    charged_until: t.Optional(
      t.Date({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    connection: t.Optional(
      t.String({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    decommission_at: t.Optional(
      t.Date({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    macs: t.Optional(t.Array(t.String())),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_feature_configs: t.ReadonlyOptional(
      t.Array(t.String(), {
        example: ['12356', '43829'],
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        readOnly: true,
      }),
    ),
    network_service: t.Optional(
      t.String({ description: 'The id of the configured network service.' }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(t.Array(StatusSchema)),
    type: t.String({ example: 'mp2mp_vc' }),
    vlan_config: t.Optional(VlanConfigSchema),
  },
  { title: 'PartialMP2MPNetworkServiceConfig', description: 'MP2MP Network Service Config' },
)

export const MP2MPNetworkServiceConfigSchema = t.Intersect([
  MP2MPNetworkServiceConfigPartialSchema,
  t.Object({}, { title: 'MP2MPNetworkServiceConfig' }),
])

export const MP2MPNetworkServiceConfigRequestPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        t.Null(),
      ]),
    ),
    connection: t.Optional(
      t.String({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    macs: t.Optional(t.Array(t.String())),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_feature_configs: t.ReadonlyOptional(
      t.Array(t.String(), {
        example: ['12356', '43829'],
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        readOnly: true,
      }),
    ),
    network_service: t.Optional(
      t.String({ description: 'The id of the `NetworkService` to configure.' }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    type: t.String({ example: 'mp2mp_vc' }),
    vlan_config: t.Optional(VlanConfigSchema),
  },
  {
    title: 'PartialMP2MPNetworkServiceConfigRequest',
    description: 'MP2MP Network Service Config Request',
  },
)

export const MP2MPNetworkServiceConfigRequestSchema = t.Intersect([
  MP2MPNetworkServiceConfigRequestPartialSchema,
  t.Object({}, { title: 'MP2MPNetworkServiceConfigRequest' }),
])

export const MP2MPNetworkServiceConfigUpdatePartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        t.Null(),
      ]),
    ),
    connection: t.Optional(
      t.String({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    macs: t.Optional(t.Array(t.String())),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_feature_configs: t.ReadonlyOptional(
      t.Array(t.String(), {
        example: ['12356', '43829'],
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        readOnly: true,
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    type: t.String({ example: 'mp2mp_vc' }),
    vlan_config: t.Optional(VlanConfigSchema),
  },
  {
    title: 'PartialMP2MPNetworkServiceConfigUpdate',
    description: 'MP2MP Network Service Config Update',
  },
)

export const MP2MPNetworkServiceConfigUpdateSchema = t.Intersect([
  MP2MPNetworkServiceConfigUpdatePartialSchema,
  t.Object({}, { title: 'MP2MPNetworkServiceConfigUpdate' }),
])

export const MP2MPNetworkServiceRequestPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 40,
        description: 'Name of the multi-point to multi-point\nvirtual circuit.',
      }),
    ),
    product_offering: t.Optional(t.String()),
    public: t.Optional(
      t.Boolean({
        description:
          'A public mp2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made available.\n\nOther required fields are redacted.',
        default: false,
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    type: t.String({ example: 'mp2mp_vc' }),
  },
  { title: 'PartialMP2MPNetworkServiceRequest', description: 'MP2MP Network Service Request' },
)

export const MP2MPNetworkServiceRequestSchema = t.Intersect([
  MP2MPNetworkServiceRequestPartialSchema,
  t.Object({}, { title: 'MP2MPNetworkServiceRequest' }),
])

export const MacAddressPartialSchema = t.Object(
  {
    address: t.Optional(
      t.String({
        example: '42:23:bc:8e:b8:b0',
        description: 'Unicast MAC address, formatted hexadecimal values with colons.\n',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    valid_not_after: t.Optional(t.Union([t.Date(), t.Null()])),
    valid_not_before: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { title: 'PartialMacAddress', description: 'MAC-Address' },
)

export const MacAddressSchema = t.Intersect([
  MacAddressPartialSchema,
  t.Object({}, { title: 'MacAddress' }),
])

export const MacAddressRequestPartialSchema = t.Object(
  {
    address: t.Optional(
      t.String({
        example: '42:23:bc:8e:b8:b0',
        description: 'Unicast MAC address, formatted hexadecimal values with colons.\n',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    valid_not_after: t.Optional(t.Union([t.Date(), t.Null()])),
    valid_not_before: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { title: 'PartialMacAddressRequest', description: 'MAC-Address Request' },
)

export const MacAddressRequestSchema = t.Intersect([
  MacAddressRequestPartialSchema,
  t.Object({}, { title: 'MacAddressRequest' }),
])

export const ManageablePartialSchema = t.Object(
  {
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
  },
  { title: 'PartialManageable', description: 'Managed' },
)

export const ManageableSchema = t.Intersect([
  ManageablePartialSchema,
  t.Object({}, { title: 'Manageable' }),
])

export const MemberJoiningRuleSchema = t.Union(
  [AllowMemberJoiningRuleSchema, DenyMemberJoiningRuleSchema],
  { title: 'MemberJoiningRule', description: 'Polymorphic Member Joining Rule' },
)

export const MemberJoiningRulePartialSchema = t.Union(
  [AllowMemberJoiningRulePartialSchema, DenyMemberJoiningRulePartialSchema],
  { title: 'MemberJoiningRule (partial)', description: 'Polymorphic Member Joining Rule' },
)

export const MemberJoiningRuleRequestSchema = t.Union(
  [AllowMemberJoiningRuleRequestSchema, DenyMemberJoiningRuleRequestSchema],
  { title: 'MemberJoiningRuleRequest', description: 'Polymorphic Member Joining Rule Request' },
)

export const MemberJoiningRuleRequestPartialSchema = t.Union(
  [AllowMemberJoiningRuleRequestPartialSchema, DenyMemberJoiningRuleRequestPartialSchema],
  {
    title: 'MemberJoiningRuleRequest (partial)',
    description: 'Polymorphic Member Joining Rule Request',
  },
)

export const MemberJoiningRuleUpdateSchema = t.Union(
  [AllowMemberJoiningRuleUpdateSchema, DenyMemberJoiningRuleUpdateSchema],
  { title: 'MemberJoiningRuleUpdate', description: 'Polymorphic Member Joining Rule Update' },
)

export const MemberJoiningRuleUpdatePartialSchema = t.Union(
  [AllowMemberJoiningRuleUpdatePartialSchema, DenyMemberJoiningRuleUpdatePartialSchema],
  {
    title: 'MemberJoiningRuleUpdate (partial)',
    description: 'Polymorphic Member Joining Rule Update',
  },
)

export const MetroAreaPartialSchema = t.Object(
  {
    display_name: t.Optional(
      t.String({
        maxLength: 64,
        example: 'FRA',
        description: 'The name of the metro area. Likely the same as the IATA code.\n',
      }),
    ),
    facilities: t.Optional(
      t.Array(t.String(), { description: 'List of facilities the metro area network.' }),
    ),
    iata_code: t.Optional(
      t.String({
        maxLength: 3,
        example: 'FRA',
        description: 'The three letter IATA airport code for identiying the\nmetro area.\n',
      }),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    metro_area_networks: t.Optional(
      t.Array(t.String(), { description: 'List of networks in the metro area.' }),
    ),
    un_locode: t.Optional(
      t.String({
        maxLength: 6,
        example: 'DE FRA',
        description: 'The UN/LOCODE for identifying the metro area.\n',
      }),
    ),
  },
  { title: 'PartialMetroArea', description: 'MetroArea' },
)

export const MetroAreaSchema = t.Intersect([
  MetroAreaPartialSchema,
  t.Object({}, { title: 'MetroArea' }),
])

export const MetroAreaNetworkPartialSchema = t.Object(
  {
    id: t.Optional(t.String({ maxLength: 80 })),
    metro_area: t.Optional(
      t.String({ example: 'met:199399:FRA', description: 'The id of the metro area.\n' }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 32,
        example: 'MY-IX-FRA1',
        description: 'The name of the metro area network.\n',
      }),
    ),
    pops: t.Optional(
      t.Array(t.String(), { description: 'List of pops in the metro area network.' }),
    ),
    service_provider: t.Optional(
      t.String({
        maxLength: 128,
        example: 'MY-IX',
        description: 'The service provider is operating the network.\nUsually the exchange.\n',
      }),
    ),
  },
  { title: 'PartialMetroAreaNetwork', description: 'MetroAreaNetwork' },
)

export const MetroAreaNetworkSchema = t.Intersect([
  MetroAreaNetworkPartialSchema,
  t.Object({}, { title: 'MetroAreaNetwork' }),
])

export const RouteServerNetworkFeaturePartialSchema = t.Object(
  {
    address_families: t.Optional(
      t.Array(t.UnionEnum(['af_inet', 'af_inet6'], { default: undefined }), {
        example: ['af_inet'],
        description:
          'When creating a route server feature config, remember\nto specify which address family or families to use:\n\nIf the route server network feature only supports `af_inet`,\nthen the `as_set_v4` in the network feature config is required.\n\nIf only `af_inet6` is supported, then the `as_set_v6` is required.\n\nIf both `af_inet` and `af_inet6` are supported, either\n`as_set_v4` or `as_set_v6` is required, but both can be provided\nin the network service config.\n',
      }),
    ),
    asn: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    available_bgp_session_types: t.Optional(
      t.Array(t.UnionEnum(['active', 'passive'], { default: undefined }), {
        example: ['passive'],
        description: 'The route server provides the following session modes.\n',
      }),
    ),
    flags: t.Optional(
      t.Array(IXPSpecificFeatureFlagSchema, {
        description:
          'A list of IXP specific feature flags. This can be used\nto see if e.g. RPKI hard filtering is available.',
      }),
    ),
    fqdn: t.Optional(
      t.String({
        maxLength: 80,
        example: 'rs1.moon-ix.net',
        description: 'The FQDN of the route server.\n',
      }),
    ),
    id: t.Optional(t.String()),
    ip_v4: t.Optional(
      t.String({
        example: '23.42.0.1',
        description:
          'IPv4 address in [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\nnotation.\n',
      }),
    ),
    ip_v6: t.Optional(
      t.String({
        example: '2001:23:42::1',
        description: 'IPv6 address in hexadecimal colon separated notation.\n',
      }),
    ),
    looking_glass_url: t.Optional(
      t.String({
        example: 'https://lg.moon-ix.net/rs1',
        description: 'The url of the looking glass.\n',
      }),
    ),
    name: t.Optional(t.String({ maxLength: 80 })),
    network_service: t.Optional(t.String()),
    nfc_required_contact_roles: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe role assignments is associated with the network feature\nconfig through the `role_assignments` list property.',
        readOnly: true,
      }),
    ),
    required: t.Optional(t.Boolean()),
    session_mode: t.Optional(
      t.UnionEnum(['public', 'collector'], {
        example: 'public',
        description:
          'When creating a route server feature config, remember\nto specify the same session_mode as the route server.\n',
        default: undefined,
      }),
    ),
    type: t.String({ example: 'route_server' }),
  },
  { title: 'PartialRouteServerNetworkFeature', description: 'Route Server Network Feature' },
)

export const RouteServerNetworkFeatureSchema = t.Intersect([
  RouteServerNetworkFeaturePartialSchema,
  t.Object({}, { title: 'RouteServerNetworkFeature' }),
])

export const NetworkFeatureSchema = RouteServerNetworkFeatureSchema

export const RouteServerNetworkFeatureConfigPartialSchema = t.Object(
  {
    as_set_v4: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          example: 'MOON-AS@RIPE',
          description:
            'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
        }),
        t.Null(),
      ]),
    ),
    as_set_v6: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          example: 'MOON-AS@RIPE',
          description:
            'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
        }),
        t.Null(),
      ]),
    ),
    asn: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 4294967295,
        example: 4200000023,
        description: 'The ASN of the peer.\n',
      }),
    ),
    bgp_session_type: t.Optional(
      t.UnionEnum(['active', 'passive'], {
        example: 'passive',
        description:
          'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
        default: undefined,
      }),
    ),
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    insert_ixp_asn: t.Optional(
      t.Boolean({
        description:
          'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
        default: true,
      }),
    ),
    ip: t.Optional(
      t.String({
        description:
          'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
      }),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    max_prefix_v4: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 5000,
          description:
            'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
        }),
        t.Null(),
      ]),
    ),
    max_prefix_v6: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 5000,
          description:
            'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
        }),
        t.Null(),
      ]),
    ),
    network_feature: t.Optional(t.String()),
    network_service_config: t.Optional(t.String()),
    password: t.Optional(
      t.String({
        maxLength: 128,
        example: 'bgp-session-test-23',
        description: 'The cleartext BGP session password',
        default: '',
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    session_mode: t.Optional(
      t.UnionEnum(['public', 'collector'], {
        example: 'public',
        description: 'Set the session mode with the routeserver.\n',
        default: undefined,
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(t.Array(StatusSchema)),
    type: t.String({ example: 'route_server' }),
  },
  {
    title: 'PartialRouteServerNetworkFeatureConfig',
    description: 'Route Server Network Feature Config',
  },
)

export const RouteServerNetworkFeatureConfigSchema = t.Intersect([
  RouteServerNetworkFeatureConfigPartialSchema,
  t.Object({}, { title: 'RouteServerNetworkFeatureConfig' }),
])

export const NetworkFeatureConfigSchema = RouteServerNetworkFeatureConfigSchema

export const NetworkFeatureConfigPartialSchema = RouteServerNetworkFeatureConfigPartialSchema

export const RouteServerNetworkFeatureConfigRequestPartialSchema = t.Object(
  {
    as_set_v4: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          example: 'MOON-AS@RIPE',
          description:
            'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
        }),
        t.Null(),
      ]),
    ),
    as_set_v6: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          example: 'MOON-AS@RIPE',
          description:
            'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
        }),
        t.Null(),
      ]),
    ),
    asn: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 4294967295,
        example: 4200000023,
        description: 'The ASN of the peer.\n',
      }),
    ),
    bgp_session_type: t.Optional(
      t.UnionEnum(['active', 'passive'], {
        example: 'passive',
        description:
          'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
        default: undefined,
      }),
    ),
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    insert_ixp_asn: t.Optional(
      t.Boolean({
        description:
          'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
        default: true,
      }),
    ),
    ip: t.Optional(
      t.String({
        description:
          'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
      }),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    max_prefix_v4: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 5000,
          description:
            'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
        }),
        t.Null(),
      ]),
    ),
    max_prefix_v6: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 5000,
          description:
            'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
        }),
        t.Null(),
      ]),
    ),
    network_feature: t.Optional(t.String()),
    network_service_config: t.Optional(t.String()),
    password: t.Optional(
      t.String({
        maxLength: 128,
        example: 'bgp-session-test-23',
        description: 'The cleartext BGP session password',
        default: '',
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    session_mode: t.Optional(
      t.UnionEnum(['public', 'collector'], {
        example: 'public',
        description: 'Set the session mode with the routeserver.\n',
        default: undefined,
      }),
    ),
    type: t.String({ example: 'route_server' }),
  },
  {
    title: 'PartialRouteServerNetworkFeatureConfigRequest',
    description: 'Route Server Network Feature Config Request',
  },
)

export const RouteServerNetworkFeatureConfigRequestSchema = t.Intersect([
  RouteServerNetworkFeatureConfigRequestPartialSchema,
  t.Object({}, { title: 'RouteServerNetworkFeatureConfigRequest' }),
])

export const NetworkFeatureConfigRequestSchema = RouteServerNetworkFeatureConfigRequestSchema

export const NetworkFeatureConfigRequestPartialSchema =
  RouteServerNetworkFeatureConfigRequestPartialSchema

export const RouteServerNetworkFeatureConfigUpdatePartialSchema = t.Object(
  {
    as_set_v4: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          example: 'MOON-AS@RIPE',
          description:
            'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
        }),
        t.Null(),
      ]),
    ),
    as_set_v6: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          example: 'MOON-AS@RIPE',
          description:
            'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
        }),
        t.Null(),
      ]),
    ),
    asn: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 4294967295,
        example: 4200000023,
        description: 'The ASN of the peer.\n',
      }),
    ),
    bgp_session_type: t.Optional(
      t.UnionEnum(['active', 'passive'], {
        example: 'passive',
        description:
          'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
        default: undefined,
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    insert_ixp_asn: t.Optional(
      t.Boolean({
        description:
          'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
        default: true,
      }),
    ),
    ip: t.Optional(
      t.String({
        description:
          'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
      }),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    max_prefix_v4: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 5000,
          description:
            'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
        }),
        t.Null(),
      ]),
    ),
    max_prefix_v6: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 5000,
          description:
            'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
        }),
        t.Null(),
      ]),
    ),
    password: t.Optional(
      t.String({
        maxLength: 128,
        example: 'bgp-session-test-23',
        description: 'The cleartext BGP session password',
        default: '',
      }),
    ),
    session_mode: t.Optional(
      t.UnionEnum(['public', 'collector'], {
        example: 'public',
        description: 'Set the session mode with the routeserver.\n',
        default: undefined,
      }),
    ),
    type: t.String({ example: 'route_server' }),
  },
  {
    title: 'PartialRouteServerNetworkFeatureConfigUpdate',
    description: 'Route Server Network Feature Config Update',
  },
)

export const RouteServerNetworkFeatureConfigUpdateSchema = t.Intersect([
  RouteServerNetworkFeatureConfigUpdatePartialSchema,
  t.Object({}, { title: 'RouteServerNetworkFeatureConfigUpdate' }),
])

export const NetworkFeatureConfigUpdateSchema = RouteServerNetworkFeatureConfigUpdateSchema

export const NetworkFeatureConfigUpdatePartialSchema =
  RouteServerNetworkFeatureConfigUpdatePartialSchema

export const NetworkFeaturePartialSchema = RouteServerNetworkFeaturePartialSchema

export const P2PNetworkServicePartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
        }),
        t.Null(),
      ]),
    ),
    charged_until: t.Optional(
      t.Date({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    decommission_at: t.Optional(
      t.Date({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String()),
    joining_member_account: t.Optional(
      t.String({
        example: '231829',
        description: 'The account of the B-side member joining the virtual circuit.\n',
      }),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    nsc_required_contact_roles: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
        readOnly: true,
      }),
    ),
    product_offering: t.Optional(t.String()),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(t.Array(StatusSchema)),
    type: t.String({ example: 'p2p_vc' }),
  },
  { title: 'PartialP2PNetworkService', description: 'P2P Network Service' },
)

export const P2PNetworkServiceSchema = t.Intersect([
  P2PNetworkServicePartialSchema,
  t.Object({}, { title: 'P2PNetworkService' }),
])

export const P2MPNetworkServicePartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    charged_until: t.Optional(
      t.Date({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    decommission_at: t.Optional(
      t.Date({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String()),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    member_joining_rules: t.Optional(t.Array(t.String())),
    name: t.Optional(
      t.String({ maxLength: 40, description: 'Name of the point to multi-point virtual circuit.' }),
    ),
    network_features: t.Optional(t.Array(t.String())),
    nsc_required_contact_roles: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
        readOnly: true,
      }),
    ),
    product_offering: t.Optional(t.String()),
    public: t.Optional(
      t.Boolean({
        description:
          'A public p2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made\navailable.\n\nOther required fields are redacted.',
        default: false,
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(t.Array(StatusSchema)),
    type: t.String({ example: 'p2mp_vc' }),
  },
  { title: 'PartialP2MPNetworkService', description: 'P2MP Network Service' },
)

export const P2MPNetworkServiceSchema = t.Intersect([
  P2MPNetworkServicePartialSchema,
  t.Object({}, { title: 'P2MPNetworkService' }),
])

export const NetworkServiceSchema = t.Union(
  [
    ExchangeLanNetworkServiceSchema,
    P2PNetworkServiceSchema,
    P2MPNetworkServiceSchema,
    MP2MPNetworkServiceSchema,
    CloudNetworkServiceSchema,
  ],
  { title: 'NetworkService', description: 'Polymorphic Network Services' },
)

export const NetworkServiceChangeRequestPartialSchema = t.Object(
  {
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The desired capacity of the service in Mbps.\n\nMust be within the range of `bandwidth_min` and\n`bandwidth_max` of the `ProductOffering`.\n\nWhen `null` the maximum capacity wil be used.',
        }),
        t.Null(),
      ]),
    ),
    product_offering: t.Optional(
      t.String({
        description:
          'Migrate to a diffrent product offering. Please note, that\nthe offering only may differ in bandwidth.',
      }),
    ),
  },
  { title: 'PartialNetworkServiceChangeRequest', description: 'NetworkServiceChangeRequest' },
)

export const NetworkServiceChangeRequestSchema = t.Intersect([
  NetworkServiceChangeRequestPartialSchema,
  t.Object({}, { title: 'NetworkServiceChangeRequest' }),
])

export const P2PNetworkServiceConfigPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        t.Null(),
      ]),
    ),
    charged_until: t.Optional(
      t.Date({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    connection: t.Optional(
      t.String({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    decommission_at: t.Optional(
      t.Date({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_feature_configs: t.ReadonlyOptional(
      t.Array(t.String(), {
        example: ['12356', '43829'],
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        readOnly: true,
      }),
    ),
    network_service: t.Optional(
      t.String({ description: 'The id of the configured network service.' }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(t.Array(StatusSchema)),
    type: t.String({ example: 'p2p_vc' }),
    vlan_config: t.Optional(VlanConfigSchema),
  },
  { title: 'PartialP2PNetworkServiceConfig', description: 'P2P Network Service Config' },
)

export const P2PNetworkServiceConfigSchema = t.Intersect([
  P2PNetworkServiceConfigPartialSchema,
  t.Object({}, { title: 'P2PNetworkServiceConfig' }),
])

export const P2MPNetworkServiceConfigPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        t.Null(),
      ]),
    ),
    charged_until: t.Optional(
      t.Date({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    connection: t.Optional(
      t.String({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    decommission_at: t.Optional(
      t.Date({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_feature_configs: t.ReadonlyOptional(
      t.Array(t.String(), {
        example: ['12356', '43829'],
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        readOnly: true,
      }),
    ),
    network_service: t.Optional(
      t.String({ description: 'The id of the configured network service.' }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role: t.Optional(
      t.UnionEnum(['root', 'leaf'], {
        description:
          'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
        default: 'leaf',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(t.Array(StatusSchema)),
    type: t.String({ example: 'p2mp_vc' }),
    vlan_config: t.Optional(VlanConfigSchema),
  },
  { title: 'PartialP2MPNetworkServiceConfig', description: 'P2MP Network Service Config' },
)

export const P2MPNetworkServiceConfigSchema = t.Intersect([
  P2MPNetworkServiceConfigPartialSchema,
  t.Object({}, { title: 'P2MPNetworkServiceConfig' }),
])

export const NetworkServiceConfigSchema = t.Union(
  [
    ExchangeLanNetworkServiceConfigSchema,
    P2PNetworkServiceConfigSchema,
    P2MPNetworkServiceConfigSchema,
    MP2MPNetworkServiceConfigSchema,
    CloudNetworkServiceConfigSchema,
  ],
  { title: 'NetworkServiceConfig', description: 'Polymorphic Network Service Config' },
)

export const NetworkServiceConfigPartialSchema = t.Union(
  [
    ExchangeLanNetworkServiceConfigPartialSchema,
    P2PNetworkServiceConfigPartialSchema,
    P2MPNetworkServiceConfigPartialSchema,
    MP2MPNetworkServiceConfigPartialSchema,
    CloudNetworkServiceConfigPartialSchema,
  ],
  { title: 'NetworkServiceConfig (partial)', description: 'Polymorphic Network Service Config' },
)

export const P2PNetworkServiceConfigRequestPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        t.Null(),
      ]),
    ),
    connection: t.Optional(
      t.String({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_feature_configs: t.ReadonlyOptional(
      t.Array(t.String(), {
        example: ['12356', '43829'],
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        readOnly: true,
      }),
    ),
    network_service: t.Optional(
      t.String({ description: 'The id of the `NetworkService` to configure.' }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    type: t.String({ example: 'p2p_vc' }),
    vlan_config: t.Optional(VlanConfigSchema),
  },
  {
    title: 'PartialP2PNetworkServiceConfigRequest',
    description: 'P2P Network Service Config Request',
  },
)

export const P2PNetworkServiceConfigRequestSchema = t.Intersect([
  P2PNetworkServiceConfigRequestPartialSchema,
  t.Object({}, { title: 'P2PNetworkServiceConfigRequest' }),
])

export const P2MPNetworkServiceConfigRequestPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        t.Null(),
      ]),
    ),
    connection: t.Optional(
      t.String({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_feature_configs: t.ReadonlyOptional(
      t.Array(t.String(), {
        example: ['12356', '43829'],
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        readOnly: true,
      }),
    ),
    network_service: t.Optional(
      t.String({ description: 'The id of the `NetworkService` to configure.' }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role: t.Optional(
      t.UnionEnum(['root', 'leaf'], {
        description:
          'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
        default: 'leaf',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    type: t.String({ example: 'p2mp_vc' }),
    vlan_config: t.Optional(VlanConfigSchema),
  },
  {
    title: 'PartialP2MPNetworkServiceConfigRequest',
    description: 'P2MP Network Service Config Request',
  },
)

export const P2MPNetworkServiceConfigRequestSchema = t.Intersect([
  P2MPNetworkServiceConfigRequestPartialSchema,
  t.Object({}, { title: 'P2MPNetworkServiceConfigRequest' }),
])

export const NetworkServiceConfigRequestSchema = t.Union(
  [
    ExchangeLanNetworkServiceConfigRequestSchema,
    P2PNetworkServiceConfigRequestSchema,
    P2MPNetworkServiceConfigRequestSchema,
    MP2MPNetworkServiceConfigRequestSchema,
    CloudNetworkServiceConfigRequestSchema,
  ],
  {
    title: 'NetworkServiceConfigRequest',
    description: 'Polymorhic Network Service Config Request',
  },
)

export const NetworkServiceConfigRequestPartialSchema = t.Union(
  [
    ExchangeLanNetworkServiceConfigRequestPartialSchema,
    P2PNetworkServiceConfigRequestPartialSchema,
    P2MPNetworkServiceConfigRequestPartialSchema,
    MP2MPNetworkServiceConfigRequestPartialSchema,
    CloudNetworkServiceConfigRequestPartialSchema,
  ],
  {
    title: 'NetworkServiceConfigRequest (partial)',
    description: 'Polymorhic Network Service Config Request',
  },
)

export const P2PNetworkServiceConfigUpdatePartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        t.Null(),
      ]),
    ),
    connection: t.Optional(
      t.String({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_feature_configs: t.ReadonlyOptional(
      t.Array(t.String(), {
        example: ['12356', '43829'],
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        readOnly: true,
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    type: t.String({ example: 'p2p_vc' }),
    vlan_config: t.Optional(VlanConfigSchema),
  },
  {
    title: 'PartialP2PNetworkServiceConfigUpdate',
    description: 'P2P Network Service Config Update',
  },
)

export const P2PNetworkServiceConfigUpdateSchema = t.Intersect([
  P2PNetworkServiceConfigUpdatePartialSchema,
  t.Object({}, { title: 'P2PNetworkServiceConfigUpdate' }),
])

export const NetworkServiceConfigUpdateSchema = t.Union(
  [
    ExchangeLanNetworkServiceConfigUpdateSchema,
    P2PNetworkServiceConfigUpdateSchema,
    P2MPNetworkServiceConfigRequestSchema,
    MP2MPNetworkServiceConfigRequestSchema,
    CloudNetworkServiceConfigUpdateSchema,
  ],
  { title: 'NetworkServiceConfigUpdate', description: 'Polymorphic Network Service Config' },
)

export const NetworkServiceConfigUpdatePartialSchema = t.Union(
  [
    ExchangeLanNetworkServiceConfigUpdatePartialSchema,
    P2PNetworkServiceConfigUpdatePartialSchema,
    P2MPNetworkServiceConfigRequestPartialSchema,
    MP2MPNetworkServiceConfigRequestPartialSchema,
    CloudNetworkServiceConfigUpdatePartialSchema,
  ],
  {
    title: 'NetworkServiceConfigUpdate (partial)',
    description: 'Polymorphic Network Service Config',
  },
)

export const NetworkServiceDeleteResponseSchema = t.Union(
  [
    P2PNetworkServiceSchema,
    P2MPNetworkServiceSchema,
    MP2MPNetworkServiceSchema,
    CloudNetworkServiceSchema,
  ],
  { title: 'NetworkServiceDeleteResponse', description: 'Polymorphic Network Service Request' },
)

export const NetworkServiceDeleteResponsePartialSchema = t.Union(
  [
    P2PNetworkServicePartialSchema,
    P2MPNetworkServicePartialSchema,
    MP2MPNetworkServicePartialSchema,
    CloudNetworkServicePartialSchema,
  ],
  {
    title: 'NetworkServiceDeleteResponse (partial)',
    description: 'Polymorphic Network Service Request',
  },
)

export const NetworkServicePartialSchema = t.Union(
  [
    ExchangeLanNetworkServicePartialSchema,
    P2PNetworkServicePartialSchema,
    P2MPNetworkServicePartialSchema,
    MP2MPNetworkServicePartialSchema,
    CloudNetworkServicePartialSchema,
  ],
  { title: 'NetworkService (partial)', description: 'Polymorphic Network Services' },
)

export const P2PNetworkServiceRequestPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    joining_member_account: t.Optional(
      t.String({
        example: '231829',
        description: 'The account of the B-side member joining the virtual circuit.\n',
      }),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    product_offering: t.Optional(t.String()),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    type: t.String({ example: 'p2p_vc' }),
  },
  { title: 'PartialP2PNetworkServiceRequest', description: 'P2P Network Service Request' },
)

export const P2PNetworkServiceRequestSchema = t.Intersect([
  P2PNetworkServiceRequestPartialSchema,
  t.Object({}, { title: 'P2PNetworkServiceRequest' }),
])

export const P2MPNetworkServiceRequestPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    name: t.Optional(
      t.String({ maxLength: 40, description: 'Name of the point to multi-point virtual circuit.' }),
    ),
    product_offering: t.Optional(t.String()),
    public: t.Optional(
      t.Boolean({
        description:
          'A public p2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made\navailable.\n\nOther required fields are redacted.',
        default: false,
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    type: t.String({ example: 'p2mp_vc' }),
  },
  { title: 'PartialP2MPNetworkServiceRequest', description: 'P2MP Network Service Request' },
)

export const P2MPNetworkServiceRequestSchema = t.Intersect([
  P2MPNetworkServiceRequestPartialSchema,
  t.Object({}, { title: 'P2MPNetworkServiceRequest' }),
])

export const NetworkServiceRequestSchema = t.Union(
  [
    P2PNetworkServiceRequestSchema,
    P2MPNetworkServiceRequestSchema,
    MP2MPNetworkServiceRequestSchema,
    CloudNetworkServiceRequestSchema,
  ],
  { title: 'NetworkServiceRequest', description: 'Polymorphic Network Service Request' },
)

export const NetworkServiceRequestPartialSchema = t.Union(
  [
    P2PNetworkServiceRequestPartialSchema,
    P2MPNetworkServiceRequestPartialSchema,
    MP2MPNetworkServiceRequestPartialSchema,
    CloudNetworkServiceRequestPartialSchema,
  ],
  { title: 'NetworkServiceRequest (partial)', description: 'Polymorphic Network Service Request' },
)

export const OwnablePartialSchema = t.Object(
  {
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
  },
  { title: 'PartialOwnable', description: 'Ownable' },
)

export const OwnableSchema = t.Intersect([OwnablePartialSchema, t.Object({}, { title: 'Ownable' })])

export const P2MPNetworkProductOfferingPartialSchema = t.Object(
  {
    bandwidth_max: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
        }),
        t.Null(),
      ]),
    ),
    bandwidth_min: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'When configuring access to the network service, at least\nthis `capacity` must be provided.',
        }),
        t.Null(),
      ]),
    ),
    display_name: t.Optional(t.String({ maxLength: 256 })),
    downgrade_allowed: t.Optional(
      t.Boolean({ description: 'Indicates if the service can be migrated to\na lower bandwidth.' }),
    ),
    handover_metro_area: t.Optional(
      t.String({
        example: 'met:29381993:NYC',
        description:
          'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
      }),
    ),
    handover_metro_area_network: t.Optional(
      t.String({
        example: '191239810',
        description:
          'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
      }),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    name: t.Optional(t.String({ maxLength: 160, description: 'Name of the product' })),
    physical_port_speed: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
        }),
        t.Null(),
      ]),
    ),
    provider_vlans: t.Optional(
      t.UnionEnum(['single', 'multi'], {
        description: 'The `NetworkService` provides `single` or `multi`ple vlans.',
        default: undefined,
      }),
    ),
    resource_type: t.Optional(
      t.UnionEnum(['connection', 'demarc', 'network_service', 'network_service_config'], {
        example: 'network_service',
        description: 'The resource type refers to an ix-api resource.\n',
        default: undefined,
      }),
    ),
    service_metro_area: t.Optional(
      t.String({
        example: 'met:213913485:LON',
        description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
      }),
    ),
    service_metro_area_network: t.Optional(
      t.String({
        example: '9123843',
        description:
          'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
      }),
    ),
    service_provider: t.Optional(
      t.String({
        example: 'AWS',
        description: 'The name of the provider providing the service.\n',
      }),
    ),
    type: t.String({ example: 'p2mp_vc' }),
    upgrade_allowed: t.Optional(
      t.Boolean({
        description: 'Indicates if the service can be migrated to\na higher bandwidth.',
      }),
    ),
  },
  { title: 'PartialP2MPNetworkProductOffering', description: 'P2MP Network Product Offering' },
)

export const P2MPNetworkProductOfferingSchema = t.Intersect([
  P2MPNetworkProductOfferingPartialSchema,
  t.Object({}, { title: 'P2MPNetworkProductOffering' }),
])

export const P2MPNetworkServiceConfigUpdatePartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        t.Null(),
      ]),
    ),
    connection: t.Optional(
      t.String({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' }),
    ),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    network_feature_configs: t.ReadonlyOptional(
      t.Array(t.String(), {
        example: ['12356', '43829'],
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        readOnly: true,
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role: t.Optional(
      t.UnionEnum(['root', 'leaf'], {
        description:
          'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
        default: 'leaf',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    type: t.String({ example: 'p2mp_vc' }),
    vlan_config: t.Optional(VlanConfigSchema),
  },
  {
    title: 'PartialP2MPNetworkServiceConfigUpdate',
    description: 'P2MP Network Service Config Update',
  },
)

export const P2MPNetworkServiceConfigUpdateSchema = t.Intersect([
  P2MPNetworkServiceConfigUpdatePartialSchema,
  t.Object({}, { title: 'P2MPNetworkServiceConfigUpdate' }),
])

export const P2PNetworkProductOfferingPartialSchema = t.Object(
  {
    bandwidth_max: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
        }),
        t.Null(),
      ]),
    ),
    bandwidth_min: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'When configuring access to the network service, at least\nthis `capacity` must be provided.',
        }),
        t.Null(),
      ]),
    ),
    display_name: t.Optional(t.String({ maxLength: 256 })),
    downgrade_allowed: t.Optional(
      t.Boolean({ description: 'Indicates if the service can be migrated to\na lower bandwidth.' }),
    ),
    handover_metro_area: t.Optional(
      t.String({
        example: 'met:29381993:NYC',
        description:
          'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
      }),
    ),
    handover_metro_area_network: t.Optional(
      t.String({
        example: '191239810',
        description:
          'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
      }),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    name: t.Optional(t.String({ maxLength: 160, description: 'Name of the product' })),
    physical_port_speed: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
        }),
        t.Null(),
      ]),
    ),
    provider_vlans: t.Optional(
      t.UnionEnum(['single', 'multi'], {
        description: 'The `NetworkService` provides `single` or `multi`ple vlans.',
        default: undefined,
      }),
    ),
    resource_type: t.Optional(
      t.UnionEnum(['connection', 'demarc', 'network_service', 'network_service_config'], {
        example: 'network_service',
        description: 'The resource type refers to an ix-api resource.\n',
        default: undefined,
      }),
    ),
    service_metro_area: t.Optional(
      t.String({
        example: 'met:213913485:LON',
        description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
      }),
    ),
    service_metro_area_network: t.Optional(
      t.String({
        example: '9123843',
        description:
          'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
      }),
    ),
    service_provider: t.Optional(
      t.String({
        example: 'AWS',
        description: 'The name of the provider providing the service.\n',
      }),
    ),
    type: t.String({ example: 'p2p_vc' }),
    upgrade_allowed: t.Optional(
      t.Boolean({
        description: 'Indicates if the service can be migrated to\na higher bandwidth.',
      }),
    ),
  },
  { title: 'PartialP2PNetworkProductOffering', description: 'P2P Network Product Offering' },
)

export const P2PNetworkProductOfferingSchema = t.Intersect([
  P2PNetworkProductOfferingPartialSchema,
  t.Object({}, { title: 'P2PNetworkProductOffering' }),
])

export const PointOfPresencePartialSchema = t.Object(
  {
    devices: t.Optional(t.Array(t.String())),
    facility: t.Optional(t.String()),
    id: t.Optional(t.String({ maxLength: 80 })),
    metro_area_network: t.Optional(t.String()),
    name: t.Optional(t.String({ maxLength: 40 })),
  },
  { title: 'PartialPointOfPresence', description: 'Point Of Presence' },
)

export const PointOfPresenceSchema = t.Intersect([
  PointOfPresencePartialSchema,
  t.Object({}, { title: 'PointOfPresence' }),
])

export const PortPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    connection: t.Optional(t.Union([t.String(), t.Null()])),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    device: t.Optional(
      t.String({ example: 'device:29139871', description: 'The device the port.\n' }),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ maxLength: 80 })),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    media_type: t.Optional(
      t.String({
        maxLength: 20,
        example: '10GBASE-LR',
        description:
          "The media type of the port.\nQuery the device's capabilities for available types.\n",
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        maxLength: 80,
        description: 'Name of the port (set by the exchange)',
        default: '',
        readOnly: true,
      }),
    ),
    pop: t.Optional(
      t.String({ example: 'pop:2913', description: 'Same as the `pop` of the `device`.\n' }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    speed: t.ReadonlyOptional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(t.Array(StatusSchema)),
  },
  { title: 'PartialPort', description: 'Port' },
)

export const PortSchema = t.Intersect([PortPartialSchema, t.Object({}, { title: 'Port' })])

export const PortRequestPartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    connection: t.Optional(t.Union([t.String(), t.Null()])),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    media_type: t.Optional(
      t.String({
        maxLength: 20,
        example: '10GBASE-LR',
        description:
          "The media type of the interface.\nSee the device's capabilities to see what types\nare available.\n",
      }),
    ),
    pop: t.Optional(
      t.String({ example: 'pop:2913', description: 'Same as the `pop` of the `device`.\n' }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    speed: t.ReadonlyOptional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
  },
  { title: 'PartialPortRequest', description: 'Port Request' },
)

export const PortRequestSchema = t.Intersect([
  PortRequestPartialSchema,
  t.Object({}, { title: 'PortRequest' }),
])

export const PortUpdatePartialSchema = t.Object(
  {
    billing_account: t.Optional(
      t.String({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      }),
    ),
    connection: t.Optional(t.Union([t.String(), t.Null()])),
    consuming_account: t.Optional(
      t.String({
        example: '2381982',
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
      }),
    ),
    contract_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'contract:31824',
          description:
            'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        }),
        t.Null(),
      ]),
    ),
    external_ref: t.Optional(
      t.Union([
        t.String({
          maxLength: 128,
          example: 'IX:Service:23042',
          description: 'Reference field, free to use for the API user.',
        }),
        t.Null(),
      ]),
    ),
    managing_account: t.Optional(
      t.String({
        example: '238189294',
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
      }),
    ),
    purchase_order: t.Optional(
      t.String({
        maxLength: 80,
        example: 'Project: DC Moon',
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        default: '',
      }),
    ),
    role_assignments: t.Optional(
      t.Array(t.String(), {
        example: ['c-impl:123', 'c-noc:331'],
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
      }),
    ),
    speed: t.ReadonlyOptional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
  },
  { title: 'PartialPortUpdate', description: 'Port Update' },
)

export const PortUpdateSchema = t.Intersect([
  PortUpdatePartialSchema,
  t.Object({}, { title: 'PortUpdate' }),
])

export const ProblemResponsePartialSchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        description: 'A human-readable explanation specific to this\noccurrence of the problem.',
      }),
    ),
    instance: t.Optional(
      t.String({
        description:
          'A URI reference that identifies the specific\noccurrence of the problem.  It may or may not yield\nfurther information if dereferenced.',
      }),
    ),
    status: t.Optional(
      t.Integer({
        minimum: 100,
        maximum: 9007199254740991,
        description:
          'The HTTP status code ([RFC7231], Section 6)\ngenerated by the origin server for this occurrence\nof the problem.',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Some fields have validation errors.',
        description:
          'A short, human-readable summary of the problem type.\n\nIt SHOULD NOT change from occurrence to\noccurrence of the problem, except for purposes\nof localization (e.g., using proactive content\nnegotiation; see [RFC7231], Section 3.4).\n',
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'about:blank',
        description:
          'A URI reference (see RFC3986) that identifies the\nproblem type.\n\nThis specification encourages that, when\ndereferenced, it provide human-readable documentation\nfor the problem type (e.g., using HTML\n[W3C.REC-html5-20141028]).\n\nWhen this member is not present, its value is assumed\nto be "about:blank".\n',
      }),
    ),
  },
  {
    title: 'PartialProblemResponse',
    description: 'Encodes a problem into an appropriate response body.',
  },
)

export const ProblemResponseSchema = t.Intersect([
  ProblemResponsePartialSchema,
  t.Object({}, { title: 'ProblemResponse' }),
])

export const ProductOfferingSchema = t.Union(
  [
    ExchangeLanNetworkProductOfferingSchema,
    P2PNetworkProductOfferingSchema,
    MP2MPNetworkProductOfferingSchema,
    P2MPNetworkProductOfferingSchema,
    CloudNetworkProductOfferingSchema,
  ],
  { title: 'ProductOffering', description: 'Polymorphic Product Offering' },
)

export const ProductOfferingPartialSchema = t.Union(
  [
    ExchangeLanNetworkProductOfferingPartialSchema,
    P2PNetworkProductOfferingPartialSchema,
    MP2MPNetworkProductOfferingPartialSchema,
    P2MPNetworkProductOfferingPartialSchema,
    CloudNetworkProductOfferingPartialSchema,
  ],
  { title: 'ProductOffering (partial)', description: 'Polymorphic Product Offering' },
)

export const RateLimitedNetworkServiceConfigPartialSchema = t.Object(
  {
    capacity: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'PartialRateLimitedNetworkServiceConfig',
    description: 'Rate limited network services include a capacity\nproperty.',
  },
)

export const RateLimitedNetworkServiceConfigSchema = t.Intersect([
  RateLimitedNetworkServiceConfigPartialSchema,
  t.Object({}, { title: 'RateLimitedNetworkServiceConfig' }),
])

export const RefreshTokenRequestPartialSchema = t.Object(
  { refresh_token: t.Optional(t.String()) },
  { title: 'PartialRefreshTokenRequest', description: 'RefreshTokenRequest' },
)

export const RefreshTokenRequestSchema = t.Intersect([
  RefreshTokenRequestPartialSchema,
  t.Object({}, { title: 'RefreshTokenRequest' }),
])

export const RolePartialSchema = t.Object(
  {
    id: t.Optional(t.String()),
    name: t.Optional(
      t.String({ maxLength: 80, example: 'noc', description: 'The name of the role.\n' }),
    ),
    required_fields: t.Optional(
      t.Array(t.String({ maxLength: 80 }), {
        example: ['name', 'email'],
        description: 'A list of required field names.\n',
      }),
    ),
  },
  { title: 'PartialRole', description: 'A role for a contact' },
)

export const RoleSchema = t.Intersect([RolePartialSchema, t.Object({}, { title: 'Role' })])

export const RoleAssignmentPartialSchema = t.Object(
  {
    contact: t.Optional(
      t.String({
        example: 'contact:42b',
        description: 'The `id` of a contact the role is assigned to.\n',
      }),
    ),
    id: t.Optional(t.String()),
    role: t.Optional(
      t.String({
        example: 'role:23',
        description: 'The `id` of a role the contact is assigned to.\n',
      }),
    ),
  },
  { title: 'PartialRoleAssignment', description: 'A role assignment for a contact' },
)

export const RoleAssignmentSchema = t.Intersect([
  RoleAssignmentPartialSchema,
  t.Object({}, { title: 'RoleAssignment' }),
])

export const RoleAssignmentRequestPartialSchema = t.Object(
  {
    contact: t.Optional(
      t.String({
        example: 'contact:42b',
        description: 'The `id` of a contact the role is assigned to.\n',
      }),
    ),
    role: t.Optional(
      t.String({
        example: 'role:23',
        description: 'The `id` of a role the contact is assigned to.\n',
      }),
    ),
  },
  { title: 'PartialRoleAssignmentRequest', description: 'A role assignment request' },
)

export const RoleAssignmentRequestSchema = t.Intersect([
  RoleAssignmentRequestPartialSchema,
  t.Object({}, { title: 'RoleAssignmentRequest' }),
])

export const RoleAssignmentUpdatePartialSchema = t.Object(
  {
    contact: t.Optional(
      t.String({
        example: 'contact:42b',
        description: 'The `id` of a contact the role is assigned to.\n',
      }),
    ),
    role: t.Optional(
      t.String({
        example: 'role:23',
        description: 'The `id` of a role the contact is assigned to.\n',
      }),
    ),
  },
  { title: 'PartialRoleAssignmentUpdate', description: 'A role assignemnt update' },
)

export const RoleAssignmentUpdateSchema = t.Intersect([
  RoleAssignmentUpdatePartialSchema,
  t.Object({}, { title: 'RoleAssignmentUpdate' }),
])

export const RoleRequestPartialSchema = t.Object(
  {
    name: t.Optional(
      t.String({ maxLength: 80, example: 'noc', description: 'The name of the role.\n' }),
    ),
    required_fields: t.Optional(
      t.Array(t.String({ maxLength: 80 }), {
        example: ['name', 'email'],
        description: 'A list of required field names.\n',
      }),
    ),
  },
  { title: 'PartialRoleRequest', description: 'A new role' },
)

export const RoleRequestSchema = t.Intersect([
  RoleRequestPartialSchema,
  t.Object({}, { title: 'RoleRequest' }),
])

export const RoleUpdatePartialSchema = t.Object(
  {
    name: t.Optional(
      t.String({ maxLength: 80, example: 'noc', description: 'The name of the role.\n' }),
    ),
    required_fields: t.Optional(
      t.Array(t.String({ maxLength: 80 }), {
        example: ['name', 'email'],
        description: 'A list of required field names.\n',
      }),
    ),
  },
  { title: 'PartialRoleUpdate', description: 'A role update' },
)

export const RoleUpdateSchema = t.Intersect([
  RoleUpdatePartialSchema,
  t.Object({}, { title: 'RoleUpdate' }),
])

export const StatefulPartialSchema = t.Object(
  {
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(t.Array(StatusSchema)),
  },
  { title: 'PartialStateful', description: 'A stateful object' },
)

export const StatefulSchema = t.Intersect([
  StatefulPartialSchema,
  t.Object({}, { title: 'Stateful' }),
])

export const VlanConfigPartialSchema = t.Union(
  [VLanConfigDot1QPartialSchema, VLanConfigQinQPartialSchema, VLanConfigPortPartialSchema],
  {
    title: 'VlanConfig (partial)',
    description:
      'The vlan configuration defines how the service\nis made available on the connection.',
  },
)
