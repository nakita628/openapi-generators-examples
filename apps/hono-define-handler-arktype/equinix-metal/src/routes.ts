import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const CoordinatesSchema = type({ 'latitude?': 'string', 'longitude?': 'string' })

export type Coordinates = typeof CoordinatesSchema.infer

export const AddressSchema = type({
  address: 'string',
  'address2?': 'string',
  'city?': 'string',
  'coordinates?': CoordinatesSchema,
  country: 'string',
  'state?': 'string',
  zip_code: 'string',
})

export type Address = typeof AddressSchema.infer

export const AttributeDataSchema = type({
  'latest?': type('boolean').describe(
    'Boolean flag to know if the firmware set is the latest for the model and vendor',
  ),
  'model?': type('string').describe('Model on which this firmware set can be applied'),
  'vendor?': type('string').describe('Vendor on which this firmware set can be applied'),
  'plan?': type('string').describe('Plan where the firmware set can be applied'),
})

export type AttributeData = typeof AttributeDataSchema.infer

export const AttributeSchema = type({
  'namespace?': type('string').describe('Attribute namespace'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime when the block was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime when the block was updated.'),
  'data?': AttributeDataSchema,
})

export type Attribute = typeof AttributeSchema.infer

export const HrefSchema = type({ href: 'string' })

export type Href = typeof HrefSchema.infer

export const OrganizationSchema = type({
  'address?': AddressSchema,
  'billing_address?': AddressSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'credit_amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'customdata?': type({}),
  'description?': 'string',
  'enforce_2fa_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
  ),
  'id?': 'string.uuid',
  'logo?': 'string',
  'members?': type(HrefSchema).array(),
  'memberships?': type(HrefSchema).array(),
  'name?': 'string',
  'projects?': type(HrefSchema).array(),
  'terms?': 'number.integer',
  'twitter?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'website?': 'string',
})

export type Organization = typeof OrganizationSchema.infer

export const ProjectTypeSchema = type("'default' | 'vmce'").describe(
  'The type of the project. Projects of type `vmce` are part of an in development feature and not available to all customers.',
)

export type ProjectType = typeof ProjectTypeSchema.infer

export const ProjectSchema = type({
  'bgp_config?': HrefSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'customdata?': type({}),
  'devices?': type(HrefSchema).array(),
  'href?': 'string',
  'id?': 'string.uuid',
  'invitations?': type(HrefSchema).array(),
  'max_devices?': type({}),
  'members?': type(HrefSchema).array(),
  'memberships?': type(HrefSchema).array(),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
    ),
  'network_status?': type({}),
  'organization?': OrganizationSchema,
  'payment_method?': HrefSchema,
  'ssh_keys?': type(HrefSchema).array(),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'volumes?': type(HrefSchema).array(),
  'type?': ProjectTypeSchema,
  'tags?': 'string[]',
})

export type Project = typeof ProjectSchema.infer

export const AuthTokenProjectSchema = type(ProjectSchema).and(
  type({}).describe('Available only for project tokens'),
)

export type AuthTokenProject = typeof AuthTokenProjectSchema.infer

export const UserSchema = type({
  'avatar_thumb_url?': 'string',
  'avatar_url?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'customdata?': type({}),
  'default_organization_id?': 'string.uuid',
  'default_project_id?': 'string.uuid',
  'email?': 'string',
  'emails?': type(HrefSchema).array(),
  'first_name?': 'string',
  'fraud_score?': 'string',
  'full_name?': 'string',
  'href?': 'string',
  'id?': 'string.uuid',
  'last_login_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_name?': 'string',
  'max_organizations?': 'number.integer',
  'max_projects?': 'number.integer',
  'phone_number?': 'string',
  'short_id?': 'string',
  'timezone?': 'string',
  'two_factor_auth?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type User = typeof UserSchema.infer

export const AuthTokenUserSchema = type(UserSchema).and(
  type({}).describe('Available only for user tokens'),
)

export type AuthTokenUser = typeof AuthTokenUserSchema.infer

export const AuthTokenSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string').describe('Available only for API keys'),
  'id?': 'string.uuid',
  'project?': AuthTokenProjectSchema,
  'read_only?': 'boolean',
  'token?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': AuthTokenUserSchema,
})

export type AuthToken = typeof AuthTokenSchema.infer

export const AuthTokenInputSchema = type({ 'description?': 'string', 'read_only?': 'boolean' })

export type AuthTokenInput = typeof AuthTokenInputSchema.infer

export const AuthTokenListSchema = type({ 'api_keys?': type(AuthTokenSchema).array() })

export type AuthTokenList = typeof AuthTokenListSchema.infer

export const BGPSessionInputAddressFamilySchema = type("'ipv4' | 'ipv6'").describe(
  'Address family for BGP session.',
)

export type BGPSessionInputAddressFamily = typeof BGPSessionInputAddressFamilySchema.infer

export const BGPSessionInputSchema = type({
  'address_family?': BGPSessionInputAddressFamilySchema,
  'default_route?': type('boolean').describe('Set the default route policy.'),
})

export type BGPSessionInput = typeof BGPSessionInputSchema.infer

export const BatchSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'devices?': type(HrefSchema).array(),
  'error_messages?': 'string[]',
  'id?': 'string.uuid',
  'project?': HrefSchema,
  'quantity?': 'number.integer',
  'state?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Batch = typeof BatchSchema.infer

export const BatchesListSchema = type({ 'batches?': type(BatchSchema).array() })

export type BatchesList = typeof BatchesListSchema.infer

export const BgpConfigDeploymentTypeSchema = type("'global' | 'local'").describe(
  'In a Local BGP deployment, a customer uses an internal ASN to control routes within a single Equinix Metal datacenter. This means that the routes are never advertised to the global Internet. Global BGP, on the other hand, requires a customer to have a registered ASN and IP space.\n',
)

export type BgpConfigDeploymentType = typeof BgpConfigDeploymentTypeSchema.infer

export const GlobalBgpRangeSchema = type({
  'address_family?': 'number.integer',
  'href?': 'string',
  'id?': 'string.uuid',
  'project?': HrefSchema,
  'range?': 'string',
})

export type GlobalBgpRange = typeof GlobalBgpRangeSchema.infer

export const BgpSessionAddressFamilySchema = type("'ipv4' | 'ipv6'")

export type BgpSessionAddressFamily = typeof BgpSessionAddressFamilySchema.infer

export const BgpSessionSchema = type({
  address_family: BgpSessionAddressFamilySchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'default_route?': 'boolean',
  'device?': HrefSchema,
  'href?': 'string',
  'id?': 'string.uuid',
  'learned_routes?': type(type('string').describe('IPv4 or IPv6 range')).array(),
  'status?': type('string').describe(
    ' The status of the BGP Session. Multiple status values may be reported when the device is connected to multiple switches, one value per switch. Each status will start with "unknown" and progress to "up" or "down" depending on the connected device. Subsequent "unknown" values indicate a problem acquiring status from the switch. ',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type BgpSession = typeof BgpSessionSchema.infer

export const BgpConfigStatusSchema = type("'requested' | 'enabled' | 'disabled'").describe(
  'Status of the BGP Config. Status "requested" is valid only with the "global" deployment_type.',
)

export type BgpConfigStatus = typeof BgpConfigStatusSchema.infer

export const BgpConfigSchema = type({
  'asn?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Autonomous System Number. ASN is required with Global BGP. With Local BGP the private ASN, 65000, is assigned.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deployment_type?': BgpConfigDeploymentTypeSchema,
  'href?': 'string',
  'id?': 'string.uuid',
  'max_prefix?': type('number.integer').describe(
    'The maximum number of route filters allowed per server',
  ),
  'md5?': type('string | null').describe(
    '(Optional) Password for BGP session in plaintext (not a checksum)',
  ),
  'project?': HrefSchema,
  'ranges?': type(GlobalBgpRangeSchema)
    .array()
    .describe('The IP block ranges associated to the ASN (Populated in Global BGP only)'),
  'requested_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'route_object?': type('string').describe(
    'Specifies AS-MACRO (aka AS-SET) to use when building client route filters',
  ),
  'sessions?': type(BgpSessionSchema)
    .array()
    .describe(
      'The direct connections between neighboring routers that want to exchange routing information.',
    ),
  'status?': BgpConfigStatusSchema,
})

export type BgpConfig = typeof BgpConfigSchema.infer

export const BgpConfigRequestInputDeploymentTypeSchema = type("'local' | 'global'").describe(
  'Wether the BGP deployment is local or global. Local deployments are configured immediately. Global deployments will need to be reviewed by Equinix Metal engineers.',
)

export type BgpConfigRequestInputDeploymentType =
  typeof BgpConfigRequestInputDeploymentTypeSchema.infer

export const BgpConfigRequestInputSchema = type({
  asn: type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Autonomous System Number for local BGP deployment.',
  ),
  deployment_type: BgpConfigRequestInputDeploymentTypeSchema,
  'md5?': type('string')
    .and(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{10,20}$/)
    .describe(
      'The plaintext password to share between BGP neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
    ),
  'use_case?': type('string').describe(
    'A use case explanation (necessary for global BGP request review).',
  ),
})

export type BgpConfigRequestInput = typeof BgpConfigRequestInputSchema.infer

export const MetalGatewayStateSchema = type("'ready' | 'active' | 'deleting'").describe(
  "The current state of the Metal Gateway. 'Ready' indicates the gateway record has been configured, but is currently not active on the network. 'Active' indicates the gateway has been configured on the network. 'Deleting' is a temporary state used to indicate that the gateway is in the process of being un-configured from the network, after which the gateway record will be deleted.",
)

export type MetalGatewayState = typeof MetalGatewayStateSchema.infer

export const MetalGatewayLiteSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'gateway_address?': type('string').describe(
    'The gateway address with subnet CIDR value for this Metal Gateway. For example, a Metal Gateway using an IP reservation with block 10.1.2.0/27 would have a gateway address of 10.1.2.1/27.',
  ),
  'href?': 'string',
  'id?': 'string.uuid',
  'state?': MetalGatewayStateSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'vlan?': type('number.integer').describe(
    'The VLAN id of the Virtual Network record associated to this Metal Gateway.',
  ),
})

export type MetalGatewayLite = typeof MetalGatewayLiteSchema.infer

export const VrfIpReservationTypeSchema = type("'vrf'")

export type VrfIpReservationType = typeof VrfIpReservationTypeSchema.infer

export const VrfVirtualCircuitStatusSchema = type(
  "'pending' | 'waiting_on_peering_details' | 'activating' | 'changing_peering_details' | 'deactivating' | 'deleting' | 'active' | 'expired' | 'activation_failed' | 'changing_peering_details_failed' | 'deactivation_failed' | 'delete_failed'",
).describe(
  "The status changes of a VRF virtual circuit are generally the same as Virtual Circuits that aren't in a VRF. However, for VRF Virtual Circuits on Fabric VCs, the status will change to 'waiting_on_peering_details' once the Fabric service token associated with the virtual circuit has been redeemed on Fabric, and Metal has found the associated Fabric connection. At this point, users can update the subnet, MD5 password, customer IP and/or metal IP accordingly. For VRF Virtual Circuits on Dedicated Ports, we require all peering details to be set on creation of a VRF Virtual Circuit. The status will change to `changing_peering_details` whenever an active VRF Virtual Circuit has any of its peering details updated.",
)

export type VrfVirtualCircuitStatus = typeof VrfVirtualCircuitStatusSchema.infer

export const MetroSchema = type({
  'code?': 'string',
  'country?': 'string',
  'id?': 'string.uuid',
  'name?': 'string',
})

export type Metro = typeof MetroSchema.infer

export const VrfSchema = scope({
  ProjectSchema: ProjectSchema,
  MetroSchema: MetroSchema,
  UserSchema: UserSchema,
  HrefSchema: HrefSchema,
  VrfVirtualCircuitStatusSchema: VrfVirtualCircuitStatusSchema,
  VrfIpReservationTypeSchema: VrfIpReservationTypeSchema,
  VrfVirtualCircuitSchema: {
    'customer_ip?': [
      'string',
      '@',
      'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
    ],
    'description?': 'string',
    'id?': 'string.uuid',
    'md5?': ['string', '@', 'The MD5 password for the BGP peering in plaintext (not a checksum).'],
    'metal_ip?': [
      'string',
      '@',
      'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
    ],
    'name?': 'string',
    'port?': 'HrefSchema',
    'nni_vlan?': 'number.integer',
    'peer_asn?': [
      'number.integer',
      '@',
      'The peer ASN that will be used with the VRF on the Virtual Circuit.',
    ],
    'project?': 'HrefSchema',
    'speed?': ['number.integer', '@', 'integer representing bps speed'],
    'status?': 'VrfVirtualCircuitStatusSchema',
    'subnet?': [
      'string',
      '@',
      'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP.',
    ],
    'tags?': 'string[]',
    'type?': 'VrfIpReservationTypeSchema',
    vrf: 'VrfSchema',
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
  VrfSchema: {
    'id?': 'string.uuid',
    'name?': 'string',
    'description?': ['string', '@', 'Optional field that can be set to describe the VRF'],
    'bill?': [
      'boolean',
      '@',
      'True if the VRF is being billed. Usage will start when the first VRF Virtual Circuit is active, and will only stop when the VRF has been deleted.',
    ],
    'bgp_dynamic_neighbors_enabled?': [
      'boolean',
      '@',
      'Toggle to enable the dynamic bgp neighbors feature on the VRF',
    ],
    'bgp_dynamic_neighbors_export_route_map?': [
      'boolean',
      '@',
      'Toggle to export the VRF route-map to the dynamic bgp neighbors',
    ],
    'bgp_dynamic_neighbors_bfd_enabled?': [
      'boolean',
      '@',
      'Toggle BFD on dynamic bgp neighbors sessions',
    ],
    'local_asn?': [
      'number.integer >= -2147483648 & number.integer <= 2147483647',
      '@',
      'A 4-byte ASN associated with the VRF.',
    ],
    'virtual_circuits?': ['VrfVirtualCircuitSchema[]', '@', 'Virtual circuits that are in the VRF'],
    'ip_ranges?': [
      'string[]',
      '@',
      'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"].',
    ],
    'project?': 'ProjectSchema',
    'metro?': 'MetroSchema',
    'created_by?': 'UserSchema',
    'href?': 'string',
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'tags?': 'string[]',
  },
}).export().VrfSchema

export type Vrf = typeof VrfSchema.infer

export const VrfVirtualCircuitSchema = scope({
  ProjectSchema: ProjectSchema,
  MetroSchema: MetroSchema,
  UserSchema: UserSchema,
  HrefSchema: HrefSchema,
  VrfVirtualCircuitStatusSchema: VrfVirtualCircuitStatusSchema,
  VrfIpReservationTypeSchema: VrfIpReservationTypeSchema,
  VrfVirtualCircuitSchema: {
    'customer_ip?': [
      'string',
      '@',
      'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
    ],
    'description?': 'string',
    'id?': 'string.uuid',
    'md5?': ['string', '@', 'The MD5 password for the BGP peering in plaintext (not a checksum).'],
    'metal_ip?': [
      'string',
      '@',
      'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
    ],
    'name?': 'string',
    'port?': 'HrefSchema',
    'nni_vlan?': 'number.integer',
    'peer_asn?': [
      'number.integer',
      '@',
      'The peer ASN that will be used with the VRF on the Virtual Circuit.',
    ],
    'project?': 'HrefSchema',
    'speed?': ['number.integer', '@', 'integer representing bps speed'],
    'status?': 'VrfVirtualCircuitStatusSchema',
    'subnet?': [
      'string',
      '@',
      'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP.',
    ],
    'tags?': 'string[]',
    'type?': 'VrfIpReservationTypeSchema',
    vrf: 'VrfSchema',
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
  VrfSchema: {
    'id?': 'string.uuid',
    'name?': 'string',
    'description?': ['string', '@', 'Optional field that can be set to describe the VRF'],
    'bill?': [
      'boolean',
      '@',
      'True if the VRF is being billed. Usage will start when the first VRF Virtual Circuit is active, and will only stop when the VRF has been deleted.',
    ],
    'bgp_dynamic_neighbors_enabled?': [
      'boolean',
      '@',
      'Toggle to enable the dynamic bgp neighbors feature on the VRF',
    ],
    'bgp_dynamic_neighbors_export_route_map?': [
      'boolean',
      '@',
      'Toggle to export the VRF route-map to the dynamic bgp neighbors',
    ],
    'bgp_dynamic_neighbors_bfd_enabled?': [
      'boolean',
      '@',
      'Toggle BFD on dynamic bgp neighbors sessions',
    ],
    'local_asn?': [
      'number.integer >= -2147483648 & number.integer <= 2147483647',
      '@',
      'A 4-byte ASN associated with the VRF.',
    ],
    'virtual_circuits?': ['VrfVirtualCircuitSchema[]', '@', 'Virtual circuits that are in the VRF'],
    'ip_ranges?': [
      'string[]',
      '@',
      'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"].',
    ],
    'project?': 'ProjectSchema',
    'metro?': 'MetroSchema',
    'created_by?': 'UserSchema',
    'href?': 'string',
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'tags?': 'string[]',
  },
}).export().VrfVirtualCircuitSchema

export type VrfVirtualCircuit = typeof VrfVirtualCircuitSchema.infer

export const VrfIpReservationSchema = type({
  'address_family?': 'number.integer',
  'cidr?': 'number.integer',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': HrefSchema,
  'details?': 'string',
  'href?': 'string',
  'id?': 'string.uuid',
  'metal_gateway?': MetalGatewayLiteSchema,
  'netmask?': 'string',
  'network?': 'string',
  'project?': ProjectSchema,
  'state?': 'string',
  'tags?': 'string[]',
  type: VrfIpReservationTypeSchema,
  vrf: VrfSchema,
  'public?': 'boolean',
  'management?': 'boolean',
  'manageable?': 'boolean',
  'customdata?': type({}),
  'bill?': 'boolean',
  'project_lite?': ProjectSchema,
  'address?': 'string',
  'gateway?': 'string',
  'metro?': MetroSchema,
})

export type VrfIpReservation = typeof VrfIpReservationSchema.infer

export const VirtualNetworkSchema = type({
  'assigned_to?': HrefSchema,
  'assigned_to_virtual_circuit?': type('boolean').describe(
    'True if the virtual network is attached to a virtual circuit. False if not.',
  ),
  'description?': 'string',
  'facility?': HrefSchema,
  'href?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string.uuid',
  'instances?': type(HrefSchema)
    .array()
    .describe('A list of instances with ports currently associated to this Virtual Network.'),
  'metal_gateways?': type(MetalGatewayLiteSchema)
    .array()
    .describe('A list of metal gateways currently associated to this Virtual Network.'),
  'metro?': HrefSchema,
  'metro_code?': type('string').describe(
    'The Metro code of the metro in which this Virtual Network is defined.',
  ),
  'vxlan?': 'number.integer',
  'tags?': 'string[]',
})

export type VirtualNetwork = typeof VirtualNetworkSchema.infer

export const VrfMetalGatewaySchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': HrefSchema,
  'href?': 'string',
  'id?': 'string.uuid',
  'ip_reservation?': VrfIpReservationSchema,
  'project?': ProjectSchema,
  'state?': MetalGatewayStateSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'virtual_network?': VirtualNetworkSchema,
  'vrf?': VrfSchema,
})

export type VrfMetalGateway = typeof VrfMetalGatewaySchema.infer

export const BgpDynamicNeighborStateSchema = type("'active' | 'deleting' | 'pending' | 'ready'")

export type BgpDynamicNeighborState = typeof BgpDynamicNeighborStateSchema.infer

export const UserLimitedSchema = type({
  'avatar_thumb_url?': type('string').describe('Avatar thumbnail URL of the User'),
  'avatar_url?': type('string').describe('Avatar URL of the User'),
  'full_name?': type('string').describe('Full name of the User'),
  'href?': type('string').describe('API URL uniquely representing the User'),
  id: type('string.uuid').describe('ID of the User'),
})

export type UserLimited = typeof UserLimitedSchema.infer

export const BgpDynamicNeighborSchema = type({
  'id?': type('string.uuid').describe('The unique identifier for the resource'),
  'bgp_neighbor_asn?': type('number.integer').describe('The ASN of the dynamic BGP neighbor'),
  'bgp_neighbor_range?': type('string').describe(
    'Network range of the dynamic BGP neighbor in CIDR format',
  ),
  'metal_gateway?': VrfMetalGatewaySchema,
  'state?': BgpDynamicNeighborStateSchema,
  'href?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': UserLimitedSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'tags?': 'string[]',
})

export type BgpDynamicNeighbor = typeof BgpDynamicNeighborSchema.infer

export const BgpDynamicNeighborCreateInputSchema = type({
  bgp_neighbor_range: type('string').describe(
    'Network range of the dynamic BGP neighbor in CIDR format',
  ),
  bgp_neighbor_asn: type('number.integer').describe('The ASN of the dynamic BGP neighbor'),
  'tags?': 'string[]',
})

export type BgpDynamicNeighborCreateInput = typeof BgpDynamicNeighborCreateInputSchema.infer

export const MetaSchema = type({
  'first?': HrefSchema,
  'last?': HrefSchema,
  'next?': HrefSchema,
  'previous?': HrefSchema,
  'self?': HrefSchema,
  'total?': 'number.integer',
  'current_page?': 'number.integer',
  'last_page?': 'number.integer',
})

export type Meta = typeof MetaSchema.infer

export const BgpDynamicNeighborListSchema = type({
  'bgp_dynamic_neighbors?': type(BgpDynamicNeighborSchema).array(),
  'meta?': MetaSchema,
})

export type BgpDynamicNeighborList = typeof BgpDynamicNeighborListSchema.infer

export const BgpRouteSchema = type({ 'exact?': 'boolean', 'route?': 'string' })

export type BgpRoute = typeof BgpRouteSchema.infer

export const BgpNeighborDataSchema = type({
  'address_family?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Address Family for IP Address. Accepted values are 4 or 6',
  ),
  'customer_as?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The customer's ASN. In a local BGP deployment, this will be an internal ASN used to route within the data center. For a global BGP deployment, this will be the your own ASN, configured when you set up BGP for your project.",
  ),
  'customer_ip?': type('string').describe(
    "The device's IP address. For an IPv4 BGP session, this is typically the private bond0 address for the device.",
  ),
  'md5_enabled?': type('boolean').describe(
    'True if an MD5 password is configured for the project.',
  ),
  'md5_password?': type('string').describe('The MD5 password configured for the project, if set.'),
  'multihop?': type('boolean').describe(
    'True when the BGP session should be configured as multihop.',
  ),
  'peer_as?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Peer ASN to use when configuring BGP on your device.',
  ),
  'peer_ips?': type('string[]').describe(
    'A list of one or more IP addresses to use for the Peer IP section of your BGP configuration. For non-multihop sessions, this will typically be a single gateway address for the device. For multihop sessions, it will be a list of IPs.',
  ),
  'routes_in?': type(BgpRouteSchema).array().describe('A list of project subnets'),
  'routes_out?': type(BgpRouteSchema)
    .array()
    .describe(
      'A list of outgoing routes. Only populated if the BGP session has default route enabled.',
    ),
})

export type BgpNeighborData = typeof BgpNeighborDataSchema.infer

export const BgpSessionListSchema = type({ 'bgp_sessions?': type(BgpSessionSchema).array() })

export type BgpSessionList = typeof BgpSessionListSchema.infer

export const BgpSessionNeighborsSchema = type({
  'bgp_neighbors?': type(BgpNeighborDataSchema)
    .array()
    .describe('A list of BGP session neighbor data'),
})

export type BgpSessionNeighbors = typeof BgpSessionNeighborsSchema.infer

export const CapacityCheckPerFacilityInfoSchema = type({
  'available?': 'boolean',
  'facility?': 'string',
  'plan?': 'string',
  'quantity?': 'string',
})

export type CapacityCheckPerFacilityInfo = typeof CapacityCheckPerFacilityInfoSchema.infer

export const CapacityCheckPerFacilityListSchema = type({
  'servers?': type(CapacityCheckPerFacilityInfoSchema).array(),
})

export type CapacityCheckPerFacilityList = typeof CapacityCheckPerFacilityListSchema.infer

export const CapacityCheckPerMetroInfoSchema = type({
  'available?': type('boolean').describe(
    'Returns true if there is enough capacity in the metro to fulfill the quantity set. Returns false if there is not enough.',
  ),
  'metro?': type('string').describe('The metro ID or code sent to check capacity.'),
  'plan?': type('string').describe('The plan ID or slug sent to check capacity.'),
  'quantity?': type('string').describe('The number of servers sent to check capacity.'),
})

export type CapacityCheckPerMetroInfo = typeof CapacityCheckPerMetroInfoSchema.infer

export const CapacityCheckPerMetroListSchema = type({
  'servers?': type(CapacityCheckPerMetroInfoSchema).array(),
})

export type CapacityCheckPerMetroList = typeof CapacityCheckPerMetroListSchema.infer

export const ServerInfoSchema = type({
  'facility?': 'string',
  'metro?': type('string').describe('The metro ID or code to check the capacity in.'),
  'plan?': type('string').describe('The plan ID or slug to check the capacity of.'),
  'quantity?': type('string').describe('The number of servers to check the capacity of.'),
})

export type ServerInfo = typeof ServerInfoSchema.infer

export const CapacityInputSchema = type({ 'servers?': type(ServerInfoSchema).array() })

export type CapacityInput = typeof CapacityInputSchema.infer

export const CapacityLevelPerBaremetalSchema = type({ 'level?': 'string' })

export type CapacityLevelPerBaremetal = typeof CapacityLevelPerBaremetalSchema.infer

export const CapacityListSchema = type({
  'capacity?': type({ '[string]': type({ '[string]': CapacityLevelPerBaremetalSchema }) }),
})

export type CapacityList = typeof CapacityListSchema.infer

export const CapacityReportSchema = type({
  '[string]': type({ '[string]': CapacityLevelPerBaremetalSchema }),
})

export type CapacityReport = typeof CapacityReportSchema.infer

export const ComponentSchema = type({
  'uuid?': type('string.uuid').describe('Component UUID'),
  'vendor?': type('string').describe('Component vendor'),
  'model?': type('string[]').describe('List of models where this component version can be applied'),
  'filename?': type('string').describe('name of the file'),
  'version?': type('string').describe('Version of the component'),
  'component?': type('string').describe('Component type'),
  'checksum?': type('string').describe('File checksum'),
  'upstream_url?': type('string').describe('Location of the file'),
  'repository_url?': type('string').describe('Location of the file in the repository'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime when the block was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime when the block was updated.'),
})

export type Component = typeof ComponentSchema.infer

export const CreateEmailInputSchema = type({ address: 'string' })

export type CreateEmailInput = typeof CreateEmailInputSchema.infer

export const SelfServiceReservationItemRequestSchema = type({
  'amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'metro_id?': 'string.uuid',
  'plan_id?': 'string.uuid',
  'quantity?': 'number.integer',
  'term?': 'string',
})

export type SelfServiceReservationItemRequest = typeof SelfServiceReservationItemRequestSchema.infer

export const CreateSelfServiceReservationRequestPeriodCountSchema = type('12 | 36')

export type CreateSelfServiceReservationRequestPeriodCount =
  typeof CreateSelfServiceReservationRequestPeriodCountSchema.infer

export const CreateSelfServiceReservationRequestPeriodUnitSchema = type("'monthly'")

export type CreateSelfServiceReservationRequestPeriodUnit =
  typeof CreateSelfServiceReservationRequestPeriodUnitSchema.infer

export const CreateSelfServiceReservationRequestPeriodSchema = type({
  'count?': CreateSelfServiceReservationRequestPeriodCountSchema,
  'unit?': CreateSelfServiceReservationRequestPeriodUnitSchema,
})

export type CreateSelfServiceReservationRequestPeriod =
  typeof CreateSelfServiceReservationRequestPeriodSchema.infer

export const CreateSelfServiceReservationRequestSchema = type({
  'item?': type(SelfServiceReservationItemRequestSchema).array(),
  'notes?': 'string',
  'period?': CreateSelfServiceReservationRequestPeriodSchema,
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type CreateSelfServiceReservationRequest =
  typeof CreateSelfServiceReservationRequestSchema.infer

export const DedicatedPortCreateInputModeSchema = type("'standard' | 'tunnel'").describe(
  "The mode of the interconnection (only relevant to Dedicated Ports). Fabric VCs won't have this field. Can be either 'standard' or 'tunnel'.\n  The default mode of an interconnection on a Dedicated Port is 'standard'. The mode can only be changed when there are no associated virtual circuits on the interconnection.\n  In tunnel mode, an 802.1q tunnel is added to a port to send/receive double tagged packets from server instances.",
)

export type DedicatedPortCreateInputMode = typeof DedicatedPortCreateInputModeSchema.infer

export const DedicatedPortCreateInputTypeSchema = type("'dedicated'").describe(
  "When requesting for a dedicated port, the value of this field should be 'dedicated'.",
)

export type DedicatedPortCreateInputType = typeof DedicatedPortCreateInputTypeSchema.infer

export const DedicatedPortCreateInputSchema = type({
  'billing_account_name?': type('string').describe(
    'The billing account name of the Equinix Fabric account.',
  ),
  'contact_email?': type('string.email').describe(
    'The preferred email used for communication and notifications about the Equinix Fabric interconnection. Required when using a Project API key. Optional and defaults to the primary user email address when using a User API key.',
  ),
  'description?': 'string',
  metro: type('string').describe(
    'A Metro ID or code. For interconnections with Dedicated Ports, this will be the location of the issued Dedicated Ports.',
  ),
  'mode?': DedicatedPortCreateInputModeSchema,
  name: 'string',
  'project?': 'string',
  redundancy: type('string').describe("Either 'primary' or 'redundant'."),
  'speed?': type('number.integer').describe(
    'A interconnection speed, in bps, mbps, or gbps. For Dedicated Ports, this can be 10Gbps or 100Gbps.',
  ),
  'tags?': 'string[]',
  type: DedicatedPortCreateInputTypeSchema,
  'use_case?': type('string').describe('The intended use case of the dedicated port.'),
})

export type DedicatedPortCreateInput = typeof DedicatedPortCreateInputSchema.infer

export const UserLiteSchema = type({
  'avatar_thumb_url?': type('string').describe('Avatar thumbnail URL of the User'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the user was created'),
  'email?': type('string').describe('Primary email address of the User'),
  'first_name?': type('string').describe('First name of the User'),
  'full_name?': type('string').describe('Full name of the User'),
  'href?': type('string').describe('API URL uniquely representing the User'),
  id: type('string.uuid').describe('ID of the User'),
  'last_name?': type('string').describe('Last name of the User'),
  short_id: type('string').describe('Short ID of the User'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the user details were last updated'),
})

export type UserLite = typeof UserLiteSchema.infer

export const DeviceCreatedBySchema = type(UserLiteSchema).and(
  type({}).describe('The user that created the device.'),
)

export type DeviceCreatedBy = typeof DeviceCreatedBySchema.infer

export const FacilityFeaturesInnerSchema = type(
  "'baremetal' | 'backend_transfer' | 'layer_2' | 'global_ipv4' | 'ibx'",
)

export type FacilityFeaturesInner = typeof FacilityFeaturesInnerSchema.infer

export const DeviceMetroSchema = type(MetroSchema).and(
  type({}).describe('The metro the facility is in'),
)

export type DeviceMetro = typeof DeviceMetroSchema.infer

export const FacilitySchema = type({
  'address?': AddressSchema,
  'code?': 'string',
  'features?': type(FacilityFeaturesInnerSchema).array(),
  'id?': 'string.uuid',
  'ip_ranges?': type('string[]').describe(
    'IP ranges registered in facility. Can be used for GeoIP location',
  ),
  'metro?': DeviceMetroSchema,
  'name?': 'string',
})

export type Facility = typeof FacilitySchema.infer

export const PlanAvailableInInnerPriceSchema = type({ 'hour?': 'number' })

export type PlanAvailableInInnerPrice = typeof PlanAvailableInInnerPriceSchema.infer

export const PlanAvailableInInnerSchema = type({
  'href?': type('string').describe('href to the Facility'),
  'price?': PlanAvailableInInnerPriceSchema,
})

export type PlanAvailableInInner = typeof PlanAvailableInInnerSchema.infer

export const PlanAvailableInMetrosInnerSchema = type({
  'href?': type('string').describe('href to the Metro'),
  'price?': PlanAvailableInInnerPriceSchema,
})

export type PlanAvailableInMetrosInner = typeof PlanAvailableInMetrosInnerSchema.infer

export const PlanDeploymentTypesInnerSchema = type("'on_demand' | 'spot_market'")

export type PlanDeploymentTypesInner = typeof PlanDeploymentTypesInnerSchema.infer

export const PlanSpecsCpusInnerSchema = type({ 'count?': 'number.integer', 'type?': 'string' })

export type PlanSpecsCpusInner = typeof PlanSpecsCpusInnerSchema.infer

export const PlanSpecsMemorySchema = type({ 'total?': 'string' })

export type PlanSpecsMemory = typeof PlanSpecsMemorySchema.infer

export const PlanSpecsDrivesInnerCategorySchema = type("'boot' | 'cache' | 'storage'")

export type PlanSpecsDrivesInnerCategory = typeof PlanSpecsDrivesInnerCategorySchema.infer

export const PlanSpecsDrivesInnerSchema = type({
  'count?': 'number.integer',
  'type?': 'string',
  'size?': 'string',
  'category?': PlanSpecsDrivesInnerCategorySchema,
})

export type PlanSpecsDrivesInner = typeof PlanSpecsDrivesInnerSchema.infer

export const PlanSpecsNicsInnerSchema = type({ 'count?': 'number.integer', 'type?': 'string' })

export type PlanSpecsNicsInner = typeof PlanSpecsNicsInnerSchema.infer

export const PlanSpecsFeaturesSchema = type({
  'raid?': 'boolean',
  'txt?': 'boolean',
  'uefi?': 'boolean',
})

export type PlanSpecsFeatures = typeof PlanSpecsFeaturesSchema.infer

export const PlanSpecsSchema = type({
  'cpus?': type(PlanSpecsCpusInnerSchema).array(),
  'memory?': PlanSpecsMemorySchema,
  'drives?': type(PlanSpecsDrivesInnerSchema).array(),
  'nics?': type(PlanSpecsNicsInnerSchema).array(),
  'features?': PlanSpecsFeaturesSchema,
})

export type PlanSpecs = typeof PlanSpecsSchema.infer

export const PlanTypeSchema = type("'standard' | 'workload_optimized' | 'custom'").describe(
  'The plan type',
)

export type PlanType = typeof PlanTypeSchema.infer

export const PlanSchema = type({
  'available_in?': type(PlanAvailableInInnerSchema)
    .array()
    .describe(
      'Shows which facilities the plan is available in, and the facility-based price if it is different from the default price.',
    ),
  'available_in_metros?': type(PlanAvailableInMetrosInnerSchema)
    .array()
    .describe(
      'Shows which metros the plan is available in, and the metro-based price if it is different from the default price.',
    ),
  'categories?': type('string[]').describe(
    'Categories of the plan, like compute or storage. A Plan can belong to multiple categories.',
  ),
  'class?': 'string',
  'description?': 'string',
  'deployment_types?': type(type(PlanDeploymentTypesInnerSchema).array())
    .and(type('unknown[] >= 0'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'id?': 'string.uuid',
  'legacy?': type('boolean').describe('Deprecated. Always return false'),
  'line?': 'string',
  'name?': 'string',
  'pricing?': type({}),
  'slug?': 'string',
  'specs?': PlanSpecsSchema,
  'type?': PlanTypeSchema,
})

export type Plan = typeof PlanSchema.infer

export const IPAssignmentMetroSchema = type(MetroSchema).and(
  type({}).describe('The metro the IP address is in'),
)

export type IPAssignmentMetro = typeof IPAssignmentMetroSchema.infer

export const ParentBlockSchema = type({
  'cidr?': 'number.integer',
  'href?': 'string',
  'netmask?': 'string',
  'network?': 'string',
})

export type ParentBlock = typeof ParentBlockSchema.infer

export const IPAssignmentStateSchema = type("'pending' | 'active' | 'deleting'").describe(
  'Only set when this is a Metal Gateway Elastic IP Assignment.\n\nDescribes the current configuration state of this IP on the network.\n',
)

export type IPAssignmentState = typeof IPAssignmentStateSchema.infer

export const IPAssignmentTypeSchema = type("'IPAssignment'")

export type IPAssignmentType = typeof IPAssignmentTypeSchema.infer

export const IPAssignmentSchema = type({
  'address?': 'string',
  'address_family?': 'number.integer',
  'assigned_to?': HrefSchema,
  'cidr?': 'number.integer',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'enabled?': 'boolean',
  'gateway?': 'string',
  'global_ip?': 'boolean',
  'href?': 'string',
  'id?': 'string.uuid',
  'manageable?': 'boolean',
  'management?': 'boolean',
  'metro?': IPAssignmentMetroSchema,
  'netmask?': 'string',
  'network?': 'string',
  'parent_block?': ParentBlockSchema,
  'public?': 'boolean',
  'state?': IPAssignmentStateSchema,
  'next_hop?': type('string.ip.v4').describe(
    'Only set when this is a Metal Gateway Elastic IP Assignment.\n\nThe IP address within the Metal Gateway to which requests to the Elastic IP are forwarded.\n',
  ),
  'type?': IPAssignmentTypeSchema,
})

export type IPAssignment = typeof IPAssignmentSchema.infer

export const BondPortDataSchema = type({
  'id?': type('string.uuid').describe('ID of the bonding port'),
  'name?': type('string').describe('Name of the port interface for the bond ("bond0")'),
})

export type BondPortData = typeof BondPortDataSchema.infer

export const PortDataSchema = type({
  'mac?': type('string').describe('MAC address is set for NetworkPort ports'),
  'bonded?': type('boolean').describe(
    'Bonded is true for NetworkPort ports in a bond and NetworkBondPort ports that are active',
  ),
})

export type PortData = typeof PortDataSchema.infer

export const PortTypeSchema = type("'NetworkPort' | 'NetworkBondPort'").describe(
  'Type is either "NetworkBondPort" for bond ports or "NetworkPort" for bondable ethernet ports',
)

export type PortType = typeof PortTypeSchema.infer

export const PortNetworkTypeSchema = type(
  "'layer2-bonded' | 'layer2-individual' | 'layer3' | 'hybrid' | 'hybrid-bonded'",
).describe('Composite network type of the bond')

export type PortNetworkType = typeof PortNetworkTypeSchema.infer

export const PortSchema = type({
  'bond?': BondPortDataSchema,
  'data?': PortDataSchema,
  'disbond_operation_supported?': type('boolean').describe(
    'Indicates whether or not the bond can be broken on the port (when applicable).',
  ),
  'href?': 'string',
  'id?': 'string.uuid',
  'name?': 'string',
  'type?': PortTypeSchema,
  'network_type?': PortNetworkTypeSchema,
  'native_virtual_network?': VirtualNetworkSchema,
  'virtual_networks?': type(HrefSchema).array(),
}).describe('Port is a hardware port associated with a reserved or instantiated hardware device.')

export type Port = typeof PortSchema.infer

export const OperatingSystemSchema = type({
  'distro?': 'string',
  'distro_label?': 'string',
  'id?': 'string.uuid',
  'licensed?': type('boolean').describe('Licenced OS is priced according to pricing property'),
  'name?': 'string',
  'preinstallable?': type('boolean').describe(
    'Servers can be already preinstalled with OS in order to shorten provision time.',
  ),
  'pricing?': type({}).describe(
    'This object contains price per time unit and optional multiplier value if licence price depends on hardware plan or components (e.g. number of cores)',
  ),
  'provisionable_on?': 'string[]',
  'slug?': 'string',
  'version?': 'string',
  'default_operating_system?': type('boolean').describe('Default operating system for the distro.'),
})

export type OperatingSystem = typeof OperatingSystemSchema.infer

export const DeviceActionsInnerSchema = type({ 'type?': 'string', 'name?': 'string' })

export type DeviceActionsInner = typeof DeviceActionsInnerSchema.infer

export const DeviceProjectLiteSchema = type(HrefSchema).and(
  type({}).describe('Lite version of project object when included'),
)

export type DeviceProjectLite = typeof DeviceProjectLiteSchema.infer

export const EventSchema = type({
  'body?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'href?': 'string',
  'id?': 'string.uuid',
  'interpolated?': 'string',
  'relationships?': type(HrefSchema).array(),
  'state?': 'string',
  'type?': 'string',
  'modified_by?': type({}),
  'ip?': 'string',
})

export type Event = typeof EventSchema.infer

export const DeviceStateSchema = type(
  "'queued' | 'provisioning' | 'deprovisioning' | 'reinstalling' | 'active' | 'inactive' | 'failed' | 'powering_on' | 'powering_off' | 'deleted'",
).describe(
  "The current state the instance is in.\n\n* When an instance is initially created it will be in the `queued` state until it is picked up by the provisioner.\n* Once provisioning has begun on the instance it's state will move to `provisioning`.\n* When an instance is deleted, it will move to `deprovisioning` state until the deprovision is completed and the instance state moves to `deleted`.\n* If an instance fails to provision or deprovision it will move to `failed` state.\n* Once an instance has completed provisioning it will move to `active` state.\n* If an instance is currently powering off or powering on it will move to `powering_off` or `powering_on` states respectively. \n* When the instance is powered off completely it will move to the `inactive` state.\n* When an instance is powered on completely it will move to the `active` state.\n* Using the reinstall action to install a new OS on the instance will cause the instance state to change to `reinstalling`.\n* When the reinstall action is complete the instance will move to `active` state.",
)

export type DeviceState = typeof DeviceStateSchema.infer

export const PartitionSchema = type({
  'label?': 'string',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'string',
})

export type Partition = typeof PartitionSchema.infer

export const DiskSchema = type({
  'device?': 'string',
  'wipeTable?': 'boolean',
  'partitions?': type(PartitionSchema).array(),
})

export type Disk = typeof DiskSchema.infer

export const RaidSchema = type({ 'devices?': 'string[]', 'level?': 'string', 'name?': 'string' })

export type Raid = typeof RaidSchema.infer

export const MountSchema = type({
  'device?': 'string',
  'format?': 'string',
  'point?': 'string',
  'options?': 'string[]',
})

export type Mount = typeof MountSchema.infer

export const FilesystemSchema = type({ 'mount?': MountSchema })

export type Filesystem = typeof FilesystemSchema.infer

export const StorageSchema = type({
  'disks?': type(DiskSchema).array(),
  'raid?': type(RaidSchema).array(),
  'filesystems?': type(FilesystemSchema).array(),
})

export type Storage = typeof StorageSchema.infer

export const DeviceSchema = scope({
  DeviceCreatedBySchema: DeviceCreatedBySchema,
  FacilitySchema: FacilitySchema,
  IPAssignmentSchema: IPAssignmentSchema,
  DeviceMetroSchema: DeviceMetroSchema,
  PortSchema: PortSchema,
  OperatingSystemSchema: OperatingSystemSchema,
  DeviceActionsInnerSchema: DeviceActionsInnerSchema,
  PlanSchema: PlanSchema,
  ProjectSchema: ProjectSchema,
  DeviceProjectLiteSchema: DeviceProjectLiteSchema,
  EventSchema: EventSchema,
  HrefSchema: HrefSchema,
  DeviceStateSchema: DeviceStateSchema,
  StorageSchema: StorageSchema,
  HardwareReservationSchema: {
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'custom_rate?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('Amount that will be charged for every billing_cycle.'),
    'device?': 'DeviceSchema',
    'facility?': 'FacilitySchema',
    'href?': 'string',
    'id?': 'string.uuid',
    'need_of_service?': [
      'boolean',
      '@',
      'Whether this Device requires assistance from Equinix Metal.',
    ],
    'plan?': 'PlanSchema',
    'project?': 'ProjectSchema',
    'provisionable?': [
      'boolean',
      '@',
      "Whether the reserved server is provisionable or not. Spare devices can't be provisioned unless they are activated first.",
    ],
    'short_id?': ['string', '@', 'Short version of the ID.'],
    'spare?': [
      'boolean',
      '@',
      'Whether the Hardware Reservation is a spare. Spare Hardware Reservations are used when a Hardware Reservations requires service from Equinix Metal',
    ],
    'switch_uuid?': [
      'string',
      '@',
      'Switch short id. This can be used to determine if two devices are connected to the same switch, for example.',
    ],
    'termination_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Expiration date for the reservation.'),
  },
  DeviceSchema: {
    'always_pxe?': 'boolean',
    'billing_cycle?': 'string',
    'bonding_mode?': 'number.integer',
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'created_by?': 'DeviceCreatedBySchema',
    'customdata?': 'unknown',
    'description?': 'string',
    'facility?': 'FacilitySchema',
    'firmware_set_id?': [
      'string.uuid',
      '@',
      'The UUID of the firmware set to associate with the device.',
    ],
    'hardware_reservation?': 'HardwareReservationSchema',
    'hostname?': 'string',
    'href?': 'string',
    'id?': 'string.uuid',
    'image_url?': 'string',
    'ip_addresses?': 'IPAssignmentSchema[]',
    'ipxe_script_url?': 'string',
    'iqn?': 'string',
    'locked?': ['boolean', '@', 'Prevents accidental deletion of this resource when set to true.'],
    'metro?': 'DeviceMetroSchema',
    'network_frozen?': [
      'boolean',
      '@',
      'Whether network mode changes such as converting to/from Layer2 or Layer3 networking, bonding or disbonding network interfaces are permitted for the device.',
    ],
    'network_ports?': [
      'PortSchema[]',
      '@',
      'By default, servers at Equinix Metal are configured in a “bonded” mode using LACP (Link Aggregation Control Protocol). Each 2-NIC server is configured with a single bond (namely bond0) with both interfaces eth0 and eth1 as members of the bond in a default Layer 3 mode. Some device plans may have a different number of ports and bonds available.',
    ],
    'operating_system?': 'OperatingSystemSchema',
    'actions?': ['DeviceActionsInnerSchema[]', '@', 'Actions supported by the device instance.'],
    'plan?': 'PlanSchema',
    'project?': 'ProjectSchema',
    'project_lite?': 'DeviceProjectLiteSchema',
    'provisioning_events?': 'EventSchema[]',
    'provisioning_percentage?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('Only visible while device provisioning'),
    'root_password?': [
      'string',
      '@',
      'Root password is automatically generated when server is provisioned and it is removed after 24 hours',
    ],
    'short_id?': 'string',
    'spot_instance?': ['boolean', '@', 'Whether or not the device is a spot instance.'],
    'spot_price_max?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'The maximum price per hour you are willing to pay to keep this spot\ninstance.  If you are outbid, the termination will be set allowing two\nminutes before shutdown.',
      ),
    'ssh_keys?': 'HrefSchema[]',
    'state?': 'DeviceStateSchema',
    'storage?': 'StorageSchema',
    'switch_uuid?': [
      'string',
      '@',
      'Switch short id. This can be used to determine if two devices are\nconnected to the same switch, for example.',
    ],
    'tags?': 'string[]',
    'termination_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      "When the device will be terminated. If you don't supply timezone info, the timestamp is assumed to be in UTC.\n\nThis is commonly set in advance for\nephemeral spot market instances but this field may also be set with\non-demand and reservation instances to automatically delete the resource\nat a given time. The termination time can also be used to release a\nhardware reservation instance at a given time, keeping the reservation\nopen for other uses.  On a spot market device, the termination time will\nbe set automatically when outbid.",
    ),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'user?': 'string',
    'userdata?': 'string',
    'volumes?': 'HrefSchema[]',
    'sos?': [
      'string',
      '@',
      'Hostname used to connect to the instance via the SOS (Serial over SSH) out-of-band console.',
    ],
  },
}).export().DeviceSchema

export type Device = typeof DeviceSchema.infer

export const HardwareReservationSchema = scope({
  DeviceCreatedBySchema: DeviceCreatedBySchema,
  FacilitySchema: FacilitySchema,
  IPAssignmentSchema: IPAssignmentSchema,
  DeviceMetroSchema: DeviceMetroSchema,
  PortSchema: PortSchema,
  OperatingSystemSchema: OperatingSystemSchema,
  DeviceActionsInnerSchema: DeviceActionsInnerSchema,
  PlanSchema: PlanSchema,
  ProjectSchema: ProjectSchema,
  DeviceProjectLiteSchema: DeviceProjectLiteSchema,
  EventSchema: EventSchema,
  HrefSchema: HrefSchema,
  DeviceStateSchema: DeviceStateSchema,
  StorageSchema: StorageSchema,
  HardwareReservationSchema: {
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'custom_rate?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('Amount that will be charged for every billing_cycle.'),
    'device?': 'DeviceSchema',
    'facility?': 'FacilitySchema',
    'href?': 'string',
    'id?': 'string.uuid',
    'need_of_service?': [
      'boolean',
      '@',
      'Whether this Device requires assistance from Equinix Metal.',
    ],
    'plan?': 'PlanSchema',
    'project?': 'ProjectSchema',
    'provisionable?': [
      'boolean',
      '@',
      "Whether the reserved server is provisionable or not. Spare devices can't be provisioned unless they are activated first.",
    ],
    'short_id?': ['string', '@', 'Short version of the ID.'],
    'spare?': [
      'boolean',
      '@',
      'Whether the Hardware Reservation is a spare. Spare Hardware Reservations are used when a Hardware Reservations requires service from Equinix Metal',
    ],
    'switch_uuid?': [
      'string',
      '@',
      'Switch short id. This can be used to determine if two devices are connected to the same switch, for example.',
    ],
    'termination_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Expiration date for the reservation.'),
  },
  DeviceSchema: {
    'always_pxe?': 'boolean',
    'billing_cycle?': 'string',
    'bonding_mode?': 'number.integer',
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'created_by?': 'DeviceCreatedBySchema',
    'customdata?': 'unknown',
    'description?': 'string',
    'facility?': 'FacilitySchema',
    'firmware_set_id?': [
      'string.uuid',
      '@',
      'The UUID of the firmware set to associate with the device.',
    ],
    'hardware_reservation?': 'HardwareReservationSchema',
    'hostname?': 'string',
    'href?': 'string',
    'id?': 'string.uuid',
    'image_url?': 'string',
    'ip_addresses?': 'IPAssignmentSchema[]',
    'ipxe_script_url?': 'string',
    'iqn?': 'string',
    'locked?': ['boolean', '@', 'Prevents accidental deletion of this resource when set to true.'],
    'metro?': 'DeviceMetroSchema',
    'network_frozen?': [
      'boolean',
      '@',
      'Whether network mode changes such as converting to/from Layer2 or Layer3 networking, bonding or disbonding network interfaces are permitted for the device.',
    ],
    'network_ports?': [
      'PortSchema[]',
      '@',
      'By default, servers at Equinix Metal are configured in a “bonded” mode using LACP (Link Aggregation Control Protocol). Each 2-NIC server is configured with a single bond (namely bond0) with both interfaces eth0 and eth1 as members of the bond in a default Layer 3 mode. Some device plans may have a different number of ports and bonds available.',
    ],
    'operating_system?': 'OperatingSystemSchema',
    'actions?': ['DeviceActionsInnerSchema[]', '@', 'Actions supported by the device instance.'],
    'plan?': 'PlanSchema',
    'project?': 'ProjectSchema',
    'project_lite?': 'DeviceProjectLiteSchema',
    'provisioning_events?': 'EventSchema[]',
    'provisioning_percentage?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('Only visible while device provisioning'),
    'root_password?': [
      'string',
      '@',
      'Root password is automatically generated when server is provisioned and it is removed after 24 hours',
    ],
    'short_id?': 'string',
    'spot_instance?': ['boolean', '@', 'Whether or not the device is a spot instance.'],
    'spot_price_max?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'The maximum price per hour you are willing to pay to keep this spot\ninstance.  If you are outbid, the termination will be set allowing two\nminutes before shutdown.',
      ),
    'ssh_keys?': 'HrefSchema[]',
    'state?': 'DeviceStateSchema',
    'storage?': 'StorageSchema',
    'switch_uuid?': [
      'string',
      '@',
      'Switch short id. This can be used to determine if two devices are\nconnected to the same switch, for example.',
    ],
    'tags?': 'string[]',
    'termination_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      "When the device will be terminated. If you don't supply timezone info, the timestamp is assumed to be in UTC.\n\nThis is commonly set in advance for\nephemeral spot market instances but this field may also be set with\non-demand and reservation instances to automatically delete the resource\nat a given time. The termination time can also be used to release a\nhardware reservation instance at a given time, keeping the reservation\nopen for other uses.  On a spot market device, the termination time will\nbe set automatically when outbid.",
    ),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'user?': 'string',
    'userdata?': 'string',
    'volumes?': 'HrefSchema[]',
    'sos?': [
      'string',
      '@',
      'Hostname used to connect to the instance via the SOS (Serial over SSH) out-of-band console.',
    ],
  },
}).export().HardwareReservationSchema

export type HardwareReservation = typeof HardwareReservationSchema.infer

export const DeviceCreateInputBillingCycleSchema = type(
  "'hourly' | 'daily' | 'monthly' | 'yearly'",
).describe('The billing cycle of the device.')

export type DeviceCreateInputBillingCycle = typeof DeviceCreateInputBillingCycleSchema.infer

export const IPAddressAddressFamilySchema = type('4 | 6').describe('Address Family for IP Address')

export type IPAddressAddressFamily = typeof IPAddressAddressFamilySchema.infer

export const IPAddressSchema = type({
  'address_family?': IPAddressAddressFamilySchema,
  'cidr?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Cidr Size for the IP Block created. Valid values depends on the operating system being provisioned. (28..32 for IPv4 addresses, 124..127 for IPv6 addresses)',
  ),
  'ip_reservations?': type('string[]').describe(
    'UUIDs of any IP reservations to use when assigning IPs',
  ),
  'public?': type('boolean').describe('Address Type for IP Address'),
})

export type IPAddress = typeof IPAddressSchema.infer

export const SSHKeyInputSchema = type({ 'key?': 'string', 'label?': 'string', 'tags?': 'string[]' })

export type SSHKeyInput = typeof SSHKeyInputSchema.infer

export const DeviceCreateInputSchema = type({
  'always_pxe?': type('boolean').describe(
    'When true, devices with a `custom_ipxe` OS will always boot to iPXE. The\ndefault setting of false ensures that iPXE will be used on only the\nfirst boot.',
  ),
  'billing_cycle?': DeviceCreateInputBillingCycleSchema,
  'customdata?': type('unknown').describe(
    'Customdata is an arbitrary JSON value that can be accessed via the\nmetadata service.',
  ),
  'description?': type('string').describe(
    'Any description of the device or how it will be used. This may be used\nto inform other API consumers with project access.',
  ),
  'features?': type('string[]').describe(
    'The features attribute allows you to optionally specify what features your server should have.\n\nIn the API shorthand syntax, all features listed are `required`:\n\n```\n{ "features": ["tpm"] }\n```\n\nAlternatively, if you do not require a certain feature, but would prefer to be assigned a server with that feature if there are any available, you may specify that feature with a `preferred` value. The request will not fail if we have no servers with that feature in our inventory. The API offers an alternative syntax for mixing preferred and required features:\n\n```\n{ "features": { "tpm": "required", "raid": "preferred" } }\n```\n\nThe request will only fail if there are no available servers matching the required `tpm` criteria.',
  ),
  'hardware_reservation_id?': type('string').describe(
    'The Hardware Reservation UUID to provision. Alternatively, `next-available` can be specified to select from any of the available hardware reservations. An error will be returned if the requested reservation option is not available.\n\nSee [Reserved Hardware](https://metal.equinix.com/developers/docs/deploy/reserved/) for more details.',
  ),
  'hostname?': type('string').describe(
    'The hostname to use within the operating system. The same hostname may be used on multiple devices within a project.',
  ),
  'ip_addresses?': type(IPAddressSchema)
    .array()
    .describe(
      'The `ip_addresses attribute will allow you to specify the addresses you want created with your device.\n\nThe default value configures public IPv4, public IPv6, and private IPv4.\n\nPrivate IPv4 address is required. When specifying `ip_addresses`, one of the array items must enable private IPv4.\n\nSome operating systems require public IPv4 address. In those cases you will receive an error message if public IPv4 is not enabled.\n\nFor example, to only configure your server with a private IPv4 address, you can send `{ "ip_addresses": [{ "address_family": 4, "public": false }] }`.\n\nIt is possible to request a subnet size larger than a `/30` by assigning addresses using the UUID(s) of ip_reservations in your project.\n\nFor example, `{ "ip_addresses": [..., {"address_family": 4, "public": true, "ip_reservations": ["uuid1", "uuid2"]}] }`\n\nTo access a server without public IPs, you can use our Out-of-Band console access (SOS) or proxy through another server in the project with public IPs enabled.',
    ),
  'ipxe_script_url?': type('string').describe(
    'When set, the device will chainload an iPXE Script at boot fetched from the supplied URL.\n\nSee [Custom iPXE](https://metal.equinix.com/developers/docs/operating-systems/custom-ipxe/) for more details.',
  ),
  'locked?': type('boolean').describe(
    'Whether the device should be locked, preventing accidental deletion.',
  ),
  'network_frozen?': type('boolean').describe(
    'If true, this instance can not be converted to a different network type.',
  ),
  'no_ssh_keys?': type('boolean').describe(
    'Overrides default behaviour of attaching all of the organization members ssh keys and project ssh keys to device if no specific keys specified',
  ),
  operating_system: type('string').describe(
    'The slug of the operating system to provision. Check the Equinix Metal operating system documentation for rules that may be imposed per operating system, including restrictions on IP address options and device plans.',
  ),
  plan: type('string').describe('The slug of the device plan to provision.'),
  'private_ipv4_subnet_size?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Deprecated. Use ip_addresses. Subnet range for addresses allocated to this device.'),
  'project_ssh_keys?': type('string.uuid[]').describe(
    "A list of UUIDs identifying the device parent project\nthat should be authorized to access this device (typically\nvia /root/.ssh/authorized_keys). These keys will also appear in the device metadata.\n\nIf no SSH keys are specified (`user_ssh_keys`, `project_ssh_keys`, and `ssh_keys` are all empty lists or omitted),\nall parent project keys, parent project members keys and organization members keys will be included. This behaviour can\nbe changed with 'no_ssh_keys' option to omit any SSH key being added.\n",
  ),
  'public_ipv4_subnet_size?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Deprecated. Use ip_addresses. Subnet range for addresses allocated to this device. Your project must have addresses available for a non-default request.',
  ),
  'spot_instance?': type('boolean').describe(
    'Create a spot instance. Spot instances are created with a maximum bid price. If the bid price is not met, the spot instance will be terminated as indicated by the `termination_time` field.',
  ),
  'spot_price_max?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The maximum amount to bid for a spot instance.'),
  'ssh_keys?': type(SSHKeyInputSchema)
    .array()
    .describe(
      'A list of new or existing project ssh_keys\nthat should be authorized to access this device (typically\nvia /root/.ssh/authorized_keys). These keys will also\nappear in the device metadata.\n\nThese keys are added in addition to any keys defined by\n  `project_ssh_keys` and `user_ssh_keys`.\n',
    ),
  'storage?': StorageSchema,
  'tags?': 'string[]',
  'termination_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "When the device will be terminated. If you don't supply timezone info, the timestamp is assumed to be in UTC.\n\nThis is commonly set in advance for\nephemeral spot market instances but this field may also be set with\non-demand and reservation instances to automatically delete the resource\nat a given time. The termination time can also be used to release a\nhardware reservation instance at a given time, keeping the reservation\nopen for other uses.  On a spot market device, the termination time will\nbe set automatically when outbid.\n",
  ),
  'user_ssh_keys?': type('string.uuid[]').describe(
    "A list of UUIDs identifying the users\nthat should be authorized to access this device (typically\nvia /root/.ssh/authorized_keys).  These keys will also\nappear in the device metadata.\n\nThe users must be members of the project or organization.\n\nIf no SSH keys are specified (`user_ssh_keys`, `project_ssh_keys`, and `ssh_keys` are all empty lists or omitted),\nall parent project keys, parent project members keys and organization members keys will be included. This behaviour can\nbe changed with 'no_ssh_keys' option to omit any SSH key being added.\n",
  ),
  'userdata?': type('string').describe(
    'The userdata presented in the metadata service for this device.  Userdata is fetched and interpreted by the operating system installed on the device. Acceptable formats are determined by the operating system, with the exception of a special iPXE enabling syntax which is handled before the operating system starts.\n\nSee [Server User Data](https://metal.equinix.com/developers/docs/servers/user-data/) and [Provisioning with Custom iPXE](https://metal.equinix.com/developers/docs/operating-systems/custom-ipxe/#provisioning-with-custom-ipxe) for more details.',
  ),
})

export type DeviceCreateInput = typeof DeviceCreateInputSchema.infer

export const DeviceHealthRollupHealthRollupSchema = type("'ok' | 'warning' | 'critical'").describe(
  'Health Status',
)

export type DeviceHealthRollupHealthRollup = typeof DeviceHealthRollupHealthRollupSchema.infer

export const DeviceHealthRollupSchema = type({
  'health_rollup?': DeviceHealthRollupHealthRollupSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update of health status.'),
}).describe('Represents a Device Health Status')

export type DeviceHealthRollup = typeof DeviceHealthRollupSchema.infer

export const FacilityInputSchema = type({
  facility: type('string[]').describe(
    'The datacenter where the device should be created.\n\nEither metro or facility must be provided.\n\nThe API will accept either a single facility `{ "facility": "f1" }`, or it can be instructed to create the device in the best available datacenter `{ "facility": "any" }`.\n\nAdditionally it is possible to set a prioritized location selection. For example `{ "facility": ["f3", "f2", "any"] }` can be used to prioritize `f3` and then `f2` before accepting `any` facility. If none of the facilities provided have availability for the requested device the request will fail.',
  ),
})

export type FacilityInput = typeof FacilityInputSchema.infer

export const DeviceCreateInFacilityInputSchema =
  type(FacilityInputSchema).and(DeviceCreateInputSchema)

export type DeviceCreateInFacilityInput = typeof DeviceCreateInFacilityInputSchema.infer

export const MetroInputSchema = type({
  metro: type('string').describe(
    'Metro code or ID of where the instance should be provisioned in.\nEither metro or facility must be provided.',
  ),
})

export type MetroInput = typeof MetroInputSchema.infer

export const DeviceCreateInMetroInputSchema = type(MetroInputSchema).and(DeviceCreateInputSchema)

export type DeviceCreateInMetroInput = typeof DeviceCreateInMetroInputSchema.infer

export const DeviceListSchema = type({
  'devices?': type(DeviceSchema).array(),
  'meta?': MetaSchema,
})

export type DeviceList = typeof DeviceListSchema.infer

export const DeviceUpdateInputSchema = type({
  'always_pxe?': 'boolean',
  'billing_cycle?': 'string',
  'customdata?': 'unknown',
  'description?': 'string',
  'hostname?': 'string',
  'firmware_set_id?': 'string',
  'ipxe_script_url?': 'string',
  'locked?': type('boolean').describe(
    'Whether the device should be locked, preventing accidental deletion.',
  ),
  'network_frozen?': type('boolean').describe(
    'If true, this instance can not be converted to a different network type.',
  ),
  'spot_instance?': type('boolean').describe(
    'Can be set to false to convert a spot-market instance to on-demand.',
  ),
  'tags?': 'string[]',
  'userdata?': 'string',
})

export type DeviceUpdateInput = typeof DeviceUpdateInputSchema.infer

export const DeviceUsageSchema = type({
  'quantity?': 'string',
  'total?': 'string',
  'unit?': 'string',
})

export type DeviceUsage = typeof DeviceUsageSchema.infer

export const DeviceUsageListSchema = type({ 'usages?': type(DeviceUsageSchema).array() })

export type DeviceUsageList = typeof DeviceUsageListSchema.infer

export const EmailSchema = type({
  'address?': 'string',
  'default?': 'boolean',
  'href?': 'string',
  'id?': 'string.uuid',
  'verified?': 'boolean',
})

export type Email = typeof EmailSchema.infer

export const EmailInputSchema = type({ address: 'string', 'default?': 'boolean' })

export type EmailInput = typeof EmailInputSchema.infer

export const EntitlementSchema = type({
  'description?': 'string',
  'feature_access?': type({}),
  'href?': 'string',
  id: 'string.uuid',
  'instance_quota?': type({}),
  'ip_quota?': type({}),
  'name?': 'string',
  'project_quota?': 'number.integer',
  slug: 'string',
  'volume_limits?': type({}),
  'volume_quota?': type({}),
  weight: 'number.integer',
})

export type Entitlement = typeof EntitlementSchema.infer

export const ErrorSchema = type({
  'error?': type('string').describe('A description of the error that caused the request to fail.'),
  'errors?': type(
    type('string').describe('An error message that contributed to the request failing.'),
  )
    .array()
    .describe('A list of errors that contributed to the request failing.'),
}).describe(
  'Error responses are included with 4xx and 5xx HTTP responses from the API service. Either "error" or "errors" will be set.',
)

export type Error = typeof ErrorSchema.infer

export const EventListSchema = type({ 'events?': type(EventSchema).array(), 'meta?': MetaSchema })

export type EventList = typeof EventListSchema.infer

export const FabricServiceTokenRoleSchema = type("'primary' | 'secondary'").describe(
  'Either primary or secondary, depending on which interconnection the service token is associated to.',
)

export type FabricServiceTokenRole = typeof FabricServiceTokenRoleSchema.infer

export const FabricServiceTokenServiceTokenTypeSchema = type("'a_side' | 'z_side'").describe(
  "Either 'a_side' or 'z_side', depending on which type of Fabric VC was requested.",
)

export type FabricServiceTokenServiceTokenType =
  typeof FabricServiceTokenServiceTokenTypeSchema.infer

export const FabricServiceTokenStateSchema = type("'inactive' | 'active' | 'expired'").describe(
  "The state of the service token that corresponds with the service\ntoken state on Fabric. An 'inactive' state refers to a token that has not been\nredeemed yet on the Fabric side, an 'active' state refers to a token that has\nalready been redeemed, and an 'expired' state refers to a token that has reached\nits expiry time.",
)

export type FabricServiceTokenState = typeof FabricServiceTokenStateSchema.infer

export const FabricServiceTokenSchema = type({
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The expiration date and time of the Fabric service token. Once a service token is expired, it is no longer redeemable.',
  ),
  'id?': type('string.uuid').describe(
    'The UUID that can be used on the Fabric Portal to redeem either an A-Side or Z-Side Service Token.\nFor Fabric VCs (Metal Billed), this UUID will represent an A-Side Service Token, which will allow interconnections\nto be made from Equinix Metal to other Service Providers on Fabric. For Fabric VCs (Fabric Billed), this UUID will\nrepresent a Z-Side Service Token, which will allow interconnections to be made to connect an owned Fabric Port or \nVirtual Device to Equinix Metal.',
  ),
  'max_allowed_speed?': type('number.integer').describe(
    "The maximum speed that can be selected on the Fabric Portal when configuring a interconnection with either \nan A-Side or Z-Side Service Token. For Fabric VCs (Metal Billed), this is what the billing is based off of, and can be one\nof the following options, '50mbps', '200mbps', '500mbps', '1gbps', '2gbps', '5gbps' or '10gbps'. For Fabric VCs\n(Fabric Billed), this will default to 10Gbps.",
  ),
  'role?': FabricServiceTokenRoleSchema,
  'service_token_type?': FabricServiceTokenServiceTokenTypeSchema,
  'state?': FabricServiceTokenStateSchema,
})

export type FabricServiceToken = typeof FabricServiceTokenSchema.infer

export const FacilityListSchema = type({ 'facilities?': type(FacilitySchema).array() })

export type FacilityList = typeof FacilityListSchema.infer

export const FirmwareSetSchema = type({
  uuid: type('string.uuid').describe('Firmware Set UUID'),
  name: type('string').describe('Firmware Set Name'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime when the block was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime when the block was updated.'),
  'attributes?': type(AttributeSchema).array().describe('Represents a list of attributes'),
  'component_firmware?': type(ComponentSchema).array().describe('List of components versions'),
}).describe('Represents a Firmware Set')

export type FirmwareSet = typeof FirmwareSetSchema.infer

export const FirmwareSetListSchema = type(FirmwareSetSchema)
  .array()
  .describe('Represents a list of FirmwareSets')

export type FirmwareSetList = typeof FirmwareSetListSchema.infer

export const FirmwareSetListResponseSchema = type({
  'page_size?': type('number.integer').describe('Max number of items returned in a page'),
  'page?': type('number.integer').describe('Page returned'),
  'page_count?': type('number.integer').describe('Items returned in current page'),
  'total_pages?': type('number.integer').describe('Total count of pages'),
  'total_record_count?': type('number.integer').describe('Total count of items'),
  'records?': type(FirmwareSetSchema).array().describe('Represents a list of FirmwareSets'),
}).describe('Represents collection of Firmware Sets')

export type FirmwareSetListResponse = typeof FirmwareSetListResponseSchema.infer

export const FirmwareSetResponseSchema = type({ 'record?': FirmwareSetSchema }).describe(
  'Represents single Firmware set response',
)

export type FirmwareSetResponse = typeof FirmwareSetResponseSchema.infer

export const GlobalBgpRangeListSchema = type({
  'global_bgp_ranges?': type(GlobalBgpRangeSchema).array(),
})

export type GlobalBgpRangeList = typeof GlobalBgpRangeListSchema.infer

export const HardwareReservationListSchema = type({
  'hardware_reservations?': type(HardwareReservationSchema).array(),
  'meta?': MetaSchema,
})

export type HardwareReservationList = typeof HardwareReservationListSchema.infer

export const IPAssignmentInputSchema = type({ address: 'string', 'customdata?': type({}) })

export type IPAssignmentInput = typeof IPAssignmentInputSchema.infer

export const IPAssignmentListSchema = type({ 'ip_addresses?': type(IPAssignmentSchema).array() })

export type IPAssignmentList = typeof IPAssignmentListSchema.infer

export const IPAvailabilitiesListSchema = type({ 'available?': 'string[]' })

export type IPAvailabilitiesList = typeof IPAvailabilitiesListSchema.infer

export const IPReservationFacilitySchema = type(FacilitySchema).and(
  type({}).describe(
    'The facility the IP reservation is in. If the facility the IP reservation was requested in is in a metro, a metro value will also be set, and the subsequent IP reservation can be used on a metro level. Can be null if requesting an IP reservation in a metro.',
  ),
)

export type IPReservationFacility = typeof IPReservationFacilitySchema.infer

export const IPReservationMetroSchema = type(MetroSchema).and(
  type({}).describe(
    'The metro the IP reservation is in. As long as the IP reservation has a metro, it can be used on a metro level. Can be null if requesting an IP reservation in a facility that is not in a metro.',
  ),
)

export type IPReservationMetro = typeof IPReservationMetroSchema.infer

export const IPReservationTypeSchema = type(
  "'global_ipv4' | 'public_ipv4' | 'private_ipv4' | 'public_ipv6'",
)

export type IPReservationType = typeof IPReservationTypeSchema.infer

export const IPReservationSchema = type({
  'addon?': 'boolean',
  'address?': 'string',
  'address_family?': 'number.integer',
  'assignments?': type(IPAssignmentSchema).array(),
  'available?': 'string',
  'bill?': 'boolean',
  'cidr?': 'number.integer',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'customdata?': type({}),
  'enabled?': 'boolean',
  'details?': 'string',
  'facility?': IPReservationFacilitySchema,
  'gateway?': 'string',
  'global_ip?': 'boolean',
  'href?': 'string',
  'id?': 'string.uuid',
  'manageable?': 'boolean',
  'management?': 'boolean',
  'metal_gateway?': MetalGatewayLiteSchema,
  'metro?': IPReservationMetroSchema,
  'netmask?': 'string',
  'network?': 'string',
  'project?': ProjectSchema,
  'project_lite?': HrefSchema,
  'requested_by?': HrefSchema,
  'public?': 'boolean',
  'state?': 'string',
  'tags?': 'string[]',
  type: IPReservationTypeSchema,
  '+': 'reject',
})

export type IPReservation = typeof IPReservationSchema.infer

export const IPReservationListIpAddressesInnerSchema =
  type(IPReservationSchema).or(VrfIpReservationSchema)

export type IPReservationListIpAddressesInner = typeof IPReservationListIpAddressesInnerSchema.infer

export const IPReservationListSchema = type({
  'ip_addresses?': type(IPReservationListIpAddressesInnerSchema).array(),
  'meta?': MetaSchema,
})

export type IPReservationList = typeof IPReservationListSchema.infer

export const IPReservationRequestInputSchema = type({
  'comments?': 'string',
  'customdata?': type({}),
  'details?': 'string',
  'facility?': 'string',
  'fail_on_approval_required?': 'boolean',
  'metro?': type('string').describe(
    'The code of the metro you are requesting the IP reservation in.',
  ),
  quantity: 'number.integer',
  'tags?': 'string[]',
  type: 'string',
})

export type IPReservationRequestInput = typeof IPReservationRequestInputSchema.infer

export const InstancesBatchCreateInputBatchesInnerSchema = type(
  type({
    'hostnames?': 'string[]',
    'quantity?': type('number.integer').describe(
      'The number of devices to create in this batch. The hostname may contain an `{{index}}` placeholder, which will be replaced with the index of the device in the batch. For example, if the hostname is `device-{{index}}`, the first device in the batch will have the hostname `device-01`, the second device will have the hostname `device-02`, and so on.',
    ),
  }),
).and(type(DeviceCreateInMetroInputSchema).or(DeviceCreateInFacilityInputSchema))

export type InstancesBatchCreateInputBatchesInner =
  typeof InstancesBatchCreateInputBatchesInnerSchema.infer

export const InstancesBatchCreateInputSchema = type({
  'batches?': type(InstancesBatchCreateInputBatchesInnerSchema).array(),
})

export type InstancesBatchCreateInput = typeof InstancesBatchCreateInputSchema.infer

export const InterconnectionModeSchema = type("'standard' | 'tunnel'").describe(
  "The mode of the interconnection (only relevant to Dedicated Ports). Shared connections won't have this field. Can be either 'standard' or 'tunnel'.\n  The default mode of an interconnection on a Dedicated Port is 'standard'. The mode can only be changed when there are no associated virtual circuits on the interconnection.\n  In tunnel mode, an 802.1q tunnel is added to a port to send/receive double tagged packets from server instances.",
)

export type InterconnectionMode = typeof InterconnectionModeSchema.infer

export const InterconnectionPortRoleSchema = type("'primary' | 'secondary'").describe(
  "Either 'primary' or 'secondary'.",
)

export type InterconnectionPortRole = typeof InterconnectionPortRoleSchema.infer

export const InterconnectionPortStatusSchema = type(
  "'requested' | 'active' | 'deleting' | 'expired' | 'delete_failed'",
).describe(
  "For both Fabric VCs and Dedicated Ports, this will be 'requested' on creation and 'deleting' on deletion. Once the Fabric VC has found its corresponding Fabric connection, this will turn to 'active'. For Dedicated Ports, once the dedicated port is associated, this will also turn to 'active'. For Fabric VCs, this can turn into an 'expired' state if the service token associated is expired.",
)

export type InterconnectionPortStatus = typeof InterconnectionPortStatusSchema.infer

export const VlanVirtualCircuitStatusSchema = type(
  "'pending' | 'waiting_on_customer_vlan' | 'activating' | 'changing_vlan' | 'deactivating' | 'deleting' | 'active' | 'expired' | 'activation_failed' | 'changing_vlan_failed' | 'deactivation_failed' | 'delete_failed'",
).describe(
  "The status of a Virtual Circuit is always 'pending' on creation. The status can turn to 'Waiting on Customer VLAN' if a Metro VLAN was not set yet on the Virtual Circuit and is the last step needed for full activation. For Dedicated interconnections, as long as the Dedicated Port has been associated to the Virtual Circuit and a NNI VNID has been set, it will turn to 'waiting_on_customer_vlan'. For Fabric VCs, it will only change to 'waiting_on_customer_vlan' once the corresponding Fabric connection has been found on the Fabric side. If the Fabric service token associated with the Virtual Circuit hasn't been redeemed on Fabric within the expiry time, it will change to an `expired` status. Once a Metro VLAN is set on the Virtual Circuit (which for Fabric VCs, can be set on creation of a Fabric VC) and the necessary set up is done, it will turn into 'Activating' status as it tries to activate the Virtual Circuit. Once the Virtual Circuit fully activates and is configured on the switch, it will turn to staus 'active'. For Fabric VCs (Metal Billed), we will start billing the moment the status of the Virtual Circuit turns to 'active'. If there are any changes to the VLAN after the Virtual Circuit is in an 'active' status, the status will show 'changing_vlan' if a new VLAN has been provided, or 'deactivating' if we are removing the VLAN. When a deletion request is issued for the Virtual Circuit, it will move to a 'deleting' status, and we will immediately unconfigure the switch for the Virtual Circuit and issue a deletion on any associated Fabric connections. Any associated Metro VLANs on the virtual circuit will also be unassociated after the switch has been successfully unconfigured. If there are any associated Fabric connections, we will only fully delete the Virtual Circuit once we have checked that the Fabric connection was fully deprovisioned on Fabric.",
)

export type VlanVirtualCircuitStatus = typeof VlanVirtualCircuitStatusSchema.infer

export const VlanVirtualCircuitTypeSchema = type("'vlan'")

export type VlanVirtualCircuitType = typeof VlanVirtualCircuitTypeSchema.infer

export const VlanVirtualCircuitSchema = type({
  'bill?': type('boolean').describe(
    'True if the Virtual Circuit is being billed. Currently, only Virtual Circuits of Fabric VCs (Metal Billed) will be billed. Usage will start the first time the Virtual Circuit becomes active, and will not stop until it is deleted from Metal.',
  ),
  'description?': 'string',
  'id?': 'string.uuid',
  'name?': 'string',
  'nni_vlan?': 'number.integer',
  'port?': HrefSchema,
  'project?': HrefSchema,
  'speed?': type('number.integer').describe(
    'For Virtual Circuits on shared and dedicated connections, this speed should match the one set on their Interconnection Ports. For Virtual Circuits on Fabric VCs (both Metal and Fabric Billed) that have found their corresponding Fabric connection, this is the actual speed of the interconnection that was configured when setting up the interconnection on the Fabric Portal. Details on Fabric VCs are included in the specification as a developer preview and is generally unavailable. Please contact our Support team for more details.',
  ),
  'status?': VlanVirtualCircuitStatusSchema,
  'tags?': 'string[]',
  'type?': VlanVirtualCircuitTypeSchema,
  'virtual_network?': HrefSchema,
  'vnid?': 'number.integer',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type VlanVirtualCircuit = typeof VlanVirtualCircuitSchema.infer

export const VirtualCircuitSchema = type(VlanVirtualCircuitSchema).or(VrfVirtualCircuitSchema)

export type VirtualCircuit = typeof VirtualCircuitSchema.infer

export const InterconnectionPortSchema = type({
  'id?': 'string.uuid',
  'organization?': HrefSchema,
  'role?': InterconnectionPortRoleSchema,
  'status?': InterconnectionPortStatusSchema,
  'switch_id?': type('string').describe("A switch 'short ID'"),
  'virtual_circuits?': type(VirtualCircuitSchema).array(),
  'name?': 'string',
  'speed?': 'number.integer',
  'link_status?': 'string',
  'href?': 'string',
})

export type InterconnectionPort = typeof InterconnectionPortSchema.infer

export const InterconnectionRedundancySchema = type("'primary' | 'redundant'").describe(
  "Either 'primary', meaning a single interconnection, or 'redundant', meaning a redundant interconnection.",
)

export type InterconnectionRedundancy = typeof InterconnectionRedundancySchema.infer

export const InterconnectionTypeSchema = type("'shared' | 'dedicated'").describe(
  "The 'shared' type of interconnection refers to shared connections, or later also known as Fabric Virtual Connections (or Fabric VCs). The 'dedicated' type of interconnection refers to interconnections created with Dedicated Ports.",
)

export type InterconnectionType = typeof InterconnectionTypeSchema.infer

export const InterconnectionSchema = type({
  'contact_email?': 'string',
  'description?': 'string',
  'facility?': HrefSchema,
  'id?': 'string.uuid',
  'metro?': MetroSchema.describe(
    'The location of where the shared or Dedicated Port is located. For interconnections with Dedicated Ports,\n  this will be the location of the Dedicated Ports. For Fabric VCs (Metal Billed), this is where interconnection will be originating from, as we pre-authorize the use of one of our shared ports\n  as the origin of the interconnection using A-Side service tokens. We only allow local connections for Fabric VCs (Metal Billed), so the destination location must be the same as the origin. For Fabric VCs (Fabric Billed), \n  this will be the destination of the interconnection. We allow remote connections for Fabric VCs (Fabric Billed), so the origin of the interconnection can be a different metro set here.',
  ),
  'mode?': InterconnectionModeSchema,
  'name?': 'string',
  'organization?': HrefSchema,
  'ports?': type(InterconnectionPortSchema)
    .array()
    .describe(
      'For Fabric VCs, these represent Virtual Port(s) created for the interconnection. For dedicated interconnections, these represent the Dedicated Port(s).',
    ),
  'redundancy?': InterconnectionRedundancySchema,
  'service_tokens?': type(FabricServiceTokenSchema)
    .array()
    .describe(
      'For Fabric VCs (Metal Billed), this will show details of the A-Side service tokens issued for the interconnection. For Fabric VCs (Fabric Billed), this will show the details of the Z-Side service tokens issued for the interconnection. Dedicated interconnections will not have any service tokens issued. There will be one per interconnection, so for redundant interconnections, there should be two service tokens issued.',
    ),
  'speed?': type('number.integer').describe(
    "For interconnections on Dedicated Ports and shared connections, this represents the interconnection's speed in bps. For Fabric VCs, this field refers to the maximum speed of the interconnection in bps. This value will default to 10Gbps for Fabric VCs (Fabric Billed).",
  ),
  'status?': 'string',
  'tags?': 'string[]',
  'token?': type('string.uuid').describe(
    'This token is used for shared interconnections to be used as the Fabric Token. This field is entirely deprecated.',
  ),
  'type?': InterconnectionTypeSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'requested_by?': HrefSchema,
})

export type Interconnection = typeof InterconnectionSchema.infer

export const InterconnectionListSchema = type({
  'interconnections?': type(InterconnectionSchema).array(),
  'meta?': MetaSchema,
})

export type InterconnectionList = typeof InterconnectionListSchema.infer

export const InterconnectionPortListSchema = type({
  'ports?': type(InterconnectionPortSchema).array(),
})

export type InterconnectionPortList = typeof InterconnectionPortListSchema.infer

export const InterconnectionUpdateInputSchema = type({
  'contact_email?': 'string',
  'description?': 'string',
  'mode?': InterconnectionModeSchema,
  'name?': 'string',
  'redundancy?': type('string').describe(
    "Updating from 'redundant' to 'primary' will remove a secondary port, while updating from 'primary' to 'redundant' will add one.",
  ),
  'tags?': 'string[]',
})

export type InterconnectionUpdateInput = typeof InterconnectionUpdateInputSchema.infer

export const InvitationRolesInnerSchema = type(
  "'admin' | 'billing' | 'collaborator' | 'limited_collaborator'",
)

export type InvitationRolesInner = typeof InvitationRolesInnerSchema.infer

export const InvitationSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'href?': 'string',
  'id?': 'string.uuid',
  'invitation?': HrefSchema,
  'invited_by?': HrefSchema,
  'invitee?': 'string.email',
  'nonce?': 'string',
  'organization?': HrefSchema,
  'projects?': type(HrefSchema).array(),
  'roles?': type(InvitationRolesInnerSchema).array(),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Invitation = typeof InvitationSchema.infer

export const InvitationInputSchema = type({
  invitee: 'string.email',
  'message?': 'string',
  'organization_id?': 'string.uuid',
  'projects_ids?': 'string.uuid[]',
  'roles?': type(InvitationRolesInnerSchema).array(),
})

export type InvitationInput = typeof InvitationInputSchema.infer

export const MembershipSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'href?': 'string',
  'id?': 'string.uuid',
  'project?': HrefSchema,
  'roles?': 'string[]',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': HrefSchema,
})

export type Membership = typeof MembershipSchema.infer

export const InvitationListSchema = type({ 'invitations?': type(MembershipSchema).array() })

export type InvitationList = typeof InvitationListSchema.infer

export const LineItemSchema = type({
  'amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'currency?': 'string',
  'description?': 'string',
  'details?': 'string',
  'plan?': PlanSchema,
  'unit?': 'string',
  'unit_price?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type LineItem = typeof LineItemSchema.infer

export const ProjectIdNameSchema = type({ 'id?': 'string.uuid', 'name?': 'string' })

export type ProjectIdName = typeof ProjectIdNameSchema.infer

export const InvoiceSchema = type({
  'amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'balance?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'created_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'credit_amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'credits_applied?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'currency?': 'string',
  'due_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'id?': 'string.uuid',
  'items?': type(LineItemSchema).array(),
  'number?': 'string',
  'project?': ProjectIdNameSchema,
  'reference_number?': 'string',
  'status?': 'string',
  'target_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type Invoice = typeof InvoiceSchema.infer

export const InvoiceListSchema = type({ 'invoices?': type(InvoiceSchema).array() })

export type InvoiceList = typeof InvoiceListSchema.infer

export const LicenseSchema = type({
  'description?': 'string',
  'id?': 'string.uuid',
  'license_key?': 'string',
  'licensee_product?': HrefSchema,
  'project?': HrefSchema,
  'size?': 'number',
})

export type License = typeof LicenseSchema.infer

export const LicenseCreateInputSchema = type({
  'description?': 'string',
  'licensee_product_id?': 'string',
  'size?': 'number',
})

export type LicenseCreateInput = typeof LicenseCreateInputSchema.infer

export const LicenseListSchema = type({ 'licenses?': type(LicenseSchema).array() })

export type LicenseList = typeof LicenseListSchema.infer

export const LicenseUpdateInputSchema = type({ 'description?': 'string', 'size?': 'number' })

export type LicenseUpdateInput = typeof LicenseUpdateInputSchema.infer

export const MembershipInputSchema = type({ 'role?': 'string[]' })

export type MembershipInput = typeof MembershipInputSchema.infer

export const MembershipListSchema = type({ 'memberships?': type(MembershipSchema).array() })

export type MembershipList = typeof MembershipListSchema.infer

export const MetadataNetworkNetworkBondingSchema = type({
  'link_aggregation?': 'string',
  'mac?': 'string',
  'mode?': 'number.integer',
})

export type MetadataNetworkNetworkBonding = typeof MetadataNetworkNetworkBondingSchema.infer

export const MetadataNetworkNetworkSchema = type({
  'bonding?': MetadataNetworkNetworkBondingSchema,
})

export type MetadataNetworkNetwork = typeof MetadataNetworkNetworkSchema.infer

export const MetadataNetworkSchema = type({
  'addresses?': 'string[]',
  'interfaces?': type(type({})).array(),
  'network?': MetadataNetworkNetworkSchema,
})

export type MetadataNetwork = typeof MetadataNetworkSchema.infer

export const MetadataSchema = type({
  'class?': 'string',
  'customdata?': 'unknown',
  'facility?': type('string').describe('The facility code of the instance'),
  'hostname?': 'string',
  'id?': 'string.uuid',
  'iqn?': 'string',
  'metro?': type('string').describe('The metro code of the instance'),
  'network?': MetadataNetworkSchema,
  'operating_system?': type({}),
  'plan?': type('string').describe('The plan slug of the instance'),
  'private_subnets?': type('string[]').describe('An array of the private subnets'),
  'reserved?': 'boolean',
  'specs?': type({}).describe('The specs of the plan version of the instance'),
  'ssh_keys?': 'string[]',
  'switch_short_id?': 'string',
  'state?': DeviceStateSchema,
  'tags?': 'string[]',
  'volumes?': 'string[]',
})

export type Metadata = typeof MetadataSchema.infer

export const MetalGatewaySchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': HrefSchema,
  'href?': 'string',
  'id?': 'string.uuid',
  'ip_reservation?': IPReservationSchema,
  'project?': ProjectSchema,
  'state?': MetalGatewayStateSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'virtual_network?': VirtualNetworkSchema,
})

export type MetalGateway = typeof MetalGatewaySchema.infer

export const MetalGatewayCreateInputSchema = type({
  'ip_reservation_id?': type('string.uuid').describe(
    'The UUID of an IP reservation that belongs to the same project as where the metal gateway will be created in. This field is required unless the private IPv4 subnet size is specified.',
  ),
  'private_ipv4_subnet_size?': type('number.integer').describe(
    'The subnet size (8, 16, 32, 64, or 128) of the private IPv4 reservation that will be created for the metal gateway. This field is required unless a project IP reservation was specified.\n          Please keep in mind that the number of private metal gateway ranges are limited per project. If you would like to increase the limit per project, please contact support for assistance.',
  ),
  virtual_network_id: type('string.uuid').describe(
    'The UUID of a metro virtual network that belongs to the same project as where the metal gateway will be created in.',
  ),
})

export type MetalGatewayCreateInput = typeof MetalGatewayCreateInputSchema.infer

export const MetalGatewayElasticIpCreateInputSchema = type({
  address: type('string').describe(
    "An IP address (or IP Address range) contained within one of the project's IP Reservations",
  ),
  next_hop: type('string.ip.v4').describe(
    "An IP address contained within the Metal Gateways' IP Reservation range.",
  ),
  'customdata?': type('unknown').describe('Optional User-defined JSON object value.'),
  'tags?': type('string[]').describe(
    'Optional list of User-defined tags. Can be used by users to provide additional details or context regarding the purpose or usage of this resource.',
  ),
})

export type MetalGatewayElasticIpCreateInput = typeof MetalGatewayElasticIpCreateInputSchema.infer

export const MetalGatewayListMetalGatewaysInnerSchema =
  type(MetalGatewaySchema).or(VrfMetalGatewaySchema)

export type MetalGatewayListMetalGatewaysInner =
  typeof MetalGatewayListMetalGatewaysInnerSchema.infer

export const MetalGatewayListSchema = type({
  'metal_gateways?': type(MetalGatewayListMetalGatewaysInnerSchema).array(),
  'meta?': MetaSchema,
})

export type MetalGatewayList = typeof MetalGatewayListSchema.infer

export const MetroListSchema = type({ 'metros?': type(MetroSchema).array() })

export type MetroList = typeof MetroListSchema.infer

export const NewPasswordSchema = type({ 'new_password?': 'string' })

export type NewPassword = typeof NewPasswordSchema.infer

export const OperatingSystemListSchema = type({
  'operating_systems?': type(OperatingSystemSchema).array(),
})

export type OperatingSystemList = typeof OperatingSystemListSchema.infer

export const OrganizationInputSchema = type({
  'address?': AddressSchema,
  'billing_address?': AddressSchema,
  'customdata?': type({}),
  'description?': 'string',
  'enforce_2fa_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
  ),
  'logo?': type('string').describe(
    'The logo for the organization; must be base64-encoded image data',
  ),
  'name?': 'string',
  'twitter?': 'string',
  'website?': 'string',
})

export type OrganizationInput = typeof OrganizationInputSchema.infer

export const OrganizationListSchema = type({
  'meta?': MetaSchema,
  'organizations?': type(OrganizationSchema).array(),
})

export type OrganizationList = typeof OrganizationListSchema.infer

export const PaymentMethodBillingAddressSchema = type({
  'country_code_alpha2?': 'string',
  'postal_code?': 'string',
  'street_address?': 'string',
})

export type PaymentMethodBillingAddress = typeof PaymentMethodBillingAddressSchema.infer

export const PaymentMethodSchema = type({
  'billing_address?': PaymentMethodBillingAddressSchema,
  'card_type?': 'string',
  'cardholder_name?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by_user?': HrefSchema,
  'default?': 'boolean',
  'email?': 'string',
  'expiration_month?': 'string',
  'expiration_year?': 'string',
  'id?': 'string.uuid',
  'name?': 'string',
  'organization?': HrefSchema,
  'projects?': type(HrefSchema).array(),
  'type?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const PaymentMethodCreateInputSchema = type({
  'default?': 'boolean',
  name: 'string',
  nonce: 'string',
})

export type PaymentMethodCreateInput = typeof PaymentMethodCreateInputSchema.infer

export const PaymentMethodListSchema = type({
  'payment_methods?': type(PaymentMethodSchema).array(),
})

export type PaymentMethodList = typeof PaymentMethodListSchema.infer

export const PaymentMethodUpdateInputSchema = type({
  'billing_address?': type({}),
  'cardholder_name?': 'string',
  'default?': 'boolean',
  'expiration_month?': 'string',
  'expiration_year?': 'number.integer',
  'name?': 'string',
})

export type PaymentMethodUpdateInput = typeof PaymentMethodUpdateInputSchema.infer

export const PlanListSchema = type({ 'plans?': type(PlanSchema).array() })

export type PlanList = typeof PlanListSchema.infer

export const PortAssignInputSchema = type({
  'vnid?': type('string').describe(
    'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
  ),
})

export type PortAssignInput = typeof PortAssignInputSchema.infer

export const PortConvertLayer3InputRequestIpsInnerSchema = type({
  'address_family?': 'number.integer',
  'public?': 'boolean',
})

export type PortConvertLayer3InputRequestIpsInner =
  typeof PortConvertLayer3InputRequestIpsInnerSchema.infer

export const PortConvertLayer3InputSchema = type({
  'request_ips?': type(PortConvertLayer3InputRequestIpsInnerSchema).array(),
})

export type PortConvertLayer3Input = typeof PortConvertLayer3InputSchema.infer

export const PortVlanAssignmentStateSchema = type("'assigned' | 'unassigning'")

export type PortVlanAssignmentState = typeof PortVlanAssignmentStateSchema.infer

export const PortVlanAssignmentSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string.uuid',
  'native?': 'boolean',
  'port?': HrefSchema,
  'state?': PortVlanAssignmentStateSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'virtual_network?': HrefSchema,
  'vlan?': 'number.integer',
})

export type PortVlanAssignment = typeof PortVlanAssignmentSchema.infer

export const PortVlanAssignmentBatchStateSchema = type(
  "'queued' | 'in_progress' | 'completed' | 'failed'",
)

export type PortVlanAssignmentBatchState = typeof PortVlanAssignmentBatchStateSchema.infer

export const PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema = type(
  "'assigned' | 'unassigned'",
)

export type PortVlanAssignmentBatchVlanAssignmentsInnerState =
  typeof PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema.infer

export const PortVlanAssignmentBatchVlanAssignmentsInnerSchema = type({
  'id?': 'string.uuid',
  'native?': 'boolean',
  'state?': PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema,
  'vlan?': 'number.integer',
})

export type PortVlanAssignmentBatchVlanAssignmentsInner =
  typeof PortVlanAssignmentBatchVlanAssignmentsInnerSchema.infer

export const PortVlanAssignmentBatchSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'error_messages?': 'string[]',
  'id?': 'string.uuid',
  'port?': PortSchema,
  'quantity?': 'number.integer',
  'state?': PortVlanAssignmentBatchStateSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'vlan_assignments?': type(PortVlanAssignmentBatchVlanAssignmentsInnerSchema).array(),
  'project?': HrefSchema,
})

export type PortVlanAssignmentBatch = typeof PortVlanAssignmentBatchSchema.infer

export const PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema = type({
  'native?': 'boolean',
  'state?': PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema,
  'vlan?': 'string',
})

export type PortVlanAssignmentBatchCreateInputVlanAssignmentsInner =
  typeof PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema.infer

export const PortVlanAssignmentBatchCreateInputSchema = type({
  'vlan_assignments?': type(PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema).array(),
})

export type PortVlanAssignmentBatchCreateInput =
  typeof PortVlanAssignmentBatchCreateInputSchema.infer

export const PortVlanAssignmentBatchListSchema = type({
  'batches?': type(PortVlanAssignmentBatchSchema).array(),
})

export type PortVlanAssignmentBatchList = typeof PortVlanAssignmentBatchListSchema.infer

export const PortVlanAssignmentListSchema = type({
  'vlan_assignments?': type(PortVlanAssignmentSchema).array(),
})

export type PortVlanAssignmentList = typeof PortVlanAssignmentListSchema.infer

export const ProjectCreateFromRootInputTypeSchema = type("'default' | 'vmce'").describe(
  "The type of the project. If no type is specified the project type will automatically be `default` Projects of type 'vmce' are part of an in development feature and not available to all customers.",
)

export type ProjectCreateFromRootInputType = typeof ProjectCreateFromRootInputTypeSchema.infer

export const ProjectCreateFromRootInputSchema = type({
  'customdata?': type({}),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
    ),
  'organization_id?': 'string.uuid',
  'payment_method_id?': 'string.uuid',
  'type?': ProjectCreateFromRootInputTypeSchema,
  'tags?': 'string[]',
})

export type ProjectCreateFromRootInput = typeof ProjectCreateFromRootInputSchema.infer

export const ProjectCreateInputSchema = type({
  'customdata?': type({}),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
    ),
  'payment_method_id?': 'string.uuid',
  'type?': ProjectCreateFromRootInputTypeSchema,
  'tags?': 'string[]',
})

export type ProjectCreateInput = typeof ProjectCreateInputSchema.infer

export const ProjectListSchema = type({
  'meta?': MetaSchema,
  'projects?': type(ProjectSchema).array(),
})

export type ProjectList = typeof ProjectListSchema.infer

export const ProjectUpdateInputSchema = type({
  'backend_transfer_enabled?': 'boolean',
  'customdata?': type({}),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
    ),
  'payment_method_id?': 'string.uuid',
  'tags?': 'string[]',
})

export type ProjectUpdateInput = typeof ProjectUpdateInputSchema.infer

export const ProjectUsageSchema = type({
  'facility?': 'string',
  'name?': 'string',
  'plan?': 'string',
  'plan_version?': 'string',
  'price?': 'string',
  'quantity?': 'string',
  'total?': 'string',
  'type?': 'string',
  'unit?': 'string',
})

export type ProjectUsage = typeof ProjectUsageSchema.infer

export const ProjectUsageListSchema = type({ 'usages?': type(ProjectUsageSchema).array() })

export type ProjectUsageList = typeof ProjectUsageListSchema.infer

export const RecoveryCodeListSchema = type({ 'recovery_codes?': 'string[]' })

export type RecoveryCodeList = typeof RecoveryCodeListSchema.infer

export const SSHKeySchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'entity?': HrefSchema,
  'fingerprint?': 'string',
  'href?': 'string',
  'id?': 'string.uuid',
  'key?': 'string',
  'label?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'tags?': 'string[]',
})

export type SSHKey = typeof SSHKeySchema.infer

export const SSHKeyCreateInputSchema = type({
  'instances_ids?': type('string.uuid[]').describe(
    'List of instance UUIDs to associate SSH key with, when empty array is sent all instances belonging\n      to entity will be included',
  ),
  'key?': 'string',
  'label?': 'string',
  'tags?': 'string[]',
})

export type SSHKeyCreateInput = typeof SSHKeyCreateInputSchema.infer

export const SSHKeyListSchema = type({ 'ssh_keys?': type(SSHKeySchema).array() })

export type SSHKeyList = typeof SSHKeyListSchema.infer

export const SelfServiceReservationItemResponseSchema = type({
  'amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'id?': 'string',
  'metro_code?': 'string',
  'metro_id?': 'string.uuid',
  'metro_name?': 'string',
  'plan_id?': 'string.uuid',
  'plan_name?': 'string',
  'plan_slug?': 'string',
  'plan_categories?': 'string[]',
  'quantity?': 'number.integer',
  'term?': 'string',
})

export type SelfServiceReservationItemResponse =
  typeof SelfServiceReservationItemResponseSchema.infer

export const SelfServiceReservationResponseSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'item?': type(SelfServiceReservationItemResponseSchema).array(),
  'notes?': 'string',
  'organization?': 'string',
  'organization_id?': 'string.uuid',
  'period?': CreateSelfServiceReservationRequestPeriodSchema,
  'project?': 'string',
  'project_id?': 'string.uuid',
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': 'string',
  'total_cost?': 'number.integer',
})

export type SelfServiceReservationResponse = typeof SelfServiceReservationResponseSchema.infer

export const SelfServiceReservationListSchema = type({
  'reservations?': type(SelfServiceReservationResponseSchema).array(),
})

export type SelfServiceReservationList = typeof SelfServiceReservationListSchema.infer

export const SpotPricesPerBaremetalSchema = type({
  'price?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type SpotPricesPerBaremetal = typeof SpotPricesPerBaremetalSchema.infer

export const SpotPricesPerFacilitySchema = type({
  'baremetal_0?': SpotPricesPerBaremetalSchema,
  'baremetal_1?': SpotPricesPerBaremetalSchema,
  'baremetal_2?': SpotPricesPerBaremetalSchema,
  'baremetal_2a?': SpotPricesPerBaremetalSchema,
  'baremetal_2a2?': SpotPricesPerBaremetalSchema,
  'baremetal_3?': SpotPricesPerBaremetalSchema,
  'baremetal_s?': SpotPricesPerBaremetalSchema,
  'c2.medium.x86?': SpotPricesPerBaremetalSchema,
  'm2.xlarge.x86?': SpotPricesPerBaremetalSchema,
})

export type SpotPricesPerFacility = typeof SpotPricesPerFacilitySchema.infer

export const SpotPricesPerNewFacilitySchema = type({
  'baremetal_1e?': SpotPricesPerBaremetalSchema,
})

export type SpotPricesPerNewFacility = typeof SpotPricesPerNewFacilitySchema.infer

export const SpotPricesReportSchema = type({
  'ams1?': SpotPricesPerFacilitySchema,
  'atl1?': SpotPricesPerNewFacilitySchema,
  'dfw1?': SpotPricesPerNewFacilitySchema,
  'ewr1?': SpotPricesPerFacilitySchema,
  'fra1?': SpotPricesPerNewFacilitySchema,
  'iad1?': SpotPricesPerNewFacilitySchema,
  'lax1?': SpotPricesPerNewFacilitySchema,
  'nrt1?': SpotPricesPerFacilitySchema,
  'ord1?': SpotPricesPerNewFacilitySchema,
  'sea1?': SpotPricesPerNewFacilitySchema,
  'sin1?': SpotPricesPerNewFacilitySchema,
  'sjc1?': SpotPricesPerFacilitySchema,
  'syd1?': SpotPricesPerNewFacilitySchema,
  'yyz1?': SpotPricesPerNewFacilitySchema,
})

export type SpotPricesReport = typeof SpotPricesReportSchema.infer

export const SpotMarketPricesListSchema = type({ 'spot_market_prices?': SpotPricesReportSchema })

export type SpotMarketPricesList = typeof SpotMarketPricesListSchema.infer

export const SpotMarketPricesPerMetroReportSchema = type({
  'am?': SpotPricesPerFacilitySchema,
  'ch?': SpotPricesPerFacilitySchema,
  'da?': SpotPricesPerFacilitySchema,
  'la?': SpotPricesPerFacilitySchema,
  'ny?': SpotPricesPerFacilitySchema,
  'sg?': SpotPricesPerFacilitySchema,
  'sv?': SpotPricesPerFacilitySchema,
})

export type SpotMarketPricesPerMetroReport = typeof SpotMarketPricesPerMetroReportSchema.infer

export const SpotMarketPricesPerMetroListSchema = type({
  'spot_market_prices?': SpotMarketPricesPerMetroReportSchema,
})

export type SpotMarketPricesPerMetroList = typeof SpotMarketPricesPerMetroListSchema.infer

export const SpotMarketRequestMetroSchema = type(MetroSchema).and(
  type({}).describe('The metro the spot market request was created in'),
)

export type SpotMarketRequestMetro = typeof SpotMarketRequestMetroSchema.infer

export const SpotMarketRequestSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'devices_max?': 'number.integer',
  'devices_min?': 'number.integer',
  'end_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'facilities?': HrefSchema,
  'href?': 'string',
  'id?': 'string.uuid',
  'instances?': HrefSchema,
  'max_bid_price?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'metro?': SpotMarketRequestMetroSchema,
  'project?': HrefSchema,
})

export type SpotMarketRequest = typeof SpotMarketRequestSchema.infer

export const SpotMarketRequestCreateInputInstanceParametersSchema = type({
  'always_pxe?': 'boolean',
  'billing_cycle?': 'string',
  'customdata?': type({}),
  'description?': 'string',
  'features?': 'string[]',
  'hostname?': 'string',
  'hostnames?': 'string[]',
  'locked?': type('boolean').describe(
    'Whether the device should be locked, preventing accidental deletion.',
  ),
  'no_ssh_keys?': 'boolean',
  'operating_system?': 'string',
  'plan?': 'string',
  'private_ipv4_subnet_size?': 'number.integer',
  'project_ssh_keys?': 'string.uuid[]',
  'public_ipv4_subnet_size?': 'number.integer',
  'tags?': 'string[]',
  'termination_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user_ssh_keys?': type('string.uuid[]').describe(
    'The UUIDs of users whose SSH keys should be included on the provisioned device.',
  ),
  'userdata?': 'string',
})

export type SpotMarketRequestCreateInputInstanceParameters =
  typeof SpotMarketRequestCreateInputInstanceParametersSchema.infer

export const SpotMarketRequestCreateInputSchema = type({
  'devices_max?': 'number.integer',
  'devices_min?': 'number.integer',
  'end_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'facilities?': 'string.uuid[]',
  'instance_parameters?': SpotMarketRequestCreateInputInstanceParametersSchema,
  'max_bid_price?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'metro?': type('string').describe(
    'The metro ID or code the spot market request will be created in.',
  ),
})

export type SpotMarketRequestCreateInput = typeof SpotMarketRequestCreateInputSchema.infer

export const SpotMarketRequestListSchema = type({
  'spot_market_requests?': type(SpotMarketRequestSchema).array(),
})

export type SpotMarketRequestList = typeof SpotMarketRequestListSchema.infer

export const SpotPricesDatapointsListSchema = type('number[]')

export type SpotPricesDatapointsList = typeof SpotPricesDatapointsListSchema.infer

export const SpotPricesDatapointsSchema = type({
  'datapoints?': type(SpotPricesDatapointsListSchema).array(),
})

export type SpotPricesDatapoints = typeof SpotPricesDatapointsSchema.infer

export const SpotPricesHistoryReportSchema = type({ 'prices_history?': SpotPricesDatapointsSchema })

export type SpotPricesHistoryReport = typeof SpotPricesHistoryReportSchema.infer

export const SupportRequestInputPrioritySchema = type("'urgent' | 'high' | 'medium' | 'low'")

export type SupportRequestInputPriority = typeof SupportRequestInputPrioritySchema.infer

export const SupportRequestInputSchema = type({
  'device_id?': 'string',
  message: 'string',
  'priority?': SupportRequestInputPrioritySchema,
  'project_id?': 'string',
  subject: 'string',
})

export type SupportRequestInput = typeof SupportRequestInputSchema.infer

export const TransferRequestSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'href?': 'string',
  'id?': 'string.uuid',
  'project?': HrefSchema,
  'target_organization?': HrefSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type TransferRequest = typeof TransferRequestSchema.infer

export const TransferRequestInputSchema = type({ 'target_organization_id?': 'string.uuid' })

export type TransferRequestInput = typeof TransferRequestInputSchema.infer

export const TransferRequestListSchema = type({ 'transfers?': type(TransferRequestSchema).array() })

export type TransferRequestList = typeof TransferRequestListSchema.infer

export const UpdateEmailInputSchema = type({ 'default?': 'boolean' })

export type UpdateEmailInput = typeof UpdateEmailInputSchema.infer

export const UserCreateInputSchema = type({
  'avatar?': 'File',
  'company_name?': 'string',
  'company_url?': 'string',
  'customdata?': type({}),
  emails: type(EmailInputSchema).array(),
  first_name: 'string',
  last_name: 'string',
  'level?': 'string',
  'password?': 'string',
  'phone_number?': 'string',
  'social_accounts?': type({}),
  'timezone?': 'string',
  'title?': 'string',
  'two_factor_auth?': 'string',
  'verified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'invitation_id?': 'string.uuid',
  'nonce?': 'string',
})

export type UserCreateInput = typeof UserCreateInputSchema.infer

export const UserdataSchema = type({ 'userdata?': 'string' })

export type Userdata = typeof UserdataSchema.infer

export const UserListSchema = type({ 'meta?': MetaSchema, 'users?': type(UserSchema).array() })

export type UserList = typeof UserListSchema.infer

export const UserUpdateInputSchema = type({
  'customdata?': type({}),
  'first_name?': 'string',
  'last_name?': 'string',
  'password?': 'string',
  'phone_number?': 'string',
  'timezone?': 'string',
})

export type UserUpdateInput = typeof UserUpdateInputSchema.infer

export const VerifyEmailSchema = type({
  user_token: type('string').describe('User verification token'),
})

export type VerifyEmail = typeof VerifyEmailSchema.infer

export const VlanVirtualCircuitCreateInputSchema = type({
  'description?': 'string',
  'name?': 'string',
  'nni_vlan?': 'number.integer >= 2 & number.integer <= 4094',
  project_id: 'string.uuid',
  'speed?': type('number.integer').describe(
    "speed can be passed as integer number representing bps speed or string (e.g. '52m' or '100g' or '4 gbps')",
  ),
  'tags?': 'string[]',
  'vnid?': type('string.uuid').describe(
    'A Virtual Network record UUID or the VNID of a Metro Virtual Network in your project (sent as integer).',
  ),
})

export type VlanVirtualCircuitCreateInput = typeof VlanVirtualCircuitCreateInputSchema.infer

export const VrfVirtualCircuitCreateInputSchema = type({
  'customer_ip?': type('string').describe(
    'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
  ),
  'description?': 'string',
  'md5?': type(type('string').and(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{10,20}$/))
    .or('null')
    .describe(
      'The plaintext BGP peering password shared by neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
    ),
  'metal_ip?': type('string').describe(
    'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
  ),
  'name?': 'string',
  nni_vlan: 'number.integer >= 2 & number.integer <= 4094',
  peer_asn: type('number.integer').describe(
    'The peer ASN that will be used with the VRF on the Virtual Circuit.',
  ),
  project_id: 'string.uuid',
  'speed?': type('number.integer').describe(
    "speed can be passed as integer number representing bps speed or string (e.g. '52m' or '100g' or '4 gbps')",
  ),
  subnet: type('string').describe(
    'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP. The subnet specified must be contained within an already-defined IP Range for the VRF.',
  ),
  'tags?': 'string[]',
  vrf: type('string.uuid').describe(
    'The UUID of the VRF that will be associated with the Virtual Circuit.',
  ),
})

export type VrfVirtualCircuitCreateInput = typeof VrfVirtualCircuitCreateInputSchema.infer

export const VirtualCircuitCreateInputSchema = type(VlanVirtualCircuitCreateInputSchema).or(
  VrfVirtualCircuitCreateInputSchema,
)

export type VirtualCircuitCreateInput = typeof VirtualCircuitCreateInputSchema.infer

export const VirtualCircuitListSchema = type({
  'virtual_circuits?': type(VirtualCircuitSchema).array(),
})

export type VirtualCircuitList = typeof VirtualCircuitListSchema.infer

export const VlanVirtualCircuitUpdateInputSchema = type({
  'description?': 'string',
  'name?': 'string',
  'speed?': type('string').describe(
    'Speed can be changed only if it is an interconnection on a Dedicated Port',
  ),
  'tags?': 'string[]',
  'vnid?': type('string').describe(
    'A Virtual Network record UUID or the VNID of a Metro Virtual Network in your project.',
  ),
})

export type VlanVirtualCircuitUpdateInput = typeof VlanVirtualCircuitUpdateInputSchema.infer

export const VrfVirtualCircuitUpdateInputSchema = type({
  'customer_ip?': type('string').describe(
    'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
  ),
  'description?': 'string',
  'md5?': type('string')
    .and(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{10,20}$/)
    .describe(
      'The plaintext BGP peering password shared by neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
    ),
  'metal_ip?': type('string').describe(
    'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
  ),
  'name?': 'string',
  'peer_asn?': type('number.integer').describe(
    'The peer ASN that will be used with the VRF on the Virtual Circuit.',
  ),
  'speed?': type('string').describe(
    'Speed can be changed only if it is an interconnection on a Dedicated Port',
  ),
  'subnet?': type('string').describe(
    'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP.',
  ),
  'tags?': 'string[]',
})

export type VrfVirtualCircuitUpdateInput = typeof VrfVirtualCircuitUpdateInputSchema.infer

export const VirtualCircuitUpdateInputSchema = type(VlanVirtualCircuitUpdateInputSchema).or(
  VrfVirtualCircuitUpdateInputSchema,
)

export type VirtualCircuitUpdateInput = typeof VirtualCircuitUpdateInputSchema.infer

export const VirtualNetworkCreateInputSchema = type({
  'description?': 'string',
  'facility?': type('string').describe(
    'The UUID (or facility code) for the Facility in which to create this Virtual network.',
  ),
  'metro?': type('string').describe(
    'The UUID (or metro code) for the Metro in which to create this Virtual Network.',
  ),
  'vxlan?': type('number.integer').describe(
    'VLAN ID between 2-3999. Must be unique for the project within the Metro in which this Virtual Network is being created. If no value is specified, the next-available VLAN ID in the range 1000-1999 will be automatically selected.',
  ),
  'tags?': 'string[]',
})

export type VirtualNetworkCreateInput = typeof VirtualNetworkCreateInputSchema.infer

export const VirtualNetworkListSchema = type({
  'virtual_networks?': type(VirtualNetworkSchema).array(),
})

export type VirtualNetworkList = typeof VirtualNetworkListSchema.infer

export const VlanFabricVcCreateInputServiceTokenTypeSchema = type("'a_side' | 'z_side'").describe(
  "Either 'a_side' or 'z_side'. Setting this field to 'a_side' will create an interconnection with Fabric VCs (Metal Billed). Setting this field to 'z_side' will create an interconnection with Fabric VCs (Fabric Billed). This is required when the 'type' is 'shared', but this is not applicable when the 'type' is 'dedicated'. This parameter is included in the specification as a developer preview and is generally unavailable. Please contact our Support team for more details.",
)

export type VlanFabricVcCreateInputServiceTokenType =
  typeof VlanFabricVcCreateInputServiceTokenTypeSchema.infer

export const VlanFabricVcCreateInputTypeSchema = type("'shared'").describe(
  "When requesting for a Fabric VC, the value of this field should be 'shared'.",
)

export type VlanFabricVcCreateInputType = typeof VlanFabricVcCreateInputTypeSchema.infer

export const VlanFabricVcCreateInputSchema = type({
  'contact_email?': type('string.email').describe(
    'The preferred email used for communication and notifications about the Equinix Fabric interconnection. Required when using a Project API key. Optional and defaults to the primary user email address when using a User API key.',
  ),
  'description?': 'string',
  metro: type('string').describe(
    'A Metro ID or code. When creating Fabric VCs (Metal Billed), this is where interconnection will be originating from, as we pre-authorize the use of one of our shared ports as the origin of the interconnection using A-Side service tokens. We only allow local connections for Fabric VCs (Metal Billed), so the destination location must be the same as the origin. For Fabric VCs (Fabric Billed), or shared connections, this will be the destination of the interconnection. We allow remote connections for Fabric VCs (Fabric Billed), so the origin of the interconnection can be a different metro set here.',
  ),
  name: 'string',
  'project?': 'string',
  redundancy: type('string').describe("Either 'primary' or 'redundant'."),
  service_token_type: VlanFabricVcCreateInputServiceTokenTypeSchema,
  'speed?': type('number.integer').describe(
    "A interconnection speed, in bps, mbps, or gbps. For Fabric VCs, this represents the maximum speed of the interconnection. For Fabric VCs (Metal Billed), this can only be one of the following: \n''50mbps'', ''200mbps'', ''500mbps'', ''1gbps'', ''2gbps'', ''5gbps'' or ''10gbps'', and is required for creation. For Fabric VCs (Fabric Billed), this field will always default to ''10gbps'' even if it is not provided.\nFor example, ''500000000'', ''50m'', or' ''500mbps'' will all work as valid inputs.",
  ),
  'tags?': 'string[]',
  type: VlanFabricVcCreateInputTypeSchema,
  'vlans?': type('number.integer[]').describe(
    'A list of one or two metro-based VLANs that will be set on the virtual circuits of primary and/or secondary (if redundant) interconnections respectively when creating Fabric VCs. VLANs can also be set after the interconnection is created, but are required to fully activate the virtual circuits.',
  ),
})

export type VlanFabricVcCreateInput = typeof VlanFabricVcCreateInputSchema.infer

export const VrfCreateInputSchema = type({
  'bgp_dynamic_neighbors_enabled?': type('boolean').describe(
    'Toggle to enable the dynamic bgp neighbors feature on the VRF',
  ),
  'bgp_dynamic_neighbors_export_route_map?': type('boolean').describe(
    'Toggle to export the VRF route-map to the dynamic bgp neighbors',
  ),
  'bgp_dynamic_neighbors_bfd_enabled?': type('boolean').describe(
    'Toggle BFD on dynamic bgp neighbors sessions',
  ),
  'description?': 'string',
  'ip_ranges?': type('string[]').describe(
    'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits.',
  ),
  'local_asn?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  metro: type('string').describe(
    'The UUID (or metro code) for the Metro in which to create this VRF.',
  ),
  name: 'string',
  'tags?': 'string[]',
})

export type VrfCreateInput = typeof VrfCreateInputSchema.infer

export const VrfFabricVcCreateInputSchema = type({
  'contact_email?': type('string.email').describe(
    'The preferred email used for communication and notifications about the Equinix Fabric interconnection. Required when using a Project API key. Optional and defaults to the primary user email address when using a User API key.',
  ),
  'description?': 'string',
  metro: type('string').describe(
    'A Metro ID or code. When creating Fabric VCs (Metal Billed), this is where interconnection will be originating from, as we pre-authorize the use of one of our shared ports as the origin of the interconnection using A-Side service tokens. We only allow local connections for Fabric VCs (Metal Billed), so the destination location must be the same as the origin. For Fabric VCs (Fabric Billed), or shared connections, this will be the destination of the interconnection. We allow remote connections for Fabric VCs (Fabric Billed), so the origin of the interconnection can be a different metro set here.',
  ),
  name: 'string',
  'project?': 'string',
  redundancy: type('string').describe("Either 'primary' or 'redundant'."),
  service_token_type: VlanFabricVcCreateInputServiceTokenTypeSchema,
  'speed?': type('number.integer').describe(
    "A interconnection speed, in bps, mbps, or gbps. For Fabric VCs, this represents the maximum speed of the interconnection. For Fabric VCs (Metal Billed), this can only be one of the following: \n''50mbps'', ''200mbps'', ''500mbps'', ''1gbps'', ''2gbps'', ''5gbps'' or ''10gbps'', and is required for creation. For Fabric VCs (Fabric Billed), this field will always default to ''10gbps'' even if it is not provided.\nFor example, ''500000000'', ''50m'', or' ''500mbps'' will all work as valid inputs.",
  ),
  'tags?': 'string[]',
  type: VlanFabricVcCreateInputTypeSchema,
  vrfs: type('string.uuid[]').describe(
    'This field holds a list of VRF UUIDs that will be set automatically on the virtual circuits of Fabric VCs on creation, and can hold up to two UUIDs. Two UUIDs are required when requesting redundant Fabric VCs. The first UUID will be set on the primary virtual circuit, while the second UUID will be set on the secondary. The two UUIDs can be the same if both the primary and secondary virtual circuits will be in the same VRF. This parameter is included in the specification as a developer preview and is generally unavailable. Please contact our Support team for more details.',
  ),
})

export type VrfFabricVcCreateInput = typeof VrfFabricVcCreateInputSchema.infer

export const VrfIpRangeCreateInputSchema = type('string[]').describe(
  'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits.',
)

export type VrfIpRangeCreateInput = typeof VrfIpRangeCreateInputSchema.infer

export const VrfIpRangeListSchema = type('string[]').describe(
  'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"].',
)

export type VrfIpRangeList = typeof VrfIpRangeListSchema.infer

export const VrfIpRangeUpdateInputSchema = type('string[]').describe(
  'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits. Adding a new CIDR address to the list will result in the creation of a new IP Range for this VRF. Removal of an existing CIDR address from the list will result in the deletion of an existing IP Range for this VRF. Deleting an IP Range will result in the deletion of any VRF IP Reservations contained within the IP Range, as well as the VRF IP Reservation\\\'s associated Metal Gateways or Virtual Circuits. If you do not wish to add or remove IP Ranges, either include the full existing list of IP Ranges in the update request, or do not specify the `ip_ranges` field in the update request. Specifying a value of `[]` will remove all existing IP Ranges from the VRF.',
)

export type VrfIpRangeUpdateInput = typeof VrfIpRangeUpdateInputSchema.infer

export const VrfIpReservationCreateInputSchema = type({
  cidr: type('number.integer').describe("The size of the VRF IP Reservation's subnet"),
  'customdata?': type({}),
  'details?': 'string',
  network: type('string').describe("The starting address for this VRF IP Reservation's subnet"),
  'tags?': 'string[]',
  type: type('string').describe("Must be set to 'vrf'"),
  vrf_id: type('string.uuid').describe(
    "The ID of the VRF in which this VRF IP Reservation is created. The VRF must have an existing IP Range that contains the requested subnet. This field may be aliased as just 'vrf'.",
  ),
})

export type VrfIpReservationCreateInput = typeof VrfIpReservationCreateInputSchema.infer

export const VrfIpReservationListSchema = type({
  'ip_addresses?': type(VrfIpReservationSchema).array(),
})

export type VrfIpReservationList = typeof VrfIpReservationListSchema.infer

export const VrfListSchema = type({ 'vrfs?': type(VrfSchema).array() })

export type VrfList = typeof VrfListSchema.infer

export const VrfMetalGatewayCreateInputSchema = type({
  ip_reservation_id: type('string.uuid').describe(
    'The UUID an a VRF IP Reservation that belongs to the same project as the one in which the Metal Gateway is to be created. Additionally, the VRF IP Reservation and the Virtual Network must reside in the same Metro.',
  ),
  virtual_network_id: type('string.uuid').describe(
    'THe UUID of a Metro Virtual Network that belongs to the same project as the one in which the Metal Gateway is to be created. Additionally, the Virtual Network and the VRF IP Reservation must reside in the same metro.',
  ),
})

export type VrfMetalGatewayCreateInput = typeof VrfMetalGatewayCreateInputSchema.infer

export const VrfRouteStatusSchema = type("'pending' | 'active' | 'deleting' | 'error'").describe(
  'The status of the route. Potential values are "pending", "active", "deleting", and "error", representing various lifecycle states of the route and whether or not it has been successfully configured on the network',
)

export type VrfRouteStatus = typeof VrfRouteStatusSchema.infer

export const VrfRouteTypeSchema = type("'static'").describe(
  "VRF route type, like 'bgp', 'connected', and 'static'. Currently, only static routes are supported",
)

export type VrfRouteType = typeof VrfRouteTypeSchema.infer

export const VrfRouteSchema = type({
  'id?': type('string.uuid').describe('The unique identifier for the newly-created resource'),
  'status?': VrfRouteStatusSchema,
  'prefix?': type('string').describe('The IPv4 prefix for the route, in CIDR-style notation'),
  'next_hop?': type('string.ip.v4').describe('The next-hop IPv4 address for the route'),
  'type?': VrfRouteTypeSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'metal_gateway?': VrfMetalGatewaySchema,
  'virtual_network?': VirtualNetworkSchema,
  'vrf?': VrfSchema,
  'href?': 'string',
  'tags?': 'string[]',
})

export type VrfRoute = typeof VrfRouteSchema.infer

export const VrfRouteCreateInputSchema = type({
  prefix: type('string').describe(
    'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
  ),
  next_hop: type('string.ip.v4').describe(
    'The IPv4 address within the VRF of the host that will handle this route',
  ),
  'tags?': 'string[]',
})

export type VrfRouteCreateInput = typeof VrfRouteCreateInputSchema.infer

export const VrfRouteUpdateInputSchema = type({
  'prefix?': type('string').describe(
    'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
  ),
  'next_hop?': type('string.ip.v4').describe(
    'The IPv4 address within the VRF of the host that will handle this route',
  ),
  'tags?': 'string[]',
})

export type VrfRouteUpdateInput = typeof VrfRouteUpdateInputSchema.infer

export const VrfRouteListSchema = type({
  'routes?': type(VrfRouteSchema).array(),
  'meta?': MetaSchema,
})

export type VrfRouteList = typeof VrfRouteListSchema.infer

export const VrfUpdateInputSchema = type({
  'bgp_dynamic_neighbors_enabled?': type('boolean').describe(
    'Toggle to enable the dynamic bgp neighbors feature on the VRF',
  ),
  'bgp_dynamic_neighbors_export_route_map?': type('boolean').describe(
    'Toggle to export the VRF route-map to the dynamic bgp neighbors',
  ),
  'bgp_dynamic_neighbors_bfd_enabled?': type('boolean').describe(
    'Toggle BFD on dynamic bgp neighbors sessions',
  ),
  'description?': 'string',
  'ip_ranges?': type('string[]').describe(
    'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits. Adding a new CIDR address to the list will result in the creation of a new IP Range for this VRF. Removal of an existing CIDR address from the list will result in the deletion of an existing IP Range for this VRF. Deleting an IP Range will result in the deletion of any VRF IP Reservations contained within the IP Range, as well as the VRF IP Reservation\\\'s associated Metal Gateways or Virtual Circuits. If you do not wish to add or remove IP Ranges, either include the full existing list of IP Ranges in the update request, or do not specify the `ip_ranges` field in the update request. Specifying a value of `[]` will remove all existing IP Ranges from the VRF.',
  ),
  'local_asn?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The new `local_asn` value for the VRF. This field cannot be updated when there are active Interconnection Virtual Circuits associated to the VRF, or if any of the VLANs of the VRF's metal gateway has been assigned on an instance.",
  ),
  'name?': 'string',
  'tags?': 'string[]',
})

export type VrfUpdateInput = typeof VrfUpdateInputSchema.infer

export const DeviceActionInputTypeSchema = type(
  "'power_on' | 'power_off' | 'reboot' | 'rescue' | 'reinstall'",
).describe('Action to perform. See Device.actions for possible actions.')

export type DeviceActionInputType = typeof DeviceActionInputTypeSchema.infer

export const DeviceActionInputSchema = type({
  type: DeviceActionInputTypeSchema,
  'force_delete?': type('boolean').describe(
    'May be required to perform actions under certain conditions',
  ),
  'deprovision_fast?': type('boolean').describe(
    'When type is `reinstall`, enabling fast deprovisioning will bypass full disk wiping.',
  ),
  'preserve_data?': type('boolean').describe(
    'When type is `reinstall`, preserve the existing data on all disks except the operating-system disk.',
  ),
  'operating_system?': type('string').describe(
    'When type is `reinstall`, use this `operating_system` (defaults to the current `operating system`)',
  ),
  'ipxe_script_url?': type('string').describe(
    'When type is `reinstall`, use this `ipxe_script_url` (`operating_system` must be `custom_ipxe`, defaults to the current `ipxe_script_url`)',
  ),
})

export type DeviceActionInput = typeof DeviceActionInputSchema.infer

export const IPAssignmentUpdateInputSchema = type({
  'details?': 'string',
  'customdata?': type({}),
  'tags?': 'string[]',
})

export type IPAssignmentUpdateInput = typeof IPAssignmentUpdateInputSchema.infer

export const FindTrafficDirectionParameterSchema = type("'inbound' | 'outbound'")

export type FindTrafficDirectionParameter = typeof FindTrafficDirectionParameterSchema.infer

export const FindTrafficIntervalParameterSchema = type(
  "'minute' | 'hour' | 'day' | 'week' | 'month' | 'year' | 'hour_of_day' | 'day_of_week' | 'day_of_month' | 'month_of_year'",
)

export type FindTrafficIntervalParameter = typeof FindTrafficIntervalParameterSchema.infer

export const FindTrafficBucketParameterSchema = type("'internal' | 'external'")

export type FindTrafficBucketParameter = typeof FindTrafficBucketParameterSchema.infer

export const FindTrafficTimeframeParameterSchema = type({
  ended_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  started_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type FindTrafficTimeframeParameter = typeof FindTrafficTimeframeParameterSchema.infer

export const FindFacilitiesIncludeParameterInnerSchema = type("'address' | 'labels'")

export type FindFacilitiesIncludeParameterInner =
  typeof FindFacilitiesIncludeParameterInnerSchema.infer

export const ActivateHardwareReservationRequestSchema = type({ 'description?': 'string' })

export type ActivateHardwareReservationRequest =
  typeof ActivateHardwareReservationRequestSchema.infer

export const MoveHardwareReservationRequestSchema = type({ 'project_id?': 'string.uuid' })

export type MoveHardwareReservationRequest = typeof MoveHardwareReservationRequestSchema.infer

export const FindIPAddressById200ResponseSchema = type(
  type(IPAssignmentSchema).or(IPReservationSchema),
).or(VrfIpReservationSchema)

export type FindIPAddressById200Response = typeof FindIPAddressById200ResponseSchema.infer

export const FindIPAvailabilitiesCidrParameterSchema = type.enumerated(
  '20',
  '21',
  '22',
  '23',
  '24',
  '25',
  '26',
  '27',
  '28',
  '29',
  '30',
  '31',
  '32',
  '33',
  '34',
  '35',
  '36',
  '37',
  '38',
  '39',
  '40',
  '41',
  '42',
  '43',
  '44',
  '45',
  '46',
  '47',
  '48',
  '49',
  '50',
  '51',
  '52',
  '53',
  '54',
  '55',
  '56',
  '57',
  '58',
  '59',
  '60',
  '61',
  '62',
  '63',
  '64',
  '65',
  '66',
  '67',
  '68',
  '69',
  '70',
  '71',
  '72',
  '73',
  '74',
  '75',
  '76',
  '77',
  '78',
  '79',
  '80',
  '81',
  '82',
  '83',
  '84',
  '85',
  '86',
  '87',
  '88',
  '89',
  '90',
  '91',
  '92',
  '93',
  '94',
  '95',
  '96',
  '97',
  '98',
  '99',
  '100',
  '101',
  '102',
  '103',
  '104',
  '105',
  '106',
  '107',
  '108',
  '109',
  '110',
  '111',
  '112',
  '113',
  '114',
  '115',
  '116',
  '117',
  '118',
  '119',
  '120',
  '121',
  '122',
  '123',
  '124',
  '125',
  '126',
  '127',
  '128',
)

export type FindIPAvailabilitiesCidrParameter = typeof FindIPAvailabilitiesCidrParameterSchema.infer

export const FindMetalGatewayById200ResponseSchema =
  type(MetalGatewaySchema).or(VrfMetalGatewaySchema)

export type FindMetalGatewayById200Response = typeof FindMetalGatewayById200ResponseSchema.infer

export const FindOrganizationsPersonalParameterSchema = type("'include' | 'exclude' | 'only'")

export type FindOrganizationsPersonalParameter =
  typeof FindOrganizationsPersonalParameterSchema.infer

export const FindOrganizationDevicesCategoriesParameterInnerSchema = type(
  "'compute' | 'storage' | 'vmce' | 'legacy_gen' | 'current_gen'",
)

export type FindOrganizationDevicesCategoriesParameterInner =
  typeof FindOrganizationDevicesCategoriesParameterInnerSchema.infer

export const CreateOrganizationInterconnectionRequestSchema = type(
  type(DedicatedPortCreateInputSchema).or(VlanFabricVcCreateInputSchema),
).or(VrfFabricVcCreateInputSchema)

export type CreateOrganizationInterconnectionRequest =
  typeof CreateOrganizationInterconnectionRequestSchema.infer

export const FindPlansTypeParameterSchema = type("'standard' | 'workload_optimized' | 'custom'")

export type FindPlansTypeParameter = typeof FindPlansTypeParameterSchema.infer

export const CreateDeviceRequestSchema = type(DeviceCreateInMetroInputSchema).or(
  DeviceCreateInFacilityInputSchema,
)

export type CreateDeviceRequest = typeof CreateDeviceRequestSchema.infer

export const FindProjectHardwareReservationsStateParameterSchema = type(
  "'active' | 'spare' | 'need_of_service'",
)

export type FindProjectHardwareReservationsStateParameter =
  typeof FindProjectHardwareReservationsStateParameterSchema.infer

export const FindProjectHardwareReservationsProvisionableParameterSchema = type("'only'")

export type FindProjectHardwareReservationsProvisionableParameter =
  typeof FindProjectHardwareReservationsProvisionableParameterSchema.infer

export const FindIPReservationsTypesParameterInnerSchema = type(
  "'global_ipv4' | 'private_ipv4' | 'public_ipv4' | 'public_ipv6' | 'vrf'",
)

export type FindIPReservationsTypesParameterInner =
  typeof FindIPReservationsTypesParameterInnerSchema.infer

export const RequestIPReservationRequestSchema = type(IPReservationRequestInputSchema).or(
  VrfIpReservationCreateInputSchema,
)

export type RequestIPReservationRequest = typeof RequestIPReservationRequestSchema.infer

export const RequestIPReservation201ResponseSchema =
  type(IPReservationSchema).or(VrfIpReservationSchema)

export type RequestIPReservation201Response = typeof RequestIPReservation201ResponseSchema.infer

export const CreateMetalGatewayRequestSchema = type(MetalGatewayCreateInputSchema).or(
  VrfMetalGatewayCreateInputSchema,
)

export type CreateMetalGatewayRequest = typeof CreateMetalGatewayRequestSchema.infer

export const DeviceSearchParamsSchema = type('string')
export const ProjectNameParamsSchema = type('string')
export const PageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
  )
export const PerPageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
  )
export const IncludeParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ExcludeParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)

export const XAuthTokenSecurityScheme = {
  description:
    'HTTP header containing the User or Project API key that will be used to authenticate the request.\n',
  in: 'header',
  name: 'X-Auth-Token',
  type: 'apiKey',
  'x-displayName': 'X-Auth-Token',
}

export const InterconnectionCreateInputRequestBody = {
  content: { 'application/json': { schema: CreateOrganizationInterconnectionRequestSchema } },
  description:
    'Dedicated port or shared interconnection (also known as Fabric VC) creation request',
  required: true,
}
export const InvitationInputRequestBody = {
  content: { 'application/json': { schema: InvitationInputSchema } },
  description: 'Invitation to create',
  required: true,
}
export const PortAssignInputRequestBody = {
  content: { 'application/json': { schema: PortAssignInputSchema } },
  description:
    "Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself (ex: '1001').",
  required: true,
}
export const SSHKeyCreateInputRequestBody = {
  content: { 'application/json': { schema: SSHKeyCreateInputSchema } },
  description: 'ssh key to create',
  required: true,
}

export const ErrorResponse = {
  description:
    'Error responses are included with 4xx and 5xx HTTP responses from the API service. Either "error" or "errors" will be set.',
}

export const deleteApiKeysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getBatchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': BatchSchema['~standard'] },
})

export const deleteBatchesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'remove_associated_instances?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const getBgpSessionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': BgpSessionSchema['~standard'] },
})

export const putBgpSessionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': type('boolean')['~standard'] },
})

export const deleteBgpSessionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getBgpDynamicNeighborsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': BgpDynamicNeighborSchema['~standard'] },
})

export const deleteBgpDynamicNeighborsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': BgpDynamicNeighborSchema['~standard'] },
})

export const getCapacityHandler = defineHandler({
  response: { '~standard': CapacityListSchema['~standard'] },
})

export const postCapacityHandler = defineHandler({
  json: { '~standard': CapacityInputSchema['~standard'] },
  response: { '~standard': CapacityCheckPerFacilityListSchema['~standard'] },
})

export const getCapacityMetrosHandler = defineHandler({
  response: { '~standard': CapacityListSchema['~standard'] },
})

export const postCapacityMetrosHandler = defineHandler({
  json: { '~standard': CapacityInputSchema['~standard'] },
  response: { '~standard': CapacityCheckPerMetroListSchema['~standard'] },
})

export const getConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connection_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': InterconnectionSchema['~standard'] },
})

export const putConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connection_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': InterconnectionUpdateInputSchema['~standard'] },
  response: { '~standard': InterconnectionSchema['~standard'] },
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connection_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': InterconnectionSchema['~standard'] },
})

export const getConnectionsConnectionIdEventsHandler = defineHandler({
  param: { '~standard': type({ connection_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': EventListSchema['~standard'] },
})

export const getConnectionsConnectionIdPortsHandler = defineHandler({
  param: { '~standard': type({ connection_id: 'string.uuid' })['~standard'] },
  response: { '~standard': InterconnectionPortListSchema['~standard'] },
})

export const getConnectionsConnectionIdVirtualCircuitsHandler = defineHandler({
  param: { '~standard': type({ connection_id: 'string.uuid' })['~standard'] },
  response: { '~standard': VirtualCircuitListSchema['~standard'] },
})

export const getConnectionsConnectionIdPortsIdHandler = defineHandler({
  param: { '~standard': type({ connection_id: 'string.uuid', id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': InterconnectionPortSchema['~standard'] },
})

export const getConnectionsConnectionIdPortsIdEventsHandler = defineHandler({
  param: { '~standard': type({ connection_id: 'string.uuid', id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': EventSchema['~standard'] },
})

export const getConnectionsConnectionIdPortsPortIdVirtualCircuitsHandler = defineHandler({
  param: {
    '~standard': type({ connection_id: 'string.uuid', port_id: 'string.uuid' })['~standard'],
  },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': VirtualCircuitListSchema['~standard'] },
})

export const postConnectionsConnectionIdPortsPortIdVirtualCircuitsHandler = defineHandler({
  param: {
    '~standard': type({ connection_id: 'string.uuid', port_id: 'string.uuid' })['~standard'],
  },
  json: { '~standard': VirtualCircuitCreateInputSchema['~standard'] },
  response: { '~standard': VirtualCircuitSchema['~standard'] },
})

export const getDevicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': DeviceSchema['~standard'] },
})

export const putDevicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': DeviceUpdateInputSchema['~standard'] },
  response: { '~standard': DeviceSchema['~standard'] },
})

export const deleteDevicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'force_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postDevicesIdActionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': DeviceActionInputSchema['~standard'] },
})

export const getDevicesIdBandwidthHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ from: 'string', until: 'string' })['~standard'] },
})

export const getDevicesIdBgpNeighborsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': BgpSessionNeighborsSchema['~standard'] },
})

export const getDevicesIdBgpSessionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': BgpSessionListSchema['~standard'] },
})

export const postDevicesIdBgpSessionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': BGPSessionInputSchema['~standard'] },
  response: { '~standard': BgpSessionSchema['~standard'] },
})

export const getDevicesIdCustomdataHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getDevicesIdDiagnosticsScreenshotHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getDevicesIdDiagnosticsHealthRollupHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': DeviceHealthRollupSchema['~standard'] },
})

export const getDevicesIdEventsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': EventListSchema['~standard'] },
})

export const getDevicesIdFirmwareSetsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': FirmwareSetResponseSchema['~standard'] },
})

export const getDevicesIdIpsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': IPAssignmentListSchema['~standard'] },
})

export const postDevicesIdIpsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': IPAssignmentInputSchema['~standard'] },
  response: { '~standard': IPAssignmentSchema['~standard'] },
})

export const getDevicesIdMetadataHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': MetadataSchema['~standard'] },
})

export const getDevicesIdSshKeysHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'Search string?': 'string',
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': SSHKeyListSchema['~standard'] },
})

export const getDevicesIdTrafficHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      direction: FindTrafficDirectionParameterSchema,
      'interval?': FindTrafficIntervalParameterSchema,
      'bucket?': FindTrafficBucketParameterSchema,
      'timeframe?': FindTrafficTimeframeParameterSchema,
    })['~standard'],
  },
})

export const getDevicesIdUsagesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({ 'created[after]?': 'string', 'created[before]?': 'string' })['~standard'],
  },
  response: { '~standard': DeviceUsageListSchema['~standard'] },
})

export const getDevicesIdUserdataHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': UserdataSchema['~standard'] },
})

export const getDevicesInstanceIdIpsIdCustomdataHandler = defineHandler({
  param: { '~standard': type({ instance_id: 'string.uuid', id: 'string.uuid' })['~standard'] },
})

export const postEmailsHandler = defineHandler({
  json: { '~standard': CreateEmailInputSchema['~standard'] },
  response: { '~standard': EmailSchema['~standard'] },
})

export const getEmailsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': EmailSchema['~standard'] },
})

export const putEmailsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': UpdateEmailInputSchema['~standard'] },
  response: { '~standard': EmailSchema['~standard'] },
})

export const deleteEmailsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': EventListSchema['~standard'] },
})

export const getEventsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': EventSchema['~standard'] },
})

export const getFacilitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FindFacilitiesIncludeParameterInnerSchema).array(),
      ),
      'exclude?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FindFacilitiesIncludeParameterInnerSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': FacilityListSchema['~standard'] },
})

export const getHardwareReservationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': HardwareReservationSchema['~standard'] },
})

export const postHardwareReservationsIdActivateHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': ActivateHardwareReservationRequestSchema['~standard'] },
  response: { '~standard': HardwareReservationSchema['~standard'] },
})

export const postHardwareReservationsIdMoveHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': MoveHardwareReservationRequestSchema['~standard'] },
  response: { '~standard': HardwareReservationSchema['~standard'] },
})

export const getIncidentsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getInvitationsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': InvitationListSchema['~standard'] },
})

export const getInvitationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': InvitationSchema['~standard'] },
})

export const putInvitationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': MembershipSchema['~standard'] },
})

export const deleteInvitationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getInvoicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const getIpsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': FindIPAddressById200ResponseSchema['~standard'] },
})

export const deleteIpsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const patchIpsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': IPAssignmentUpdateInputSchema['~standard'] },
  response: { '~standard': FindIPAddressById200ResponseSchema['~standard'] },
})

export const getIpsIdAvailableHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ cidr: FindIPAvailabilitiesCidrParameterSchema })['~standard'] },
  response: { '~standard': IPAvailabilitiesListSchema['~standard'] },
})

export const getIpsIdCustomdataHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getLicensesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': LicenseSchema['~standard'] },
})

export const putLicensesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': LicenseUpdateInputSchema['~standard'] },
  response: { '~standard': LicenseSchema['~standard'] },
})

export const deleteLicensesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getLocationsMetrosHandler = defineHandler({
  response: { '~standard': MetroListSchema['~standard'] },
})

export const getLocationsMetrosIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': MetroSchema['~standard'] },
})

export const getMarketSpotPricesHandler = defineHandler({
  query: { '~standard': type({ 'facility?': 'string', 'plan?': 'string' })['~standard'] },
  response: { '~standard': SpotMarketPricesListSchema['~standard'] },
})

export const getMarketSpotPricesHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      facility: 'string',
      plan: 'string',
      'metro?': 'string',
      from: 'string',
      until: 'string',
    })['~standard'],
  },
  response: { '~standard': SpotPricesHistoryReportSchema['~standard'] },
})

export const getMarketSpotPricesMetrosHandler = defineHandler({
  query: { '~standard': type({ 'metro?': 'string', 'plan?': 'string' })['~standard'] },
  response: { '~standard': SpotMarketPricesPerMetroListSchema['~standard'] },
})

export const getMembershipsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': MembershipSchema['~standard'] },
})

export const putMembershipsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': MembershipInputSchema['~standard'] },
  response: { '~standard': MembershipSchema['~standard'] },
})

export const deleteMembershipsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getMetalGatewaysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': FindMetalGatewayById200ResponseSchema['~standard'] },
})

export const deleteMetalGatewaysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': FindMetalGatewayById200ResponseSchema['~standard'] },
})

export const getMetalGatewaysIdBgpDynamicNeighborsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': BgpDynamicNeighborListSchema['~standard'] },
})

export const postMetalGatewaysIdBgpDynamicNeighborsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': BgpDynamicNeighborCreateInputSchema['~standard'] },
  response: { '~standard': BgpDynamicNeighborSchema['~standard'] },
})

export const getMetalGatewaysIdIpsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': IPAssignmentListSchema['~standard'] },
})

export const postMetalGatewaysIdIpsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': MetalGatewayElasticIpCreateInputSchema['~standard'] },
  response: { '~standard': IPAssignmentSchema['~standard'] },
})

export const getOperatingSystemVersionsHandler = defineHandler({
  response: { '~standard': OperatingSystemListSchema['~standard'] },
})

export const getOperatingSystemsHandler = defineHandler({
  response: { '~standard': OperatingSystemListSchema['~standard'] },
})

export const getOrganizationsHandler = defineHandler({
  query: {
    '~standard': type({
      'personal?': FindOrganizationsPersonalParameterSchema,
      'without_projects?': FindOrganizationsPersonalParameterSchema,
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': OrganizationListSchema['~standard'] },
})

export const postOrganizationsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': OrganizationInputSchema['~standard'] },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const getOrganizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const putOrganizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': OrganizationInputSchema['~standard'] },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const deleteOrganizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getOrganizationsIdCapacityHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': CapacityListSchema['~standard'] },
})

export const getOrganizationsIdCapacityMetrosHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': CapacityListSchema['~standard'] },
})

export const getOrganizationsIdCustomdataHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getOrganizationsIdDevicesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'search?': 'string',
      'categories?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FindOrganizationDevicesCategoriesParameterInnerSchema).array(),
      ),
      'facility?': 'string',
      'hostname?': 'string',
      'reserved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tag?': 'string',
      'type?': 'string',
      'has_termination_time?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': DeviceListSchema['~standard'] },
})

export const getOrganizationsIdEventsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': EventListSchema['~standard'] },
})

export const getOrganizationsIdFacilitiesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': FacilityListSchema['~standard'] },
})

export const getOrganizationsIdFirmwareSetsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': FirmwareSetListResponseSchema['~standard'] },
})

export const getOrganizationsIdInvitationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': InvitationListSchema['~standard'] },
})

export const postOrganizationsIdInvitationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': InvitationInputSchema['~standard'] },
  response: { '~standard': InvitationSchema['~standard'] },
})

export const getOrganizationsIdInvoicesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': 'string',
    })['~standard'],
  },
  response: { '~standard': InvoiceListSchema['~standard'] },
})

export const getOrganizationsIdOperatingSystemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': OperatingSystemListSchema['~standard'] },
})

export const getOrganizationsIdPaymentMethodsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': PaymentMethodListSchema['~standard'] },
})

export const postOrganizationsIdPaymentMethodsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': PaymentMethodCreateInputSchema['~standard'] },
  response: { '~standard': PaymentMethodSchema['~standard'] },
})

export const getOrganizationsIdPlansHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PlanListSchema['~standard'] },
})

export const getOrganizationsIdProjectsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'name?': 'string',
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': ProjectListSchema['~standard'] },
})

export const postOrganizationsIdProjectsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': ProjectCreateInputSchema['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const getOrganizationsIdTransfersHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': TransferRequestListSchema['~standard'] },
})

export const getOrganizationsOrganizationIdConnectionsHandler = defineHandler({
  param: { '~standard': type({ organization_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': InterconnectionListSchema['~standard'] },
})

export const postOrganizationsOrganizationIdConnectionsHandler = defineHandler({
  param: { '~standard': type({ organization_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': CreateOrganizationInterconnectionRequestSchema['~standard'] },
  response: { '~standard': InterconnectionSchema['~standard'] },
})

export const getPaymentMethodsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PaymentMethodSchema['~standard'] },
})

export const putPaymentMethodsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': PaymentMethodUpdateInputSchema['~standard'] },
  response: { '~standard': PaymentMethodSchema['~standard'] },
})

export const deletePaymentMethodsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getPlansHandler = defineHandler({
  query: {
    '~standard': type({
      'categories?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FindOrganizationDevicesCategoriesParameterInnerSchema).array(),
      ),
      'type?': FindPlansTypeParameterSchema,
      'slug?': 'string',
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PlanListSchema['~standard'] },
})

export const getPortsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PortSchema['~standard'] },
})

export const postPortsIdAssignHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': PortAssignInputSchema['~standard'] },
  response: { '~standard': PortSchema['~standard'] },
})

export const postPortsIdBondHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'bulk_enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PortSchema['~standard'] },
})

export const postPortsIdConvertLayer2Handler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': PortAssignInputSchema['~standard'] },
  response: { '~standard': PortSchema['~standard'] },
})

export const postPortsIdConvertLayer3Handler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': PortConvertLayer3InputSchema['~standard'] },
  response: { '~standard': PortSchema['~standard'] },
})

export const postPortsIdDisbondHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'bulk_disable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PortSchema['~standard'] },
})

export const postPortsIdNativeVlanHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      vnid: 'string',
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PortSchema['~standard'] },
})

export const deletePortsIdNativeVlanHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PortSchema['~standard'] },
})

export const postPortsIdUnassignHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': PortAssignInputSchema['~standard'] },
  response: { '~standard': PortSchema['~standard'] },
})

export const getPortsIdVlanAssignmentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PortVlanAssignmentListSchema['~standard'] },
})

export const getPortsIdVlanAssignmentsAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid', assignment_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PortVlanAssignmentSchema['~standard'] },
})

export const getPortsIdVlanAssignmentsBatchesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': PortVlanAssignmentBatchListSchema['~standard'] },
})

export const postPortsIdVlanAssignmentsBatchesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': PortVlanAssignmentBatchCreateInputSchema['~standard'] },
  response: { '~standard': PortVlanAssignmentBatchSchema['~standard'] },
})

export const getPortsIdVlanAssignmentsBatchesBatchIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid', batch_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PortVlanAssignmentBatchSchema['~standard'] },
})

export const getProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': ProjectListSchema['~standard'] },
})

export const postProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': ProjectCreateFromRootInputSchema['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const getProjectsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const putProjectsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': ProjectUpdateInputSchema['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const deleteProjectsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getProjectsIdApiKeysHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': AuthTokenListSchema['~standard'] },
})

export const postProjectsIdApiKeysHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': AuthTokenInputSchema['~standard'] },
  response: { '~standard': AuthTokenSchema['~standard'] },
})

export const getProjectsIdBatchesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': BatchesListSchema['~standard'] },
})

export const getProjectsIdBgpConfigHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': BgpConfigSchema['~standard'] },
})

export const postProjectsIdBgpConfigsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': BgpConfigRequestInputSchema['~standard'] },
})

export const getProjectsIdBgpSessionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': BgpSessionListSchema['~standard'] },
})

export const getProjectsIdCustomdataHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getProjectsIdDevicesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'search?': 'string',
      'categories?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FindOrganizationDevicesCategoriesParameterInnerSchema).array(),
      ),
      'facility?': 'string',
      'metro?': 'string',
      'hostname?': 'string',
      'reserved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tag?': 'string',
      'type?': 'string',
      'has_termination_time?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': DeviceListSchema['~standard'] },
})

export const postProjectsIdDevicesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': CreateDeviceRequestSchema['~standard'] },
  response: { '~standard': DeviceSchema['~standard'] },
})

export const postProjectsIdDevicesBatchHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': InstancesBatchCreateInputSchema['~standard'] },
  response: { '~standard': BatchesListSchema['~standard'] },
})

export const getProjectsIdEventsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': EventListSchema['~standard'] },
})

export const getProjectsIdFacilitiesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': FacilityListSchema['~standard'] },
})

export const getProjectsIdFirmwareSetsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': FirmwareSetListResponseSchema['~standard'] },
})

export const getProjectsIdGlobalBgpRangesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': GlobalBgpRangeListSchema['~standard'] },
})

export const getProjectsIdHardwareReservationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'query?': 'string',
      'state?': FindProjectHardwareReservationsStateParameterSchema,
      'provisionable?': FindProjectHardwareReservationsProvisionableParameterSchema,
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': HardwareReservationListSchema['~standard'] },
})

export const getProjectsIdIpsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FindIPReservationsTypesParameterInnerSchema).array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': IPReservationListSchema['~standard'] },
})

export const postProjectsIdIpsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': RequestIPReservationRequestSchema['~standard'] },
  response: { '~standard': RequestIPReservation201ResponseSchema['~standard'] },
})

export const getProjectsIdLicensesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': LicenseListSchema['~standard'] },
})

export const postProjectsIdLicensesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': LicenseCreateInputSchema['~standard'] },
  response: { '~standard': LicenseSchema['~standard'] },
})

export const getProjectsIdPlansHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PlanListSchema['~standard'] },
})

export const getProjectsIdSpotMarketRequestsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': SpotMarketRequestListSchema['~standard'] },
})

export const postProjectsIdSpotMarketRequestsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': SpotMarketRequestCreateInputSchema['~standard'] },
  response: { '~standard': SpotMarketRequestSchema['~standard'] },
})

export const getProjectsIdSshKeysHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'query?': 'string',
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': SSHKeyListSchema['~standard'] },
})

export const postProjectsIdSshKeysHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': SSHKeyCreateInputSchema['~standard'] },
  response: { '~standard': SSHKeySchema['~standard'] },
})

export const postProjectsIdTransfersHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': TransferRequestInputSchema['~standard'] },
  response: { '~standard': TransferRequestSchema['~standard'] },
})

export const getProjectsIdUsagesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({ 'created[after]?': 'string', 'created[before]?': 'string' })['~standard'],
  },
  response: { '~standard': ProjectUsageListSchema['~standard'] },
})

export const getProjectsIdVirtualNetworksHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'facility?': 'string',
      'metro?': 'string',
    })['~standard'],
  },
  response: { '~standard': VirtualNetworkListSchema['~standard'] },
})

export const postProjectsIdVirtualNetworksHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': VirtualNetworkCreateInputSchema['~standard'] },
  response: { '~standard': VirtualNetworkSchema['~standard'] },
})

export const getProjectsIdVrfsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metro?': 'string',
    })['~standard'],
  },
  response: { '~standard': VrfListSchema['~standard'] },
})

export const postProjectsIdVrfsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': VrfCreateInputSchema['~standard'] },
  response: { '~standard': VrfSchema['~standard'] },
})

export const getProjectsProjectIdConnectionsHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': InterconnectionListSchema['~standard'] },
})

export const postProjectsProjectIdConnectionsHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': CreateOrganizationInterconnectionRequestSchema['~standard'] },
  response: { '~standard': InterconnectionSchema['~standard'] },
})

export const getProjectsProjectIdInvitationsHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': InvitationListSchema['~standard'] },
})

export const postProjectsProjectIdInvitationsHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': InvitationInputSchema['~standard'] },
  response: { '~standard': InvitationSchema['~standard'] },
})

export const getProjectsProjectIdIpsIdCustomdataHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string.uuid', id: 'string.uuid' })['~standard'] },
})

export const getProjectsProjectIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'search?': 'string',
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': MembershipListSchema['~standard'] },
})

export const getProjectsProjectIdMetalGatewaysHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': MetalGatewayListSchema['~standard'] },
})

export const postProjectsProjectIdMetalGatewaysHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  json: { '~standard': CreateMetalGatewayRequestSchema['~standard'] },
  response: { '~standard': FindMetalGatewayById200ResponseSchema['~standard'] },
})

export const getProjectsProjectIdSelfServiceReservationsHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'categories?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FindOrganizationDevicesCategoriesParameterInnerSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': SelfServiceReservationListSchema['~standard'] },
})

export const postProjectsProjectIdSelfServiceReservationsHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateSelfServiceReservationRequestSchema['~standard'] },
  response: { '~standard': SelfServiceReservationResponseSchema['~standard'] },
})

export const getProjectsProjectIdSelfServiceReservationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid', project_id: 'string.uuid' })['~standard'] },
  response: { '~standard': SelfServiceReservationResponseSchema['~standard'] },
})

export const postResetPasswordHandler = defineHandler({
  query: { '~standard': type({ email: 'string' })['~standard'] },
})

export const deleteResetPasswordHandler = defineHandler({
  response: { '~standard': NewPasswordSchema['~standard'] },
})

export const getRoutesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': VrfRouteSchema['~standard'] },
})

export const putRoutesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': VrfRouteUpdateInputSchema['~standard'] },
  response: { '~standard': VrfRouteSchema['~standard'] },
})

export const deleteRoutesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': VrfRouteSchema['~standard'] },
})

export const getRoutesIdEventsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': EventSchema['~standard'] },
})

export const getSpotMarketRequestsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': SpotMarketRequestSchema['~standard'] },
})

export const deleteSpotMarketRequestsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'force_termination?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getSshKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': SSHKeyListSchema['~standard'] },
})

export const postSshKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': SSHKeyCreateInputSchema['~standard'] },
  response: { '~standard': SSHKeySchema['~standard'] },
})

export const getSshKeysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': SSHKeySchema['~standard'] },
})

export const putSshKeysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': SSHKeyInputSchema['~standard'] },
  response: { '~standard': SSHKeySchema['~standard'] },
})

export const deleteSshKeysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const postSupportRequestsHandler = defineHandler({
  json: { '~standard': SupportRequestInputSchema['~standard'] },
})

export const getTransfersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': TransferRequestSchema['~standard'] },
})

export const putTransfersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const deleteTransfersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getUserHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const putUserHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': UserUpdateInputSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUserApiKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': AuthTokenListSchema['~standard'] },
})

export const postUserApiKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': AuthTokenInputSchema['~standard'] },
  response: { '~standard': AuthTokenSchema['~standard'] },
})

export const deleteUserApiKeysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const postUserOtpAppHandler = defineHandler({})

export const deleteUserOtpAppHandler = defineHandler({})

export const getUserOtpRecoveryCodesHandler = defineHandler({
  response: { '~standard': RecoveryCodeListSchema['~standard'] },
})

export const postUserOtpRecoveryCodesHandler = defineHandler({
  response: { '~standard': RecoveryCodeListSchema['~standard'] },
})

export const postUserOtpSmsHandler = defineHandler({})

export const deleteUserOtpSmsHandler = defineHandler({})

export const postUserOtpSmsReceiveHandler = defineHandler({})

export const postUserOtpVerifyOtpHandler = defineHandler({
  param: { '~standard': type({ otp: 'string' })['~standard'] },
})

export const postUserdataValidateHandler = defineHandler({
  query: { '~standard': type({ 'userdata?': 'string' })['~standard'] },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': UserListSchema['~standard'] },
})

export const postUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': UserCreateInputSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersIdCustomdataHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const putVerifyEmailHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': VerifyEmailSchema['~standard'] },
})

export const postVerifyEmailHandler = defineHandler({
  query: {
    '~standard': type({
      login: 'string',
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getVirtualCircuitsIdEventsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    })['~standard'],
  },
  response: { '~standard': EventSchema['~standard'] },
})

export const getVirtualCircuitsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': VirtualCircuitSchema['~standard'] },
})

export const putVirtualCircuitsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': VirtualCircuitUpdateInputSchema['~standard'] },
  response: { '~standard': VirtualCircuitSchema['~standard'] },
})

export const deleteVirtualCircuitsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': VirtualCircuitSchema['~standard'] },
})

export const getVirtualNetworksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': VirtualNetworkSchema['~standard'] },
})

export const deleteVirtualNetworksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': VirtualNetworkSchema['~standard'] },
})

export const getVrfsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': VrfSchema['~standard'] },
})

export const putVrfsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': VrfUpdateInputSchema['~standard'] },
  response: { '~standard': VrfSchema['~standard'] },
})

export const deleteVrfsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const getVrfsIdIpsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': VrfIpReservationListSchema['~standard'] },
})

export const getVrfsVrfIdIpsIdHandler = defineHandler({
  param: { '~standard': type({ vrf_id: 'string.uuid', id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': VrfIpReservationSchema['~standard'] },
})

export const getVrfsIdRoutesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': VrfRouteListSchema['~standard'] },
})

export const postVrfsIdRoutesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': VrfRouteCreateInputSchema['~standard'] },
  response: { '~standard': VrfRouteSchema['~standard'] },
})
