import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CoordinatesSchema = z
  .object({ latitude: z.string().exactOptional(), longitude: z.string().exactOptional() })
  .meta({ examples: [{ latitude: 'latitude', longitude: 'longitude' }] })

export type Coordinates = z.infer<typeof CoordinatesSchema>

export const AddressSchema = z
  .object({
    address: z.string(),
    address2: z.string().exactOptional(),
    city: z.string().exactOptional(),
    coordinates: CoordinatesSchema.exactOptional(),
    country: z.string(),
    state: z.string().exactOptional(),
    zip_code: z.string(),
  })
  .meta({
    examples: [
      {
        country: 'country',
        address: 'address',
        address2: 'address2',
        city: 'city',
        coordinates: { latitude: 'latitude', longitude: 'longitude' },
        state: 'state',
        zip_code: 'zip_code',
      },
    ],
  })

export type Address = z.infer<typeof AddressSchema>

export const AttributeDataSchema = z
  .object({
    latest: z
      .boolean()
      .meta({
        description:
          'Boolean flag to know if the firmware set is the latest for the model and vendor',
        readOnly: true,
      })
      .exactOptional(),
    model: z
      .string()
      .meta({ description: 'Model on which this firmware set can be applied', readOnly: true })
      .exactOptional(),
    vendor: z
      .string()
      .meta({ description: 'Vendor on which this firmware set can be applied', readOnly: true })
      .exactOptional(),
    plan: z
      .string()
      .meta({ description: 'Plan where the firmware set can be applied', readOnly: true })
      .exactOptional(),
  })
  .meta({ examples: [{ vendor: 'vendor', model: 'model', plan: 'plan', latest: true }] })

export type AttributeData = z.infer<typeof AttributeDataSchema>

export const AttributeSchema = z
  .object({
    namespace: z
      .string()
      .meta({ description: 'Attribute namespace', readOnly: true })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Datetime when the block was created.', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Datetime when the block was updated.', readOnly: true })
      .exactOptional(),
    data: AttributeDataSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        updated_at: '2000-01-23T04:56:07.000+00:00',
        data: { vendor: 'vendor', model: 'model', plan: 'plan', latest: true },
        namespace: 'namespace',
        created_at: '2000-01-23T04:56:07.000+00:00',
      },
    ],
  })

export type Attribute = z.infer<typeof AttributeSchema>

export const HrefSchema = z.object({ href: z.string() }).meta({ examples: [{ href: 'href' }] })

export type Href = z.infer<typeof HrefSchema>

export const OrganizationSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    billing_address: AddressSchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    credit_amount: z.float32().exactOptional(),
    customdata: z.object({}).exactOptional(),
    description: z.string().exactOptional(),
    enforce_2fa_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
      })
      .exactOptional(),
    id: z.uuid().exactOptional(),
    logo: z.string().exactOptional(),
    members: z.array(HrefSchema).exactOptional(),
    memberships: z.array(HrefSchema).exactOptional(),
    name: z.string().exactOptional(),
    projects: z.array(HrefSchema).exactOptional(),
    terms: z.int().exactOptional(),
    twitter: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    website: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        website: 'website',
        address: {
          country: 'country',
          address: 'address',
          address2: 'address2',
          city: 'city',
          coordinates: { latitude: 'latitude', longitude: 'longitude' },
          state: 'state',
          zip_code: 'zip_code',
        },
        projects: [{ href: 'href' }, { href: 'href' }],
        credit_amount: 1.4658129,
        created_at: '2000-01-23T04:56:07.000+00:00',
        description: 'description',
        billing_address: {
          country: 'country',
          address: 'address',
          address2: 'address2',
          city: 'city',
          coordinates: { latitude: 'latitude', longitude: 'longitude' },
          state: 'state',
          zip_code: 'zip_code',
        },
        memberships: [{ href: 'href' }, { href: 'href' }],
        enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
        twitter: 'twitter',
        updated_at: '2000-01-23T04:56:07.000+00:00',
        terms: 5,
        members: [{ href: 'href' }, { href: 'href' }],
        name: 'name',
        logo: 'logo',
        customdata: '{}',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  })

export type Organization = z.infer<typeof OrganizationSchema>

export const ProjectTypeSchema = z
  .enum(['default', 'vmce'])
  .meta({
    description:
      'The type of the project. Projects of type `vmce` are part of an in development feature and not available to all customers.',
  })

export type ProjectType = z.infer<typeof ProjectTypeSchema>

export const ProjectSchema = z
  .object({
    bgp_config: HrefSchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    customdata: z.object({}).exactOptional(),
    devices: z.array(HrefSchema).exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    invitations: z.array(HrefSchema).exactOptional(),
    max_devices: z.object({}).exactOptional(),
    members: z.array(HrefSchema).exactOptional(),
    memberships: z.array(HrefSchema).exactOptional(),
    name: z
      .string()
      .min(1)
      .max(80)
      .meta({
        description:
          'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
      })
      .exactOptional(),
    network_status: z.object({}).exactOptional(),
    organization: OrganizationSchema.exactOptional(),
    payment_method: HrefSchema.exactOptional(),
    ssh_keys: z.array(HrefSchema).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    volumes: z.array(HrefSchema).exactOptional(),
    type: ProjectTypeSchema.exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      {
        devices: [{ href: 'href' }, { href: 'href' }],
        volumes: [{ href: 'href' }, { href: 'href' }],
        created_at: '2000-01-23T04:56:07.000+00:00',
        type: null,
        memberships: [{ href: 'href' }, { href: 'href' }],
        bgp_config: { href: 'href' },
        tags: ['tags', 'tags'],
        max_devices: '{}',
        ssh_keys: [{ href: 'href' }, { href: 'href' }],
        updated_at: '2000-01-23T04:56:07.000+00:00',
        invitations: [{ href: 'href' }, { href: 'href' }],
        members: [{ href: 'href' }, { href: 'href' }],
        organization: {
          website: 'website',
          address: {
            country: 'country',
            address: 'address',
            address2: 'address2',
            city: 'city',
            coordinates: { latitude: 'latitude', longitude: 'longitude' },
            state: 'state',
            zip_code: 'zip_code',
          },
          projects: [{ href: 'href' }, { href: 'href' }],
          credit_amount: 1.4658129,
          created_at: '2000-01-23T04:56:07.000+00:00',
          description: 'description',
          billing_address: {
            country: 'country',
            address: 'address',
            address2: 'address2',
            city: 'city',
            coordinates: { latitude: 'latitude', longitude: 'longitude' },
            state: 'state',
            zip_code: 'zip_code',
          },
          memberships: [{ href: 'href' }, { href: 'href' }],
          enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
          twitter: 'twitter',
          updated_at: '2000-01-23T04:56:07.000+00:00',
          terms: 5,
          members: [{ href: 'href' }, { href: 'href' }],
          name: 'name',
          logo: 'logo',
          customdata: '{}',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
        name: 'name',
        network_status: '{}',
        customdata: '{}',
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payment_method: { href: 'href' },
      },
    ],
  })

export type Project = z.infer<typeof ProjectSchema>

export const AuthTokenProjectSchema = z.intersection(
  ProjectSchema,
  z.object({}).meta({ description: 'Available only for project tokens' }),
)

export type AuthTokenProject = z.infer<typeof AuthTokenProjectSchema>

export const UserSchema = z
  .object({
    avatar_thumb_url: z.string().exactOptional(),
    avatar_url: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    customdata: z.object({}).exactOptional(),
    default_organization_id: z.uuid().exactOptional(),
    default_project_id: z.uuid().exactOptional(),
    email: z.string().exactOptional(),
    emails: z.array(HrefSchema).exactOptional(),
    first_name: z.string().exactOptional(),
    fraud_score: z.string().exactOptional(),
    full_name: z.string().exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    last_login_at: z.iso.datetime({ offset: true }).exactOptional(),
    last_name: z.string().exactOptional(),
    max_organizations: z.int().exactOptional(),
    max_projects: z.int().exactOptional(),
    phone_number: z.string().exactOptional(),
    short_id: z.string().exactOptional(),
    timezone: z.string().exactOptional(),
    two_factor_auth: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    examples: [
      {
        avatar_thumb_url: 'avatar_thumb_url',
        last_login_at: '2000-01-23T04:56:07.000+00:00',
        max_projects: 2,
        timezone: 'timezone',
        default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        created_at: '2000-01-23T04:56:07.000+00:00',
        last_name: 'last_name',
        short_id: 'short_id',
        fraud_score: 'fraud_score',
        emails: [{ href: 'href' }, { href: 'href' }],
        default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        full_name: 'full_name',
        avatar_url: 'avatar_url',
        updated_at: '2000-01-23T04:56:07.000+00:00',
        phone_number: 'phone_number',
        customdata: '{}',
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        first_name: 'first_name',
        max_organizations: 3,
        two_factor_auth: 'two_factor_auth',
        email: 'email',
      },
    ],
  })

export type User = z.infer<typeof UserSchema>

export const AuthTokenUserSchema = z.intersection(
  UserSchema,
  z.object({}).meta({ description: 'Available only for user tokens' }),
)

export type AuthTokenUser = z.infer<typeof AuthTokenUserSchema>

export const AuthTokenSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    description: z.string().meta({ description: 'Available only for API keys' }).exactOptional(),
    id: z.uuid().exactOptional(),
    project: AuthTokenProjectSchema.exactOptional(),
    read_only: z.boolean().exactOptional(),
    token: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    user: AuthTokenUserSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        updated_at: '2000-01-23T04:56:07.000+00:00',
        read_only: true,
        created_at: '2000-01-23T04:56:07.000+00:00',
        description: 'description',
        project: null,
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        user: null,
        token: 'token',
      },
    ],
  })

export type AuthToken = z.infer<typeof AuthTokenSchema>

export const AuthTokenInputSchema = z
  .object({ description: z.string().exactOptional(), read_only: z.boolean().exactOptional() })
  .meta({ examples: [{ read_only: true, description: 'description' }] })

export type AuthTokenInput = z.infer<typeof AuthTokenInputSchema>

export const AuthTokenListSchema = z
  .object({ api_keys: z.array(AuthTokenSchema).exactOptional() })
  .meta({
    examples: [
      {
        api_keys: [
          {
            updated_at: '2000-01-23T04:56:07.000+00:00',
            read_only: true,
            created_at: '2000-01-23T04:56:07.000+00:00',
            description: 'description',
            project: null,
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            user: null,
            token: 'token',
          },
          {
            updated_at: '2000-01-23T04:56:07.000+00:00',
            read_only: true,
            created_at: '2000-01-23T04:56:07.000+00:00',
            description: 'description',
            project: null,
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            user: null,
            token: 'token',
          },
        ],
      },
    ],
  })

export type AuthTokenList = z.infer<typeof AuthTokenListSchema>

export const BGPSessionInputAddressFamilySchema = z
  .enum(['ipv4', 'ipv6'])
  .meta({ description: 'Address family for BGP session.', examples: ['ipv4'] })

export type BGPSessionInputAddressFamily = z.infer<typeof BGPSessionInputAddressFamilySchema>

export const BGPSessionInputSchema = z
  .object({
    address_family: BGPSessionInputAddressFamilySchema.exactOptional(),
    default_route: z
      .boolean()
      .default(false)
      .meta({ description: 'Set the default route policy.' })
      .exactOptional(),
  })
  .meta({ examples: [{ address_family: 'ipv4', default_route: false }] })

export type BGPSessionInput = z.infer<typeof BGPSessionInputSchema>

export const BatchSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    devices: z.array(HrefSchema).exactOptional(),
    error_messages: z.array(z.string()).exactOptional(),
    id: z.uuid().exactOptional(),
    project: HrefSchema.exactOptional(),
    quantity: z.int().exactOptional(),
    state: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    examples: [
      {
        quantity: 0,
        updated_at: '2000-01-23T04:56:07.000+00:00',
        devices: [{ href: 'href' }, { href: 'href' }],
        created_at: '2000-01-23T04:56:07.000+00:00',
        project: { href: 'href' },
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        state: 'state',
        error_messages: ['error_messages', 'error_messages'],
      },
    ],
  })

export type Batch = z.infer<typeof BatchSchema>

export const BatchesListSchema = z.object({ batches: z.array(BatchSchema).exactOptional() }).meta({
  examples: [
    {
      batches: [
        {
          quantity: 0,
          updated_at: '2000-01-23T04:56:07.000+00:00',
          devices: [{ href: 'href' }, { href: 'href' }],
          created_at: '2000-01-23T04:56:07.000+00:00',
          project: { href: 'href' },
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          state: 'state',
          error_messages: ['error_messages', 'error_messages'],
        },
        {
          quantity: 0,
          updated_at: '2000-01-23T04:56:07.000+00:00',
          devices: [{ href: 'href' }, { href: 'href' }],
          created_at: '2000-01-23T04:56:07.000+00:00',
          project: { href: 'href' },
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          state: 'state',
          error_messages: ['error_messages', 'error_messages'],
        },
      ],
    },
  ],
})

export type BatchesList = z.infer<typeof BatchesListSchema>

export const BgpConfigDeploymentTypeSchema = z
  .enum(['global', 'local'])
  .meta({
    description:
      'In a Local BGP deployment, a customer uses an internal ASN to control routes within a single Equinix Metal datacenter. This means that the routes are never advertised to the global Internet. Global BGP, on the other hand, requires a customer to have a registered ASN and IP space.\n',
    examples: ['local'],
  })

export type BgpConfigDeploymentType = z.infer<typeof BgpConfigDeploymentTypeSchema>

export const GlobalBgpRangeSchema = z
  .object({
    address_family: z.int().exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    project: HrefSchema.exactOptional(),
    range: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        address_family: 6,
        project: { href: 'href' },
        range: 'range',
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  })

export type GlobalBgpRange = z.infer<typeof GlobalBgpRangeSchema>

export const BgpSessionAddressFamilySchema = z.enum(['ipv4', 'ipv6'])

export type BgpSessionAddressFamily = z.infer<typeof BgpSessionAddressFamilySchema>

export const BgpSessionSchema = z
  .object({
    address_family: BgpSessionAddressFamilySchema,
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    default_route: z.boolean().exactOptional(),
    device: HrefSchema.exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    learned_routes: z
      .array(z.string().meta({ description: 'IPv4 or IPv6 range', examples: ['10.32.16.0/31'] }))
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          ' The status of the BGP Session. Multiple status values may be reported when the device is connected to multiple switches, one value per switch. Each status will start with "unknown" and progress to "up" or "down" depending on the connected device. Subsequent "unknown" values indicate a problem acquiring status from the switch. ',
      })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    examples: [
      {
        address_family: null,
        updated_at: '2000-01-23T04:56:07.000+00:00',
        created_at: '2000-01-23T04:56:07.000+00:00',
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        default_route: true,
        device: { href: 'href' },
        learned_routes: ['10.32.16.0/31', '10.32.16.0/31'],
        status: 'status',
      },
    ],
  })

export type BgpSession = z.infer<typeof BgpSessionSchema>

export const BgpConfigStatusSchema = z
  .enum(['requested', 'enabled', 'disabled'])
  .meta({
    description:
      'Status of the BGP Config. Status "requested" is valid only with the "global" deployment_type.',
  })

export type BgpConfigStatus = z.infer<typeof BgpConfigStatusSchema>

export const BgpConfigSchema = z
  .object({
    asn: z
      .int32()
      .meta({
        description:
          'Autonomous System Number. ASN is required with Global BGP. With Local BGP the private ASN, 65000, is assigned.',
        examples: [65000],
      })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    deployment_type: BgpConfigDeploymentTypeSchema.exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    max_prefix: z
      .int()
      .default(10)
      .meta({ description: 'The maximum number of route filters allowed per server' })
      .exactOptional(),
    md5: z
      .string()
      .nullable()
      .meta({ description: '(Optional) Password for BGP session in plaintext (not a checksum)' })
      .exactOptional(),
    project: HrefSchema.exactOptional(),
    ranges: z
      .array(GlobalBgpRangeSchema)
      .meta({
        description: 'The IP block ranges associated to the ASN (Populated in Global BGP only)',
      })
      .exactOptional(),
    requested_at: z.iso.datetime({ offset: true }).exactOptional(),
    route_object: z
      .string()
      .meta({
        description: 'Specifies AS-MACRO (aka AS-SET) to use when building client route filters',
      })
      .exactOptional(),
    sessions: z
      .array(BgpSessionSchema)
      .meta({
        description:
          'The direct connections between neighboring routers that want to exchange routing information.',
      })
      .exactOptional(),
    status: BgpConfigStatusSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        sessions: [
          {
            address_family: null,
            updated_at: '2000-01-23T04:56:07.000+00:00',
            created_at: '2000-01-23T04:56:07.000+00:00',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            default_route: true,
            device: { href: 'href' },
            learned_routes: ['10.32.16.0/31', '10.32.16.0/31'],
            status: 'status',
          },
          {
            address_family: null,
            updated_at: '2000-01-23T04:56:07.000+00:00',
            created_at: '2000-01-23T04:56:07.000+00:00',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            default_route: true,
            device: { href: 'href' },
            learned_routes: ['10.32.16.0/31', '10.32.16.0/31'],
            status: 'status',
          },
        ],
        ranges: [
          {
            address_family: 6,
            project: { href: 'href' },
            range: 'range',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          {
            address_family: 6,
            project: { href: 'href' },
            range: 'range',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
        ],
        created_at: '2000-01-23T04:56:07.000+00:00',
        max_prefix: 0,
        project: { href: 'href' },
        route_object: 'route_object',
        deployment_type: 'local',
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        asn: 65000,
        md5: 'md5',
        requested_at: '2000-01-23T04:56:07.000+00:00',
        status: null,
      },
    ],
  })

export type BgpConfig = z.infer<typeof BgpConfigSchema>

export const BgpConfigRequestInputDeploymentTypeSchema = z
  .enum(['local', 'global'])
  .meta({
    description:
      'Wether the BGP deployment is local or global. Local deployments are configured immediately. Global deployments will need to be reviewed by Equinix Metal engineers.',
    examples: ['local'],
  })

export type BgpConfigRequestInputDeploymentType = z.infer<
  typeof BgpConfigRequestInputDeploymentTypeSchema
>

export const BgpConfigRequestInputSchema = z
  .object({
    asn: z
      .int()
      .min(0)
      .max(4294967295)
      .meta({
        description: 'Autonomous System Number for local BGP deployment.',
        examples: [65000],
      }),
    deployment_type: BgpConfigRequestInputDeploymentTypeSchema,
    md5: z
      .string()
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{10,20}$/)
      .meta({
        description:
          'The plaintext password to share between BGP neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
      })
      .exactOptional(),
    use_case: z
      .string()
      .meta({ description: 'A use case explanation (necessary for global BGP request review).' })
      .exactOptional(),
  })
  .meta({ examples: [{ use_case: 'use_case', deployment_type: 'local', asn: 65000, md5: 'md5' }] })

export type BgpConfigRequestInput = z.infer<typeof BgpConfigRequestInputSchema>

export const MetalGatewayStateSchema = z
  .enum(['ready', 'active', 'deleting'])
  .meta({
    description:
      "The current state of the Metal Gateway. 'Ready' indicates the gateway record has been configured, but is currently not active on the network. 'Active' indicates the gateway has been configured on the network. 'Deleting' is a temporary state used to indicate that the gateway is in the process of being un-configured from the network, after which the gateway record will be deleted.",
  })

export type MetalGatewayState = z.infer<typeof MetalGatewayStateSchema>

export const MetalGatewayLiteSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    gateway_address: z
      .string()
      .meta({
        description:
          'The gateway address with subnet CIDR value for this Metal Gateway. For example, a Metal Gateway using an IP reservation with block 10.1.2.0/27 would have a gateway address of 10.1.2.1/27.',
        examples: ['10.1.2.1/27'],
      })
      .exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    state: MetalGatewayStateSchema.exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    vlan: z
      .int()
      .meta({
        description: 'The VLAN id of the Virtual Network record associated to this Metal Gateway.',
        examples: [1001],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        gateway_address: '10.1.2.1/27',
        updated_at: '2000-01-23T04:56:07.000+00:00',
        vlan: 1001,
        created_at: '2000-01-23T04:56:07.000+00:00',
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        state: null,
      },
    ],
  })

export type MetalGatewayLite = z.infer<typeof MetalGatewayLiteSchema>

export const VrfIpReservationTypeSchema = z.literal('vrf')

export type VrfIpReservationType = z.infer<typeof VrfIpReservationTypeSchema>

export const VrfVirtualCircuitStatusSchema = z
  .enum([
    'pending',
    'waiting_on_peering_details',
    'activating',
    'changing_peering_details',
    'deactivating',
    'deleting',
    'active',
    'expired',
    'activation_failed',
    'changing_peering_details_failed',
    'deactivation_failed',
    'delete_failed',
  ])
  .meta({
    description:
      "The status changes of a VRF virtual circuit are generally the same as Virtual Circuits that aren't in a VRF. However, for VRF Virtual Circuits on Fabric VCs, the status will change to 'waiting_on_peering_details' once the Fabric service token associated with the virtual circuit has been redeemed on Fabric, and Metal has found the associated Fabric connection. At this point, users can update the subnet, MD5 password, customer IP and/or metal IP accordingly. For VRF Virtual Circuits on Dedicated Ports, we require all peering details to be set on creation of a VRF Virtual Circuit. The status will change to `changing_peering_details` whenever an active VRF Virtual Circuit has any of its peering details updated.",
  })

export type VrfVirtualCircuitStatus = z.infer<typeof VrfVirtualCircuitStatusSchema>

export const MetroSchema = z
  .object({
    code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        country: 'country',
        code: 'code',
        name: 'name',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  })

export type Metro = z.infer<typeof MetroSchema>

type VrfType = {
  id?: string
  name?: string
  description?: string
  bill?: boolean
  bgp_dynamic_neighbors_enabled?: boolean
  bgp_dynamic_neighbors_export_route_map?: boolean
  bgp_dynamic_neighbors_bfd_enabled?: boolean
  local_asn?: number
  virtual_circuits?: z.infer<typeof VrfVirtualCircuitSchema>[]
  ip_ranges?: string[]
  project?: z.infer<typeof ProjectSchema>
  metro?: z.infer<typeof MetroSchema>
  created_by?: z.infer<typeof UserSchema>
  href?: string
  created_at?: string
  updated_at?: string
  tags?: string[]
}

export const VrfSchema: z.ZodType<VrfType> = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional field that can be set to describe the VRF' })
      .exactOptional(),
    bill: z
      .boolean()
      .default(false)
      .meta({
        description:
          'True if the VRF is being billed. Usage will start when the first VRF Virtual Circuit is active, and will only stop when the VRF has been deleted.',
      })
      .exactOptional(),
    bgp_dynamic_neighbors_enabled: z
      .boolean()
      .meta({ description: 'Toggle to enable the dynamic bgp neighbors feature on the VRF' })
      .exactOptional(),
    bgp_dynamic_neighbors_export_route_map: z
      .boolean()
      .meta({ description: 'Toggle to export the VRF route-map to the dynamic bgp neighbors' })
      .exactOptional(),
    bgp_dynamic_neighbors_bfd_enabled: z
      .boolean()
      .meta({ description: 'Toggle BFD on dynamic bgp neighbors sessions' })
      .exactOptional(),
    local_asn: z
      .int32()
      .meta({ description: 'A 4-byte ASN associated with the VRF.' })
      .exactOptional(),
    virtual_circuits: z
      .array(z.lazy(() => VrfVirtualCircuitSchema))
      .meta({ description: 'Virtual circuits that are in the VRF' })
      .exactOptional(),
    ip_ranges: z
      .array(z.string())
      .meta({
        description: 'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"].',
      })
      .exactOptional(),
    project: ProjectSchema.exactOptional(),
    metro: MetroSchema.exactOptional(),
    created_by: UserSchema.exactOptional(),
    href: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      {
        bgp_dynamic_neighbors_export_route_map: true,
        bgp_dynamic_neighbors_bfd_enabled: true,
        local_asn: 5,
        description: 'description',
        bill: false,
        bgp_dynamic_neighbors_enabled: true,
        project: {
          devices: [{ href: 'href' }, { href: 'href' }],
          volumes: [{ href: 'href' }, { href: 'href' }],
          created_at: '2000-01-23T04:56:07.000+00:00',
          type: null,
          memberships: [{ href: 'href' }, { href: 'href' }],
          bgp_config: { href: 'href' },
          tags: ['tags', 'tags'],
          max_devices: '{}',
          ssh_keys: [{ href: 'href' }, { href: 'href' }],
          updated_at: '2000-01-23T04:56:07.000+00:00',
          invitations: [{ href: 'href' }, { href: 'href' }],
          members: [{ href: 'href' }, { href: 'href' }],
          organization: {
            website: 'website',
            address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            projects: [{ href: 'href' }, { href: 'href' }],
            credit_amount: 1.4658129,
            created_at: '2000-01-23T04:56:07.000+00:00',
            description: 'description',
            billing_address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            memberships: [{ href: 'href' }, { href: 'href' }],
            enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
            twitter: 'twitter',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            terms: 5,
            members: [{ href: 'href' }, { href: 'href' }],
            name: 'name',
            logo: 'logo',
            customdata: '{}',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          name: 'name',
          network_status: '{}',
          customdata: '{}',
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          payment_method: { href: 'href' },
        },
        created_at: '2000-01-23T04:56:07.000+00:00',
        created_by: {
          avatar_thumb_url: 'avatar_thumb_url',
          last_login_at: '2000-01-23T04:56:07.000+00:00',
          max_projects: 2,
          timezone: 'timezone',
          default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          created_at: '2000-01-23T04:56:07.000+00:00',
          last_name: 'last_name',
          short_id: 'short_id',
          fraud_score: 'fraud_score',
          emails: [{ href: 'href' }, { href: 'href' }],
          default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          full_name: 'full_name',
          avatar_url: 'avatar_url',
          updated_at: '2000-01-23T04:56:07.000+00:00',
          phone_number: 'phone_number',
          customdata: '{}',
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          first_name: 'first_name',
          max_organizations: 3,
          two_factor_auth: 'two_factor_auth',
          email: 'email',
        },
        tags: ['tags', 'tags'],
        updated_at: '2000-01-23T04:56:07.000+00:00',
        virtual_circuits: [
          {
            subnet: '12.0.0.0/30',
            customer_ip: '12.0.0.2',
            description: 'description',
            project: { href: 'href' },
            created_at: '2000-01-23T04:56:07.000+00:00',
            vrf: null,
            type: null,
            metal_ip: '12.0.0.1',
            speed: 9,
            tags: ['tags', 'tags'],
            nni_vlan: 2,
            updated_at: '2000-01-23T04:56:07.000+00:00',
            port: { href: 'href' },
            name: 'name',
            peer_asn: 7,
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            md5: 'md5',
            status: null,
          },
          {
            subnet: '12.0.0.0/30',
            customer_ip: '12.0.0.2',
            description: 'description',
            project: { href: 'href' },
            created_at: '2000-01-23T04:56:07.000+00:00',
            vrf: null,
            type: null,
            metal_ip: '12.0.0.1',
            speed: 9,
            tags: ['tags', 'tags'],
            nni_vlan: 2,
            updated_at: '2000-01-23T04:56:07.000+00:00',
            port: { href: 'href' },
            name: 'name',
            peer_asn: 7,
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            md5: 'md5',
            status: null,
          },
        ],
        ip_ranges: ['ip_ranges', 'ip_ranges'],
        metro: {
          country: 'country',
          code: 'code',
          name: 'name',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
        name: 'name',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        href: 'href',
      },
    ],
  })

export type Vrf = z.infer<typeof VrfSchema>

type VrfVirtualCircuitType = {
  customer_ip?: string
  description?: string
  id?: string
  md5?: string
  metal_ip?: string
  name?: string
  port?: z.infer<typeof HrefSchema>
  nni_vlan?: number
  peer_asn?: number
  project?: z.infer<typeof HrefSchema>
  speed?: number
  status?: z.infer<typeof VrfVirtualCircuitStatusSchema>
  subnet?: string
  tags?: string[]
  type?: z.infer<typeof VrfIpReservationTypeSchema>
  vrf: z.infer<typeof VrfSchema>
  created_at?: string
  updated_at?: string
}

export const VrfVirtualCircuitSchema: z.ZodType<VrfVirtualCircuitType> = z
  .object({
    customer_ip: z
      .string()
      .meta({
        description:
          'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
        examples: ['12.0.0.2'],
      })
      .exactOptional(),
    description: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    md5: z
      .string()
      .meta({ description: 'The MD5 password for the BGP peering in plaintext (not a checksum).' })
      .exactOptional(),
    metal_ip: z
      .string()
      .meta({
        description:
          'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
        examples: ['12.0.0.1'],
      })
      .exactOptional(),
    name: z.string().exactOptional(),
    port: HrefSchema.exactOptional(),
    nni_vlan: z.int().exactOptional(),
    peer_asn: z
      .int()
      .meta({ description: 'The peer ASN that will be used with the VRF on the Virtual Circuit.' })
      .exactOptional(),
    project: HrefSchema.exactOptional(),
    speed: z.int().meta({ description: 'integer representing bps speed' }).exactOptional(),
    status: VrfVirtualCircuitStatusSchema.exactOptional(),
    subnet: z
      .string()
      .meta({
        description:
          'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP.',
        examples: ['12.0.0.0/30'],
      })
      .exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    type: VrfIpReservationTypeSchema.exactOptional(),
    vrf: z.lazy(() => VrfSchema),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    examples: [
      {
        subnet: '12.0.0.0/30',
        customer_ip: '12.0.0.2',
        description: 'description',
        project: { href: 'href' },
        created_at: '2000-01-23T04:56:07.000+00:00',
        vrf: null,
        type: null,
        metal_ip: '12.0.0.1',
        speed: 9,
        tags: ['tags', 'tags'],
        nni_vlan: 2,
        updated_at: '2000-01-23T04:56:07.000+00:00',
        port: { href: 'href' },
        name: 'name',
        peer_asn: 7,
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        md5: 'md5',
        status: null,
      },
    ],
  })

export type VrfVirtualCircuit = z.infer<typeof VrfVirtualCircuitSchema>

export const VrfIpReservationSchema = z
  .object({
    address_family: z.int().exactOptional(),
    cidr: z.int().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: HrefSchema.exactOptional(),
    details: z.string().exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    metal_gateway: MetalGatewayLiteSchema.exactOptional(),
    netmask: z.string().exactOptional(),
    network: z.string().exactOptional(),
    project: ProjectSchema.exactOptional(),
    state: z.string().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    type: VrfIpReservationTypeSchema,
    vrf: VrfSchema,
    public: z.boolean().exactOptional(),
    management: z.boolean().exactOptional(),
    manageable: z.boolean().exactOptional(),
    customdata: z.object({}).exactOptional(),
    bill: z.boolean().exactOptional(),
    project_lite: ProjectSchema.exactOptional(),
    address: z.string().exactOptional(),
    gateway: z.string().exactOptional(),
    metro: MetroSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        address: 'address',
        created_at: '2000-01-23T04:56:07.000+00:00',
        project: {
          devices: [{ href: 'href' }, { href: 'href' }],
          volumes: [{ href: 'href' }, { href: 'href' }],
          created_at: '2000-01-23T04:56:07.000+00:00',
          type: null,
          memberships: [{ href: 'href' }, { href: 'href' }],
          bgp_config: { href: 'href' },
          tags: ['tags', 'tags'],
          max_devices: '{}',
          ssh_keys: [{ href: 'href' }, { href: 'href' }],
          updated_at: '2000-01-23T04:56:07.000+00:00',
          invitations: [{ href: 'href' }, { href: 'href' }],
          members: [{ href: 'href' }, { href: 'href' }],
          organization: {
            website: 'website',
            address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            projects: [{ href: 'href' }, { href: 'href' }],
            credit_amount: 1.4658129,
            created_at: '2000-01-23T04:56:07.000+00:00',
            description: 'description',
            billing_address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            memberships: [{ href: 'href' }, { href: 'href' }],
            enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
            twitter: 'twitter',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            terms: 5,
            members: [{ href: 'href' }, { href: 'href' }],
            name: 'name',
            logo: 'logo',
            customdata: '{}',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          name: 'name',
          network_status: '{}',
          customdata: '{}',
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          payment_method: { href: 'href' },
        },
        bill: true,
        project_lite: {
          devices: [{ href: 'href' }, { href: 'href' }],
          volumes: [{ href: 'href' }, { href: 'href' }],
          created_at: '2000-01-23T04:56:07.000+00:00',
          type: null,
          memberships: [{ href: 'href' }, { href: 'href' }],
          bgp_config: { href: 'href' },
          tags: ['tags', 'tags'],
          max_devices: '{}',
          ssh_keys: [{ href: 'href' }, { href: 'href' }],
          updated_at: '2000-01-23T04:56:07.000+00:00',
          invitations: [{ href: 'href' }, { href: 'href' }],
          members: [{ href: 'href' }, { href: 'href' }],
          organization: {
            website: 'website',
            address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            projects: [{ href: 'href' }, { href: 'href' }],
            credit_amount: 1.4658129,
            created_at: '2000-01-23T04:56:07.000+00:00',
            description: 'description',
            billing_address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            memberships: [{ href: 'href' }, { href: 'href' }],
            enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
            twitter: 'twitter',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            terms: 5,
            members: [{ href: 'href' }, { href: 'href' }],
            name: 'name',
            logo: 'logo',
            customdata: '{}',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          name: 'name',
          network_status: '{}',
          customdata: '{}',
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          payment_method: { href: 'href' },
        },
        vrf: {
          bgp_dynamic_neighbors_export_route_map: true,
          bgp_dynamic_neighbors_bfd_enabled: true,
          local_asn: 5,
          description: 'description',
          bill: false,
          bgp_dynamic_neighbors_enabled: true,
          project: {
            devices: [{ href: 'href' }, { href: 'href' }],
            volumes: [{ href: 'href' }, { href: 'href' }],
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            memberships: [{ href: 'href' }, { href: 'href' }],
            bgp_config: { href: 'href' },
            tags: ['tags', 'tags'],
            max_devices: '{}',
            ssh_keys: [{ href: 'href' }, { href: 'href' }],
            updated_at: '2000-01-23T04:56:07.000+00:00',
            invitations: [{ href: 'href' }, { href: 'href' }],
            members: [{ href: 'href' }, { href: 'href' }],
            organization: {
              website: 'website',
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              projects: [{ href: 'href' }, { href: 'href' }],
              credit_amount: 1.4658129,
              created_at: '2000-01-23T04:56:07.000+00:00',
              description: 'description',
              billing_address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              memberships: [{ href: 'href' }, { href: 'href' }],
              enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
              twitter: 'twitter',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              terms: 5,
              members: [{ href: 'href' }, { href: 'href' }],
              name: 'name',
              logo: 'logo',
              customdata: '{}',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            name: 'name',
            network_status: '{}',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payment_method: { href: 'href' },
          },
          created_at: '2000-01-23T04:56:07.000+00:00',
          created_by: {
            avatar_thumb_url: 'avatar_thumb_url',
            last_login_at: '2000-01-23T04:56:07.000+00:00',
            max_projects: 2,
            timezone: 'timezone',
            default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            created_at: '2000-01-23T04:56:07.000+00:00',
            last_name: 'last_name',
            short_id: 'short_id',
            fraud_score: 'fraud_score',
            emails: [{ href: 'href' }, { href: 'href' }],
            default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            full_name: 'full_name',
            avatar_url: 'avatar_url',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            phone_number: 'phone_number',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            first_name: 'first_name',
            max_organizations: 3,
            two_factor_auth: 'two_factor_auth',
            email: 'email',
          },
          tags: ['tags', 'tags'],
          updated_at: '2000-01-23T04:56:07.000+00:00',
          virtual_circuits: [
            {
              subnet: '12.0.0.0/30',
              customer_ip: '12.0.0.2',
              description: 'description',
              project: { href: 'href' },
              created_at: '2000-01-23T04:56:07.000+00:00',
              vrf: null,
              type: null,
              metal_ip: '12.0.0.1',
              speed: 9,
              tags: ['tags', 'tags'],
              nni_vlan: 2,
              updated_at: '2000-01-23T04:56:07.000+00:00',
              port: { href: 'href' },
              name: 'name',
              peer_asn: 7,
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              md5: 'md5',
              status: null,
            },
            {
              subnet: '12.0.0.0/30',
              customer_ip: '12.0.0.2',
              description: 'description',
              project: { href: 'href' },
              created_at: '2000-01-23T04:56:07.000+00:00',
              vrf: null,
              type: null,
              metal_ip: '12.0.0.1',
              speed: 9,
              tags: ['tags', 'tags'],
              nni_vlan: 2,
              updated_at: '2000-01-23T04:56:07.000+00:00',
              port: { href: 'href' },
              name: 'name',
              peer_asn: 7,
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              md5: 'md5',
              status: null,
            },
          ],
          ip_ranges: ['ip_ranges', 'ip_ranges'],
          metro: {
            country: 'country',
            code: 'code',
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          name: 'name',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          href: 'href',
        },
        type: null,
        created_by: { href: 'href' },
        network: 'network',
        tags: ['tags', 'tags'],
        manageable: true,
        metal_gateway: {
          gateway_address: '10.1.2.1/27',
          updated_at: '2000-01-23T04:56:07.000+00:00',
          vlan: 1001,
          created_at: '2000-01-23T04:56:07.000+00:00',
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          state: null,
        },
        address_family: 0,
        public: true,
        netmask: 'netmask',
        management: true,
        metro: {
          country: 'country',
          code: 'code',
          name: 'name',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
        cidr: 6,
        details: 'details',
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        state: 'state',
        customdata: '{}',
        gateway: 'gateway',
      },
    ],
  })

export type VrfIpReservation = z.infer<typeof VrfIpReservationSchema>

export const VirtualNetworkSchema = z
  .object({
    assigned_to: HrefSchema.exactOptional(),
    assigned_to_virtual_circuit: z
      .boolean()
      .meta({
        description: 'True if the virtual network is attached to a virtual circuit. False if not.',
      })
      .exactOptional(),
    description: z.string().exactOptional(),
    facility: HrefSchema.exactOptional(),
    href: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.uuid().exactOptional(),
    instances: z
      .array(HrefSchema)
      .meta({
        description: 'A list of instances with ports currently associated to this Virtual Network.',
      })
      .exactOptional(),
    metal_gateways: z
      .array(MetalGatewayLiteSchema)
      .meta({
        description: 'A list of metal gateways currently associated to this Virtual Network.',
      })
      .exactOptional(),
    metro: HrefSchema.exactOptional(),
    metro_code: z
      .string()
      .meta({
        description: 'The Metro code of the metro in which this Virtual Network is defined.',
      })
      .exactOptional(),
    vxlan: z.int().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      {
        vxlan: 4,
        instances: [{ href: 'href' }, { href: 'href' }],
        description: 'description',
        created_at: '2000-01-23T04:56:07.000+00:00',
        assigned_to_virtual_circuit: true,
        tags: ['tags', 'tags'],
        metal_gateways: [
          {
            gateway_address: '10.1.2.1/27',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            vlan: 1001,
            created_at: '2000-01-23T04:56:07.000+00:00',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: null,
          },
          {
            gateway_address: '10.1.2.1/27',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            vlan: 1001,
            created_at: '2000-01-23T04:56:07.000+00:00',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: null,
          },
        ],
        metro_code: 'metro_code',
        metro: { href: 'href' },
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        facility: { href: 'href' },
        assigned_to: { href: 'href' },
      },
    ],
  })

export type VirtualNetwork = z.infer<typeof VirtualNetworkSchema>

export const VrfMetalGatewaySchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: HrefSchema.exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    ip_reservation: VrfIpReservationSchema.exactOptional(),
    project: ProjectSchema.exactOptional(),
    state: MetalGatewayStateSchema.exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    virtual_network: VirtualNetworkSchema.exactOptional(),
    vrf: VrfSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        virtual_network: {
          vxlan: 4,
          instances: [{ href: 'href' }, { href: 'href' }],
          description: 'description',
          created_at: '2000-01-23T04:56:07.000+00:00',
          assigned_to_virtual_circuit: true,
          tags: ['tags', 'tags'],
          metal_gateways: [
            {
              gateway_address: '10.1.2.1/27',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              vlan: 1001,
              created_at: '2000-01-23T04:56:07.000+00:00',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              state: null,
            },
            {
              gateway_address: '10.1.2.1/27',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              vlan: 1001,
              created_at: '2000-01-23T04:56:07.000+00:00',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              state: null,
            },
          ],
          metro_code: 'metro_code',
          metro: { href: 'href' },
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          facility: { href: 'href' },
          assigned_to: { href: 'href' },
        },
        updated_at: '2000-01-23T04:56:07.000+00:00',
        ip_reservation: {
          address: 'address',
          created_at: '2000-01-23T04:56:07.000+00:00',
          project: {
            devices: [{ href: 'href' }, { href: 'href' }],
            volumes: [{ href: 'href' }, { href: 'href' }],
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            memberships: [{ href: 'href' }, { href: 'href' }],
            bgp_config: { href: 'href' },
            tags: ['tags', 'tags'],
            max_devices: '{}',
            ssh_keys: [{ href: 'href' }, { href: 'href' }],
            updated_at: '2000-01-23T04:56:07.000+00:00',
            invitations: [{ href: 'href' }, { href: 'href' }],
            members: [{ href: 'href' }, { href: 'href' }],
            organization: {
              website: 'website',
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              projects: [{ href: 'href' }, { href: 'href' }],
              credit_amount: 1.4658129,
              created_at: '2000-01-23T04:56:07.000+00:00',
              description: 'description',
              billing_address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              memberships: [{ href: 'href' }, { href: 'href' }],
              enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
              twitter: 'twitter',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              terms: 5,
              members: [{ href: 'href' }, { href: 'href' }],
              name: 'name',
              logo: 'logo',
              customdata: '{}',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            name: 'name',
            network_status: '{}',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payment_method: { href: 'href' },
          },
          bill: true,
          project_lite: {
            devices: [{ href: 'href' }, { href: 'href' }],
            volumes: [{ href: 'href' }, { href: 'href' }],
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            memberships: [{ href: 'href' }, { href: 'href' }],
            bgp_config: { href: 'href' },
            tags: ['tags', 'tags'],
            max_devices: '{}',
            ssh_keys: [{ href: 'href' }, { href: 'href' }],
            updated_at: '2000-01-23T04:56:07.000+00:00',
            invitations: [{ href: 'href' }, { href: 'href' }],
            members: [{ href: 'href' }, { href: 'href' }],
            organization: {
              website: 'website',
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              projects: [{ href: 'href' }, { href: 'href' }],
              credit_amount: 1.4658129,
              created_at: '2000-01-23T04:56:07.000+00:00',
              description: 'description',
              billing_address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              memberships: [{ href: 'href' }, { href: 'href' }],
              enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
              twitter: 'twitter',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              terms: 5,
              members: [{ href: 'href' }, { href: 'href' }],
              name: 'name',
              logo: 'logo',
              customdata: '{}',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            name: 'name',
            network_status: '{}',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payment_method: { href: 'href' },
          },
          vrf: {
            bgp_dynamic_neighbors_export_route_map: true,
            bgp_dynamic_neighbors_bfd_enabled: true,
            local_asn: 5,
            description: 'description',
            bill: false,
            bgp_dynamic_neighbors_enabled: true,
            project: {
              devices: [{ href: 'href' }, { href: 'href' }],
              volumes: [{ href: 'href' }, { href: 'href' }],
              created_at: '2000-01-23T04:56:07.000+00:00',
              type: null,
              memberships: [{ href: 'href' }, { href: 'href' }],
              bgp_config: { href: 'href' },
              tags: ['tags', 'tags'],
              max_devices: '{}',
              ssh_keys: [{ href: 'href' }, { href: 'href' }],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              invitations: [{ href: 'href' }, { href: 'href' }],
              members: [{ href: 'href' }, { href: 'href' }],
              organization: {
                website: 'website',
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                projects: [{ href: 'href' }, { href: 'href' }],
                credit_amount: 1.4658129,
                created_at: '2000-01-23T04:56:07.000+00:00',
                description: 'description',
                billing_address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                memberships: [{ href: 'href' }, { href: 'href' }],
                enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                twitter: 'twitter',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                terms: 5,
                members: [{ href: 'href' }, { href: 'href' }],
                name: 'name',
                logo: 'logo',
                customdata: '{}',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              network_status: '{}',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payment_method: { href: 'href' },
            },
            created_at: '2000-01-23T04:56:07.000+00:00',
            created_by: {
              avatar_thumb_url: 'avatar_thumb_url',
              last_login_at: '2000-01-23T04:56:07.000+00:00',
              max_projects: 2,
              timezone: 'timezone',
              default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              created_at: '2000-01-23T04:56:07.000+00:00',
              last_name: 'last_name',
              short_id: 'short_id',
              fraud_score: 'fraud_score',
              emails: [{ href: 'href' }, { href: 'href' }],
              default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              full_name: 'full_name',
              avatar_url: 'avatar_url',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              phone_number: 'phone_number',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              first_name: 'first_name',
              max_organizations: 3,
              two_factor_auth: 'two_factor_auth',
              email: 'email',
            },
            tags: ['tags', 'tags'],
            updated_at: '2000-01-23T04:56:07.000+00:00',
            virtual_circuits: [
              {
                subnet: '12.0.0.0/30',
                customer_ip: '12.0.0.2',
                description: 'description',
                project: { href: 'href' },
                created_at: '2000-01-23T04:56:07.000+00:00',
                vrf: null,
                type: null,
                metal_ip: '12.0.0.1',
                speed: 9,
                tags: ['tags', 'tags'],
                nni_vlan: 2,
                updated_at: '2000-01-23T04:56:07.000+00:00',
                port: { href: 'href' },
                name: 'name',
                peer_asn: 7,
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                md5: 'md5',
                status: null,
              },
              {
                subnet: '12.0.0.0/30',
                customer_ip: '12.0.0.2',
                description: 'description',
                project: { href: 'href' },
                created_at: '2000-01-23T04:56:07.000+00:00',
                vrf: null,
                type: null,
                metal_ip: '12.0.0.1',
                speed: 9,
                tags: ['tags', 'tags'],
                nni_vlan: 2,
                updated_at: '2000-01-23T04:56:07.000+00:00',
                port: { href: 'href' },
                name: 'name',
                peer_asn: 7,
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                md5: 'md5',
                status: null,
              },
            ],
            ip_ranges: ['ip_ranges', 'ip_ranges'],
            metro: {
              country: 'country',
              code: 'code',
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            href: 'href',
          },
          type: null,
          created_by: { href: 'href' },
          network: 'network',
          tags: ['tags', 'tags'],
          manageable: true,
          metal_gateway: {
            gateway_address: '10.1.2.1/27',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            vlan: 1001,
            created_at: '2000-01-23T04:56:07.000+00:00',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: null,
          },
          address_family: 0,
          public: true,
          netmask: 'netmask',
          management: true,
          metro: {
            country: 'country',
            code: 'code',
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          cidr: 6,
          details: 'details',
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          state: 'state',
          customdata: '{}',
          gateway: 'gateway',
        },
        created_at: '2000-01-23T04:56:07.000+00:00',
        project: {
          devices: [{ href: 'href' }, { href: 'href' }],
          volumes: [{ href: 'href' }, { href: 'href' }],
          created_at: '2000-01-23T04:56:07.000+00:00',
          type: null,
          memberships: [{ href: 'href' }, { href: 'href' }],
          bgp_config: { href: 'href' },
          tags: ['tags', 'tags'],
          max_devices: '{}',
          ssh_keys: [{ href: 'href' }, { href: 'href' }],
          updated_at: '2000-01-23T04:56:07.000+00:00',
          invitations: [{ href: 'href' }, { href: 'href' }],
          members: [{ href: 'href' }, { href: 'href' }],
          organization: {
            website: 'website',
            address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            projects: [{ href: 'href' }, { href: 'href' }],
            credit_amount: 1.4658129,
            created_at: '2000-01-23T04:56:07.000+00:00',
            description: 'description',
            billing_address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            memberships: [{ href: 'href' }, { href: 'href' }],
            enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
            twitter: 'twitter',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            terms: 5,
            members: [{ href: 'href' }, { href: 'href' }],
            name: 'name',
            logo: 'logo',
            customdata: '{}',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          name: 'name',
          network_status: '{}',
          customdata: '{}',
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          payment_method: { href: 'href' },
        },
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        state: null,
        vrf: {
          bgp_dynamic_neighbors_export_route_map: true,
          bgp_dynamic_neighbors_bfd_enabled: true,
          local_asn: 5,
          description: 'description',
          bill: false,
          bgp_dynamic_neighbors_enabled: true,
          project: {
            devices: [{ href: 'href' }, { href: 'href' }],
            volumes: [{ href: 'href' }, { href: 'href' }],
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            memberships: [{ href: 'href' }, { href: 'href' }],
            bgp_config: { href: 'href' },
            tags: ['tags', 'tags'],
            max_devices: '{}',
            ssh_keys: [{ href: 'href' }, { href: 'href' }],
            updated_at: '2000-01-23T04:56:07.000+00:00',
            invitations: [{ href: 'href' }, { href: 'href' }],
            members: [{ href: 'href' }, { href: 'href' }],
            organization: {
              website: 'website',
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              projects: [{ href: 'href' }, { href: 'href' }],
              credit_amount: 1.4658129,
              created_at: '2000-01-23T04:56:07.000+00:00',
              description: 'description',
              billing_address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              memberships: [{ href: 'href' }, { href: 'href' }],
              enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
              twitter: 'twitter',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              terms: 5,
              members: [{ href: 'href' }, { href: 'href' }],
              name: 'name',
              logo: 'logo',
              customdata: '{}',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            name: 'name',
            network_status: '{}',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payment_method: { href: 'href' },
          },
          created_at: '2000-01-23T04:56:07.000+00:00',
          created_by: {
            avatar_thumb_url: 'avatar_thumb_url',
            last_login_at: '2000-01-23T04:56:07.000+00:00',
            max_projects: 2,
            timezone: 'timezone',
            default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            created_at: '2000-01-23T04:56:07.000+00:00',
            last_name: 'last_name',
            short_id: 'short_id',
            fraud_score: 'fraud_score',
            emails: [{ href: 'href' }, { href: 'href' }],
            default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            full_name: 'full_name',
            avatar_url: 'avatar_url',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            phone_number: 'phone_number',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            first_name: 'first_name',
            max_organizations: 3,
            two_factor_auth: 'two_factor_auth',
            email: 'email',
          },
          tags: ['tags', 'tags'],
          updated_at: '2000-01-23T04:56:07.000+00:00',
          virtual_circuits: [
            {
              subnet: '12.0.0.0/30',
              customer_ip: '12.0.0.2',
              description: 'description',
              project: { href: 'href' },
              created_at: '2000-01-23T04:56:07.000+00:00',
              vrf: null,
              type: null,
              metal_ip: '12.0.0.1',
              speed: 9,
              tags: ['tags', 'tags'],
              nni_vlan: 2,
              updated_at: '2000-01-23T04:56:07.000+00:00',
              port: { href: 'href' },
              name: 'name',
              peer_asn: 7,
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              md5: 'md5',
              status: null,
            },
            {
              subnet: '12.0.0.0/30',
              customer_ip: '12.0.0.2',
              description: 'description',
              project: { href: 'href' },
              created_at: '2000-01-23T04:56:07.000+00:00',
              vrf: null,
              type: null,
              metal_ip: '12.0.0.1',
              speed: 9,
              tags: ['tags', 'tags'],
              nni_vlan: 2,
              updated_at: '2000-01-23T04:56:07.000+00:00',
              port: { href: 'href' },
              name: 'name',
              peer_asn: 7,
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              md5: 'md5',
              status: null,
            },
          ],
          ip_ranges: ['ip_ranges', 'ip_ranges'],
          metro: {
            country: 'country',
            code: 'code',
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          name: 'name',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          href: 'href',
        },
        created_by: { href: 'href' },
      },
    ],
  })

export type VrfMetalGateway = z.infer<typeof VrfMetalGatewaySchema>

export const BgpDynamicNeighborStateSchema = z
  .enum(['active', 'deleting', 'pending', 'ready'])
  .meta({ readOnly: true })

export type BgpDynamicNeighborState = z.infer<typeof BgpDynamicNeighborStateSchema>

export const UserLimitedSchema = z
  .object({
    avatar_thumb_url: z
      .string()
      .meta({ description: 'Avatar thumbnail URL of the User' })
      .exactOptional(),
    avatar_url: z.string().meta({ description: 'Avatar URL of the User' }).exactOptional(),
    full_name: z.string().meta({ description: 'Full name of the User' }).exactOptional(),
    href: z
      .string()
      .meta({ description: 'API URL uniquely representing the User' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'ID of the User' }),
  })
  .meta({
    examples: [
      {
        avatar_thumb_url: 'avatar_thumb_url',
        full_name: 'full_name',
        avatar_url: 'avatar_url',
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  })

export type UserLimited = z.infer<typeof UserLimitedSchema>

export const BgpDynamicNeighborSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description: 'The unique identifier for the resource',
        examples: ['aea82f16-57ec-412c-9523-b7f2b27635b2'],
        readOnly: true,
      })
      .exactOptional(),
    bgp_neighbor_asn: z
      .int()
      .meta({ description: 'The ASN of the dynamic BGP neighbor', examples: [12345] })
      .exactOptional(),
    bgp_neighbor_range: z
      .string()
      .meta({
        description: 'Network range of the dynamic BGP neighbor in CIDR format',
        examples: ['192.168.1.0/25'],
      })
      .exactOptional(),
    metal_gateway: VrfMetalGatewaySchema.exactOptional(),
    state: BgpDynamicNeighborStateSchema.exactOptional(),
    href: z
      .string()
      .meta({
        examples: ['/bgp-dynamic-neighbors/aea82f16-57ec-412c-9523-b7f2b27635b2'],
        readOnly: true,
      })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: UserLimitedSchema.exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      {
        metal_gateway: {
          virtual_network: {
            vxlan: 4,
            instances: [{ href: 'href' }, { href: 'href' }],
            description: 'description',
            created_at: '2000-01-23T04:56:07.000+00:00',
            assigned_to_virtual_circuit: true,
            tags: ['tags', 'tags'],
            metal_gateways: [
              {
                gateway_address: '10.1.2.1/27',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                vlan: 1001,
                created_at: '2000-01-23T04:56:07.000+00:00',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
              },
              {
                gateway_address: '10.1.2.1/27',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                vlan: 1001,
                created_at: '2000-01-23T04:56:07.000+00:00',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
              },
            ],
            metro_code: 'metro_code',
            metro: { href: 'href' },
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            facility: { href: 'href' },
            assigned_to: { href: 'href' },
          },
          updated_at: '2000-01-23T04:56:07.000+00:00',
          ip_reservation: {
            address: 'address',
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: {
              devices: [{ href: 'href' }, { href: 'href' }],
              volumes: [{ href: 'href' }, { href: 'href' }],
              created_at: '2000-01-23T04:56:07.000+00:00',
              type: null,
              memberships: [{ href: 'href' }, { href: 'href' }],
              bgp_config: { href: 'href' },
              tags: ['tags', 'tags'],
              max_devices: '{}',
              ssh_keys: [{ href: 'href' }, { href: 'href' }],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              invitations: [{ href: 'href' }, { href: 'href' }],
              members: [{ href: 'href' }, { href: 'href' }],
              organization: {
                website: 'website',
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                projects: [{ href: 'href' }, { href: 'href' }],
                credit_amount: 1.4658129,
                created_at: '2000-01-23T04:56:07.000+00:00',
                description: 'description',
                billing_address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                memberships: [{ href: 'href' }, { href: 'href' }],
                enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                twitter: 'twitter',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                terms: 5,
                members: [{ href: 'href' }, { href: 'href' }],
                name: 'name',
                logo: 'logo',
                customdata: '{}',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              network_status: '{}',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payment_method: { href: 'href' },
            },
            bill: true,
            project_lite: {
              devices: [{ href: 'href' }, { href: 'href' }],
              volumes: [{ href: 'href' }, { href: 'href' }],
              created_at: '2000-01-23T04:56:07.000+00:00',
              type: null,
              memberships: [{ href: 'href' }, { href: 'href' }],
              bgp_config: { href: 'href' },
              tags: ['tags', 'tags'],
              max_devices: '{}',
              ssh_keys: [{ href: 'href' }, { href: 'href' }],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              invitations: [{ href: 'href' }, { href: 'href' }],
              members: [{ href: 'href' }, { href: 'href' }],
              organization: {
                website: 'website',
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                projects: [{ href: 'href' }, { href: 'href' }],
                credit_amount: 1.4658129,
                created_at: '2000-01-23T04:56:07.000+00:00',
                description: 'description',
                billing_address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                memberships: [{ href: 'href' }, { href: 'href' }],
                enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                twitter: 'twitter',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                terms: 5,
                members: [{ href: 'href' }, { href: 'href' }],
                name: 'name',
                logo: 'logo',
                customdata: '{}',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              network_status: '{}',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payment_method: { href: 'href' },
            },
            vrf: {
              bgp_dynamic_neighbors_export_route_map: true,
              bgp_dynamic_neighbors_bfd_enabled: true,
              local_asn: 5,
              description: 'description',
              bill: false,
              bgp_dynamic_neighbors_enabled: true,
              project: {
                devices: [{ href: 'href' }, { href: 'href' }],
                volumes: [{ href: 'href' }, { href: 'href' }],
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                memberships: [{ href: 'href' }, { href: 'href' }],
                bgp_config: { href: 'href' },
                tags: ['tags', 'tags'],
                max_devices: '{}',
                ssh_keys: [{ href: 'href' }, { href: 'href' }],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                invitations: [{ href: 'href' }, { href: 'href' }],
                members: [{ href: 'href' }, { href: 'href' }],
                organization: {
                  website: 'website',
                  address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  projects: [{ href: 'href' }, { href: 'href' }],
                  credit_amount: 1.4658129,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  description: 'description',
                  billing_address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                  twitter: 'twitter',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  terms: 5,
                  members: [{ href: 'href' }, { href: 'href' }],
                  name: 'name',
                  logo: 'logo',
                  customdata: '{}',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                network_status: '{}',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payment_method: { href: 'href' },
              },
              created_at: '2000-01-23T04:56:07.000+00:00',
              created_by: {
                avatar_thumb_url: 'avatar_thumb_url',
                last_login_at: '2000-01-23T04:56:07.000+00:00',
                max_projects: 2,
                timezone: 'timezone',
                default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                created_at: '2000-01-23T04:56:07.000+00:00',
                last_name: 'last_name',
                short_id: 'short_id',
                fraud_score: 'fraud_score',
                emails: [{ href: 'href' }, { href: 'href' }],
                default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                full_name: 'full_name',
                avatar_url: 'avatar_url',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                phone_number: 'phone_number',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                first_name: 'first_name',
                max_organizations: 3,
                two_factor_auth: 'two_factor_auth',
                email: 'email',
              },
              tags: ['tags', 'tags'],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              virtual_circuits: [
                {
                  subnet: '12.0.0.0/30',
                  customer_ip: '12.0.0.2',
                  description: 'description',
                  project: { href: 'href' },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  vrf: null,
                  type: null,
                  metal_ip: '12.0.0.1',
                  speed: 9,
                  tags: ['tags', 'tags'],
                  nni_vlan: 2,
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  port: { href: 'href' },
                  name: 'name',
                  peer_asn: 7,
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  md5: 'md5',
                  status: null,
                },
                {
                  subnet: '12.0.0.0/30',
                  customer_ip: '12.0.0.2',
                  description: 'description',
                  project: { href: 'href' },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  vrf: null,
                  type: null,
                  metal_ip: '12.0.0.1',
                  speed: 9,
                  tags: ['tags', 'tags'],
                  nni_vlan: 2,
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  port: { href: 'href' },
                  name: 'name',
                  peer_asn: 7,
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  md5: 'md5',
                  status: null,
                },
              ],
              ip_ranges: ['ip_ranges', 'ip_ranges'],
              metro: {
                country: 'country',
                code: 'code',
                name: 'name',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              href: 'href',
            },
            type: null,
            created_by: { href: 'href' },
            network: 'network',
            tags: ['tags', 'tags'],
            manageable: true,
            metal_gateway: {
              gateway_address: '10.1.2.1/27',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              vlan: 1001,
              created_at: '2000-01-23T04:56:07.000+00:00',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              state: null,
            },
            address_family: 0,
            public: true,
            netmask: 'netmask',
            management: true,
            metro: {
              country: 'country',
              code: 'code',
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            cidr: 6,
            details: 'details',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: 'state',
            customdata: '{}',
            gateway: 'gateway',
          },
          created_at: '2000-01-23T04:56:07.000+00:00',
          project: {
            devices: [{ href: 'href' }, { href: 'href' }],
            volumes: [{ href: 'href' }, { href: 'href' }],
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            memberships: [{ href: 'href' }, { href: 'href' }],
            bgp_config: { href: 'href' },
            tags: ['tags', 'tags'],
            max_devices: '{}',
            ssh_keys: [{ href: 'href' }, { href: 'href' }],
            updated_at: '2000-01-23T04:56:07.000+00:00',
            invitations: [{ href: 'href' }, { href: 'href' }],
            members: [{ href: 'href' }, { href: 'href' }],
            organization: {
              website: 'website',
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              projects: [{ href: 'href' }, { href: 'href' }],
              credit_amount: 1.4658129,
              created_at: '2000-01-23T04:56:07.000+00:00',
              description: 'description',
              billing_address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              memberships: [{ href: 'href' }, { href: 'href' }],
              enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
              twitter: 'twitter',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              terms: 5,
              members: [{ href: 'href' }, { href: 'href' }],
              name: 'name',
              logo: 'logo',
              customdata: '{}',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            name: 'name',
            network_status: '{}',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payment_method: { href: 'href' },
          },
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          state: null,
          vrf: {
            bgp_dynamic_neighbors_export_route_map: true,
            bgp_dynamic_neighbors_bfd_enabled: true,
            local_asn: 5,
            description: 'description',
            bill: false,
            bgp_dynamic_neighbors_enabled: true,
            project: {
              devices: [{ href: 'href' }, { href: 'href' }],
              volumes: [{ href: 'href' }, { href: 'href' }],
              created_at: '2000-01-23T04:56:07.000+00:00',
              type: null,
              memberships: [{ href: 'href' }, { href: 'href' }],
              bgp_config: { href: 'href' },
              tags: ['tags', 'tags'],
              max_devices: '{}',
              ssh_keys: [{ href: 'href' }, { href: 'href' }],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              invitations: [{ href: 'href' }, { href: 'href' }],
              members: [{ href: 'href' }, { href: 'href' }],
              organization: {
                website: 'website',
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                projects: [{ href: 'href' }, { href: 'href' }],
                credit_amount: 1.4658129,
                created_at: '2000-01-23T04:56:07.000+00:00',
                description: 'description',
                billing_address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                memberships: [{ href: 'href' }, { href: 'href' }],
                enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                twitter: 'twitter',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                terms: 5,
                members: [{ href: 'href' }, { href: 'href' }],
                name: 'name',
                logo: 'logo',
                customdata: '{}',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              network_status: '{}',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payment_method: { href: 'href' },
            },
            created_at: '2000-01-23T04:56:07.000+00:00',
            created_by: {
              avatar_thumb_url: 'avatar_thumb_url',
              last_login_at: '2000-01-23T04:56:07.000+00:00',
              max_projects: 2,
              timezone: 'timezone',
              default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              created_at: '2000-01-23T04:56:07.000+00:00',
              last_name: 'last_name',
              short_id: 'short_id',
              fraud_score: 'fraud_score',
              emails: [{ href: 'href' }, { href: 'href' }],
              default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              full_name: 'full_name',
              avatar_url: 'avatar_url',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              phone_number: 'phone_number',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              first_name: 'first_name',
              max_organizations: 3,
              two_factor_auth: 'two_factor_auth',
              email: 'email',
            },
            tags: ['tags', 'tags'],
            updated_at: '2000-01-23T04:56:07.000+00:00',
            virtual_circuits: [
              {
                subnet: '12.0.0.0/30',
                customer_ip: '12.0.0.2',
                description: 'description',
                project: { href: 'href' },
                created_at: '2000-01-23T04:56:07.000+00:00',
                vrf: null,
                type: null,
                metal_ip: '12.0.0.1',
                speed: 9,
                tags: ['tags', 'tags'],
                nni_vlan: 2,
                updated_at: '2000-01-23T04:56:07.000+00:00',
                port: { href: 'href' },
                name: 'name',
                peer_asn: 7,
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                md5: 'md5',
                status: null,
              },
              {
                subnet: '12.0.0.0/30',
                customer_ip: '12.0.0.2',
                description: 'description',
                project: { href: 'href' },
                created_at: '2000-01-23T04:56:07.000+00:00',
                vrf: null,
                type: null,
                metal_ip: '12.0.0.1',
                speed: 9,
                tags: ['tags', 'tags'],
                nni_vlan: 2,
                updated_at: '2000-01-23T04:56:07.000+00:00',
                port: { href: 'href' },
                name: 'name',
                peer_asn: 7,
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                md5: 'md5',
                status: null,
              },
            ],
            ip_ranges: ['ip_ranges', 'ip_ranges'],
            metro: {
              country: 'country',
              code: 'code',
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            href: 'href',
          },
          created_by: { href: 'href' },
        },
        bgp_neighbor_asn: 12345,
        updated_at: '2000-01-23T04:56:07.000+00:00',
        created_at: '2000-01-23T04:56:07.000+00:00',
        id: 'aea82f16-57ec-412c-9523-b7f2b27635b2',
        bgp_neighbor_range: '192.168.1.0/25',
        state: null,
        href: '/bgp-dynamic-neighbors/aea82f16-57ec-412c-9523-b7f2b27635b2',
        created_by: {
          avatar_thumb_url: 'avatar_thumb_url',
          full_name: 'full_name',
          avatar_url: 'avatar_url',
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
        tags: ['tags', 'tags'],
      },
    ],
  })

export type BgpDynamicNeighbor = z.infer<typeof BgpDynamicNeighborSchema>

export const BgpDynamicNeighborCreateInputSchema = z
  .object({
    bgp_neighbor_range: z
      .string()
      .meta({
        description: 'Network range of the dynamic BGP neighbor in CIDR format',
        examples: ['192.168.1.0/25'],
      }),
    bgp_neighbor_asn: z
      .int()
      .meta({ description: 'The ASN of the dynamic BGP neighbor', examples: [12345] }),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      { bgp_neighbor_asn: 12345, bgp_neighbor_range: '192.168.1.0/25', tags: ['tags', 'tags'] },
    ],
  })

export type BgpDynamicNeighborCreateInput = z.infer<typeof BgpDynamicNeighborCreateInputSchema>

export const MetaSchema = z
  .object({
    first: HrefSchema.exactOptional(),
    last: HrefSchema.exactOptional(),
    next: HrefSchema.exactOptional(),
    previous: HrefSchema.exactOptional(),
    self: HrefSchema.exactOptional(),
    total: z.int().exactOptional(),
    current_page: z.int().exactOptional(),
    last_page: z.int().exactOptional(),
  })
  .meta({
    examples: [
      {
        next: { href: 'href' },
        total: 0,
        last: { href: 'href' },
        previous: { href: 'href' },
        last_page: 1,
        self: { href: 'href' },
        first: { href: 'href' },
        current_page: 6,
      },
    ],
  })

export type Meta = z.infer<typeof MetaSchema>

export const BgpDynamicNeighborListSchema = z
  .object({
    bgp_dynamic_neighbors: z.array(BgpDynamicNeighborSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        meta: {
          next: { href: 'href' },
          total: 0,
          last: { href: 'href' },
          previous: { href: 'href' },
          last_page: 1,
          self: { href: 'href' },
          first: { href: 'href' },
          current_page: 6,
        },
        bgp_dynamic_neighbors: [
          {
            metal_gateway: {
              virtual_network: {
                vxlan: 4,
                instances: [{ href: 'href' }, { href: 'href' }],
                description: 'description',
                created_at: '2000-01-23T04:56:07.000+00:00',
                assigned_to_virtual_circuit: true,
                tags: ['tags', 'tags'],
                metal_gateways: [
                  {
                    gateway_address: '10.1.2.1/27',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    vlan: 1001,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    state: null,
                  },
                  {
                    gateway_address: '10.1.2.1/27',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    vlan: 1001,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    state: null,
                  },
                ],
                metro_code: 'metro_code',
                metro: { href: 'href' },
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                facility: { href: 'href' },
                assigned_to: { href: 'href' },
              },
              updated_at: '2000-01-23T04:56:07.000+00:00',
              ip_reservation: {
                address: 'address',
                created_at: '2000-01-23T04:56:07.000+00:00',
                project: {
                  devices: [{ href: 'href' }, { href: 'href' }],
                  volumes: [{ href: 'href' }, { href: 'href' }],
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  type: null,
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  bgp_config: { href: 'href' },
                  tags: ['tags', 'tags'],
                  max_devices: '{}',
                  ssh_keys: [{ href: 'href' }, { href: 'href' }],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  invitations: [{ href: 'href' }, { href: 'href' }],
                  members: [{ href: 'href' }, { href: 'href' }],
                  organization: {
                    website: 'website',
                    address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    projects: [{ href: 'href' }, { href: 'href' }],
                    credit_amount: 1.4658129,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    description: 'description',
                    billing_address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                    twitter: 'twitter',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    terms: 5,
                    members: [{ href: 'href' }, { href: 'href' }],
                    name: 'name',
                    logo: 'logo',
                    customdata: '{}',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  network_status: '{}',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  payment_method: { href: 'href' },
                },
                bill: true,
                project_lite: {
                  devices: [{ href: 'href' }, { href: 'href' }],
                  volumes: [{ href: 'href' }, { href: 'href' }],
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  type: null,
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  bgp_config: { href: 'href' },
                  tags: ['tags', 'tags'],
                  max_devices: '{}',
                  ssh_keys: [{ href: 'href' }, { href: 'href' }],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  invitations: [{ href: 'href' }, { href: 'href' }],
                  members: [{ href: 'href' }, { href: 'href' }],
                  organization: {
                    website: 'website',
                    address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    projects: [{ href: 'href' }, { href: 'href' }],
                    credit_amount: 1.4658129,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    description: 'description',
                    billing_address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                    twitter: 'twitter',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    terms: 5,
                    members: [{ href: 'href' }, { href: 'href' }],
                    name: 'name',
                    logo: 'logo',
                    customdata: '{}',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  network_status: '{}',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  payment_method: { href: 'href' },
                },
                vrf: {
                  bgp_dynamic_neighbors_export_route_map: true,
                  bgp_dynamic_neighbors_bfd_enabled: true,
                  local_asn: 5,
                  description: 'description',
                  bill: false,
                  bgp_dynamic_neighbors_enabled: true,
                  project: {
                    devices: [{ href: 'href' }, { href: 'href' }],
                    volumes: [{ href: 'href' }, { href: 'href' }],
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    type: null,
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    bgp_config: { href: 'href' },
                    tags: ['tags', 'tags'],
                    max_devices: '{}',
                    ssh_keys: [{ href: 'href' }, { href: 'href' }],
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    invitations: [{ href: 'href' }, { href: 'href' }],
                    members: [{ href: 'href' }, { href: 'href' }],
                    organization: {
                      website: 'website',
                      address: {
                        country: 'country',
                        address: 'address',
                        address2: 'address2',
                        city: 'city',
                        coordinates: { latitude: 'latitude', longitude: 'longitude' },
                        state: 'state',
                        zip_code: 'zip_code',
                      },
                      projects: [{ href: 'href' }, { href: 'href' }],
                      credit_amount: 1.4658129,
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      description: 'description',
                      billing_address: {
                        country: 'country',
                        address: 'address',
                        address2: 'address2',
                        city: 'city',
                        coordinates: { latitude: 'latitude', longitude: 'longitude' },
                        state: 'state',
                        zip_code: 'zip_code',
                      },
                      memberships: [{ href: 'href' }, { href: 'href' }],
                      enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                      twitter: 'twitter',
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      terms: 5,
                      members: [{ href: 'href' }, { href: 'href' }],
                      name: 'name',
                      logo: 'logo',
                      customdata: '{}',
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    },
                    name: 'name',
                    network_status: '{}',
                    customdata: '{}',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    payment_method: { href: 'href' },
                  },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  created_by: {
                    avatar_thumb_url: 'avatar_thumb_url',
                    last_login_at: '2000-01-23T04:56:07.000+00:00',
                    max_projects: 2,
                    timezone: 'timezone',
                    default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    last_name: 'last_name',
                    short_id: 'short_id',
                    fraud_score: 'fraud_score',
                    emails: [{ href: 'href' }, { href: 'href' }],
                    default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    full_name: 'full_name',
                    avatar_url: 'avatar_url',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    phone_number: 'phone_number',
                    customdata: '{}',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    first_name: 'first_name',
                    max_organizations: 3,
                    two_factor_auth: 'two_factor_auth',
                    email: 'email',
                  },
                  tags: ['tags', 'tags'],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  virtual_circuits: [
                    {
                      subnet: '12.0.0.0/30',
                      customer_ip: '12.0.0.2',
                      description: 'description',
                      project: { href: 'href' },
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      vrf: null,
                      type: null,
                      metal_ip: '12.0.0.1',
                      speed: 9,
                      tags: ['tags', 'tags'],
                      nni_vlan: 2,
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      port: { href: 'href' },
                      name: 'name',
                      peer_asn: 7,
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      md5: 'md5',
                      status: null,
                    },
                    {
                      subnet: '12.0.0.0/30',
                      customer_ip: '12.0.0.2',
                      description: 'description',
                      project: { href: 'href' },
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      vrf: null,
                      type: null,
                      metal_ip: '12.0.0.1',
                      speed: 9,
                      tags: ['tags', 'tags'],
                      nni_vlan: 2,
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      port: { href: 'href' },
                      name: 'name',
                      peer_asn: 7,
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      md5: 'md5',
                      status: null,
                    },
                  ],
                  ip_ranges: ['ip_ranges', 'ip_ranges'],
                  metro: {
                    country: 'country',
                    code: 'code',
                    name: 'name',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  href: 'href',
                },
                type: null,
                created_by: { href: 'href' },
                network: 'network',
                tags: ['tags', 'tags'],
                manageable: true,
                metal_gateway: {
                  gateway_address: '10.1.2.1/27',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  vlan: 1001,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  state: null,
                },
                address_family: 0,
                public: true,
                netmask: 'netmask',
                management: true,
                metro: {
                  country: 'country',
                  code: 'code',
                  name: 'name',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                cidr: 6,
                details: 'details',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: 'state',
                customdata: '{}',
                gateway: 'gateway',
              },
              created_at: '2000-01-23T04:56:07.000+00:00',
              project: {
                devices: [{ href: 'href' }, { href: 'href' }],
                volumes: [{ href: 'href' }, { href: 'href' }],
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                memberships: [{ href: 'href' }, { href: 'href' }],
                bgp_config: { href: 'href' },
                tags: ['tags', 'tags'],
                max_devices: '{}',
                ssh_keys: [{ href: 'href' }, { href: 'href' }],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                invitations: [{ href: 'href' }, { href: 'href' }],
                members: [{ href: 'href' }, { href: 'href' }],
                organization: {
                  website: 'website',
                  address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  projects: [{ href: 'href' }, { href: 'href' }],
                  credit_amount: 1.4658129,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  description: 'description',
                  billing_address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                  twitter: 'twitter',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  terms: 5,
                  members: [{ href: 'href' }, { href: 'href' }],
                  name: 'name',
                  logo: 'logo',
                  customdata: '{}',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                network_status: '{}',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payment_method: { href: 'href' },
              },
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              state: null,
              vrf: {
                bgp_dynamic_neighbors_export_route_map: true,
                bgp_dynamic_neighbors_bfd_enabled: true,
                local_asn: 5,
                description: 'description',
                bill: false,
                bgp_dynamic_neighbors_enabled: true,
                project: {
                  devices: [{ href: 'href' }, { href: 'href' }],
                  volumes: [{ href: 'href' }, { href: 'href' }],
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  type: null,
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  bgp_config: { href: 'href' },
                  tags: ['tags', 'tags'],
                  max_devices: '{}',
                  ssh_keys: [{ href: 'href' }, { href: 'href' }],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  invitations: [{ href: 'href' }, { href: 'href' }],
                  members: [{ href: 'href' }, { href: 'href' }],
                  organization: {
                    website: 'website',
                    address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    projects: [{ href: 'href' }, { href: 'href' }],
                    credit_amount: 1.4658129,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    description: 'description',
                    billing_address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                    twitter: 'twitter',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    terms: 5,
                    members: [{ href: 'href' }, { href: 'href' }],
                    name: 'name',
                    logo: 'logo',
                    customdata: '{}',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  network_status: '{}',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  payment_method: { href: 'href' },
                },
                created_at: '2000-01-23T04:56:07.000+00:00',
                created_by: {
                  avatar_thumb_url: 'avatar_thumb_url',
                  last_login_at: '2000-01-23T04:56:07.000+00:00',
                  max_projects: 2,
                  timezone: 'timezone',
                  default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  last_name: 'last_name',
                  short_id: 'short_id',
                  fraud_score: 'fraud_score',
                  emails: [{ href: 'href' }, { href: 'href' }],
                  default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  full_name: 'full_name',
                  avatar_url: 'avatar_url',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  phone_number: 'phone_number',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  first_name: 'first_name',
                  max_organizations: 3,
                  two_factor_auth: 'two_factor_auth',
                  email: 'email',
                },
                tags: ['tags', 'tags'],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                virtual_circuits: [
                  {
                    subnet: '12.0.0.0/30',
                    customer_ip: '12.0.0.2',
                    description: 'description',
                    project: { href: 'href' },
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    vrf: null,
                    type: null,
                    metal_ip: '12.0.0.1',
                    speed: 9,
                    tags: ['tags', 'tags'],
                    nni_vlan: 2,
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    port: { href: 'href' },
                    name: 'name',
                    peer_asn: 7,
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    md5: 'md5',
                    status: null,
                  },
                  {
                    subnet: '12.0.0.0/30',
                    customer_ip: '12.0.0.2',
                    description: 'description',
                    project: { href: 'href' },
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    vrf: null,
                    type: null,
                    metal_ip: '12.0.0.1',
                    speed: 9,
                    tags: ['tags', 'tags'],
                    nni_vlan: 2,
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    port: { href: 'href' },
                    name: 'name',
                    peer_asn: 7,
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    md5: 'md5',
                    status: null,
                  },
                ],
                ip_ranges: ['ip_ranges', 'ip_ranges'],
                metro: {
                  country: 'country',
                  code: 'code',
                  name: 'name',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                href: 'href',
              },
              created_by: { href: 'href' },
            },
            bgp_neighbor_asn: 12345,
            updated_at: '2000-01-23T04:56:07.000+00:00',
            created_at: '2000-01-23T04:56:07.000+00:00',
            id: 'aea82f16-57ec-412c-9523-b7f2b27635b2',
            bgp_neighbor_range: '192.168.1.0/25',
            state: null,
            href: '/bgp-dynamic-neighbors/aea82f16-57ec-412c-9523-b7f2b27635b2',
            created_by: {
              avatar_thumb_url: 'avatar_thumb_url',
              full_name: 'full_name',
              avatar_url: 'avatar_url',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            tags: ['tags', 'tags'],
          },
          {
            metal_gateway: {
              virtual_network: {
                vxlan: 4,
                instances: [{ href: 'href' }, { href: 'href' }],
                description: 'description',
                created_at: '2000-01-23T04:56:07.000+00:00',
                assigned_to_virtual_circuit: true,
                tags: ['tags', 'tags'],
                metal_gateways: [
                  {
                    gateway_address: '10.1.2.1/27',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    vlan: 1001,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    state: null,
                  },
                  {
                    gateway_address: '10.1.2.1/27',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    vlan: 1001,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    state: null,
                  },
                ],
                metro_code: 'metro_code',
                metro: { href: 'href' },
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                facility: { href: 'href' },
                assigned_to: { href: 'href' },
              },
              updated_at: '2000-01-23T04:56:07.000+00:00',
              ip_reservation: {
                address: 'address',
                created_at: '2000-01-23T04:56:07.000+00:00',
                project: {
                  devices: [{ href: 'href' }, { href: 'href' }],
                  volumes: [{ href: 'href' }, { href: 'href' }],
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  type: null,
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  bgp_config: { href: 'href' },
                  tags: ['tags', 'tags'],
                  max_devices: '{}',
                  ssh_keys: [{ href: 'href' }, { href: 'href' }],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  invitations: [{ href: 'href' }, { href: 'href' }],
                  members: [{ href: 'href' }, { href: 'href' }],
                  organization: {
                    website: 'website',
                    address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    projects: [{ href: 'href' }, { href: 'href' }],
                    credit_amount: 1.4658129,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    description: 'description',
                    billing_address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                    twitter: 'twitter',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    terms: 5,
                    members: [{ href: 'href' }, { href: 'href' }],
                    name: 'name',
                    logo: 'logo',
                    customdata: '{}',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  network_status: '{}',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  payment_method: { href: 'href' },
                },
                bill: true,
                project_lite: {
                  devices: [{ href: 'href' }, { href: 'href' }],
                  volumes: [{ href: 'href' }, { href: 'href' }],
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  type: null,
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  bgp_config: { href: 'href' },
                  tags: ['tags', 'tags'],
                  max_devices: '{}',
                  ssh_keys: [{ href: 'href' }, { href: 'href' }],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  invitations: [{ href: 'href' }, { href: 'href' }],
                  members: [{ href: 'href' }, { href: 'href' }],
                  organization: {
                    website: 'website',
                    address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    projects: [{ href: 'href' }, { href: 'href' }],
                    credit_amount: 1.4658129,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    description: 'description',
                    billing_address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                    twitter: 'twitter',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    terms: 5,
                    members: [{ href: 'href' }, { href: 'href' }],
                    name: 'name',
                    logo: 'logo',
                    customdata: '{}',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  network_status: '{}',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  payment_method: { href: 'href' },
                },
                vrf: {
                  bgp_dynamic_neighbors_export_route_map: true,
                  bgp_dynamic_neighbors_bfd_enabled: true,
                  local_asn: 5,
                  description: 'description',
                  bill: false,
                  bgp_dynamic_neighbors_enabled: true,
                  project: {
                    devices: [{ href: 'href' }, { href: 'href' }],
                    volumes: [{ href: 'href' }, { href: 'href' }],
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    type: null,
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    bgp_config: { href: 'href' },
                    tags: ['tags', 'tags'],
                    max_devices: '{}',
                    ssh_keys: [{ href: 'href' }, { href: 'href' }],
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    invitations: [{ href: 'href' }, { href: 'href' }],
                    members: [{ href: 'href' }, { href: 'href' }],
                    organization: {
                      website: 'website',
                      address: {
                        country: 'country',
                        address: 'address',
                        address2: 'address2',
                        city: 'city',
                        coordinates: { latitude: 'latitude', longitude: 'longitude' },
                        state: 'state',
                        zip_code: 'zip_code',
                      },
                      projects: [{ href: 'href' }, { href: 'href' }],
                      credit_amount: 1.4658129,
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      description: 'description',
                      billing_address: {
                        country: 'country',
                        address: 'address',
                        address2: 'address2',
                        city: 'city',
                        coordinates: { latitude: 'latitude', longitude: 'longitude' },
                        state: 'state',
                        zip_code: 'zip_code',
                      },
                      memberships: [{ href: 'href' }, { href: 'href' }],
                      enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                      twitter: 'twitter',
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      terms: 5,
                      members: [{ href: 'href' }, { href: 'href' }],
                      name: 'name',
                      logo: 'logo',
                      customdata: '{}',
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    },
                    name: 'name',
                    network_status: '{}',
                    customdata: '{}',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    payment_method: { href: 'href' },
                  },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  created_by: {
                    avatar_thumb_url: 'avatar_thumb_url',
                    last_login_at: '2000-01-23T04:56:07.000+00:00',
                    max_projects: 2,
                    timezone: 'timezone',
                    default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    last_name: 'last_name',
                    short_id: 'short_id',
                    fraud_score: 'fraud_score',
                    emails: [{ href: 'href' }, { href: 'href' }],
                    default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    full_name: 'full_name',
                    avatar_url: 'avatar_url',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    phone_number: 'phone_number',
                    customdata: '{}',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    first_name: 'first_name',
                    max_organizations: 3,
                    two_factor_auth: 'two_factor_auth',
                    email: 'email',
                  },
                  tags: ['tags', 'tags'],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  virtual_circuits: [
                    {
                      subnet: '12.0.0.0/30',
                      customer_ip: '12.0.0.2',
                      description: 'description',
                      project: { href: 'href' },
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      vrf: null,
                      type: null,
                      metal_ip: '12.0.0.1',
                      speed: 9,
                      tags: ['tags', 'tags'],
                      nni_vlan: 2,
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      port: { href: 'href' },
                      name: 'name',
                      peer_asn: 7,
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      md5: 'md5',
                      status: null,
                    },
                    {
                      subnet: '12.0.0.0/30',
                      customer_ip: '12.0.0.2',
                      description: 'description',
                      project: { href: 'href' },
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      vrf: null,
                      type: null,
                      metal_ip: '12.0.0.1',
                      speed: 9,
                      tags: ['tags', 'tags'],
                      nni_vlan: 2,
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      port: { href: 'href' },
                      name: 'name',
                      peer_asn: 7,
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      md5: 'md5',
                      status: null,
                    },
                  ],
                  ip_ranges: ['ip_ranges', 'ip_ranges'],
                  metro: {
                    country: 'country',
                    code: 'code',
                    name: 'name',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  href: 'href',
                },
                type: null,
                created_by: { href: 'href' },
                network: 'network',
                tags: ['tags', 'tags'],
                manageable: true,
                metal_gateway: {
                  gateway_address: '10.1.2.1/27',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  vlan: 1001,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  state: null,
                },
                address_family: 0,
                public: true,
                netmask: 'netmask',
                management: true,
                metro: {
                  country: 'country',
                  code: 'code',
                  name: 'name',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                cidr: 6,
                details: 'details',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: 'state',
                customdata: '{}',
                gateway: 'gateway',
              },
              created_at: '2000-01-23T04:56:07.000+00:00',
              project: {
                devices: [{ href: 'href' }, { href: 'href' }],
                volumes: [{ href: 'href' }, { href: 'href' }],
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                memberships: [{ href: 'href' }, { href: 'href' }],
                bgp_config: { href: 'href' },
                tags: ['tags', 'tags'],
                max_devices: '{}',
                ssh_keys: [{ href: 'href' }, { href: 'href' }],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                invitations: [{ href: 'href' }, { href: 'href' }],
                members: [{ href: 'href' }, { href: 'href' }],
                organization: {
                  website: 'website',
                  address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  projects: [{ href: 'href' }, { href: 'href' }],
                  credit_amount: 1.4658129,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  description: 'description',
                  billing_address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                  twitter: 'twitter',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  terms: 5,
                  members: [{ href: 'href' }, { href: 'href' }],
                  name: 'name',
                  logo: 'logo',
                  customdata: '{}',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                network_status: '{}',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payment_method: { href: 'href' },
              },
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              state: null,
              vrf: {
                bgp_dynamic_neighbors_export_route_map: true,
                bgp_dynamic_neighbors_bfd_enabled: true,
                local_asn: 5,
                description: 'description',
                bill: false,
                bgp_dynamic_neighbors_enabled: true,
                project: {
                  devices: [{ href: 'href' }, { href: 'href' }],
                  volumes: [{ href: 'href' }, { href: 'href' }],
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  type: null,
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  bgp_config: { href: 'href' },
                  tags: ['tags', 'tags'],
                  max_devices: '{}',
                  ssh_keys: [{ href: 'href' }, { href: 'href' }],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  invitations: [{ href: 'href' }, { href: 'href' }],
                  members: [{ href: 'href' }, { href: 'href' }],
                  organization: {
                    website: 'website',
                    address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    projects: [{ href: 'href' }, { href: 'href' }],
                    credit_amount: 1.4658129,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    description: 'description',
                    billing_address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                    twitter: 'twitter',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    terms: 5,
                    members: [{ href: 'href' }, { href: 'href' }],
                    name: 'name',
                    logo: 'logo',
                    customdata: '{}',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  network_status: '{}',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  payment_method: { href: 'href' },
                },
                created_at: '2000-01-23T04:56:07.000+00:00',
                created_by: {
                  avatar_thumb_url: 'avatar_thumb_url',
                  last_login_at: '2000-01-23T04:56:07.000+00:00',
                  max_projects: 2,
                  timezone: 'timezone',
                  default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  last_name: 'last_name',
                  short_id: 'short_id',
                  fraud_score: 'fraud_score',
                  emails: [{ href: 'href' }, { href: 'href' }],
                  default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  full_name: 'full_name',
                  avatar_url: 'avatar_url',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  phone_number: 'phone_number',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  first_name: 'first_name',
                  max_organizations: 3,
                  two_factor_auth: 'two_factor_auth',
                  email: 'email',
                },
                tags: ['tags', 'tags'],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                virtual_circuits: [
                  {
                    subnet: '12.0.0.0/30',
                    customer_ip: '12.0.0.2',
                    description: 'description',
                    project: { href: 'href' },
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    vrf: null,
                    type: null,
                    metal_ip: '12.0.0.1',
                    speed: 9,
                    tags: ['tags', 'tags'],
                    nni_vlan: 2,
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    port: { href: 'href' },
                    name: 'name',
                    peer_asn: 7,
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    md5: 'md5',
                    status: null,
                  },
                  {
                    subnet: '12.0.0.0/30',
                    customer_ip: '12.0.0.2',
                    description: 'description',
                    project: { href: 'href' },
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    vrf: null,
                    type: null,
                    metal_ip: '12.0.0.1',
                    speed: 9,
                    tags: ['tags', 'tags'],
                    nni_vlan: 2,
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    port: { href: 'href' },
                    name: 'name',
                    peer_asn: 7,
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    md5: 'md5',
                    status: null,
                  },
                ],
                ip_ranges: ['ip_ranges', 'ip_ranges'],
                metro: {
                  country: 'country',
                  code: 'code',
                  name: 'name',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                href: 'href',
              },
              created_by: { href: 'href' },
            },
            bgp_neighbor_asn: 12345,
            updated_at: '2000-01-23T04:56:07.000+00:00',
            created_at: '2000-01-23T04:56:07.000+00:00',
            id: 'aea82f16-57ec-412c-9523-b7f2b27635b2',
            bgp_neighbor_range: '192.168.1.0/25',
            state: null,
            href: '/bgp-dynamic-neighbors/aea82f16-57ec-412c-9523-b7f2b27635b2',
            created_by: {
              avatar_thumb_url: 'avatar_thumb_url',
              full_name: 'full_name',
              avatar_url: 'avatar_url',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            tags: ['tags', 'tags'],
          },
        ],
      },
    ],
  })

export type BgpDynamicNeighborList = z.infer<typeof BgpDynamicNeighborListSchema>

export const BgpRouteSchema = z.object({
  exact: z.boolean().exactOptional(),
  route: z
    .string()
    .meta({ examples: ['10.32.16.0/31'] })
    .exactOptional(),
})

export type BgpRoute = z.infer<typeof BgpRouteSchema>

export const BgpNeighborDataSchema = z
  .object({
    address_family: z
      .int32()
      .meta({
        description: 'Address Family for IP Address. Accepted values are 4 or 6',
        examples: [4],
      })
      .exactOptional(),
    customer_as: z
      .int32()
      .meta({
        description:
          "The customer's ASN. In a local BGP deployment, this will be an internal ASN used to route within the data center. For a global BGP deployment, this will be the your own ASN, configured when you set up BGP for your project.",
        examples: [65000],
      })
      .exactOptional(),
    customer_ip: z
      .string()
      .meta({
        description:
          "The device's IP address. For an IPv4 BGP session, this is typically the private bond0 address for the device.",
        examples: ['10.32.16.1 (IPv4) or 2604:1380:4111:2700::1 (IPv6)'],
      })
      .exactOptional(),
    md5_enabled: z
      .boolean()
      .meta({ description: 'True if an MD5 password is configured for the project.' })
      .exactOptional(),
    md5_password: z
      .string()
      .meta({ description: 'The MD5 password configured for the project, if set.' })
      .exactOptional(),
    multihop: z
      .boolean()
      .meta({ description: 'True when the BGP session should be configured as multihop.' })
      .exactOptional(),
    peer_as: z
      .int32()
      .meta({
        description: 'The Peer ASN to use when configuring BGP on your device.',
        examples: [65530],
      })
      .exactOptional(),
    peer_ips: z
      .array(z.string())
      .meta({
        description:
          'A list of one or more IP addresses to use for the Peer IP section of your BGP configuration. For non-multihop sessions, this will typically be a single gateway address for the device. For multihop sessions, it will be a list of IPs.',
        examples: [['169.254.255.1', '169.254.255.2']],
      })
      .exactOptional(),
    routes_in: z
      .array(BgpRouteSchema)
      .meta({
        description: 'A list of project subnets',
        examples: [[{ exact: true, route: '10.32.16.0/31' }]],
      })
      .exactOptional(),
    routes_out: z
      .array(BgpRouteSchema)
      .meta({
        description:
          'A list of outgoing routes. Only populated if the BGP session has default route enabled.',
        examples: [[{ exact: true, route: '0.0.0.0/0' }]],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        md5_password: 'md5_password',
        customer_as: 65000,
        address_family: 4,
        routes_in: [{ exact: true, route: '10.32.16.0/31' }],
        customer_ip: '10.32.16.1 (IPv4) or 2604:1380:4111:2700::1 (IPv6)',
        multihop: true,
        peer_as: 65530,
        md5_enabled: true,
        peer_ips: ['169.254.255.1', '169.254.255.2'],
        routes_out: [{ exact: true, route: '0.0.0.0/0' }],
      },
    ],
  })

export type BgpNeighborData = z.infer<typeof BgpNeighborDataSchema>

export const BgpSessionListSchema = z
  .object({ bgp_sessions: z.array(BgpSessionSchema).exactOptional() })
  .meta({
    examples: [
      {
        bgp_sessions: [
          {
            address_family: null,
            updated_at: '2000-01-23T04:56:07.000+00:00',
            created_at: '2000-01-23T04:56:07.000+00:00',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            default_route: true,
            device: { href: 'href' },
            learned_routes: ['10.32.16.0/31', '10.32.16.0/31'],
            status: 'status',
          },
          {
            address_family: null,
            updated_at: '2000-01-23T04:56:07.000+00:00',
            created_at: '2000-01-23T04:56:07.000+00:00',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            default_route: true,
            device: { href: 'href' },
            learned_routes: ['10.32.16.0/31', '10.32.16.0/31'],
            status: 'status',
          },
        ],
      },
    ],
  })

export type BgpSessionList = z.infer<typeof BgpSessionListSchema>

export const BgpSessionNeighborsSchema = z
  .object({
    bgp_neighbors: z
      .array(BgpNeighborDataSchema)
      .meta({ description: 'A list of BGP session neighbor data' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        bgp_neighbors: [
          {
            md5_password: 'md5_password',
            customer_as: 65000,
            address_family: 4,
            routes_in: [{ exact: true, route: '10.32.16.0/31' }],
            customer_ip: '10.32.16.1 (IPv4) or 2604:1380:4111:2700::1 (IPv6)',
            multihop: true,
            peer_as: 65530,
            md5_enabled: true,
            peer_ips: ['169.254.255.1', '169.254.255.2'],
            routes_out: [{ exact: true, route: '0.0.0.0/0' }],
          },
          {
            md5_password: 'md5_password',
            customer_as: 65000,
            address_family: 4,
            routes_in: [{ exact: true, route: '10.32.16.0/31' }],
            customer_ip: '10.32.16.1 (IPv4) or 2604:1380:4111:2700::1 (IPv6)',
            multihop: true,
            peer_as: 65530,
            md5_enabled: true,
            peer_ips: ['169.254.255.1', '169.254.255.2'],
            routes_out: [{ exact: true, route: '0.0.0.0/0' }],
          },
        ],
      },
    ],
  })

export type BgpSessionNeighbors = z.infer<typeof BgpSessionNeighborsSchema>

export const CapacityCheckPerFacilityInfoSchema = z
  .object({
    available: z.boolean().exactOptional(),
    facility: z.string().exactOptional(),
    plan: z.string().exactOptional(),
    quantity: z.string().exactOptional(),
  })
  .meta({
    examples: [{ quantity: 'quantity', available: true, facility: 'facility', plan: 'plan' }],
  })

export type CapacityCheckPerFacilityInfo = z.infer<typeof CapacityCheckPerFacilityInfoSchema>

export const CapacityCheckPerFacilityListSchema = z
  .object({ servers: z.array(CapacityCheckPerFacilityInfoSchema).exactOptional() })
  .meta({
    examples: [
      {
        servers: [
          { quantity: 'quantity', available: true, facility: 'facility', plan: 'plan' },
          { quantity: 'quantity', available: true, facility: 'facility', plan: 'plan' },
        ],
      },
    ],
  })

export type CapacityCheckPerFacilityList = z.infer<typeof CapacityCheckPerFacilityListSchema>

export const CapacityCheckPerMetroInfoSchema = z
  .object({
    available: z
      .boolean()
      .meta({
        description:
          'Returns true if there is enough capacity in the metro to fulfill the quantity set. Returns false if there is not enough.',
      })
      .exactOptional(),
    metro: z
      .string()
      .meta({ description: 'The metro ID or code sent to check capacity.' })
      .exactOptional(),
    plan: z
      .string()
      .meta({ description: 'The plan ID or slug sent to check capacity.' })
      .exactOptional(),
    quantity: z
      .string()
      .meta({ description: 'The number of servers sent to check capacity.' })
      .exactOptional(),
  })
  .meta({ examples: [{ quantity: 'quantity', metro: 'metro', available: true, plan: 'plan' }] })

export type CapacityCheckPerMetroInfo = z.infer<typeof CapacityCheckPerMetroInfoSchema>

export const CapacityCheckPerMetroListSchema = z
  .object({ servers: z.array(CapacityCheckPerMetroInfoSchema).exactOptional() })
  .meta({
    examples: [
      {
        servers: [
          { quantity: 'quantity', metro: 'metro', available: true, plan: 'plan' },
          { quantity: 'quantity', metro: 'metro', available: true, plan: 'plan' },
        ],
      },
    ],
  })

export type CapacityCheckPerMetroList = z.infer<typeof CapacityCheckPerMetroListSchema>

export const ServerInfoSchema = z
  .object({
    facility: z.string().meta({ deprecated: true }).exactOptional(),
    metro: z
      .string()
      .meta({ description: 'The metro ID or code to check the capacity in.' })
      .exactOptional(),
    plan: z
      .string()
      .meta({ description: 'The plan ID or slug to check the capacity of.' })
      .exactOptional(),
    quantity: z
      .string()
      .meta({ description: 'The number of servers to check the capacity of.' })
      .exactOptional(),
  })
  .meta({
    examples: [{ quantity: 'quantity', metro: 'metro', facility: 'facility', plan: 'plan' }],
  })

export type ServerInfo = z.infer<typeof ServerInfoSchema>

export const CapacityInputSchema = z
  .object({ servers: z.array(ServerInfoSchema).exactOptional() })
  .meta({
    examples: [
      {
        servers: [
          { quantity: 'quantity', metro: 'metro', facility: 'facility', plan: 'plan' },
          { quantity: 'quantity', metro: 'metro', facility: 'facility', plan: 'plan' },
        ],
      },
    ],
  })

export type CapacityInput = z.infer<typeof CapacityInputSchema>

export const CapacityLevelPerBaremetalSchema = z
  .object({ level: z.string().exactOptional() })
  .meta({ examples: [{ level: 'level' }] })

export type CapacityLevelPerBaremetal = z.infer<typeof CapacityLevelPerBaremetalSchema>

export const CapacityListSchema = z
  .object({
    capacity: z
      .record(z.string(), z.record(z.string(), CapacityLevelPerBaremetalSchema))
      .exactOptional(),
  })
  .meta({ examples: [{ capacity: { key: { key: { level: 'level' } } } }] })

export type CapacityList = z.infer<typeof CapacityListSchema>

export const CapacityReportSchema = z.record(
  z.string(),
  z.record(z.string(), CapacityLevelPerBaremetalSchema),
)

export type CapacityReport = z.infer<typeof CapacityReportSchema>

export const ComponentSchema = z
  .object({
    uuid: z
      .uuid()
      .meta({
        description: 'Component UUID',
        examples: ['0516463a-47ee-4809-9a66-ece8c740eed9'],
        readOnly: true,
      })
      .exactOptional(),
    vendor: z
      .string()
      .meta({ description: 'Component vendor', examples: ['equinix'], readOnly: true })
      .exactOptional(),
    model: z
      .array(z.string().meta({ examples: ['romed8hm3'] }))
      .meta({
        description: 'List of models where this component version can be applied',
        readOnly: true,
      })
      .exactOptional(),
    filename: z.string().meta({ description: 'name of the file', readOnly: true }).exactOptional(),
    version: z
      .string()
      .meta({ description: 'Version of the component', examples: ['1.5.0'], readOnly: true })
      .exactOptional(),
    component: z
      .string()
      .meta({ description: 'Component type', examples: ['bmc'], readOnly: true })
      .exactOptional(),
    checksum: z.string().meta({ description: 'File checksum', readOnly: true }).exactOptional(),
    upstream_url: z
      .string()
      .meta({ description: 'Location of the file', readOnly: true })
      .exactOptional(),
    repository_url: z
      .string()
      .meta({ description: 'Location of the file in the repository', readOnly: true })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Datetime when the block was created.', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Datetime when the block was updated.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        component: 'bmc',
        filename: 'filename',
        updated_at: '2000-01-23T04:56:07.000+00:00',
        vendor: 'equinix',
        upstream_url: 'upstream_url',
        checksum: 'checksum',
        created_at: '2000-01-23T04:56:07.000+00:00',
        model: ['romed8hm3', 'romed8hm3'],
        repository_url: 'repository_url',
        uuid: '0516463a-47ee-4809-9a66-ece8c740eed9',
        version: '1.5.0',
      },
    ],
  })

export type Component = z.infer<typeof ComponentSchema>

export const CreateEmailInputSchema = z
  .object({ address: z.string() })
  .meta({ examples: [{ address: 'address' }] })

export type CreateEmailInput = z.infer<typeof CreateEmailInputSchema>

export const SelfServiceReservationItemRequestSchema = z
  .object({
    amount: z.float32().exactOptional(),
    metro_id: z.uuid().exactOptional(),
    plan_id: z.uuid().exactOptional(),
    quantity: z.int().exactOptional(),
    term: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        amount: 0.8008282,
        metro_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        quantity: 6,
        term: 'term',
        plan_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  })

export type SelfServiceReservationItemRequest = z.infer<
  typeof SelfServiceReservationItemRequestSchema
>

export const CreateSelfServiceReservationRequestPeriodCountSchema = z.union([
  z.literal(12),
  z.literal(36),
])

export type CreateSelfServiceReservationRequestPeriodCount = z.infer<
  typeof CreateSelfServiceReservationRequestPeriodCountSchema
>

export const CreateSelfServiceReservationRequestPeriodUnitSchema = z.literal('monthly')

export type CreateSelfServiceReservationRequestPeriodUnit = z.infer<
  typeof CreateSelfServiceReservationRequestPeriodUnitSchema
>

export const CreateSelfServiceReservationRequestPeriodSchema = z
  .object({
    count: CreateSelfServiceReservationRequestPeriodCountSchema.exactOptional(),
    unit: CreateSelfServiceReservationRequestPeriodUnitSchema.exactOptional(),
  })
  .meta({ examples: [{ unit: null, count: null }] })

export type CreateSelfServiceReservationRequestPeriod = z.infer<
  typeof CreateSelfServiceReservationRequestPeriodSchema
>

export const CreateSelfServiceReservationRequestSchema = z
  .object({
    item: z.array(SelfServiceReservationItemRequestSchema).exactOptional(),
    notes: z.string().exactOptional(),
    period: CreateSelfServiceReservationRequestPeriodSchema.exactOptional(),
    start_date: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    examples: [
      {
        item: [
          {
            amount: 0.8008282,
            metro_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            quantity: 6,
            term: 'term',
            plan_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          {
            amount: 0.8008282,
            metro_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            quantity: 6,
            term: 'term',
            plan_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
        ],
        period: { unit: null, count: null },
        notes: 'notes',
        start_date: '2000-01-23T04:56:07.000+00:00',
      },
    ],
  })

export type CreateSelfServiceReservationRequest = z.infer<
  typeof CreateSelfServiceReservationRequestSchema
>

export const DedicatedPortCreateInputModeSchema = z
  .enum(['standard', 'tunnel'])
  .meta({
    description:
      "The mode of the interconnection (only relevant to Dedicated Ports). Fabric VCs won't have this field. Can be either 'standard' or 'tunnel'.\n  The default mode of an interconnection on a Dedicated Port is 'standard'. The mode can only be changed when there are no associated virtual circuits on the interconnection.\n  In tunnel mode, an 802.1q tunnel is added to a port to send/receive double tagged packets from server instances.",
    examples: ['standard'],
  })

export type DedicatedPortCreateInputMode = z.infer<typeof DedicatedPortCreateInputModeSchema>

export const DedicatedPortCreateInputTypeSchema = z
  .literal('dedicated')
  .meta({
    description:
      "When requesting for a dedicated port, the value of this field should be 'dedicated'.",
  })

export type DedicatedPortCreateInputType = z.infer<typeof DedicatedPortCreateInputTypeSchema>

export const DedicatedPortCreateInputSchema = z.object({
  billing_account_name: z
    .string()
    .meta({ description: 'The billing account name of the Equinix Fabric account.' })
    .exactOptional(),
  contact_email: z
    .email()
    .meta({
      description:
        'The preferred email used for communication and notifications about the Equinix Fabric interconnection. Required when using a Project API key. Optional and defaults to the primary user email address when using a User API key.',
    })
    .exactOptional(),
  description: z.string().exactOptional(),
  metro: z
    .string()
    .meta({
      description:
        'A Metro ID or code. For interconnections with Dedicated Ports, this will be the location of the issued Dedicated Ports.',
    }),
  mode: DedicatedPortCreateInputModeSchema.exactOptional(),
  name: z.string(),
  project: z.string().exactOptional(),
  redundancy: z.string().meta({ description: "Either 'primary' or 'redundant'." }),
  speed: z
    .int()
    .meta({
      description:
        'A interconnection speed, in bps, mbps, or gbps. For Dedicated Ports, this can be 10Gbps or 100Gbps.',
      examples: [10000000000],
    })
    .exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  type: DedicatedPortCreateInputTypeSchema,
  use_case: z
    .string()
    .meta({ description: 'The intended use case of the dedicated port.' })
    .exactOptional(),
})

export type DedicatedPortCreateInput = z.infer<typeof DedicatedPortCreateInputSchema>

export const UserLiteSchema = z.object({
  avatar_thumb_url: z
    .string()
    .meta({ description: 'Avatar thumbnail URL of the User' })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the user was created' })
    .exactOptional(),
  email: z.string().meta({ description: 'Primary email address of the User' }).exactOptional(),
  first_name: z.string().meta({ description: 'First name of the User' }).exactOptional(),
  full_name: z.string().meta({ description: 'Full name of the User' }).exactOptional(),
  href: z.string().meta({ description: 'API URL uniquely representing the User' }).exactOptional(),
  id: z.uuid().meta({ description: 'ID of the User' }),
  last_name: z.string().meta({ description: 'Last name of the User' }).exactOptional(),
  short_id: z.string().meta({ description: 'Short ID of the User' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the user details were last updated' })
    .exactOptional(),
})

export type UserLite = z.infer<typeof UserLiteSchema>

export const DeviceCreatedBySchema = z.intersection(
  UserLiteSchema,
  z.object({}).meta({ description: 'The user that created the device.' }),
)

export type DeviceCreatedBy = z.infer<typeof DeviceCreatedBySchema>

export const FacilityFeaturesInnerSchema = z.enum([
  'baremetal',
  'backend_transfer',
  'layer_2',
  'global_ipv4',
  'ibx',
])

export type FacilityFeaturesInner = z.infer<typeof FacilityFeaturesInnerSchema>

export const DeviceMetroSchema = z.intersection(
  MetroSchema,
  z.object({}).meta({ description: 'The metro the facility is in' }),
)

export type DeviceMetro = z.infer<typeof DeviceMetroSchema>

export const FacilitySchema = z
  .object({
    address: AddressSchema.exactOptional(),
    code: z.string().exactOptional(),
    features: z
      .array(FacilityFeaturesInnerSchema)
      .meta({ examples: [['baremetal', 'backend_transfer', 'global_ipv4']] })
      .exactOptional(),
    id: z.uuid().exactOptional(),
    ip_ranges: z
      .array(z.string())
      .meta({
        description: 'IP ranges registered in facility. Can be used for GeoIP location',
        examples: [['2604:1380::/36', '147.75.192.0/21']],
      })
      .exactOptional(),
    metro: DeviceMetroSchema.exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        features: ['baremetal', 'backend_transfer', 'global_ipv4'],
        address: {
          country: 'country',
          address: 'address',
          address2: 'address2',
          city: 'city',
          coordinates: { latitude: 'latitude', longitude: 'longitude' },
          state: 'state',
          zip_code: 'zip_code',
        },
        code: 'code',
        ip_ranges: ['2604:1380::/36', '147.75.192.0/21'],
        metro: null,
        name: 'name',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  })

export type Facility = z.infer<typeof FacilitySchema>

export const PlanAvailableInInnerPriceSchema = z
  .object({
    hour: z
      .number()
      .meta({ examples: [1.23] })
      .exactOptional(),
  })
  .meta({ examples: [{ hour: 1.23 }] })

export type PlanAvailableInInnerPrice = z.infer<typeof PlanAvailableInInnerPriceSchema>

export const PlanAvailableInInnerSchema = z
  .object({
    href: z.string().meta({ description: 'href to the Facility' }).exactOptional(),
    price: PlanAvailableInInnerPriceSchema.exactOptional(),
  })
  .meta({ examples: [{ price: { hour: 1.23 }, href: 'href' }] })

export type PlanAvailableInInner = z.infer<typeof PlanAvailableInInnerSchema>

export const PlanAvailableInMetrosInnerSchema = z
  .object({
    href: z.string().meta({ description: 'href to the Metro' }).exactOptional(),
    price: PlanAvailableInInnerPriceSchema.exactOptional(),
  })
  .meta({ examples: [{ price: { hour: 1.23 }, href: 'href' }] })

export type PlanAvailableInMetrosInner = z.infer<typeof PlanAvailableInMetrosInnerSchema>

export const PlanDeploymentTypesInnerSchema = z.enum(['on_demand', 'spot_market'])

export type PlanDeploymentTypesInner = z.infer<typeof PlanDeploymentTypesInnerSchema>

export const PlanSpecsCpusInnerSchema = z
  .object({ count: z.int().exactOptional(), type: z.string().exactOptional() })
  .meta({ examples: [{ count: 6, type: 'type' }] })

export type PlanSpecsCpusInner = z.infer<typeof PlanSpecsCpusInnerSchema>

export const PlanSpecsMemorySchema = z
  .object({ total: z.string().exactOptional() })
  .meta({ examples: [{ total: 'total' }] })

export type PlanSpecsMemory = z.infer<typeof PlanSpecsMemorySchema>

export const PlanSpecsDrivesInnerCategorySchema = z.enum(['boot', 'cache', 'storage'])

export type PlanSpecsDrivesInnerCategory = z.infer<typeof PlanSpecsDrivesInnerCategorySchema>

export const PlanSpecsDrivesInnerSchema = z
  .object({
    count: z.int().exactOptional(),
    type: z.string().exactOptional(),
    size: z
      .string()
      .meta({ examples: ['3.84TB'] })
      .exactOptional(),
    category: PlanSpecsDrivesInnerCategorySchema.exactOptional(),
  })
  .meta({ examples: [{ size: '3.84TB', count: 1, type: 'type', category: null }] })

export type PlanSpecsDrivesInner = z.infer<typeof PlanSpecsDrivesInnerSchema>

export const PlanSpecsNicsInnerSchema = z
  .object({
    count: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ examples: [{ count: 2, type: 'type' }] })

export type PlanSpecsNicsInner = z.infer<typeof PlanSpecsNicsInnerSchema>

export const PlanSpecsFeaturesSchema = z
  .object({
    raid: z.boolean().exactOptional(),
    txt: z.boolean().exactOptional(),
    uefi: z.boolean().exactOptional(),
  })
  .meta({ examples: [{ txt: true, uefi: true, raid: true }] })

export type PlanSpecsFeatures = z.infer<typeof PlanSpecsFeaturesSchema>

export const PlanSpecsSchema = z
  .object({
    cpus: z.array(PlanSpecsCpusInnerSchema).exactOptional(),
    memory: PlanSpecsMemorySchema.exactOptional(),
    drives: z.array(PlanSpecsDrivesInnerSchema).exactOptional(),
    nics: z.array(PlanSpecsNicsInnerSchema).exactOptional(),
    features: PlanSpecsFeaturesSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        features: { txt: true, uefi: true, raid: true },
        memory: { total: 'total' },
        cpus: [
          { count: 6, type: 'type' },
          { count: 6, type: 'type' },
        ],
        drives: [
          { size: '3.84TB', count: 1, type: 'type', category: null },
          { size: '3.84TB', count: 1, type: 'type', category: null },
        ],
        nics: [
          { count: 2, type: 'type' },
          { count: 2, type: 'type' },
        ],
      },
    ],
  })

export type PlanSpecs = z.infer<typeof PlanSpecsSchema>

export const PlanTypeSchema = z
  .enum(['standard', 'workload_optimized', 'custom'])
  .meta({ description: 'The plan type' })

export type PlanType = z.infer<typeof PlanTypeSchema>

export const PlanSchema = z
  .object({
    available_in: z
      .array(PlanAvailableInInnerSchema)
      .meta({
        description:
          'Shows which facilities the plan is available in, and the facility-based price if it is different from the default price.',
      })
      .exactOptional(),
    available_in_metros: z
      .array(PlanAvailableInMetrosInnerSchema)
      .meta({
        description:
          'Shows which metros the plan is available in, and the metro-based price if it is different from the default price.',
      })
      .exactOptional(),
    categories: z
      .array(z.string())
      .meta({
        description:
          'Categories of the plan, like compute or storage. A Plan can belong to multiple categories.',
      })
      .exactOptional(),
    class: z
      .string()
      .meta({ examples: ['m3.large.x86'] })
      .exactOptional(),
    description: z.string().exactOptional(),
    deployment_types: z
      .array(PlanDeploymentTypesInnerSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    id: z.uuid().exactOptional(),
    legacy: z.boolean().meta({ description: 'Deprecated. Always return false' }).exactOptional(),
    line: z.string().exactOptional(),
    name: z.string().exactOptional(),
    pricing: z.object({}).exactOptional(),
    slug: z
      .string()
      .meta({ examples: ['m3.large.x86'] })
      .exactOptional(),
    specs: PlanSpecsSchema.exactOptional(),
    type: PlanTypeSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        legacy: true,
        line: 'line',
        available_in_metros: [
          { price: { hour: 1.23 }, href: 'href' },
          { price: { hour: 1.23 }, href: 'href' },
        ],
        description: 'description',
        available_in: [
          { price: { hour: 1.23 }, href: 'href' },
          { price: { hour: 1.23 }, href: 'href' },
        ],
        type: null,
        specs: {
          features: { txt: true, uefi: true, raid: true },
          memory: { total: 'total' },
          cpus: [
            { count: 6, type: 'type' },
            { count: 6, type: 'type' },
          ],
          drives: [
            { size: '3.84TB', count: 1, type: 'type', category: null },
            { size: '3.84TB', count: 1, type: 'type', category: null },
          ],
          nics: [
            { count: 2, type: 'type' },
            { count: 2, type: 'type' },
          ],
        },
        deployment_types: [null, null],
        name: 'name',
        categories: ['categories', 'categories'],
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        class: 'm3.large.x86',
        pricing: '{}',
        slug: 'm3.large.x86',
      },
    ],
  })

export type Plan = z.infer<typeof PlanSchema>

export const IPAssignmentMetroSchema = z.intersection(
  MetroSchema,
  z.object({}).meta({ description: 'The metro the IP address is in' }),
)

export type IPAssignmentMetro = z.infer<typeof IPAssignmentMetroSchema>

export const ParentBlockSchema = z
  .object({
    cidr: z.int().exactOptional(),
    href: z.string().exactOptional(),
    netmask: z.string().exactOptional(),
    network: z.string().exactOptional(),
  })
  .meta({ examples: [{ netmask: 'netmask', cidr: 2, href: 'href', network: 'network' }] })

export type ParentBlock = z.infer<typeof ParentBlockSchema>

export const IPAssignmentStateSchema = z
  .enum(['pending', 'active', 'deleting'])
  .meta({
    description:
      'Only set when this is a Metal Gateway Elastic IP Assignment.\n\nDescribes the current configuration state of this IP on the network.\n',
  })

export type IPAssignmentState = z.infer<typeof IPAssignmentStateSchema>

export const IPAssignmentTypeSchema = z.literal('IPAssignment')

export type IPAssignmentType = z.infer<typeof IPAssignmentTypeSchema>

export const IPAssignmentSchema = z
  .object({
    address: z.string().exactOptional(),
    address_family: z.int().exactOptional(),
    assigned_to: HrefSchema.exactOptional(),
    cidr: z.int().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    enabled: z.boolean().exactOptional(),
    gateway: z.string().exactOptional(),
    global_ip: z.boolean().exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    manageable: z.boolean().exactOptional(),
    management: z.boolean().exactOptional(),
    metro: IPAssignmentMetroSchema.exactOptional(),
    netmask: z.string().exactOptional(),
    network: z.string().exactOptional(),
    parent_block: ParentBlockSchema.exactOptional(),
    public: z.boolean().exactOptional(),
    state: IPAssignmentStateSchema.exactOptional(),
    next_hop: z
      .ipv4()
      .meta({
        description:
          'Only set when this is a Metal Gateway Elastic IP Assignment.\n\nThe IP address within the Metal Gateway to which requests to the Elastic IP are forwarded.\n',
      })
      .exactOptional(),
    type: IPAssignmentTypeSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        address: 'address',
        parent_block: { netmask: 'netmask', cidr: 2, href: 'href', network: 'network' },
        created_at: '2000-01-23T04:56:07.000+00:00',
        type: null,
        enabled: true,
        manageable: true,
        network: 'network',
        address_family: 5,
        public: true,
        management: true,
        netmask: 'netmask',
        metro: null,
        next_hop: 'next_hop',
        cidr: 5,
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        state: null,
        global_ip: true,
        gateway: 'gateway',
        assigned_to: { href: 'href' },
      },
    ],
  })

export type IPAssignment = z.infer<typeof IPAssignmentSchema>

export const BondPortDataSchema = z
  .object({
    id: z.uuid().meta({ description: 'ID of the bonding port' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the port interface for the bond ("bond0")' })
      .exactOptional(),
  })
  .meta({ examples: [{ name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }] })

export type BondPortData = z.infer<typeof BondPortDataSchema>

export const PortDataSchema = z
  .object({
    mac: z
      .string()
      .meta({ description: 'MAC address is set for NetworkPort ports' })
      .exactOptional(),
    bonded: z
      .boolean()
      .meta({
        description:
          'Bonded is true for NetworkPort ports in a bond and NetworkBondPort ports that are active',
      })
      .exactOptional(),
  })
  .meta({ examples: [{ bonded: true, mac: 'mac' }] })

export type PortData = z.infer<typeof PortDataSchema>

export const PortTypeSchema = z
  .enum(['NetworkPort', 'NetworkBondPort'])
  .meta({
    description:
      'Type is either "NetworkBondPort" for bond ports or "NetworkPort" for bondable ethernet ports',
  })

export type PortType = z.infer<typeof PortTypeSchema>

export const PortNetworkTypeSchema = z
  .enum(['layer2-bonded', 'layer2-individual', 'layer3', 'hybrid', 'hybrid-bonded'])
  .meta({ description: 'Composite network type of the bond' })

export type PortNetworkType = z.infer<typeof PortNetworkTypeSchema>

export const PortSchema = z
  .object({
    bond: BondPortDataSchema.exactOptional(),
    data: PortDataSchema.exactOptional(),
    disbond_operation_supported: z
      .boolean()
      .meta({
        description:
          'Indicates whether or not the bond can be broken on the port (when applicable).',
      })
      .exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['bond0'] })
      .exactOptional(),
    type: PortTypeSchema.exactOptional(),
    network_type: PortNetworkTypeSchema.exactOptional(),
    native_virtual_network: VirtualNetworkSchema.exactOptional(),
    virtual_networks: z.array(HrefSchema).exactOptional(),
  })
  .meta({
    description:
      'Port is a hardware port associated with a reserved or instantiated hardware device.',
    examples: [
      {
        native_virtual_network: {
          vxlan: 4,
          instances: [{ href: 'href' }, { href: 'href' }],
          description: 'description',
          created_at: '2000-01-23T04:56:07.000+00:00',
          assigned_to_virtual_circuit: true,
          tags: ['tags', 'tags'],
          metal_gateways: [
            {
              gateway_address: '10.1.2.1/27',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              vlan: 1001,
              created_at: '2000-01-23T04:56:07.000+00:00',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              state: null,
            },
            {
              gateway_address: '10.1.2.1/27',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              vlan: 1001,
              created_at: '2000-01-23T04:56:07.000+00:00',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              state: null,
            },
          ],
          metro_code: 'metro_code',
          metro: { href: 'href' },
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          facility: { href: 'href' },
          assigned_to: { href: 'href' },
        },
        disbond_operation_supported: true,
        data: { bonded: true, mac: 'mac' },
        name: 'bond0',
        virtual_networks: [{ href: 'href' }, { href: 'href' }],
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        type: null,
        network_type: null,
        bond: { name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
      },
    ],
  })

export type Port = z.infer<typeof PortSchema>

export const OperatingSystemSchema = z
  .object({
    distro: z.string().exactOptional(),
    distro_label: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    licensed: z
      .boolean()
      .meta({ description: 'Licenced OS is priced according to pricing property' })
      .exactOptional(),
    name: z.string().exactOptional(),
    preinstallable: z
      .boolean()
      .meta({
        description:
          'Servers can be already preinstalled with OS in order to shorten provision time.',
      })
      .exactOptional(),
    pricing: z
      .object({})
      .meta({
        description:
          'This object contains price per time unit and optional multiplier value if licence price depends on hardware plan or components (e.g. number of cores)',
      })
      .exactOptional(),
    provisionable_on: z.array(z.string()).exactOptional(),
    slug: z.string().exactOptional(),
    version: z.string().exactOptional(),
    default_operating_system: z
      .boolean()
      .meta({ description: 'Default operating system for the distro.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        default_operating_system: true,
        distro: 'distro',
        preinstallable: true,
        licensed: true,
        name: 'name',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        provisionable_on: ['provisionable_on', 'provisionable_on'],
        version: 'version',
        pricing: '{}',
        slug: 'slug',
        distro_label: 'distro_label',
      },
    ],
  })

export type OperatingSystem = z.infer<typeof OperatingSystemSchema>

export const DeviceActionsInnerSchema = z
  .object({ type: z.string().exactOptional(), name: z.string().exactOptional() })
  .meta({ examples: [{ name: 'name', type: 'type' }] })

export type DeviceActionsInner = z.infer<typeof DeviceActionsInnerSchema>

export const DeviceProjectLiteSchema = z.intersection(
  HrefSchema,
  z.object({}).meta({ description: 'Lite version of project object when included' }),
)

export type DeviceProjectLite = z.infer<typeof DeviceProjectLiteSchema>

export const EventSchema = z
  .object({
    body: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    interpolated: z.string().exactOptional(),
    relationships: z.array(HrefSchema).exactOptional(),
    state: z.string().exactOptional(),
    type: z.string().exactOptional(),
    modified_by: z.object({}).exactOptional(),
    ip: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        interpolated: 'interpolated',
        relationships: [{ href: 'href' }, { href: 'href' }],
        ip: 'ip',
        modified_by: '{}',
        created_at: '2000-01-23T04:56:07.000+00:00',
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        state: 'state',
        body: 'body',
        type: 'type',
      },
    ],
  })

export type Event = z.infer<typeof EventSchema>

export const DeviceStateSchema = z
  .enum([
    'queued',
    'provisioning',
    'deprovisioning',
    'reinstalling',
    'active',
    'inactive',
    'failed',
    'powering_on',
    'powering_off',
    'deleted',
  ])
  .meta({
    description:
      "The current state the instance is in.\n\n* When an instance is initially created it will be in the `queued` state until it is picked up by the provisioner.\n* Once provisioning has begun on the instance it's state will move to `provisioning`.\n* When an instance is deleted, it will move to `deprovisioning` state until the deprovision is completed and the instance state moves to `deleted`.\n* If an instance fails to provision or deprovision it will move to `failed` state.\n* Once an instance has completed provisioning it will move to `active` state.\n* If an instance is currently powering off or powering on it will move to `powering_off` or `powering_on` states respectively. \n* When the instance is powered off completely it will move to the `inactive` state.\n* When an instance is powered on completely it will move to the `active` state.\n* Using the reinstall action to install a new OS on the instance will cause the instance state to change to `reinstalling`.\n* When the reinstall action is complete the instance will move to `active` state.",
  })

export type DeviceState = z.infer<typeof DeviceStateSchema>

export const PartitionSchema = z
  .object({
    label: z.string().exactOptional(),
    number: z.int32().exactOptional(),
    size: z.string().exactOptional(),
  })
  .meta({ examples: [{ number: 3, size: 'size', label: 'label' }] })

export type Partition = z.infer<typeof PartitionSchema>

export const DiskSchema = z
  .object({
    device: z.string().exactOptional(),
    wipeTable: z.boolean().exactOptional(),
    partitions: z.array(PartitionSchema).exactOptional(),
  })
  .meta({
    examples: [
      {
        partitions: [
          { number: 3, size: 'size', label: 'label' },
          { number: 3, size: 'size', label: 'label' },
        ],
        wipeTable: true,
        device: 'device',
      },
    ],
  })

export type Disk = z.infer<typeof DiskSchema>

export const RaidSchema = z
  .object({
    devices: z.array(z.string()).exactOptional(),
    level: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ examples: [{ devices: ['devices', 'devices'], level: 'level', name: 'name' }] })

export type Raid = z.infer<typeof RaidSchema>

export const MountSchema = z
  .object({
    device: z.string().exactOptional(),
    format: z.string().exactOptional(),
    point: z.string().exactOptional(),
    options: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      { format: 'format', options: ['options', 'options'], device: 'device', point: 'point' },
    ],
  })

export type Mount = z.infer<typeof MountSchema>

export const FilesystemSchema = z
  .object({ mount: MountSchema.exactOptional() })
  .meta({
    examples: [
      {
        mount: {
          format: 'format',
          options: ['options', 'options'],
          device: 'device',
          point: 'point',
        },
      },
    ],
  })

export type Filesystem = z.infer<typeof FilesystemSchema>

export const StorageSchema = z
  .object({
    disks: z.array(DiskSchema).exactOptional(),
    raid: z.array(RaidSchema).exactOptional(),
    filesystems: z.array(FilesystemSchema).exactOptional(),
  })
  .meta({
    examples: [
      {
        disks: [
          {
            partitions: [
              { number: 3, size: 'size', label: 'label' },
              { number: 3, size: 'size', label: 'label' },
            ],
            wipeTable: true,
            device: 'device',
          },
          {
            partitions: [
              { number: 3, size: 'size', label: 'label' },
              { number: 3, size: 'size', label: 'label' },
            ],
            wipeTable: true,
            device: 'device',
          },
        ],
        filesystems: [
          {
            mount: {
              format: 'format',
              options: ['options', 'options'],
              device: 'device',
              point: 'point',
            },
          },
          {
            mount: {
              format: 'format',
              options: ['options', 'options'],
              device: 'device',
              point: 'point',
            },
          },
        ],
        raid: [
          { devices: ['devices', 'devices'], level: 'level', name: 'name' },
          { devices: ['devices', 'devices'], level: 'level', name: 'name' },
        ],
      },
    ],
  })

export type Storage = z.infer<typeof StorageSchema>

type DeviceType = {
  always_pxe?: boolean
  billing_cycle?: string
  bonding_mode?: number
  created_at?: string
  created_by?: z.infer<typeof DeviceCreatedBySchema>
  customdata?: { [key: string]: unknown }
  description?: string
  facility?: z.infer<typeof FacilitySchema>
  firmware_set_id?: string
  hardware_reservation?: z.infer<typeof HardwareReservationSchema>
  hostname?: string
  href?: string
  id?: string
  image_url?: string
  ip_addresses?: z.infer<typeof IPAssignmentSchema>[]
  ipxe_script_url?: string
  iqn?: string
  locked?: boolean
  metro?: z.infer<typeof DeviceMetroSchema>
  network_frozen?: boolean
  network_ports?: z.infer<typeof PortSchema>[]
  operating_system?: z.infer<typeof OperatingSystemSchema>
  actions?: z.infer<typeof DeviceActionsInnerSchema>[]
  plan?: z.infer<typeof PlanSchema>
  project?: z.infer<typeof ProjectSchema>
  project_lite?: z.infer<typeof DeviceProjectLiteSchema>
  provisioning_events?: z.infer<typeof EventSchema>[]
  provisioning_percentage?: number
  root_password?: string
  short_id?: string
  spot_instance?: boolean
  spot_price_max?: number
  ssh_keys?: z.infer<typeof HrefSchema>[]
  state?: z.infer<typeof DeviceStateSchema>
  storage?: z.infer<typeof StorageSchema>
  switch_uuid?: string
  tags?: string[]
  termination_time?: string
  updated_at?: string
  user?: string
  userdata?: string
  volumes?: z.infer<typeof HrefSchema>[]
  sos?: string
}

export const DeviceSchema: z.ZodType<DeviceType> = z
  .object({
    always_pxe: z.boolean().exactOptional(),
    billing_cycle: z.string().exactOptional(),
    bonding_mode: z.int().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: DeviceCreatedBySchema.exactOptional(),
    customdata: z.any().default({}).exactOptional(),
    description: z.string().exactOptional(),
    facility: FacilitySchema.exactOptional(),
    firmware_set_id: z
      .uuid()
      .meta({ description: 'The UUID of the firmware set to associate with the device.' })
      .exactOptional(),
    hardware_reservation: z.lazy(() => HardwareReservationSchema).exactOptional(),
    hostname: z.string().exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    image_url: z.string().exactOptional(),
    ip_addresses: z.array(IPAssignmentSchema).exactOptional(),
    ipxe_script_url: z.string().exactOptional(),
    iqn: z.string().exactOptional(),
    locked: z
      .boolean()
      .meta({ description: 'Prevents accidental deletion of this resource when set to true.' })
      .exactOptional(),
    metro: DeviceMetroSchema.exactOptional(),
    network_frozen: z
      .boolean()
      .meta({
        description:
          'Whether network mode changes such as converting to/from Layer2 or Layer3 networking, bonding or disbonding network interfaces are permitted for the device.',
      })
      .exactOptional(),
    network_ports: z
      .array(PortSchema)
      .meta({
        description:
          'By default, servers at Equinix Metal are configured in a “bonded” mode using LACP (Link Aggregation Control Protocol). Each 2-NIC server is configured with a single bond (namely bond0) with both interfaces eth0 and eth1 as members of the bond in a default Layer 3 mode. Some device plans may have a different number of ports and bonds available.',
      })
      .exactOptional(),
    operating_system: OperatingSystemSchema.exactOptional(),
    actions: z
      .array(DeviceActionsInnerSchema)
      .meta({ description: 'Actions supported by the device instance.' })
      .exactOptional(),
    plan: PlanSchema.exactOptional(),
    project: ProjectSchema.exactOptional(),
    project_lite: DeviceProjectLiteSchema.exactOptional(),
    provisioning_events: z.array(EventSchema).exactOptional(),
    provisioning_percentage: z
      .float32()
      .meta({ description: 'Only visible while device provisioning' })
      .exactOptional(),
    root_password: z
      .string()
      .meta({
        description:
          'Root password is automatically generated when server is provisioned and it is removed after 24 hours',
      })
      .exactOptional(),
    short_id: z.string().exactOptional(),
    spot_instance: z
      .boolean()
      .meta({ description: 'Whether or not the device is a spot instance.' })
      .exactOptional(),
    spot_price_max: z
      .float32()
      .meta({
        description:
          'The maximum price per hour you are willing to pay to keep this spot\ninstance.  If you are outbid, the termination will be set allowing two\nminutes before shutdown.',
      })
      .exactOptional(),
    ssh_keys: z.array(HrefSchema).exactOptional(),
    state: DeviceStateSchema.exactOptional(),
    storage: StorageSchema.exactOptional(),
    switch_uuid: z
      .string()
      .meta({
        description:
          'Switch short id. This can be used to determine if two devices are\nconnected to the same switch, for example.',
      })
      .exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    termination_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "When the device will be terminated. If you don't supply timezone info, the timestamp is assumed to be in UTC.\n\nThis is commonly set in advance for\nephemeral spot market instances but this field may also be set with\non-demand and reservation instances to automatically delete the resource\nat a given time. The termination time can also be used to release a\nhardware reservation instance at a given time, keeping the reservation\nopen for other uses.  On a spot market device, the termination time will\nbe set automatically when outbid.",
        examples: ['2021-09-03T16:32:00+03:00'],
      })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    user: z.string().exactOptional(),
    userdata: z.string().exactOptional(),
    volumes: z.array(HrefSchema).exactOptional(),
    sos: z
      .string()
      .meta({
        description:
          'Hostname used to connect to the instance via the SOS (Serial over SSH) out-of-band console.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ip_addresses: [
          {
            address: 'address',
            parent_block: { netmask: 'netmask', cidr: 2, href: 'href', network: 'network' },
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            enabled: true,
            manageable: true,
            network: 'network',
            address_family: 5,
            public: true,
            management: true,
            netmask: 'netmask',
            metro: null,
            next_hop: 'next_hop',
            cidr: 5,
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: null,
            global_ip: true,
            gateway: 'gateway',
            assigned_to: { href: 'href' },
          },
          {
            address: 'address',
            parent_block: { netmask: 'netmask', cidr: 2, href: 'href', network: 'network' },
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            enabled: true,
            manageable: true,
            network: 'network',
            address_family: 5,
            public: true,
            management: true,
            netmask: 'netmask',
            metro: null,
            next_hop: 'next_hop',
            cidr: 5,
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: null,
            global_ip: true,
            gateway: 'gateway',
            assigned_to: { href: 'href' },
          },
        ],
        iqn: 'iqn',
        created_at: '2000-01-23T04:56:07.000+00:00',
        description: 'description',
        project: {
          devices: [{ href: 'href' }, { href: 'href' }],
          volumes: [{ href: 'href' }, { href: 'href' }],
          created_at: '2000-01-23T04:56:07.000+00:00',
          type: null,
          memberships: [{ href: 'href' }, { href: 'href' }],
          bgp_config: { href: 'href' },
          tags: ['tags', 'tags'],
          max_devices: '{}',
          ssh_keys: [{ href: 'href' }, { href: 'href' }],
          updated_at: '2000-01-23T04:56:07.000+00:00',
          invitations: [{ href: 'href' }, { href: 'href' }],
          members: [{ href: 'href' }, { href: 'href' }],
          organization: {
            website: 'website',
            address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            projects: [{ href: 'href' }, { href: 'href' }],
            credit_amount: 1.4658129,
            created_at: '2000-01-23T04:56:07.000+00:00',
            description: 'description',
            billing_address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            memberships: [{ href: 'href' }, { href: 'href' }],
            enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
            twitter: 'twitter',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            terms: 5,
            members: [{ href: 'href' }, { href: 'href' }],
            name: 'name',
            logo: 'logo',
            customdata: '{}',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          name: 'name',
          network_status: '{}',
          customdata: '{}',
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          payment_method: { href: 'href' },
        },
        switch_uuid: 'switch_uuid',
        storage: {
          disks: [
            {
              partitions: [
                { number: 3, size: 'size', label: 'label' },
                { number: 3, size: 'size', label: 'label' },
              ],
              wipeTable: true,
              device: 'device',
            },
            {
              partitions: [
                { number: 3, size: 'size', label: 'label' },
                { number: 3, size: 'size', label: 'label' },
              ],
              wipeTable: true,
              device: 'device',
            },
          ],
          filesystems: [
            {
              mount: {
                format: 'format',
                options: ['options', 'options'],
                device: 'device',
                point: 'point',
              },
            },
            {
              mount: {
                format: 'format',
                options: ['options', 'options'],
                device: 'device',
                point: 'point',
              },
            },
          ],
          raid: [
            { devices: ['devices', 'devices'], level: 'level', name: 'name' },
            { devices: ['devices', 'devices'], level: 'level', name: 'name' },
          ],
        },
        bonding_mode: 0,
        provisioning_events: [
          {
            interpolated: 'interpolated',
            relationships: [{ href: 'href' }, { href: 'href' }],
            ip: 'ip',
            modified_by: '{}',
            created_at: '2000-01-23T04:56:07.000+00:00',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: 'state',
            body: 'body',
            type: 'type',
          },
          {
            interpolated: 'interpolated',
            relationships: [{ href: 'href' }, { href: 'href' }],
            ip: 'ip',
            modified_by: '{}',
            created_at: '2000-01-23T04:56:07.000+00:00',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: 'state',
            body: 'body',
            type: 'type',
          },
        ],
        network_ports: [
          {
            native_virtual_network: {
              vxlan: 4,
              instances: [{ href: 'href' }, { href: 'href' }],
              description: 'description',
              created_at: '2000-01-23T04:56:07.000+00:00',
              assigned_to_virtual_circuit: true,
              tags: ['tags', 'tags'],
              metal_gateways: [
                {
                  gateway_address: '10.1.2.1/27',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  vlan: 1001,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  state: null,
                },
                {
                  gateway_address: '10.1.2.1/27',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  vlan: 1001,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  state: null,
                },
              ],
              metro_code: 'metro_code',
              metro: { href: 'href' },
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              facility: { href: 'href' },
              assigned_to: { href: 'href' },
            },
            disbond_operation_supported: true,
            data: { bonded: true, mac: 'mac' },
            name: 'bond0',
            virtual_networks: [{ href: 'href' }, { href: 'href' }],
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            type: null,
            network_type: null,
            bond: { name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
          },
          {
            native_virtual_network: {
              vxlan: 4,
              instances: [{ href: 'href' }, { href: 'href' }],
              description: 'description',
              created_at: '2000-01-23T04:56:07.000+00:00',
              assigned_to_virtual_circuit: true,
              tags: ['tags', 'tags'],
              metal_gateways: [
                {
                  gateway_address: '10.1.2.1/27',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  vlan: 1001,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  state: null,
                },
                {
                  gateway_address: '10.1.2.1/27',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  vlan: 1001,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  state: null,
                },
              ],
              metro_code: 'metro_code',
              metro: { href: 'href' },
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              facility: { href: 'href' },
              assigned_to: { href: 'href' },
            },
            disbond_operation_supported: true,
            data: { bonded: true, mac: 'mac' },
            name: 'bond0',
            virtual_networks: [{ href: 'href' }, { href: 'href' }],
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            type: null,
            network_type: null,
            bond: { name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
          },
        ],
        userdata: 'userdata',
        hostname: 'hostname',
        updated_at: '2000-01-23T04:56:07.000+00:00',
        sos: 'sos',
        operating_system: {
          default_operating_system: true,
          distro: 'distro',
          preinstallable: true,
          licensed: true,
          name: 'name',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          provisionable_on: ['provisionable_on', 'provisionable_on'],
          version: 'version',
          pricing: '{}',
          slug: 'slug',
          distro_label: 'distro_label',
        },
        firmware_set_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        billing_cycle: 'billing_cycle',
        customdata: { key: '' },
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        state: null,
        locked: true,
        spot_price_max: 9.301444,
        plan: {
          legacy: true,
          line: 'line',
          available_in_metros: [
            { price: { hour: 1.23 }, href: 'href' },
            { price: { hour: 1.23 }, href: 'href' },
          ],
          description: 'description',
          available_in: [
            { price: { hour: 1.23 }, href: 'href' },
            { price: { hour: 1.23 }, href: 'href' },
          ],
          type: null,
          specs: {
            features: { txt: true, uefi: true, raid: true },
            memory: { total: 'total' },
            cpus: [
              { count: 6, type: 'type' },
              { count: 6, type: 'type' },
            ],
            drives: [
              { size: '3.84TB', count: 1, type: 'type', category: null },
              { size: '3.84TB', count: 1, type: 'type', category: null },
            ],
            nics: [
              { count: 2, type: 'type' },
              { count: 2, type: 'type' },
            ],
          },
          deployment_types: [null, null],
          name: 'name',
          categories: ['categories', 'categories'],
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          class: 'm3.large.x86',
          pricing: '{}',
          slug: 'm3.large.x86',
        },
        provisioning_percentage: 7.0614014,
        network_frozen: true,
        image_url: 'image_url',
        root_password: 'root_password',
        volumes: [{ href: 'href' }, { href: 'href' }],
        project_lite: null,
        short_id: 'short_id',
        termination_time: '2021-09-03T16:32:00+03:00',
        created_by: null,
        tags: ['tags', 'tags'],
        hardware_reservation: {
          custom_rate: 1050.5,
          created_at: '2000-01-23T04:56:07.000+00:00',
          project: {
            devices: [{ href: 'href' }, { href: 'href' }],
            volumes: [{ href: 'href' }, { href: 'href' }],
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            memberships: [{ href: 'href' }, { href: 'href' }],
            bgp_config: { href: 'href' },
            tags: ['tags', 'tags'],
            max_devices: '{}',
            ssh_keys: [{ href: 'href' }, { href: 'href' }],
            updated_at: '2000-01-23T04:56:07.000+00:00',
            invitations: [{ href: 'href' }, { href: 'href' }],
            members: [{ href: 'href' }, { href: 'href' }],
            organization: {
              website: 'website',
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              projects: [{ href: 'href' }, { href: 'href' }],
              credit_amount: 1.4658129,
              created_at: '2000-01-23T04:56:07.000+00:00',
              description: 'description',
              billing_address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              memberships: [{ href: 'href' }, { href: 'href' }],
              enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
              twitter: 'twitter',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              terms: 5,
              members: [{ href: 'href' }, { href: 'href' }],
              name: 'name',
              logo: 'logo',
              customdata: '{}',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            name: 'name',
            network_status: '{}',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payment_method: { href: 'href' },
          },
          switch_uuid: 'switch_uuid',
          short_id: 'short_id',
          termination_time: '2000-01-23T04:56:07.000+00:00',
          provisionable: true,
          need_of_service: true,
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          device: null,
          facility: {
            features: ['baremetal', 'backend_transfer', 'global_ipv4'],
            address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            code: 'code',
            ip_ranges: ['2604:1380::/36', '147.75.192.0/21'],
            metro: null,
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          plan: {
            legacy: true,
            line: 'line',
            available_in_metros: [
              { price: { hour: 1.23 }, href: 'href' },
              { price: { hour: 1.23 }, href: 'href' },
            ],
            description: 'description',
            available_in: [
              { price: { hour: 1.23 }, href: 'href' },
              { price: { hour: 1.23 }, href: 'href' },
            ],
            type: null,
            specs: {
              features: { txt: true, uefi: true, raid: true },
              memory: { total: 'total' },
              cpus: [
                { count: 6, type: 'type' },
                { count: 6, type: 'type' },
              ],
              drives: [
                { size: '3.84TB', count: 1, type: 'type', category: null },
                { size: '3.84TB', count: 1, type: 'type', category: null },
              ],
              nics: [
                { count: 2, type: 'type' },
                { count: 2, type: 'type' },
              ],
            },
            deployment_types: [null, null],
            name: 'name',
            categories: ['categories', 'categories'],
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            class: 'm3.large.x86',
            pricing: '{}',
            slug: 'm3.large.x86',
          },
          spare: true,
        },
        spot_instance: true,
        ssh_keys: [{ href: 'href' }, { href: 'href' }],
        metro: null,
        always_pxe: true,
        ipxe_script_url: 'ipxe_script_url',
        facility: {
          features: ['baremetal', 'backend_transfer', 'global_ipv4'],
          address: {
            country: 'country',
            address: 'address',
            address2: 'address2',
            city: 'city',
            coordinates: { latitude: 'latitude', longitude: 'longitude' },
            state: 'state',
            zip_code: 'zip_code',
          },
          code: 'code',
          ip_ranges: ['2604:1380::/36', '147.75.192.0/21'],
          metro: null,
          name: 'name',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
        actions: [
          { name: 'name', type: 'type' },
          { name: 'name', type: 'type' },
        ],
        user: 'user',
      },
    ],
  })

export type Device = z.infer<typeof DeviceSchema>

type HardwareReservationType = {
  created_at?: string
  custom_rate?: number
  device?: z.infer<typeof DeviceSchema>
  facility?: z.infer<typeof FacilitySchema>
  href?: string
  id?: string
  need_of_service?: boolean
  plan?: z.infer<typeof PlanSchema>
  project?: z.infer<typeof ProjectSchema>
  provisionable?: boolean
  short_id?: string
  spare?: boolean
  switch_uuid?: string
  termination_time?: string
}

export const HardwareReservationSchema: z.ZodType<HardwareReservationType> = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    custom_rate: z
      .float32()
      .meta({
        description: 'Amount that will be charged for every billing_cycle.',
        examples: [1050.5],
      })
      .exactOptional(),
    device: z.lazy(() => DeviceSchema).exactOptional(),
    facility: FacilitySchema.exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    need_of_service: z
      .boolean()
      .meta({ description: 'Whether this Device requires assistance from Equinix Metal.' })
      .exactOptional(),
    plan: PlanSchema.exactOptional(),
    project: ProjectSchema.exactOptional(),
    provisionable: z
      .boolean()
      .meta({
        description:
          "Whether the reserved server is provisionable or not. Spare devices can't be provisioned unless they are activated first.",
      })
      .exactOptional(),
    short_id: z.string().meta({ description: 'Short version of the ID.' }).exactOptional(),
    spare: z
      .boolean()
      .meta({
        description:
          'Whether the Hardware Reservation is a spare. Spare Hardware Reservations are used when a Hardware Reservations requires service from Equinix Metal',
      })
      .exactOptional(),
    switch_uuid: z
      .string()
      .meta({
        description:
          'Switch short id. This can be used to determine if two devices are connected to the same switch, for example.',
      })
      .exactOptional(),
    termination_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date for the reservation.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        custom_rate: 1050.5,
        created_at: '2000-01-23T04:56:07.000+00:00',
        project: {
          devices: [{ href: 'href' }, { href: 'href' }],
          volumes: [{ href: 'href' }, { href: 'href' }],
          created_at: '2000-01-23T04:56:07.000+00:00',
          type: null,
          memberships: [{ href: 'href' }, { href: 'href' }],
          bgp_config: { href: 'href' },
          tags: ['tags', 'tags'],
          max_devices: '{}',
          ssh_keys: [{ href: 'href' }, { href: 'href' }],
          updated_at: '2000-01-23T04:56:07.000+00:00',
          invitations: [{ href: 'href' }, { href: 'href' }],
          members: [{ href: 'href' }, { href: 'href' }],
          organization: {
            website: 'website',
            address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            projects: [{ href: 'href' }, { href: 'href' }],
            credit_amount: 1.4658129,
            created_at: '2000-01-23T04:56:07.000+00:00',
            description: 'description',
            billing_address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            memberships: [{ href: 'href' }, { href: 'href' }],
            enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
            twitter: 'twitter',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            terms: 5,
            members: [{ href: 'href' }, { href: 'href' }],
            name: 'name',
            logo: 'logo',
            customdata: '{}',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          name: 'name',
          network_status: '{}',
          customdata: '{}',
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          payment_method: { href: 'href' },
        },
        switch_uuid: 'switch_uuid',
        short_id: 'short_id',
        termination_time: '2000-01-23T04:56:07.000+00:00',
        provisionable: true,
        need_of_service: true,
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        device: null,
        facility: {
          features: ['baremetal', 'backend_transfer', 'global_ipv4'],
          address: {
            country: 'country',
            address: 'address',
            address2: 'address2',
            city: 'city',
            coordinates: { latitude: 'latitude', longitude: 'longitude' },
            state: 'state',
            zip_code: 'zip_code',
          },
          code: 'code',
          ip_ranges: ['2604:1380::/36', '147.75.192.0/21'],
          metro: null,
          name: 'name',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
        plan: {
          legacy: true,
          line: 'line',
          available_in_metros: [
            { price: { hour: 1.23 }, href: 'href' },
            { price: { hour: 1.23 }, href: 'href' },
          ],
          description: 'description',
          available_in: [
            { price: { hour: 1.23 }, href: 'href' },
            { price: { hour: 1.23 }, href: 'href' },
          ],
          type: null,
          specs: {
            features: { txt: true, uefi: true, raid: true },
            memory: { total: 'total' },
            cpus: [
              { count: 6, type: 'type' },
              { count: 6, type: 'type' },
            ],
            drives: [
              { size: '3.84TB', count: 1, type: 'type', category: null },
              { size: '3.84TB', count: 1, type: 'type', category: null },
            ],
            nics: [
              { count: 2, type: 'type' },
              { count: 2, type: 'type' },
            ],
          },
          deployment_types: [null, null],
          name: 'name',
          categories: ['categories', 'categories'],
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          class: 'm3.large.x86',
          pricing: '{}',
          slug: 'm3.large.x86',
        },
        spare: true,
      },
    ],
  })

export type HardwareReservation = z.infer<typeof HardwareReservationSchema>

export const DeviceCreateInputBillingCycleSchema = z
  .enum(['hourly', 'daily', 'monthly', 'yearly'])
  .meta({ description: 'The billing cycle of the device.' })

export type DeviceCreateInputBillingCycle = z.infer<typeof DeviceCreateInputBillingCycleSchema>

export const IPAddressAddressFamilySchema = z
  .union([z.literal(4), z.literal(6)])
  .meta({ description: 'Address Family for IP Address', examples: [4] })

export type IPAddressAddressFamily = z.infer<typeof IPAddressAddressFamilySchema>

export const IPAddressSchema = z.object({
  address_family: IPAddressAddressFamilySchema.exactOptional(),
  cidr: z
    .int32()
    .meta({
      description:
        'Cidr Size for the IP Block created. Valid values depends on the operating system being provisioned. (28..32 for IPv4 addresses, 124..127 for IPv6 addresses)',
      examples: [28],
    })
    .exactOptional(),
  ip_reservations: z
    .array(z.string())
    .meta({ description: 'UUIDs of any IP reservations to use when assigning IPs' })
    .exactOptional(),
  public: z
    .boolean()
    .default(true)
    .meta({ description: 'Address Type for IP Address', examples: [false] })
    .exactOptional(),
})

export type IPAddress = z.infer<typeof IPAddressSchema>

export const SSHKeyInputSchema = z
  .object({
    key: z.string().exactOptional(),
    label: z.string().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({ examples: [{ label: 'label', key: 'key', tags: ['tags', 'tags'] }] })

export type SSHKeyInput = z.infer<typeof SSHKeyInputSchema>

export const DeviceCreateInputSchema = z.object({
  always_pxe: z
    .boolean()
    .default(false)
    .meta({
      description:
        'When true, devices with a `custom_ipxe` OS will always boot to iPXE. The\ndefault setting of false ensures that iPXE will be used on only the\nfirst boot.',
    })
    .exactOptional(),
  billing_cycle: DeviceCreateInputBillingCycleSchema.exactOptional(),
  customdata: z
    .any()
    .default({})
    .meta({
      description:
        'Customdata is an arbitrary JSON value that can be accessed via the\nmetadata service.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'Any description of the device or how it will be used. This may be used\nto inform other API consumers with project access.',
    })
    .exactOptional(),
  features: z
    .array(z.string())
    .meta({
      description:
        'The features attribute allows you to optionally specify what features your server should have.\n\nIn the API shorthand syntax, all features listed are `required`:\n\n```\n{ "features": ["tpm"] }\n```\n\nAlternatively, if you do not require a certain feature, but would prefer to be assigned a server with that feature if there are any available, you may specify that feature with a `preferred` value. The request will not fail if we have no servers with that feature in our inventory. The API offers an alternative syntax for mixing preferred and required features:\n\n```\n{ "features": { "tpm": "required", "raid": "preferred" } }\n```\n\nThe request will only fail if there are no available servers matching the required `tpm` criteria.',
    })
    .exactOptional(),
  hardware_reservation_id: z
    .string()
    .default('')
    .meta({
      description:
        'The Hardware Reservation UUID to provision. Alternatively, `next-available` can be specified to select from any of the available hardware reservations. An error will be returned if the requested reservation option is not available.\n\nSee [Reserved Hardware](https://metal.equinix.com/developers/docs/deploy/reserved/) for more details.',
      examples: ['next-available'],
    })
    .exactOptional(),
  hostname: z
    .string()
    .meta({
      description:
        'The hostname to use within the operating system. The same hostname may be used on multiple devices within a project.',
    })
    .exactOptional(),
  ip_addresses: z
    .array(IPAddressSchema)
    .default([
      { address_family: 4, public: true },
      { address_family: 4, public: false },
      { address_family: 6, public: true },
    ])
    .meta({
      description:
        'The `ip_addresses attribute will allow you to specify the addresses you want created with your device.\n\nThe default value configures public IPv4, public IPv6, and private IPv4.\n\nPrivate IPv4 address is required. When specifying `ip_addresses`, one of the array items must enable private IPv4.\n\nSome operating systems require public IPv4 address. In those cases you will receive an error message if public IPv4 is not enabled.\n\nFor example, to only configure your server with a private IPv4 address, you can send `{ "ip_addresses": [{ "address_family": 4, "public": false }] }`.\n\nIt is possible to request a subnet size larger than a `/30` by assigning addresses using the UUID(s) of ip_reservations in your project.\n\nFor example, `{ "ip_addresses": [..., {"address_family": 4, "public": true, "ip_reservations": ["uuid1", "uuid2"]}] }`\n\nTo access a server without public IPs, you can use our Out-of-Band console access (SOS) or proxy through another server in the project with public IPs enabled.',
    })
    .exactOptional(),
  ipxe_script_url: z
    .string()
    .meta({
      description:
        'When set, the device will chainload an iPXE Script at boot fetched from the supplied URL.\n\nSee [Custom iPXE](https://metal.equinix.com/developers/docs/operating-systems/custom-ipxe/) for more details.',
      externalDocs: {
        url: 'https://metal.equinix.com/developers/docs/operating-systems/custom-ipxe/',
      },
    })
    .exactOptional(),
  locked: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the device should be locked, preventing accidental deletion.' })
    .exactOptional(),
  network_frozen: z
    .boolean()
    .meta({
      description: 'If true, this instance can not be converted to a different network type.',
    })
    .exactOptional(),
  no_ssh_keys: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Overrides default behaviour of attaching all of the organization members ssh keys and project ssh keys to device if no specific keys specified',
    })
    .exactOptional(),
  operating_system: z
    .string()
    .meta({
      description:
        'The slug of the operating system to provision. Check the Equinix Metal operating system documentation for rules that may be imposed per operating system, including restrictions on IP address options and device plans.',
    }),
  plan: z
    .string()
    .meta({ description: 'The slug of the device plan to provision.', examples: ['c3.large.x86'] }),
  private_ipv4_subnet_size: z
    .int32()
    .default(28)
    .meta({
      description:
        'Deprecated. Use ip_addresses. Subnet range for addresses allocated to this device.',
    })
    .exactOptional(),
  project_ssh_keys: z
    .array(z.uuid())
    .meta({
      description:
        "A list of UUIDs identifying the device parent project\nthat should be authorized to access this device (typically\nvia /root/.ssh/authorized_keys). These keys will also appear in the device metadata.\n\nIf no SSH keys are specified (`user_ssh_keys`, `project_ssh_keys`, and `ssh_keys` are all empty lists or omitted),\nall parent project keys, parent project members keys and organization members keys will be included. This behaviour can\nbe changed with 'no_ssh_keys' option to omit any SSH key being added.\n",
    })
    .exactOptional(),
  public_ipv4_subnet_size: z
    .int32()
    .default(31)
    .meta({
      description:
        'Deprecated. Use ip_addresses. Subnet range for addresses allocated to this device. Your project must have addresses available for a non-default request.',
    })
    .exactOptional(),
  spot_instance: z
    .boolean()
    .meta({
      description:
        'Create a spot instance. Spot instances are created with a maximum bid price. If the bid price is not met, the spot instance will be terminated as indicated by the `termination_time` field.',
    })
    .exactOptional(),
  spot_price_max: z
    .float32()
    .meta({ description: 'The maximum amount to bid for a spot instance.', examples: [1.23] })
    .exactOptional(),
  ssh_keys: z
    .array(SSHKeyInputSchema)
    .meta({
      description:
        'A list of new or existing project ssh_keys\nthat should be authorized to access this device (typically\nvia /root/.ssh/authorized_keys). These keys will also\nappear in the device metadata.\n\nThese keys are added in addition to any keys defined by\n  `project_ssh_keys` and `user_ssh_keys`.\n',
    })
    .exactOptional(),
  storage: StorageSchema.exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  termination_time: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "When the device will be terminated. If you don't supply timezone info, the timestamp is assumed to be in UTC.\n\nThis is commonly set in advance for\nephemeral spot market instances but this field may also be set with\non-demand and reservation instances to automatically delete the resource\nat a given time. The termination time can also be used to release a\nhardware reservation instance at a given time, keeping the reservation\nopen for other uses.  On a spot market device, the termination time will\nbe set automatically when outbid.\n",
      examples: ['2021-09-03T16:32:00+03:00'],
    })
    .exactOptional(),
  user_ssh_keys: z
    .array(z.uuid())
    .meta({
      description:
        "A list of UUIDs identifying the users\nthat should be authorized to access this device (typically\nvia /root/.ssh/authorized_keys).  These keys will also\nappear in the device metadata.\n\nThe users must be members of the project or organization.\n\nIf no SSH keys are specified (`user_ssh_keys`, `project_ssh_keys`, and `ssh_keys` are all empty lists or omitted),\nall parent project keys, parent project members keys and organization members keys will be included. This behaviour can\nbe changed with 'no_ssh_keys' option to omit any SSH key being added.\n",
    })
    .exactOptional(),
  userdata: z
    .string()
    .meta({
      description:
        'The userdata presented in the metadata service for this device.  Userdata is fetched and interpreted by the operating system installed on the device. Acceptable formats are determined by the operating system, with the exception of a special iPXE enabling syntax which is handled before the operating system starts.\n\nSee [Server User Data](https://metal.equinix.com/developers/docs/servers/user-data/) and [Provisioning with Custom iPXE](https://metal.equinix.com/developers/docs/operating-systems/custom-ipxe/#provisioning-with-custom-ipxe) for more details.',
      externalDocs: { url: 'https://metal.equinix.com/developers/docs/servers/user-data/' },
    })
    .exactOptional(),
})

export type DeviceCreateInput = z.infer<typeof DeviceCreateInputSchema>

export const DeviceHealthRollupHealthRollupSchema = z
  .enum(['ok', 'warning', 'critical'])
  .meta({ description: 'Health Status', readOnly: true })

export type DeviceHealthRollupHealthRollup = z.infer<typeof DeviceHealthRollupHealthRollupSchema>

export const DeviceHealthRollupSchema = z
  .object({
    health_rollup: DeviceHealthRollupHealthRollupSchema.exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last update of health status.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a Device Health Status',
    examples: [{ health_rollup: null, updated_at: '2000-01-23T04:56:07.000+00:00' }],
  })

export type DeviceHealthRollup = z.infer<typeof DeviceHealthRollupSchema>

export const FacilityInputSchema = z.object({
  facility: z
    .array(z.string())
    .meta({
      description:
        'The datacenter where the device should be created.\n\nEither metro or facility must be provided.\n\nThe API will accept either a single facility `{ "facility": "f1" }`, or it can be instructed to create the device in the best available datacenter `{ "facility": "any" }`.\n\nAdditionally it is possible to set a prioritized location selection. For example `{ "facility": ["f3", "f2", "any"] }` can be used to prioritize `f3` and then `f2` before accepting `any` facility. If none of the facilities provided have availability for the requested device the request will fail.',
      examples: [['sv15']],
      deprecated: true,
    }),
})

export type FacilityInput = z.infer<typeof FacilityInputSchema>

export const DeviceCreateInFacilityInputSchema = z.intersection(
  FacilityInputSchema,
  DeviceCreateInputSchema,
)

export type DeviceCreateInFacilityInput = z.infer<typeof DeviceCreateInFacilityInputSchema>

export const MetroInputSchema = z.object({
  metro: z
    .string()
    .meta({
      description:
        'Metro code or ID of where the instance should be provisioned in.\nEither metro or facility must be provided.',
      examples: ['sv'],
    }),
})

export type MetroInput = z.infer<typeof MetroInputSchema>

export const DeviceCreateInMetroInputSchema = z.intersection(
  MetroInputSchema,
  DeviceCreateInputSchema,
)

export type DeviceCreateInMetroInput = z.infer<typeof DeviceCreateInMetroInputSchema>

export const DeviceListSchema = z
  .object({ devices: z.array(DeviceSchema).exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({
    examples: [
      {
        devices: [
          {
            ip_addresses: [
              {
                address: 'address',
                parent_block: { netmask: 'netmask', cidr: 2, href: 'href', network: 'network' },
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                enabled: true,
                manageable: true,
                network: 'network',
                address_family: 5,
                public: true,
                management: true,
                netmask: 'netmask',
                metro: null,
                next_hop: 'next_hop',
                cidr: 5,
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
                global_ip: true,
                gateway: 'gateway',
                assigned_to: { href: 'href' },
              },
              {
                address: 'address',
                parent_block: { netmask: 'netmask', cidr: 2, href: 'href', network: 'network' },
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                enabled: true,
                manageable: true,
                network: 'network',
                address_family: 5,
                public: true,
                management: true,
                netmask: 'netmask',
                metro: null,
                next_hop: 'next_hop',
                cidr: 5,
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
                global_ip: true,
                gateway: 'gateway',
                assigned_to: { href: 'href' },
              },
            ],
            iqn: 'iqn',
            created_at: '2000-01-23T04:56:07.000+00:00',
            description: 'description',
            project: {
              devices: [{ href: 'href' }, { href: 'href' }],
              volumes: [{ href: 'href' }, { href: 'href' }],
              created_at: '2000-01-23T04:56:07.000+00:00',
              type: null,
              memberships: [{ href: 'href' }, { href: 'href' }],
              bgp_config: { href: 'href' },
              tags: ['tags', 'tags'],
              max_devices: '{}',
              ssh_keys: [{ href: 'href' }, { href: 'href' }],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              invitations: [{ href: 'href' }, { href: 'href' }],
              members: [{ href: 'href' }, { href: 'href' }],
              organization: {
                website: 'website',
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                projects: [{ href: 'href' }, { href: 'href' }],
                credit_amount: 1.4658129,
                created_at: '2000-01-23T04:56:07.000+00:00',
                description: 'description',
                billing_address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                memberships: [{ href: 'href' }, { href: 'href' }],
                enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                twitter: 'twitter',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                terms: 5,
                members: [{ href: 'href' }, { href: 'href' }],
                name: 'name',
                logo: 'logo',
                customdata: '{}',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              network_status: '{}',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payment_method: { href: 'href' },
            },
            switch_uuid: 'switch_uuid',
            storage: {
              disks: [
                {
                  partitions: [
                    { number: 3, size: 'size', label: 'label' },
                    { number: 3, size: 'size', label: 'label' },
                  ],
                  wipeTable: true,
                  device: 'device',
                },
                {
                  partitions: [
                    { number: 3, size: 'size', label: 'label' },
                    { number: 3, size: 'size', label: 'label' },
                  ],
                  wipeTable: true,
                  device: 'device',
                },
              ],
              filesystems: [
                {
                  mount: {
                    format: 'format',
                    options: ['options', 'options'],
                    device: 'device',
                    point: 'point',
                  },
                },
                {
                  mount: {
                    format: 'format',
                    options: ['options', 'options'],
                    device: 'device',
                    point: 'point',
                  },
                },
              ],
              raid: [
                { devices: ['devices', 'devices'], level: 'level', name: 'name' },
                { devices: ['devices', 'devices'], level: 'level', name: 'name' },
              ],
            },
            bonding_mode: 0,
            provisioning_events: [
              {
                interpolated: 'interpolated',
                relationships: [{ href: 'href' }, { href: 'href' }],
                ip: 'ip',
                modified_by: '{}',
                created_at: '2000-01-23T04:56:07.000+00:00',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: 'state',
                body: 'body',
                type: 'type',
              },
              {
                interpolated: 'interpolated',
                relationships: [{ href: 'href' }, { href: 'href' }],
                ip: 'ip',
                modified_by: '{}',
                created_at: '2000-01-23T04:56:07.000+00:00',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: 'state',
                body: 'body',
                type: 'type',
              },
            ],
            network_ports: [
              {
                native_virtual_network: {
                  vxlan: 4,
                  instances: [{ href: 'href' }, { href: 'href' }],
                  description: 'description',
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  assigned_to_virtual_circuit: true,
                  tags: ['tags', 'tags'],
                  metal_gateways: [
                    {
                      gateway_address: '10.1.2.1/27',
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      vlan: 1001,
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      href: 'href',
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      state: null,
                    },
                    {
                      gateway_address: '10.1.2.1/27',
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      vlan: 1001,
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      href: 'href',
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      state: null,
                    },
                  ],
                  metro_code: 'metro_code',
                  metro: { href: 'href' },
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  facility: { href: 'href' },
                  assigned_to: { href: 'href' },
                },
                disbond_operation_supported: true,
                data: { bonded: true, mac: 'mac' },
                name: 'bond0',
                virtual_networks: [{ href: 'href' }, { href: 'href' }],
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                type: null,
                network_type: null,
                bond: { name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
              },
              {
                native_virtual_network: {
                  vxlan: 4,
                  instances: [{ href: 'href' }, { href: 'href' }],
                  description: 'description',
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  assigned_to_virtual_circuit: true,
                  tags: ['tags', 'tags'],
                  metal_gateways: [
                    {
                      gateway_address: '10.1.2.1/27',
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      vlan: 1001,
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      href: 'href',
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      state: null,
                    },
                    {
                      gateway_address: '10.1.2.1/27',
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      vlan: 1001,
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      href: 'href',
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      state: null,
                    },
                  ],
                  metro_code: 'metro_code',
                  metro: { href: 'href' },
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  facility: { href: 'href' },
                  assigned_to: { href: 'href' },
                },
                disbond_operation_supported: true,
                data: { bonded: true, mac: 'mac' },
                name: 'bond0',
                virtual_networks: [{ href: 'href' }, { href: 'href' }],
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                type: null,
                network_type: null,
                bond: { name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
              },
            ],
            userdata: 'userdata',
            hostname: 'hostname',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            sos: 'sos',
            operating_system: {
              default_operating_system: true,
              distro: 'distro',
              preinstallable: true,
              licensed: true,
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              provisionable_on: ['provisionable_on', 'provisionable_on'],
              version: 'version',
              pricing: '{}',
              slug: 'slug',
              distro_label: 'distro_label',
            },
            firmware_set_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            billing_cycle: 'billing_cycle',
            customdata: { key: '' },
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: null,
            locked: true,
            spot_price_max: 9.301444,
            plan: {
              legacy: true,
              line: 'line',
              available_in_metros: [
                { price: { hour: 1.23 }, href: 'href' },
                { price: { hour: 1.23 }, href: 'href' },
              ],
              description: 'description',
              available_in: [
                { price: { hour: 1.23 }, href: 'href' },
                { price: { hour: 1.23 }, href: 'href' },
              ],
              type: null,
              specs: {
                features: { txt: true, uefi: true, raid: true },
                memory: { total: 'total' },
                cpus: [
                  { count: 6, type: 'type' },
                  { count: 6, type: 'type' },
                ],
                drives: [
                  { size: '3.84TB', count: 1, type: 'type', category: null },
                  { size: '3.84TB', count: 1, type: 'type', category: null },
                ],
                nics: [
                  { count: 2, type: 'type' },
                  { count: 2, type: 'type' },
                ],
              },
              deployment_types: [null, null],
              name: 'name',
              categories: ['categories', 'categories'],
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              class: 'm3.large.x86',
              pricing: '{}',
              slug: 'm3.large.x86',
            },
            provisioning_percentage: 7.0614014,
            network_frozen: true,
            image_url: 'image_url',
            root_password: 'root_password',
            volumes: [{ href: 'href' }, { href: 'href' }],
            project_lite: null,
            short_id: 'short_id',
            termination_time: '2021-09-03T16:32:00+03:00',
            created_by: null,
            tags: ['tags', 'tags'],
            hardware_reservation: {
              custom_rate: 1050.5,
              created_at: '2000-01-23T04:56:07.000+00:00',
              project: {
                devices: [{ href: 'href' }, { href: 'href' }],
                volumes: [{ href: 'href' }, { href: 'href' }],
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                memberships: [{ href: 'href' }, { href: 'href' }],
                bgp_config: { href: 'href' },
                tags: ['tags', 'tags'],
                max_devices: '{}',
                ssh_keys: [{ href: 'href' }, { href: 'href' }],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                invitations: [{ href: 'href' }, { href: 'href' }],
                members: [{ href: 'href' }, { href: 'href' }],
                organization: {
                  website: 'website',
                  address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  projects: [{ href: 'href' }, { href: 'href' }],
                  credit_amount: 1.4658129,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  description: 'description',
                  billing_address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                  twitter: 'twitter',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  terms: 5,
                  members: [{ href: 'href' }, { href: 'href' }],
                  name: 'name',
                  logo: 'logo',
                  customdata: '{}',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                network_status: '{}',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payment_method: { href: 'href' },
              },
              switch_uuid: 'switch_uuid',
              short_id: 'short_id',
              termination_time: '2000-01-23T04:56:07.000+00:00',
              provisionable: true,
              need_of_service: true,
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              device: null,
              facility: {
                features: ['baremetal', 'backend_transfer', 'global_ipv4'],
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                code: 'code',
                ip_ranges: ['2604:1380::/36', '147.75.192.0/21'],
                metro: null,
                name: 'name',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              plan: {
                legacy: true,
                line: 'line',
                available_in_metros: [
                  { price: { hour: 1.23 }, href: 'href' },
                  { price: { hour: 1.23 }, href: 'href' },
                ],
                description: 'description',
                available_in: [
                  { price: { hour: 1.23 }, href: 'href' },
                  { price: { hour: 1.23 }, href: 'href' },
                ],
                type: null,
                specs: {
                  features: { txt: true, uefi: true, raid: true },
                  memory: { total: 'total' },
                  cpus: [
                    { count: 6, type: 'type' },
                    { count: 6, type: 'type' },
                  ],
                  drives: [
                    { size: '3.84TB', count: 1, type: 'type', category: null },
                    { size: '3.84TB', count: 1, type: 'type', category: null },
                  ],
                  nics: [
                    { count: 2, type: 'type' },
                    { count: 2, type: 'type' },
                  ],
                },
                deployment_types: [null, null],
                name: 'name',
                categories: ['categories', 'categories'],
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                class: 'm3.large.x86',
                pricing: '{}',
                slug: 'm3.large.x86',
              },
              spare: true,
            },
            spot_instance: true,
            ssh_keys: [{ href: 'href' }, { href: 'href' }],
            metro: null,
            always_pxe: true,
            ipxe_script_url: 'ipxe_script_url',
            facility: {
              features: ['baremetal', 'backend_transfer', 'global_ipv4'],
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              code: 'code',
              ip_ranges: ['2604:1380::/36', '147.75.192.0/21'],
              metro: null,
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            actions: [
              { name: 'name', type: 'type' },
              { name: 'name', type: 'type' },
            ],
            user: 'user',
          },
          {
            ip_addresses: [
              {
                address: 'address',
                parent_block: { netmask: 'netmask', cidr: 2, href: 'href', network: 'network' },
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                enabled: true,
                manageable: true,
                network: 'network',
                address_family: 5,
                public: true,
                management: true,
                netmask: 'netmask',
                metro: null,
                next_hop: 'next_hop',
                cidr: 5,
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
                global_ip: true,
                gateway: 'gateway',
                assigned_to: { href: 'href' },
              },
              {
                address: 'address',
                parent_block: { netmask: 'netmask', cidr: 2, href: 'href', network: 'network' },
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                enabled: true,
                manageable: true,
                network: 'network',
                address_family: 5,
                public: true,
                management: true,
                netmask: 'netmask',
                metro: null,
                next_hop: 'next_hop',
                cidr: 5,
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
                global_ip: true,
                gateway: 'gateway',
                assigned_to: { href: 'href' },
              },
            ],
            iqn: 'iqn',
            created_at: '2000-01-23T04:56:07.000+00:00',
            description: 'description',
            project: {
              devices: [{ href: 'href' }, { href: 'href' }],
              volumes: [{ href: 'href' }, { href: 'href' }],
              created_at: '2000-01-23T04:56:07.000+00:00',
              type: null,
              memberships: [{ href: 'href' }, { href: 'href' }],
              bgp_config: { href: 'href' },
              tags: ['tags', 'tags'],
              max_devices: '{}',
              ssh_keys: [{ href: 'href' }, { href: 'href' }],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              invitations: [{ href: 'href' }, { href: 'href' }],
              members: [{ href: 'href' }, { href: 'href' }],
              organization: {
                website: 'website',
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                projects: [{ href: 'href' }, { href: 'href' }],
                credit_amount: 1.4658129,
                created_at: '2000-01-23T04:56:07.000+00:00',
                description: 'description',
                billing_address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                memberships: [{ href: 'href' }, { href: 'href' }],
                enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                twitter: 'twitter',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                terms: 5,
                members: [{ href: 'href' }, { href: 'href' }],
                name: 'name',
                logo: 'logo',
                customdata: '{}',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              network_status: '{}',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payment_method: { href: 'href' },
            },
            switch_uuid: 'switch_uuid',
            storage: {
              disks: [
                {
                  partitions: [
                    { number: 3, size: 'size', label: 'label' },
                    { number: 3, size: 'size', label: 'label' },
                  ],
                  wipeTable: true,
                  device: 'device',
                },
                {
                  partitions: [
                    { number: 3, size: 'size', label: 'label' },
                    { number: 3, size: 'size', label: 'label' },
                  ],
                  wipeTable: true,
                  device: 'device',
                },
              ],
              filesystems: [
                {
                  mount: {
                    format: 'format',
                    options: ['options', 'options'],
                    device: 'device',
                    point: 'point',
                  },
                },
                {
                  mount: {
                    format: 'format',
                    options: ['options', 'options'],
                    device: 'device',
                    point: 'point',
                  },
                },
              ],
              raid: [
                { devices: ['devices', 'devices'], level: 'level', name: 'name' },
                { devices: ['devices', 'devices'], level: 'level', name: 'name' },
              ],
            },
            bonding_mode: 0,
            provisioning_events: [
              {
                interpolated: 'interpolated',
                relationships: [{ href: 'href' }, { href: 'href' }],
                ip: 'ip',
                modified_by: '{}',
                created_at: '2000-01-23T04:56:07.000+00:00',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: 'state',
                body: 'body',
                type: 'type',
              },
              {
                interpolated: 'interpolated',
                relationships: [{ href: 'href' }, { href: 'href' }],
                ip: 'ip',
                modified_by: '{}',
                created_at: '2000-01-23T04:56:07.000+00:00',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: 'state',
                body: 'body',
                type: 'type',
              },
            ],
            network_ports: [
              {
                native_virtual_network: {
                  vxlan: 4,
                  instances: [{ href: 'href' }, { href: 'href' }],
                  description: 'description',
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  assigned_to_virtual_circuit: true,
                  tags: ['tags', 'tags'],
                  metal_gateways: [
                    {
                      gateway_address: '10.1.2.1/27',
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      vlan: 1001,
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      href: 'href',
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      state: null,
                    },
                    {
                      gateway_address: '10.1.2.1/27',
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      vlan: 1001,
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      href: 'href',
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      state: null,
                    },
                  ],
                  metro_code: 'metro_code',
                  metro: { href: 'href' },
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  facility: { href: 'href' },
                  assigned_to: { href: 'href' },
                },
                disbond_operation_supported: true,
                data: { bonded: true, mac: 'mac' },
                name: 'bond0',
                virtual_networks: [{ href: 'href' }, { href: 'href' }],
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                type: null,
                network_type: null,
                bond: { name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
              },
              {
                native_virtual_network: {
                  vxlan: 4,
                  instances: [{ href: 'href' }, { href: 'href' }],
                  description: 'description',
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  assigned_to_virtual_circuit: true,
                  tags: ['tags', 'tags'],
                  metal_gateways: [
                    {
                      gateway_address: '10.1.2.1/27',
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      vlan: 1001,
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      href: 'href',
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      state: null,
                    },
                    {
                      gateway_address: '10.1.2.1/27',
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      vlan: 1001,
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      href: 'href',
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      state: null,
                    },
                  ],
                  metro_code: 'metro_code',
                  metro: { href: 'href' },
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  facility: { href: 'href' },
                  assigned_to: { href: 'href' },
                },
                disbond_operation_supported: true,
                data: { bonded: true, mac: 'mac' },
                name: 'bond0',
                virtual_networks: [{ href: 'href' }, { href: 'href' }],
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                type: null,
                network_type: null,
                bond: { name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
              },
            ],
            userdata: 'userdata',
            hostname: 'hostname',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            sos: 'sos',
            operating_system: {
              default_operating_system: true,
              distro: 'distro',
              preinstallable: true,
              licensed: true,
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              provisionable_on: ['provisionable_on', 'provisionable_on'],
              version: 'version',
              pricing: '{}',
              slug: 'slug',
              distro_label: 'distro_label',
            },
            firmware_set_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            billing_cycle: 'billing_cycle',
            customdata: { key: '' },
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: null,
            locked: true,
            spot_price_max: 9.301444,
            plan: {
              legacy: true,
              line: 'line',
              available_in_metros: [
                { price: { hour: 1.23 }, href: 'href' },
                { price: { hour: 1.23 }, href: 'href' },
              ],
              description: 'description',
              available_in: [
                { price: { hour: 1.23 }, href: 'href' },
                { price: { hour: 1.23 }, href: 'href' },
              ],
              type: null,
              specs: {
                features: { txt: true, uefi: true, raid: true },
                memory: { total: 'total' },
                cpus: [
                  { count: 6, type: 'type' },
                  { count: 6, type: 'type' },
                ],
                drives: [
                  { size: '3.84TB', count: 1, type: 'type', category: null },
                  { size: '3.84TB', count: 1, type: 'type', category: null },
                ],
                nics: [
                  { count: 2, type: 'type' },
                  { count: 2, type: 'type' },
                ],
              },
              deployment_types: [null, null],
              name: 'name',
              categories: ['categories', 'categories'],
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              class: 'm3.large.x86',
              pricing: '{}',
              slug: 'm3.large.x86',
            },
            provisioning_percentage: 7.0614014,
            network_frozen: true,
            image_url: 'image_url',
            root_password: 'root_password',
            volumes: [{ href: 'href' }, { href: 'href' }],
            project_lite: null,
            short_id: 'short_id',
            termination_time: '2021-09-03T16:32:00+03:00',
            created_by: null,
            tags: ['tags', 'tags'],
            hardware_reservation: {
              custom_rate: 1050.5,
              created_at: '2000-01-23T04:56:07.000+00:00',
              project: {
                devices: [{ href: 'href' }, { href: 'href' }],
                volumes: [{ href: 'href' }, { href: 'href' }],
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                memberships: [{ href: 'href' }, { href: 'href' }],
                bgp_config: { href: 'href' },
                tags: ['tags', 'tags'],
                max_devices: '{}',
                ssh_keys: [{ href: 'href' }, { href: 'href' }],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                invitations: [{ href: 'href' }, { href: 'href' }],
                members: [{ href: 'href' }, { href: 'href' }],
                organization: {
                  website: 'website',
                  address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  projects: [{ href: 'href' }, { href: 'href' }],
                  credit_amount: 1.4658129,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  description: 'description',
                  billing_address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                  twitter: 'twitter',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  terms: 5,
                  members: [{ href: 'href' }, { href: 'href' }],
                  name: 'name',
                  logo: 'logo',
                  customdata: '{}',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                network_status: '{}',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payment_method: { href: 'href' },
              },
              switch_uuid: 'switch_uuid',
              short_id: 'short_id',
              termination_time: '2000-01-23T04:56:07.000+00:00',
              provisionable: true,
              need_of_service: true,
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              device: null,
              facility: {
                features: ['baremetal', 'backend_transfer', 'global_ipv4'],
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                code: 'code',
                ip_ranges: ['2604:1380::/36', '147.75.192.0/21'],
                metro: null,
                name: 'name',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              plan: {
                legacy: true,
                line: 'line',
                available_in_metros: [
                  { price: { hour: 1.23 }, href: 'href' },
                  { price: { hour: 1.23 }, href: 'href' },
                ],
                description: 'description',
                available_in: [
                  { price: { hour: 1.23 }, href: 'href' },
                  { price: { hour: 1.23 }, href: 'href' },
                ],
                type: null,
                specs: {
                  features: { txt: true, uefi: true, raid: true },
                  memory: { total: 'total' },
                  cpus: [
                    { count: 6, type: 'type' },
                    { count: 6, type: 'type' },
                  ],
                  drives: [
                    { size: '3.84TB', count: 1, type: 'type', category: null },
                    { size: '3.84TB', count: 1, type: 'type', category: null },
                  ],
                  nics: [
                    { count: 2, type: 'type' },
                    { count: 2, type: 'type' },
                  ],
                },
                deployment_types: [null, null],
                name: 'name',
                categories: ['categories', 'categories'],
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                class: 'm3.large.x86',
                pricing: '{}',
                slug: 'm3.large.x86',
              },
              spare: true,
            },
            spot_instance: true,
            ssh_keys: [{ href: 'href' }, { href: 'href' }],
            metro: null,
            always_pxe: true,
            ipxe_script_url: 'ipxe_script_url',
            facility: {
              features: ['baremetal', 'backend_transfer', 'global_ipv4'],
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              code: 'code',
              ip_ranges: ['2604:1380::/36', '147.75.192.0/21'],
              metro: null,
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            actions: [
              { name: 'name', type: 'type' },
              { name: 'name', type: 'type' },
            ],
            user: 'user',
          },
        ],
        meta: {
          next: { href: 'href' },
          total: 0,
          last: { href: 'href' },
          previous: { href: 'href' },
          last_page: 1,
          self: { href: 'href' },
          first: { href: 'href' },
          current_page: 6,
        },
      },
    ],
  })

export type DeviceList = z.infer<typeof DeviceListSchema>

export const DeviceUpdateInputSchema = z
  .object({
    always_pxe: z.boolean().exactOptional(),
    billing_cycle: z.string().exactOptional(),
    customdata: z.any().default({}).exactOptional(),
    description: z.string().exactOptional(),
    hostname: z.string().exactOptional(),
    firmware_set_id: z.string().exactOptional(),
    ipxe_script_url: z.string().exactOptional(),
    locked: z
      .boolean()
      .meta({ description: 'Whether the device should be locked, preventing accidental deletion.' })
      .exactOptional(),
    network_frozen: z
      .boolean()
      .meta({
        description: 'If true, this instance can not be converted to a different network type.',
      })
      .exactOptional(),
    spot_instance: z
      .boolean()
      .meta({
        description: 'Can be set to false to convert a spot-market instance to on-demand.',
        externalDocs: {
          url: 'https://metal.equinix.com/developers/docs/deploy/spot-market/#converting-a-spot-market-server-to-on-demand',
        },
      })
      .exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    userdata: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        userdata: 'userdata',
        hostname: 'hostname',
        spot_instance: true,
        network_frozen: true,
        description: 'description',
        firmware_set_id: 'firmware_set_id',
        always_pxe: true,
        billing_cycle: 'billing_cycle',
        customdata: { key: '' },
        ipxe_script_url: 'ipxe_script_url',
        locked: true,
        tags: ['tags', 'tags'],
      },
    ],
  })

export type DeviceUpdateInput = z.infer<typeof DeviceUpdateInputSchema>

export const DeviceUsageSchema = z
  .object({
    quantity: z.string().exactOptional(),
    total: z.string().exactOptional(),
    unit: z.string().exactOptional(),
  })
  .meta({ examples: [{ total: 'total', unit: 'unit', quantity: 'quantity' }] })

export type DeviceUsage = z.infer<typeof DeviceUsageSchema>

export const DeviceUsageListSchema = z
  .object({ usages: z.array(DeviceUsageSchema).exactOptional() })
  .meta({
    examples: [
      {
        usages: [
          { total: 'total', unit: 'unit', quantity: 'quantity' },
          { total: 'total', unit: 'unit', quantity: 'quantity' },
        ],
      },
    ],
  })

export type DeviceUsageList = z.infer<typeof DeviceUsageListSchema>

export const EmailSchema = z
  .object({
    address: z.string().exactOptional(),
    default: z.boolean().exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    verified: z.boolean().exactOptional(),
  })
  .meta({
    examples: [
      {
        default: true,
        address: 'address',
        verified: true,
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  })

export type Email = z.infer<typeof EmailSchema>

export const EmailInputSchema = z
  .object({ address: z.string(), default: z.boolean().exactOptional() })
  .meta({ examples: [{ default: true, address: 'address' }] })

export type EmailInput = z.infer<typeof EmailInputSchema>

export const EntitlementSchema = z.object({
  description: z.string().exactOptional(),
  feature_access: z.object({}).exactOptional(),
  href: z.string().exactOptional(),
  id: z.uuid(),
  instance_quota: z.object({}).exactOptional(),
  ip_quota: z.object({}).exactOptional(),
  name: z.string().exactOptional(),
  project_quota: z.int().default(0).exactOptional(),
  slug: z.string(),
  volume_limits: z.object({}).exactOptional(),
  volume_quota: z.object({}).exactOptional(),
  weight: z.int(),
})

export type Entitlement = z.infer<typeof EntitlementSchema>

export const ErrorSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'A description of the error that caused the request to fail.' })
      .exactOptional(),
    errors: z
      .array(
        z
          .string()
          .meta({ description: 'An error message that contributed to the request failing.' }),
      )
      .meta({ description: 'A list of errors that contributed to the request failing.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Error responses are included with 4xx and 5xx HTTP responses from the API service. Either "error" or "errors" will be set.',
  })

export type Error = z.infer<typeof ErrorSchema>

export const EventListSchema = z
  .object({ events: z.array(EventSchema).exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({
    examples: [
      {
        meta: {
          next: { href: 'href' },
          total: 0,
          last: { href: 'href' },
          previous: { href: 'href' },
          last_page: 1,
          self: { href: 'href' },
          first: { href: 'href' },
          current_page: 6,
        },
        events: [
          {
            interpolated: 'interpolated',
            relationships: [{ href: 'href' }, { href: 'href' }],
            ip: 'ip',
            modified_by: '{}',
            created_at: '2000-01-23T04:56:07.000+00:00',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: 'state',
            body: 'body',
            type: 'type',
          },
          {
            interpolated: 'interpolated',
            relationships: [{ href: 'href' }, { href: 'href' }],
            ip: 'ip',
            modified_by: '{}',
            created_at: '2000-01-23T04:56:07.000+00:00',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: 'state',
            body: 'body',
            type: 'type',
          },
        ],
      },
    ],
  })

export type EventList = z.infer<typeof EventListSchema>

export const FabricServiceTokenRoleSchema = z
  .enum(['primary', 'secondary'])
  .meta({
    description:
      'Either primary or secondary, depending on which interconnection the service token is associated to.',
  })

export type FabricServiceTokenRole = z.infer<typeof FabricServiceTokenRoleSchema>

export const FabricServiceTokenServiceTokenTypeSchema = z
  .enum(['a_side', 'z_side'])
  .meta({
    description: "Either 'a_side' or 'z_side', depending on which type of Fabric VC was requested.",
  })

export type FabricServiceTokenServiceTokenType = z.infer<
  typeof FabricServiceTokenServiceTokenTypeSchema
>

export const FabricServiceTokenStateSchema = z
  .enum(['inactive', 'active', 'expired'])
  .meta({
    description:
      "The state of the service token that corresponds with the service\ntoken state on Fabric. An 'inactive' state refers to a token that has not been\nredeemed yet on the Fabric side, an 'active' state refers to a token that has\nalready been redeemed, and an 'expired' state refers to a token that has reached\nits expiry time.",
  })

export type FabricServiceTokenState = z.infer<typeof FabricServiceTokenStateSchema>

export const FabricServiceTokenSchema = z
  .object({
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The expiration date and time of the Fabric service token. Once a service token is expired, it is no longer redeemable.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description:
          'The UUID that can be used on the Fabric Portal to redeem either an A-Side or Z-Side Service Token.\nFor Fabric VCs (Metal Billed), this UUID will represent an A-Side Service Token, which will allow interconnections\nto be made from Equinix Metal to other Service Providers on Fabric. For Fabric VCs (Fabric Billed), this UUID will\nrepresent a Z-Side Service Token, which will allow interconnections to be made to connect an owned Fabric Port or \nVirtual Device to Equinix Metal.',
      })
      .exactOptional(),
    max_allowed_speed: z
      .int()
      .meta({
        description:
          "The maximum speed that can be selected on the Fabric Portal when configuring a interconnection with either \nan A-Side or Z-Side Service Token. For Fabric VCs (Metal Billed), this is what the billing is based off of, and can be one\nof the following options, '50mbps', '200mbps', '500mbps', '1gbps', '2gbps', '5gbps' or '10gbps'. For Fabric VCs\n(Fabric Billed), this will default to 10Gbps.",
        examples: [10000000000],
      })
      .exactOptional(),
    role: FabricServiceTokenRoleSchema.exactOptional(),
    service_token_type: FabricServiceTokenServiceTokenTypeSchema.exactOptional(),
    state: FabricServiceTokenStateSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        max_allowed_speed: 10000000000,
        expires_at: '2000-01-23T04:56:07.000+00:00',
        role: null,
        service_token_type: null,
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        state: null,
      },
    ],
  })

export type FabricServiceToken = z.infer<typeof FabricServiceTokenSchema>

export const FacilityListSchema = z
  .object({ facilities: z.array(FacilitySchema).exactOptional() })
  .meta({
    examples: [
      {
        facilities: [
          {
            features: ['baremetal', 'backend_transfer', 'global_ipv4'],
            address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            code: 'code',
            ip_ranges: ['2604:1380::/36', '147.75.192.0/21'],
            metro: null,
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          {
            features: ['baremetal', 'backend_transfer', 'global_ipv4'],
            address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            code: 'code',
            ip_ranges: ['2604:1380::/36', '147.75.192.0/21'],
            metro: null,
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
        ],
      },
    ],
  })

export type FacilityList = z.infer<typeof FacilityListSchema>

export const FirmwareSetSchema = z
  .object({
    uuid: z
      .uuid()
      .meta({
        description: 'Firmware Set UUID',
        examples: ['0516463a-47ee-4809-9a66-ece8c740eed9'],
        readOnly: true,
      }),
    name: z.string().meta({ description: 'Firmware Set Name', readOnly: true }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Datetime when the block was created.', readOnly: true })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Datetime when the block was updated.', readOnly: true })
      .exactOptional(),
    attributes: z
      .array(AttributeSchema)
      .meta({ description: 'Represents a list of attributes' })
      .exactOptional(),
    component_firmware: z
      .array(ComponentSchema)
      .meta({ description: 'List of components versions' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a Firmware Set',
    examples: [
      {
        updated_at: '2000-01-23T04:56:07.000+00:00',
        name: 'name',
        created_at: '2000-01-23T04:56:07.000+00:00',
        attributes: [
          {
            updated_at: '2000-01-23T04:56:07.000+00:00',
            data: { vendor: 'vendor', model: 'model', plan: 'plan', latest: true },
            namespace: 'namespace',
            created_at: '2000-01-23T04:56:07.000+00:00',
          },
          {
            updated_at: '2000-01-23T04:56:07.000+00:00',
            data: { vendor: 'vendor', model: 'model', plan: 'plan', latest: true },
            namespace: 'namespace',
            created_at: '2000-01-23T04:56:07.000+00:00',
          },
        ],
        uuid: '0516463a-47ee-4809-9a66-ece8c740eed9',
        component_firmware: [
          {
            component: 'bmc',
            filename: 'filename',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            vendor: 'equinix',
            upstream_url: 'upstream_url',
            checksum: 'checksum',
            created_at: '2000-01-23T04:56:07.000+00:00',
            model: ['romed8hm3', 'romed8hm3'],
            repository_url: 'repository_url',
            uuid: '0516463a-47ee-4809-9a66-ece8c740eed9',
            version: '1.5.0',
          },
          {
            component: 'bmc',
            filename: 'filename',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            vendor: 'equinix',
            upstream_url: 'upstream_url',
            checksum: 'checksum',
            created_at: '2000-01-23T04:56:07.000+00:00',
            model: ['romed8hm3', 'romed8hm3'],
            repository_url: 'repository_url',
            uuid: '0516463a-47ee-4809-9a66-ece8c740eed9',
            version: '1.5.0',
          },
        ],
      },
    ],
  })

export type FirmwareSet = z.infer<typeof FirmwareSetSchema>

export const FirmwareSetListSchema = z
  .array(FirmwareSetSchema)
  .meta({ description: 'Represents a list of FirmwareSets' })

export type FirmwareSetList = z.infer<typeof FirmwareSetListSchema>

export const FirmwareSetListResponseSchema = z
  .object({
    page_size: z
      .int()
      .meta({ description: 'Max number of items returned in a page' })
      .exactOptional(),
    page: z.int().meta({ description: 'Page returned' }).exactOptional(),
    page_count: z.int().meta({ description: 'Items returned in current page' }).exactOptional(),
    total_pages: z.int().meta({ description: 'Total count of pages' }).exactOptional(),
    total_record_count: z.int().meta({ description: 'Total count of items' }).exactOptional(),
    records: z
      .array(FirmwareSetSchema)
      .meta({ description: 'Represents a list of FirmwareSets' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents collection of Firmware Sets',
    examples: [
      {
        total_record_count: 5,
        records: [
          {
            updated_at: '2000-01-23T04:56:07.000+00:00',
            name: 'name',
            created_at: '2000-01-23T04:56:07.000+00:00',
            attributes: [
              {
                updated_at: '2000-01-23T04:56:07.000+00:00',
                data: { vendor: 'vendor', model: 'model', plan: 'plan', latest: true },
                namespace: 'namespace',
                created_at: '2000-01-23T04:56:07.000+00:00',
              },
              {
                updated_at: '2000-01-23T04:56:07.000+00:00',
                data: { vendor: 'vendor', model: 'model', plan: 'plan', latest: true },
                namespace: 'namespace',
                created_at: '2000-01-23T04:56:07.000+00:00',
              },
            ],
            uuid: '0516463a-47ee-4809-9a66-ece8c740eed9',
            component_firmware: [
              {
                component: 'bmc',
                filename: 'filename',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                vendor: 'equinix',
                upstream_url: 'upstream_url',
                checksum: 'checksum',
                created_at: '2000-01-23T04:56:07.000+00:00',
                model: ['romed8hm3', 'romed8hm3'],
                repository_url: 'repository_url',
                uuid: '0516463a-47ee-4809-9a66-ece8c740eed9',
                version: '1.5.0',
              },
              {
                component: 'bmc',
                filename: 'filename',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                vendor: 'equinix',
                upstream_url: 'upstream_url',
                checksum: 'checksum',
                created_at: '2000-01-23T04:56:07.000+00:00',
                model: ['romed8hm3', 'romed8hm3'],
                repository_url: 'repository_url',
                uuid: '0516463a-47ee-4809-9a66-ece8c740eed9',
                version: '1.5.0',
              },
            ],
          },
          {
            updated_at: '2000-01-23T04:56:07.000+00:00',
            name: 'name',
            created_at: '2000-01-23T04:56:07.000+00:00',
            attributes: [
              {
                updated_at: '2000-01-23T04:56:07.000+00:00',
                data: { vendor: 'vendor', model: 'model', plan: 'plan', latest: true },
                namespace: 'namespace',
                created_at: '2000-01-23T04:56:07.000+00:00',
              },
              {
                updated_at: '2000-01-23T04:56:07.000+00:00',
                data: { vendor: 'vendor', model: 'model', plan: 'plan', latest: true },
                namespace: 'namespace',
                created_at: '2000-01-23T04:56:07.000+00:00',
              },
            ],
            uuid: '0516463a-47ee-4809-9a66-ece8c740eed9',
            component_firmware: [
              {
                component: 'bmc',
                filename: 'filename',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                vendor: 'equinix',
                upstream_url: 'upstream_url',
                checksum: 'checksum',
                created_at: '2000-01-23T04:56:07.000+00:00',
                model: ['romed8hm3', 'romed8hm3'],
                repository_url: 'repository_url',
                uuid: '0516463a-47ee-4809-9a66-ece8c740eed9',
                version: '1.5.0',
              },
              {
                component: 'bmc',
                filename: 'filename',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                vendor: 'equinix',
                upstream_url: 'upstream_url',
                checksum: 'checksum',
                created_at: '2000-01-23T04:56:07.000+00:00',
                model: ['romed8hm3', 'romed8hm3'],
                repository_url: 'repository_url',
                uuid: '0516463a-47ee-4809-9a66-ece8c740eed9',
                version: '1.5.0',
              },
            ],
          },
        ],
        page: 6,
        total_pages: 5,
        page_count: 1,
        page_size: 0,
      },
    ],
  })

export type FirmwareSetListResponse = z.infer<typeof FirmwareSetListResponseSchema>

export const FirmwareSetResponseSchema = z
  .object({ record: FirmwareSetSchema.exactOptional() })
  .meta({
    description: 'Represents single Firmware set response',
    examples: [
      {
        record: {
          updated_at: '2000-01-23T04:56:07.000+00:00',
          name: 'name',
          created_at: '2000-01-23T04:56:07.000+00:00',
          attributes: [
            {
              updated_at: '2000-01-23T04:56:07.000+00:00',
              data: { vendor: 'vendor', model: 'model', plan: 'plan', latest: true },
              namespace: 'namespace',
              created_at: '2000-01-23T04:56:07.000+00:00',
            },
            {
              updated_at: '2000-01-23T04:56:07.000+00:00',
              data: { vendor: 'vendor', model: 'model', plan: 'plan', latest: true },
              namespace: 'namespace',
              created_at: '2000-01-23T04:56:07.000+00:00',
            },
          ],
          uuid: '0516463a-47ee-4809-9a66-ece8c740eed9',
          component_firmware: [
            {
              component: 'bmc',
              filename: 'filename',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              vendor: 'equinix',
              upstream_url: 'upstream_url',
              checksum: 'checksum',
              created_at: '2000-01-23T04:56:07.000+00:00',
              model: ['romed8hm3', 'romed8hm3'],
              repository_url: 'repository_url',
              uuid: '0516463a-47ee-4809-9a66-ece8c740eed9',
              version: '1.5.0',
            },
            {
              component: 'bmc',
              filename: 'filename',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              vendor: 'equinix',
              upstream_url: 'upstream_url',
              checksum: 'checksum',
              created_at: '2000-01-23T04:56:07.000+00:00',
              model: ['romed8hm3', 'romed8hm3'],
              repository_url: 'repository_url',
              uuid: '0516463a-47ee-4809-9a66-ece8c740eed9',
              version: '1.5.0',
            },
          ],
        },
      },
    ],
  })

export type FirmwareSetResponse = z.infer<typeof FirmwareSetResponseSchema>

export const GlobalBgpRangeListSchema = z
  .object({ global_bgp_ranges: z.array(GlobalBgpRangeSchema).exactOptional() })
  .meta({
    examples: [
      {
        global_bgp_ranges: [
          {
            address_family: 6,
            project: { href: 'href' },
            range: 'range',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          {
            address_family: 6,
            project: { href: 'href' },
            range: 'range',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
        ],
      },
    ],
  })

export type GlobalBgpRangeList = z.infer<typeof GlobalBgpRangeListSchema>

export const HardwareReservationListSchema = z
  .object({
    hardware_reservations: z.array(HardwareReservationSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        meta: {
          next: { href: 'href' },
          total: 0,
          last: { href: 'href' },
          previous: { href: 'href' },
          last_page: 1,
          self: { href: 'href' },
          first: { href: 'href' },
          current_page: 6,
        },
        hardware_reservations: [
          {
            custom_rate: 1050.5,
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: {
              devices: [{ href: 'href' }, { href: 'href' }],
              volumes: [{ href: 'href' }, { href: 'href' }],
              created_at: '2000-01-23T04:56:07.000+00:00',
              type: null,
              memberships: [{ href: 'href' }, { href: 'href' }],
              bgp_config: { href: 'href' },
              tags: ['tags', 'tags'],
              max_devices: '{}',
              ssh_keys: [{ href: 'href' }, { href: 'href' }],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              invitations: [{ href: 'href' }, { href: 'href' }],
              members: [{ href: 'href' }, { href: 'href' }],
              organization: {
                website: 'website',
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                projects: [{ href: 'href' }, { href: 'href' }],
                credit_amount: 1.4658129,
                created_at: '2000-01-23T04:56:07.000+00:00',
                description: 'description',
                billing_address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                memberships: [{ href: 'href' }, { href: 'href' }],
                enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                twitter: 'twitter',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                terms: 5,
                members: [{ href: 'href' }, { href: 'href' }],
                name: 'name',
                logo: 'logo',
                customdata: '{}',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              network_status: '{}',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payment_method: { href: 'href' },
            },
            switch_uuid: 'switch_uuid',
            short_id: 'short_id',
            termination_time: '2000-01-23T04:56:07.000+00:00',
            provisionable: true,
            need_of_service: true,
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            device: null,
            facility: {
              features: ['baremetal', 'backend_transfer', 'global_ipv4'],
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              code: 'code',
              ip_ranges: ['2604:1380::/36', '147.75.192.0/21'],
              metro: null,
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            plan: {
              legacy: true,
              line: 'line',
              available_in_metros: [
                { price: { hour: 1.23 }, href: 'href' },
                { price: { hour: 1.23 }, href: 'href' },
              ],
              description: 'description',
              available_in: [
                { price: { hour: 1.23 }, href: 'href' },
                { price: { hour: 1.23 }, href: 'href' },
              ],
              type: null,
              specs: {
                features: { txt: true, uefi: true, raid: true },
                memory: { total: 'total' },
                cpus: [
                  { count: 6, type: 'type' },
                  { count: 6, type: 'type' },
                ],
                drives: [
                  { size: '3.84TB', count: 1, type: 'type', category: null },
                  { size: '3.84TB', count: 1, type: 'type', category: null },
                ],
                nics: [
                  { count: 2, type: 'type' },
                  { count: 2, type: 'type' },
                ],
              },
              deployment_types: [null, null],
              name: 'name',
              categories: ['categories', 'categories'],
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              class: 'm3.large.x86',
              pricing: '{}',
              slug: 'm3.large.x86',
            },
            spare: true,
          },
          {
            custom_rate: 1050.5,
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: {
              devices: [{ href: 'href' }, { href: 'href' }],
              volumes: [{ href: 'href' }, { href: 'href' }],
              created_at: '2000-01-23T04:56:07.000+00:00',
              type: null,
              memberships: [{ href: 'href' }, { href: 'href' }],
              bgp_config: { href: 'href' },
              tags: ['tags', 'tags'],
              max_devices: '{}',
              ssh_keys: [{ href: 'href' }, { href: 'href' }],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              invitations: [{ href: 'href' }, { href: 'href' }],
              members: [{ href: 'href' }, { href: 'href' }],
              organization: {
                website: 'website',
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                projects: [{ href: 'href' }, { href: 'href' }],
                credit_amount: 1.4658129,
                created_at: '2000-01-23T04:56:07.000+00:00',
                description: 'description',
                billing_address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                memberships: [{ href: 'href' }, { href: 'href' }],
                enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                twitter: 'twitter',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                terms: 5,
                members: [{ href: 'href' }, { href: 'href' }],
                name: 'name',
                logo: 'logo',
                customdata: '{}',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              network_status: '{}',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payment_method: { href: 'href' },
            },
            switch_uuid: 'switch_uuid',
            short_id: 'short_id',
            termination_time: '2000-01-23T04:56:07.000+00:00',
            provisionable: true,
            need_of_service: true,
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            device: null,
            facility: {
              features: ['baremetal', 'backend_transfer', 'global_ipv4'],
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              code: 'code',
              ip_ranges: ['2604:1380::/36', '147.75.192.0/21'],
              metro: null,
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            plan: {
              legacy: true,
              line: 'line',
              available_in_metros: [
                { price: { hour: 1.23 }, href: 'href' },
                { price: { hour: 1.23 }, href: 'href' },
              ],
              description: 'description',
              available_in: [
                { price: { hour: 1.23 }, href: 'href' },
                { price: { hour: 1.23 }, href: 'href' },
              ],
              type: null,
              specs: {
                features: { txt: true, uefi: true, raid: true },
                memory: { total: 'total' },
                cpus: [
                  { count: 6, type: 'type' },
                  { count: 6, type: 'type' },
                ],
                drives: [
                  { size: '3.84TB', count: 1, type: 'type', category: null },
                  { size: '3.84TB', count: 1, type: 'type', category: null },
                ],
                nics: [
                  { count: 2, type: 'type' },
                  { count: 2, type: 'type' },
                ],
              },
              deployment_types: [null, null],
              name: 'name',
              categories: ['categories', 'categories'],
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              class: 'm3.large.x86',
              pricing: '{}',
              slug: 'm3.large.x86',
            },
            spare: true,
          },
        ],
      },
    ],
  })

export type HardwareReservationList = z.infer<typeof HardwareReservationListSchema>

export const IPAssignmentInputSchema = z
  .object({ address: z.string(), customdata: z.object({}).exactOptional() })
  .meta({ examples: [{ address: 'address', customdata: '{}' }] })

export type IPAssignmentInput = z.infer<typeof IPAssignmentInputSchema>

export const IPAssignmentListSchema = z
  .object({ ip_addresses: z.array(IPAssignmentSchema).exactOptional() })
  .meta({
    examples: [
      {
        ip_addresses: [
          {
            address: 'address',
            parent_block: { netmask: 'netmask', cidr: 2, href: 'href', network: 'network' },
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            enabled: true,
            manageable: true,
            network: 'network',
            address_family: 5,
            public: true,
            management: true,
            netmask: 'netmask',
            metro: null,
            next_hop: 'next_hop',
            cidr: 5,
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: null,
            global_ip: true,
            gateway: 'gateway',
            assigned_to: { href: 'href' },
          },
          {
            address: 'address',
            parent_block: { netmask: 'netmask', cidr: 2, href: 'href', network: 'network' },
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            enabled: true,
            manageable: true,
            network: 'network',
            address_family: 5,
            public: true,
            management: true,
            netmask: 'netmask',
            metro: null,
            next_hop: 'next_hop',
            cidr: 5,
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: null,
            global_ip: true,
            gateway: 'gateway',
            assigned_to: { href: 'href' },
          },
        ],
      },
    ],
  })

export type IPAssignmentList = z.infer<typeof IPAssignmentListSchema>

export const IPAvailabilitiesListSchema = z
  .object({ available: z.array(z.string()).exactOptional() })
  .meta({ examples: [{ available: ['available', 'available'] }] })

export type IPAvailabilitiesList = z.infer<typeof IPAvailabilitiesListSchema>

export const IPReservationFacilitySchema = z.intersection(
  FacilitySchema,
  z
    .object({})
    .meta({
      description:
        'The facility the IP reservation is in. If the facility the IP reservation was requested in is in a metro, a metro value will also be set, and the subsequent IP reservation can be used on a metro level. Can be null if requesting an IP reservation in a metro.',
    }),
)

export type IPReservationFacility = z.infer<typeof IPReservationFacilitySchema>

export const IPReservationMetroSchema = z.intersection(
  MetroSchema,
  z
    .object({})
    .meta({
      description:
        'The metro the IP reservation is in. As long as the IP reservation has a metro, it can be used on a metro level. Can be null if requesting an IP reservation in a facility that is not in a metro.',
    }),
)

export type IPReservationMetro = z.infer<typeof IPReservationMetroSchema>

export const IPReservationTypeSchema = z.enum([
  'global_ipv4',
  'public_ipv4',
  'private_ipv4',
  'public_ipv6',
])

export type IPReservationType = z.infer<typeof IPReservationTypeSchema>

export const IPReservationSchema = z.strictObject({
  addon: z.boolean().exactOptional(),
  address: z.string().exactOptional(),
  address_family: z.int().exactOptional(),
  assignments: z.array(IPAssignmentSchema).exactOptional(),
  available: z.string().exactOptional(),
  bill: z.boolean().exactOptional(),
  cidr: z.int().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  customdata: z.object({}).exactOptional(),
  enabled: z.boolean().exactOptional(),
  details: z.string().exactOptional(),
  facility: IPReservationFacilitySchema.exactOptional(),
  gateway: z.string().exactOptional(),
  global_ip: z.boolean().exactOptional(),
  href: z.string().exactOptional(),
  id: z.uuid().exactOptional(),
  manageable: z.boolean().exactOptional(),
  management: z.boolean().exactOptional(),
  metal_gateway: MetalGatewayLiteSchema.exactOptional(),
  metro: IPReservationMetroSchema.exactOptional(),
  netmask: z.string().exactOptional(),
  network: z.string().exactOptional(),
  project: ProjectSchema.exactOptional(),
  project_lite: HrefSchema.exactOptional(),
  requested_by: HrefSchema.exactOptional(),
  public: z.boolean().exactOptional(),
  state: z.string().exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  type: IPReservationTypeSchema,
})

export type IPReservation = z.infer<typeof IPReservationSchema>

export const IPReservationListIpAddressesInnerSchema = z.union([
  IPReservationSchema,
  VrfIpReservationSchema,
])

export type IPReservationListIpAddressesInner = z.infer<
  typeof IPReservationListIpAddressesInnerSchema
>

export const IPReservationListSchema = z
  .object({
    ip_addresses: z.array(IPReservationListIpAddressesInnerSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        ip_addresses: [null, null],
        meta: {
          next: { href: 'href' },
          total: 0,
          last: { href: 'href' },
          previous: { href: 'href' },
          last_page: 1,
          self: { href: 'href' },
          first: { href: 'href' },
          current_page: 6,
        },
      },
    ],
  })

export type IPReservationList = z.infer<typeof IPReservationListSchema>

export const IPReservationRequestInputSchema = z.object({
  comments: z.string().exactOptional(),
  customdata: z.object({}).exactOptional(),
  details: z.string().exactOptional(),
  facility: z.string().exactOptional(),
  fail_on_approval_required: z.boolean().exactOptional(),
  metro: z
    .string()
    .meta({
      description: 'The code of the metro you are requesting the IP reservation in.',
      examples: ['SV'],
    })
    .exactOptional(),
  quantity: z.int(),
  tags: z.array(z.string()).exactOptional(),
  type: z.string(),
})

export type IPReservationRequestInput = z.infer<typeof IPReservationRequestInputSchema>

export const InstancesBatchCreateInputBatchesInnerSchema = z.intersection(
  z.object({
    hostnames: z.array(z.string()).exactOptional(),
    quantity: z
      .int()
      .meta({
        description:
          'The number of devices to create in this batch. The hostname may contain an `{{index}}` placeholder, which will be replaced with the index of the device in the batch. For example, if the hostname is `device-{{index}}`, the first device in the batch will have the hostname `device-01`, the second device will have the hostname `device-02`, and so on.',
      })
      .exactOptional(),
  }),
  z.xor([DeviceCreateInMetroInputSchema, DeviceCreateInFacilityInputSchema]),
)

export type InstancesBatchCreateInputBatchesInner = z.infer<
  typeof InstancesBatchCreateInputBatchesInnerSchema
>

export const InstancesBatchCreateInputSchema = z
  .object({ batches: z.array(InstancesBatchCreateInputBatchesInnerSchema).exactOptional() })
  .meta({ examples: [{ batches: [null, null] }] })

export type InstancesBatchCreateInput = z.infer<typeof InstancesBatchCreateInputSchema>

export const InterconnectionModeSchema = z
  .enum(['standard', 'tunnel'])
  .meta({
    description:
      "The mode of the interconnection (only relevant to Dedicated Ports). Shared connections won't have this field. Can be either 'standard' or 'tunnel'.\n  The default mode of an interconnection on a Dedicated Port is 'standard'. The mode can only be changed when there are no associated virtual circuits on the interconnection.\n  In tunnel mode, an 802.1q tunnel is added to a port to send/receive double tagged packets from server instances.",
    examples: ['standard'],
  })

export type InterconnectionMode = z.infer<typeof InterconnectionModeSchema>

export const InterconnectionPortRoleSchema = z
  .enum(['primary', 'secondary'])
  .meta({ description: "Either 'primary' or 'secondary'." })

export type InterconnectionPortRole = z.infer<typeof InterconnectionPortRoleSchema>

export const InterconnectionPortStatusSchema = z
  .enum(['requested', 'active', 'deleting', 'expired', 'delete_failed'])
  .meta({
    description:
      "For both Fabric VCs and Dedicated Ports, this will be 'requested' on creation and 'deleting' on deletion. Once the Fabric VC has found its corresponding Fabric connection, this will turn to 'active'. For Dedicated Ports, once the dedicated port is associated, this will also turn to 'active'. For Fabric VCs, this can turn into an 'expired' state if the service token associated is expired.",
  })

export type InterconnectionPortStatus = z.infer<typeof InterconnectionPortStatusSchema>

export const VlanVirtualCircuitStatusSchema = z
  .enum([
    'pending',
    'waiting_on_customer_vlan',
    'activating',
    'changing_vlan',
    'deactivating',
    'deleting',
    'active',
    'expired',
    'activation_failed',
    'changing_vlan_failed',
    'deactivation_failed',
    'delete_failed',
  ])
  .meta({
    description:
      "The status of a Virtual Circuit is always 'pending' on creation. The status can turn to 'Waiting on Customer VLAN' if a Metro VLAN was not set yet on the Virtual Circuit and is the last step needed for full activation. For Dedicated interconnections, as long as the Dedicated Port has been associated to the Virtual Circuit and a NNI VNID has been set, it will turn to 'waiting_on_customer_vlan'. For Fabric VCs, it will only change to 'waiting_on_customer_vlan' once the corresponding Fabric connection has been found on the Fabric side. If the Fabric service token associated with the Virtual Circuit hasn't been redeemed on Fabric within the expiry time, it will change to an `expired` status. Once a Metro VLAN is set on the Virtual Circuit (which for Fabric VCs, can be set on creation of a Fabric VC) and the necessary set up is done, it will turn into 'Activating' status as it tries to activate the Virtual Circuit. Once the Virtual Circuit fully activates and is configured on the switch, it will turn to staus 'active'. For Fabric VCs (Metal Billed), we will start billing the moment the status of the Virtual Circuit turns to 'active'. If there are any changes to the VLAN after the Virtual Circuit is in an 'active' status, the status will show 'changing_vlan' if a new VLAN has been provided, or 'deactivating' if we are removing the VLAN. When a deletion request is issued for the Virtual Circuit, it will move to a 'deleting' status, and we will immediately unconfigure the switch for the Virtual Circuit and issue a deletion on any associated Fabric connections. Any associated Metro VLANs on the virtual circuit will also be unassociated after the switch has been successfully unconfigured. If there are any associated Fabric connections, we will only fully delete the Virtual Circuit once we have checked that the Fabric connection was fully deprovisioned on Fabric.",
  })

export type VlanVirtualCircuitStatus = z.infer<typeof VlanVirtualCircuitStatusSchema>

export const VlanVirtualCircuitTypeSchema = z.literal('vlan')

export type VlanVirtualCircuitType = z.infer<typeof VlanVirtualCircuitTypeSchema>

export const VlanVirtualCircuitSchema = z.object({
  bill: z
    .boolean()
    .default(false)
    .meta({
      description:
        'True if the Virtual Circuit is being billed. Currently, only Virtual Circuits of Fabric VCs (Metal Billed) will be billed. Usage will start the first time the Virtual Circuit becomes active, and will not stop until it is deleted from Metal.',
    })
    .exactOptional(),
  description: z.string().exactOptional(),
  id: z.uuid().exactOptional(),
  name: z.string().exactOptional(),
  nni_vlan: z.int().exactOptional(),
  port: HrefSchema.exactOptional(),
  project: HrefSchema.exactOptional(),
  speed: z
    .int()
    .meta({
      description:
        'For Virtual Circuits on shared and dedicated connections, this speed should match the one set on their Interconnection Ports. For Virtual Circuits on Fabric VCs (both Metal and Fabric Billed) that have found their corresponding Fabric connection, this is the actual speed of the interconnection that was configured when setting up the interconnection on the Fabric Portal. Details on Fabric VCs are included in the specification as a developer preview and is generally unavailable. Please contact our Support team for more details.',
    })
    .exactOptional(),
  status: VlanVirtualCircuitStatusSchema.exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  type: VlanVirtualCircuitTypeSchema.exactOptional(),
  virtual_network: HrefSchema.exactOptional(),
  vnid: z.int().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type VlanVirtualCircuit = z.infer<typeof VlanVirtualCircuitSchema>

export const VirtualCircuitSchema = z.xor([VlanVirtualCircuitSchema, VrfVirtualCircuitSchema])

export type VirtualCircuit = z.infer<typeof VirtualCircuitSchema>

export const InterconnectionPortSchema = z
  .object({
    id: z.uuid().exactOptional(),
    organization: HrefSchema.exactOptional(),
    role: InterconnectionPortRoleSchema.exactOptional(),
    status: InterconnectionPortStatusSchema.exactOptional(),
    switch_id: z.string().meta({ description: "A switch 'short ID'" }).exactOptional(),
    virtual_circuits: z.array(VirtualCircuitSchema).exactOptional(),
    name: z.string().exactOptional(),
    speed: z.int().exactOptional(),
    link_status: z.string().exactOptional(),
    href: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        role: null,
        virtual_circuits: [null, null],
        organization: { href: 'href' },
        name: 'name',
        link_status: 'link_status',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        switch_id: 'switch_id',
        href: 'href',
        speed: 0,
        status: null,
      },
    ],
  })

export type InterconnectionPort = z.infer<typeof InterconnectionPortSchema>

export const InterconnectionRedundancySchema = z
  .enum(['primary', 'redundant'])
  .meta({
    description:
      "Either 'primary', meaning a single interconnection, or 'redundant', meaning a redundant interconnection.",
  })

export type InterconnectionRedundancy = z.infer<typeof InterconnectionRedundancySchema>

export const InterconnectionTypeSchema = z
  .enum(['shared', 'dedicated'])
  .meta({
    description:
      "The 'shared' type of interconnection refers to shared connections, or later also known as Fabric Virtual Connections (or Fabric VCs). The 'dedicated' type of interconnection refers to interconnections created with Dedicated Ports.",
  })

export type InterconnectionType = z.infer<typeof InterconnectionTypeSchema>

export const InterconnectionSchema = z
  .object({
    contact_email: z.string().exactOptional(),
    description: z.string().exactOptional(),
    facility: HrefSchema.exactOptional(),
    id: z.uuid().exactOptional(),
    metro: MetroSchema.meta({
      description:
        'The location of where the shared or Dedicated Port is located. For interconnections with Dedicated Ports,\n  this will be the location of the Dedicated Ports. For Fabric VCs (Metal Billed), this is where interconnection will be originating from, as we pre-authorize the use of one of our shared ports\n  as the origin of the interconnection using A-Side service tokens. We only allow local connections for Fabric VCs (Metal Billed), so the destination location must be the same as the origin. For Fabric VCs (Fabric Billed), \n  this will be the destination of the interconnection. We allow remote connections for Fabric VCs (Fabric Billed), so the origin of the interconnection can be a different metro set here.',
    }).exactOptional(),
    mode: InterconnectionModeSchema.exactOptional(),
    name: z.string().exactOptional(),
    organization: HrefSchema.exactOptional(),
    ports: z
      .array(InterconnectionPortSchema)
      .meta({
        description:
          'For Fabric VCs, these represent Virtual Port(s) created for the interconnection. For dedicated interconnections, these represent the Dedicated Port(s).',
      })
      .exactOptional(),
    redundancy: InterconnectionRedundancySchema.exactOptional(),
    service_tokens: z
      .array(FabricServiceTokenSchema)
      .meta({
        description:
          'For Fabric VCs (Metal Billed), this will show details of the A-Side service tokens issued for the interconnection. For Fabric VCs (Fabric Billed), this will show the details of the Z-Side service tokens issued for the interconnection. Dedicated interconnections will not have any service tokens issued. There will be one per interconnection, so for redundant interconnections, there should be two service tokens issued.',
      })
      .exactOptional(),
    speed: z
      .int()
      .meta({
        description:
          "For interconnections on Dedicated Ports and shared connections, this represents the interconnection's speed in bps. For Fabric VCs, this field refers to the maximum speed of the interconnection in bps. This value will default to 10Gbps for Fabric VCs (Fabric Billed).",
        examples: [10000000000],
      })
      .exactOptional(),
    status: z.string().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    token: z
      .uuid()
      .meta({
        description:
          'This token is used for shared interconnections to be used as the Fabric Token. This field is entirely deprecated.',
      })
      .exactOptional(),
    type: InterconnectionTypeSchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    requested_by: HrefSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        description: 'description',
        created_at: '2000-01-23T04:56:07.000+00:00',
        ports: [
          {
            role: null,
            virtual_circuits: [null, null],
            organization: { href: 'href' },
            name: 'name',
            link_status: 'link_status',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            switch_id: 'switch_id',
            href: 'href',
            speed: 0,
            status: null,
          },
          {
            role: null,
            virtual_circuits: [null, null],
            organization: { href: 'href' },
            name: 'name',
            link_status: 'link_status',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            switch_id: 'switch_id',
            href: 'href',
            speed: 0,
            status: null,
          },
        ],
        type: null,
        speed: 10000000000,
        contact_email: 'contact_email',
        tags: ['tags', 'tags'],
        token: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        mode: 'standard',
        service_tokens: [
          {
            max_allowed_speed: 10000000000,
            expires_at: '2000-01-23T04:56:07.000+00:00',
            role: null,
            service_token_type: null,
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: null,
          },
          {
            max_allowed_speed: 10000000000,
            expires_at: '2000-01-23T04:56:07.000+00:00',
            role: null,
            service_token_type: null,
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: null,
          },
        ],
        requested_by: { href: 'href' },
        updated_at: '2000-01-23T04:56:07.000+00:00',
        metro: '',
        organization: { href: 'href' },
        name: 'name',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        redundancy: null,
        facility: { href: 'href' },
        status: 'status',
      },
    ],
  })

export type Interconnection = z.infer<typeof InterconnectionSchema>

export const InterconnectionListSchema = z
  .object({
    interconnections: z.array(InterconnectionSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        meta: {
          next: { href: 'href' },
          total: 0,
          last: { href: 'href' },
          previous: { href: 'href' },
          last_page: 1,
          self: { href: 'href' },
          first: { href: 'href' },
          current_page: 6,
        },
        interconnections: [
          {
            description: 'description',
            created_at: '2000-01-23T04:56:07.000+00:00',
            ports: [
              {
                role: null,
                virtual_circuits: [null, null],
                organization: { href: 'href' },
                name: 'name',
                link_status: 'link_status',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                switch_id: 'switch_id',
                href: 'href',
                speed: 0,
                status: null,
              },
              {
                role: null,
                virtual_circuits: [null, null],
                organization: { href: 'href' },
                name: 'name',
                link_status: 'link_status',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                switch_id: 'switch_id',
                href: 'href',
                speed: 0,
                status: null,
              },
            ],
            type: null,
            speed: 10000000000,
            contact_email: 'contact_email',
            tags: ['tags', 'tags'],
            token: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            mode: 'standard',
            service_tokens: [
              {
                max_allowed_speed: 10000000000,
                expires_at: '2000-01-23T04:56:07.000+00:00',
                role: null,
                service_token_type: null,
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
              },
              {
                max_allowed_speed: 10000000000,
                expires_at: '2000-01-23T04:56:07.000+00:00',
                role: null,
                service_token_type: null,
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
              },
            ],
            requested_by: { href: 'href' },
            updated_at: '2000-01-23T04:56:07.000+00:00',
            metro: '',
            organization: { href: 'href' },
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            redundancy: null,
            facility: { href: 'href' },
            status: 'status',
          },
          {
            description: 'description',
            created_at: '2000-01-23T04:56:07.000+00:00',
            ports: [
              {
                role: null,
                virtual_circuits: [null, null],
                organization: { href: 'href' },
                name: 'name',
                link_status: 'link_status',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                switch_id: 'switch_id',
                href: 'href',
                speed: 0,
                status: null,
              },
              {
                role: null,
                virtual_circuits: [null, null],
                organization: { href: 'href' },
                name: 'name',
                link_status: 'link_status',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                switch_id: 'switch_id',
                href: 'href',
                speed: 0,
                status: null,
              },
            ],
            type: null,
            speed: 10000000000,
            contact_email: 'contact_email',
            tags: ['tags', 'tags'],
            token: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            mode: 'standard',
            service_tokens: [
              {
                max_allowed_speed: 10000000000,
                expires_at: '2000-01-23T04:56:07.000+00:00',
                role: null,
                service_token_type: null,
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
              },
              {
                max_allowed_speed: 10000000000,
                expires_at: '2000-01-23T04:56:07.000+00:00',
                role: null,
                service_token_type: null,
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
              },
            ],
            requested_by: { href: 'href' },
            updated_at: '2000-01-23T04:56:07.000+00:00',
            metro: '',
            organization: { href: 'href' },
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            redundancy: null,
            facility: { href: 'href' },
            status: 'status',
          },
        ],
      },
    ],
  })

export type InterconnectionList = z.infer<typeof InterconnectionListSchema>

export const InterconnectionPortListSchema = z
  .object({ ports: z.array(InterconnectionPortSchema).exactOptional() })
  .meta({
    examples: [
      {
        ports: [
          {
            role: null,
            virtual_circuits: [null, null],
            organization: { href: 'href' },
            name: 'name',
            link_status: 'link_status',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            switch_id: 'switch_id',
            href: 'href',
            speed: 0,
            status: null,
          },
          {
            role: null,
            virtual_circuits: [null, null],
            organization: { href: 'href' },
            name: 'name',
            link_status: 'link_status',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            switch_id: 'switch_id',
            href: 'href',
            speed: 0,
            status: null,
          },
        ],
      },
    ],
  })

export type InterconnectionPortList = z.infer<typeof InterconnectionPortListSchema>

export const InterconnectionUpdateInputSchema = z
  .object({
    contact_email: z.string().exactOptional(),
    description: z.string().exactOptional(),
    mode: InterconnectionModeSchema.exactOptional(),
    name: z.string().exactOptional(),
    redundancy: z
      .string()
      .meta({
        description:
          "Updating from 'redundant' to 'primary' will remove a secondary port, while updating from 'primary' to 'redundant' will add one.",
      })
      .exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      {
        mode: 'standard',
        name: 'name',
        description: 'description',
        redundancy: 'redundancy',
        contact_email: 'contact_email',
        tags: ['tags', 'tags'],
      },
    ],
  })

export type InterconnectionUpdateInput = z.infer<typeof InterconnectionUpdateInputSchema>

export const InvitationRolesInnerSchema = z.enum([
  'admin',
  'billing',
  'collaborator',
  'limited_collaborator',
])

export type InvitationRolesInner = z.infer<typeof InvitationRolesInnerSchema>

export const InvitationSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    invitation: HrefSchema.exactOptional(),
    invited_by: HrefSchema.exactOptional(),
    invitee: z.email().exactOptional(),
    nonce: z.string().exactOptional(),
    organization: HrefSchema.exactOptional(),
    projects: z.array(HrefSchema).exactOptional(),
    roles: z.array(InvitationRolesInnerSchema).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    examples: [
      {
        projects: [{ href: 'href' }, { href: 'href' }],
        updated_at: '2000-01-23T04:56:07.000+00:00',
        invitation: { href: 'href' },
        organization: { href: 'href' },
        roles: [null, null],
        created_at: '2000-01-23T04:56:07.000+00:00',
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        invited_by: { href: 'href' },
        nonce: 'nonce',
        invitee: 'invitee',
      },
    ],
  })

export type Invitation = z.infer<typeof InvitationSchema>

export const InvitationInputSchema = z
  .object({
    invitee: z.email(),
    message: z.string().exactOptional(),
    organization_id: z.uuid().exactOptional(),
    projects_ids: z.array(z.uuid()).exactOptional(),
    roles: z.array(InvitationRolesInnerSchema).exactOptional(),
  })
  .meta({
    examples: [
      {
        projects_ids: [
          '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        ],
        organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        roles: [null, null],
        message: 'message',
        invitee: 'invitee',
      },
    ],
  })

export type InvitationInput = z.infer<typeof InvitationInputSchema>

export const MembershipSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    project: HrefSchema.exactOptional(),
    roles: z.array(z.string()).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    user: HrefSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        updated_at: '2000-01-23T04:56:07.000+00:00',
        roles: ['roles', 'roles'],
        created_at: '2000-01-23T04:56:07.000+00:00',
        project: { href: 'href' },
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        user: { href: 'href' },
      },
    ],
  })

export type Membership = z.infer<typeof MembershipSchema>

export const InvitationListSchema = z
  .object({ invitations: z.array(MembershipSchema).exactOptional() })
  .meta({
    examples: [
      {
        invitations: [
          {
            updated_at: '2000-01-23T04:56:07.000+00:00',
            roles: ['roles', 'roles'],
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: { href: 'href' },
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            user: { href: 'href' },
          },
          {
            updated_at: '2000-01-23T04:56:07.000+00:00',
            roles: ['roles', 'roles'],
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: { href: 'href' },
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            user: { href: 'href' },
          },
        ],
      },
    ],
  })

export type InvitationList = z.infer<typeof InvitationListSchema>

export const LineItemSchema = z
  .object({
    amount: z.float32().exactOptional(),
    currency: z.string().exactOptional(),
    description: z.string().exactOptional(),
    details: z.string().exactOptional(),
    plan: PlanSchema.exactOptional(),
    unit: z.string().exactOptional(),
    unit_price: z.float32().exactOptional(),
  })
  .meta({
    examples: [
      {
        amount: 5.637377,
        unit: 'unit',
        description: 'description',
        currency: 'currency',
        details: 'details',
        unit_price: 2.302136,
        plan: {
          legacy: true,
          line: 'line',
          available_in_metros: [
            { price: { hour: 1.23 }, href: 'href' },
            { price: { hour: 1.23 }, href: 'href' },
          ],
          description: 'description',
          available_in: [
            { price: { hour: 1.23 }, href: 'href' },
            { price: { hour: 1.23 }, href: 'href' },
          ],
          type: null,
          specs: {
            features: { txt: true, uefi: true, raid: true },
            memory: { total: 'total' },
            cpus: [
              { count: 6, type: 'type' },
              { count: 6, type: 'type' },
            ],
            drives: [
              { size: '3.84TB', count: 1, type: 'type', category: null },
              { size: '3.84TB', count: 1, type: 'type', category: null },
            ],
            nics: [
              { count: 2, type: 'type' },
              { count: 2, type: 'type' },
            ],
          },
          deployment_types: [null, null],
          name: 'name',
          categories: ['categories', 'categories'],
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          class: 'm3.large.x86',
          pricing: '{}',
          slug: 'm3.large.x86',
        },
      },
    ],
  })

export type LineItem = z.infer<typeof LineItemSchema>

export const ProjectIdNameSchema = z
  .object({ id: z.uuid().exactOptional(), name: z.string().exactOptional() })
  .meta({ examples: [{ name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }] })

export type ProjectIdName = z.infer<typeof ProjectIdNameSchema>

export const InvoiceSchema = z
  .object({
    amount: z.float32().exactOptional(),
    balance: z.float32().exactOptional(),
    created_on: z.iso.date().exactOptional(),
    credit_amount: z.float32().exactOptional(),
    credits_applied: z.float32().exactOptional(),
    currency: z
      .string()
      .meta({ examples: ['USD'] })
      .exactOptional(),
    due_on: z.iso.date().exactOptional(),
    id: z.uuid().exactOptional(),
    items: z.array(LineItemSchema).exactOptional(),
    number: z.string().exactOptional(),
    project: ProjectIdNameSchema.exactOptional(),
    reference_number: z.string().exactOptional(),
    status: z.string().exactOptional(),
    target_date: z.iso.date().exactOptional(),
  })
  .meta({
    examples: [
      {
        amount: 0.8008282,
        target_date: '2000-01-23',
        credit_amount: 1.4658129,
        project: { name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
        reference_number: 'reference_number',
        due_on: '2000-01-23',
        number: 'number',
        balance: 6.0274563,
        created_on: '2000-01-23',
        credits_applied: 5.962134,
        currency: 'USD',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        items: [
          {
            amount: 5.637377,
            unit: 'unit',
            description: 'description',
            currency: 'currency',
            details: 'details',
            unit_price: 2.302136,
            plan: {
              legacy: true,
              line: 'line',
              available_in_metros: [
                { price: { hour: 1.23 }, href: 'href' },
                { price: { hour: 1.23 }, href: 'href' },
              ],
              description: 'description',
              available_in: [
                { price: { hour: 1.23 }, href: 'href' },
                { price: { hour: 1.23 }, href: 'href' },
              ],
              type: null,
              specs: {
                features: { txt: true, uefi: true, raid: true },
                memory: { total: 'total' },
                cpus: [
                  { count: 6, type: 'type' },
                  { count: 6, type: 'type' },
                ],
                drives: [
                  { size: '3.84TB', count: 1, type: 'type', category: null },
                  { size: '3.84TB', count: 1, type: 'type', category: null },
                ],
                nics: [
                  { count: 2, type: 'type' },
                  { count: 2, type: 'type' },
                ],
              },
              deployment_types: [null, null],
              name: 'name',
              categories: ['categories', 'categories'],
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              class: 'm3.large.x86',
              pricing: '{}',
              slug: 'm3.large.x86',
            },
          },
          {
            amount: 5.637377,
            unit: 'unit',
            description: 'description',
            currency: 'currency',
            details: 'details',
            unit_price: 2.302136,
            plan: {
              legacy: true,
              line: 'line',
              available_in_metros: [
                { price: { hour: 1.23 }, href: 'href' },
                { price: { hour: 1.23 }, href: 'href' },
              ],
              description: 'description',
              available_in: [
                { price: { hour: 1.23 }, href: 'href' },
                { price: { hour: 1.23 }, href: 'href' },
              ],
              type: null,
              specs: {
                features: { txt: true, uefi: true, raid: true },
                memory: { total: 'total' },
                cpus: [
                  { count: 6, type: 'type' },
                  { count: 6, type: 'type' },
                ],
                drives: [
                  { size: '3.84TB', count: 1, type: 'type', category: null },
                  { size: '3.84TB', count: 1, type: 'type', category: null },
                ],
                nics: [
                  { count: 2, type: 'type' },
                  { count: 2, type: 'type' },
                ],
              },
              deployment_types: [null, null],
              name: 'name',
              categories: ['categories', 'categories'],
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              class: 'm3.large.x86',
              pricing: '{}',
              slug: 'm3.large.x86',
            },
          },
        ],
        status: 'status',
      },
    ],
  })

export type Invoice = z.infer<typeof InvoiceSchema>

export const InvoiceListSchema = z
  .object({ invoices: z.array(InvoiceSchema).exactOptional() })
  .meta({
    examples: [
      {
        invoices: [
          {
            amount: 0.8008282,
            target_date: '2000-01-23',
            credit_amount: 1.4658129,
            project: { name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
            reference_number: 'reference_number',
            due_on: '2000-01-23',
            number: 'number',
            balance: 6.0274563,
            created_on: '2000-01-23',
            credits_applied: 5.962134,
            currency: 'USD',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            items: [
              {
                amount: 5.637377,
                unit: 'unit',
                description: 'description',
                currency: 'currency',
                details: 'details',
                unit_price: 2.302136,
                plan: {
                  legacy: true,
                  line: 'line',
                  available_in_metros: [
                    { price: { hour: 1.23 }, href: 'href' },
                    { price: { hour: 1.23 }, href: 'href' },
                  ],
                  description: 'description',
                  available_in: [
                    { price: { hour: 1.23 }, href: 'href' },
                    { price: { hour: 1.23 }, href: 'href' },
                  ],
                  type: null,
                  specs: {
                    features: { txt: true, uefi: true, raid: true },
                    memory: { total: 'total' },
                    cpus: [
                      { count: 6, type: 'type' },
                      { count: 6, type: 'type' },
                    ],
                    drives: [
                      { size: '3.84TB', count: 1, type: 'type', category: null },
                      { size: '3.84TB', count: 1, type: 'type', category: null },
                    ],
                    nics: [
                      { count: 2, type: 'type' },
                      { count: 2, type: 'type' },
                    ],
                  },
                  deployment_types: [null, null],
                  name: 'name',
                  categories: ['categories', 'categories'],
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  class: 'm3.large.x86',
                  pricing: '{}',
                  slug: 'm3.large.x86',
                },
              },
              {
                amount: 5.637377,
                unit: 'unit',
                description: 'description',
                currency: 'currency',
                details: 'details',
                unit_price: 2.302136,
                plan: {
                  legacy: true,
                  line: 'line',
                  available_in_metros: [
                    { price: { hour: 1.23 }, href: 'href' },
                    { price: { hour: 1.23 }, href: 'href' },
                  ],
                  description: 'description',
                  available_in: [
                    { price: { hour: 1.23 }, href: 'href' },
                    { price: { hour: 1.23 }, href: 'href' },
                  ],
                  type: null,
                  specs: {
                    features: { txt: true, uefi: true, raid: true },
                    memory: { total: 'total' },
                    cpus: [
                      { count: 6, type: 'type' },
                      { count: 6, type: 'type' },
                    ],
                    drives: [
                      { size: '3.84TB', count: 1, type: 'type', category: null },
                      { size: '3.84TB', count: 1, type: 'type', category: null },
                    ],
                    nics: [
                      { count: 2, type: 'type' },
                      { count: 2, type: 'type' },
                    ],
                  },
                  deployment_types: [null, null],
                  name: 'name',
                  categories: ['categories', 'categories'],
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  class: 'm3.large.x86',
                  pricing: '{}',
                  slug: 'm3.large.x86',
                },
              },
            ],
            status: 'status',
          },
          {
            amount: 0.8008282,
            target_date: '2000-01-23',
            credit_amount: 1.4658129,
            project: { name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
            reference_number: 'reference_number',
            due_on: '2000-01-23',
            number: 'number',
            balance: 6.0274563,
            created_on: '2000-01-23',
            credits_applied: 5.962134,
            currency: 'USD',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            items: [
              {
                amount: 5.637377,
                unit: 'unit',
                description: 'description',
                currency: 'currency',
                details: 'details',
                unit_price: 2.302136,
                plan: {
                  legacy: true,
                  line: 'line',
                  available_in_metros: [
                    { price: { hour: 1.23 }, href: 'href' },
                    { price: { hour: 1.23 }, href: 'href' },
                  ],
                  description: 'description',
                  available_in: [
                    { price: { hour: 1.23 }, href: 'href' },
                    { price: { hour: 1.23 }, href: 'href' },
                  ],
                  type: null,
                  specs: {
                    features: { txt: true, uefi: true, raid: true },
                    memory: { total: 'total' },
                    cpus: [
                      { count: 6, type: 'type' },
                      { count: 6, type: 'type' },
                    ],
                    drives: [
                      { size: '3.84TB', count: 1, type: 'type', category: null },
                      { size: '3.84TB', count: 1, type: 'type', category: null },
                    ],
                    nics: [
                      { count: 2, type: 'type' },
                      { count: 2, type: 'type' },
                    ],
                  },
                  deployment_types: [null, null],
                  name: 'name',
                  categories: ['categories', 'categories'],
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  class: 'm3.large.x86',
                  pricing: '{}',
                  slug: 'm3.large.x86',
                },
              },
              {
                amount: 5.637377,
                unit: 'unit',
                description: 'description',
                currency: 'currency',
                details: 'details',
                unit_price: 2.302136,
                plan: {
                  legacy: true,
                  line: 'line',
                  available_in_metros: [
                    { price: { hour: 1.23 }, href: 'href' },
                    { price: { hour: 1.23 }, href: 'href' },
                  ],
                  description: 'description',
                  available_in: [
                    { price: { hour: 1.23 }, href: 'href' },
                    { price: { hour: 1.23 }, href: 'href' },
                  ],
                  type: null,
                  specs: {
                    features: { txt: true, uefi: true, raid: true },
                    memory: { total: 'total' },
                    cpus: [
                      { count: 6, type: 'type' },
                      { count: 6, type: 'type' },
                    ],
                    drives: [
                      { size: '3.84TB', count: 1, type: 'type', category: null },
                      { size: '3.84TB', count: 1, type: 'type', category: null },
                    ],
                    nics: [
                      { count: 2, type: 'type' },
                      { count: 2, type: 'type' },
                    ],
                  },
                  deployment_types: [null, null],
                  name: 'name',
                  categories: ['categories', 'categories'],
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  class: 'm3.large.x86',
                  pricing: '{}',
                  slug: 'm3.large.x86',
                },
              },
            ],
            status: 'status',
          },
        ],
      },
    ],
  })

export type InvoiceList = z.infer<typeof InvoiceListSchema>

export const LicenseSchema = z
  .object({
    description: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    license_key: z.string().exactOptional(),
    licensee_product: HrefSchema.exactOptional(),
    project: HrefSchema.exactOptional(),
    size: z.number().exactOptional(),
  })
  .meta({
    examples: [
      {
        licensee_product: { href: 'href' },
        size: 0.8008281904610115,
        description: 'description',
        project: { href: 'href' },
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        license_key: 'license_key',
      },
    ],
  })

export type License = z.infer<typeof LicenseSchema>

export const LicenseCreateInputSchema = z
  .object({
    description: z.string().exactOptional(),
    licensee_product_id: z.string().exactOptional(),
    size: z.number().exactOptional(),
  })
  .meta({
    examples: [
      {
        size: 0.8008281904610115,
        licensee_product_id: 'licensee_product_id',
        description: 'description',
      },
    ],
  })

export type LicenseCreateInput = z.infer<typeof LicenseCreateInputSchema>

export const LicenseListSchema = z
  .object({ licenses: z.array(LicenseSchema).exactOptional() })
  .meta({
    examples: [
      {
        licenses: [
          {
            licensee_product: { href: 'href' },
            size: 0.8008281904610115,
            description: 'description',
            project: { href: 'href' },
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            license_key: 'license_key',
          },
          {
            licensee_product: { href: 'href' },
            size: 0.8008281904610115,
            description: 'description',
            project: { href: 'href' },
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            license_key: 'license_key',
          },
        ],
      },
    ],
  })

export type LicenseList = z.infer<typeof LicenseListSchema>

export const LicenseUpdateInputSchema = z
  .object({ description: z.string().exactOptional(), size: z.number().exactOptional() })
  .meta({ examples: [{ size: 0.8008281904610115, description: 'description' }] })

export type LicenseUpdateInput = z.infer<typeof LicenseUpdateInputSchema>

export const MembershipInputSchema = z
  .object({ role: z.array(z.string()).exactOptional() })
  .meta({ examples: [{ role: ['role', 'role'] }] })

export type MembershipInput = z.infer<typeof MembershipInputSchema>

export const MembershipListSchema = z
  .object({ memberships: z.array(MembershipSchema).exactOptional() })
  .meta({
    examples: [
      {
        memberships: [
          {
            updated_at: '2000-01-23T04:56:07.000+00:00',
            roles: ['roles', 'roles'],
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: { href: 'href' },
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            user: { href: 'href' },
          },
          {
            updated_at: '2000-01-23T04:56:07.000+00:00',
            roles: ['roles', 'roles'],
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: { href: 'href' },
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            user: { href: 'href' },
          },
        ],
      },
    ],
  })

export type MembershipList = z.infer<typeof MembershipListSchema>

export const MetadataNetworkNetworkBondingSchema = z
  .object({
    link_aggregation: z.string().exactOptional(),
    mac: z.string().exactOptional(),
    mode: z.int().exactOptional(),
  })
  .meta({ examples: [{ link_aggregation: 'link_aggregation', mode: 0, mac: 'mac' }] })

export type MetadataNetworkNetworkBonding = z.infer<typeof MetadataNetworkNetworkBondingSchema>

export const MetadataNetworkNetworkSchema = z
  .object({ bonding: MetadataNetworkNetworkBondingSchema.exactOptional() })
  .meta({ examples: [{ bonding: { link_aggregation: 'link_aggregation', mode: 0, mac: 'mac' } }] })

export type MetadataNetworkNetwork = z.infer<typeof MetadataNetworkNetworkSchema>

export const MetadataNetworkSchema = z
  .object({
    addresses: z.array(z.string()).exactOptional(),
    interfaces: z.array(z.object({})).exactOptional(),
    network: MetadataNetworkNetworkSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        addresses: ['addresses', 'addresses'],
        interfaces: ['{}', '{}'],
        network: { bonding: { link_aggregation: 'link_aggregation', mode: 0, mac: 'mac' } },
      },
    ],
  })

export type MetadataNetwork = z.infer<typeof MetadataNetworkSchema>

export const MetadataSchema = z
  .object({
    class: z.string().exactOptional(),
    customdata: z.any().default({}).exactOptional(),
    facility: z.string().meta({ description: 'The facility code of the instance' }).exactOptional(),
    hostname: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    iqn: z.string().exactOptional(),
    metro: z.string().meta({ description: 'The metro code of the instance' }).exactOptional(),
    network: MetadataNetworkSchema.exactOptional(),
    operating_system: z.object({}).exactOptional(),
    plan: z.string().meta({ description: 'The plan slug of the instance' }).exactOptional(),
    private_subnets: z
      .array(z.string())
      .meta({ description: 'An array of the private subnets' })
      .exactOptional(),
    reserved: z.boolean().exactOptional(),
    specs: z
      .object({})
      .meta({ description: 'The specs of the plan version of the instance' })
      .exactOptional(),
    ssh_keys: z.array(z.string()).exactOptional(),
    switch_short_id: z.string().exactOptional(),
    state: DeviceStateSchema.exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    volumes: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      {
        switch_short_id: 'switch_short_id',
        iqn: 'iqn',
        volumes: ['volumes', 'volumes'],
        network: {
          addresses: ['addresses', 'addresses'],
          interfaces: ['{}', '{}'],
          network: { bonding: { link_aggregation: 'link_aggregation', mode: 0, mac: 'mac' } },
        },
        tags: ['tags', 'tags'],
        specs: '{}',
        hostname: 'hostname',
        ssh_keys: ['ssh_keys', 'ssh_keys'],
        reserved: true,
        metro: 'metro',
        private_subnets: ['private_subnets', 'private_subnets'],
        operating_system: '{}',
        customdata: { key: '' },
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        state: null,
        class: 'class',
        facility: 'facility',
        plan: 'plan',
      },
    ],
  })

export type Metadata = z.infer<typeof MetadataSchema>

export const MetalGatewaySchema = z.object({
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  created_by: HrefSchema.exactOptional(),
  href: z.string().exactOptional(),
  id: z.uuid().exactOptional(),
  ip_reservation: IPReservationSchema.exactOptional(),
  project: ProjectSchema.exactOptional(),
  state: MetalGatewayStateSchema.exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  virtual_network: VirtualNetworkSchema.exactOptional(),
})

export type MetalGateway = z.infer<typeof MetalGatewaySchema>

export const MetalGatewayCreateInputSchema = z.object({
  ip_reservation_id: z
    .uuid()
    .meta({
      description:
        'The UUID of an IP reservation that belongs to the same project as where the metal gateway will be created in. This field is required unless the private IPv4 subnet size is specified.',
    })
    .exactOptional(),
  private_ipv4_subnet_size: z
    .int()
    .meta({
      description:
        'The subnet size (8, 16, 32, 64, or 128) of the private IPv4 reservation that will be created for the metal gateway. This field is required unless a project IP reservation was specified.\n          Please keep in mind that the number of private metal gateway ranges are limited per project. If you would like to increase the limit per project, please contact support for assistance.',
    })
    .exactOptional(),
  virtual_network_id: z
    .uuid()
    .meta({
      description:
        'The UUID of a metro virtual network that belongs to the same project as where the metal gateway will be created in.',
    }),
})

export type MetalGatewayCreateInput = z.infer<typeof MetalGatewayCreateInputSchema>

export const MetalGatewayElasticIpCreateInputSchema = z
  .object({
    address: z
      .string()
      .meta({
        description:
          "An IP address (or IP Address range) contained within one of the project's IP Reservations",
        examples: ['147.75.234.8/31'],
      }),
    next_hop: z
      .ipv4()
      .meta({
        description: "An IP address contained within the Metal Gateways' IP Reservation range.",
        examples: ['192.168.12.13'],
      }),
    customdata: z
      .any()
      .meta({ description: 'Optional User-defined JSON object value.' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'Optional list of User-defined tags. Can be used by users to provide additional details or context regarding the purpose or usage of this resource.',
        examples: [['NY', 'prod', 'public']],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        address: '147.75.234.8/31',
        next_hop: '192.168.12.13',
        customdata: { key: '' },
        tags: ['NY', 'prod', 'public'],
      },
    ],
  })

export type MetalGatewayElasticIpCreateInput = z.infer<
  typeof MetalGatewayElasticIpCreateInputSchema
>

export const MetalGatewayListMetalGatewaysInnerSchema = z.union([
  MetalGatewaySchema,
  VrfMetalGatewaySchema,
])

export type MetalGatewayListMetalGatewaysInner = z.infer<
  typeof MetalGatewayListMetalGatewaysInnerSchema
>

export const MetalGatewayListSchema = z
  .object({
    metal_gateways: z.array(MetalGatewayListMetalGatewaysInnerSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        metal_gateways: [null, null],
        meta: {
          next: { href: 'href' },
          total: 0,
          last: { href: 'href' },
          previous: { href: 'href' },
          last_page: 1,
          self: { href: 'href' },
          first: { href: 'href' },
          current_page: 6,
        },
      },
    ],
  })

export type MetalGatewayList = z.infer<typeof MetalGatewayListSchema>

export const MetroListSchema = z.object({ metros: z.array(MetroSchema).exactOptional() }).meta({
  examples: [
    {
      metros: [
        {
          country: 'country',
          code: 'code',
          name: 'name',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
        {
          country: 'country',
          code: 'code',
          name: 'name',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
      ],
    },
  ],
})

export type MetroList = z.infer<typeof MetroListSchema>

export const NewPasswordSchema = z
  .object({ new_password: z.string().exactOptional() })
  .meta({ examples: [{ new_password: 'new_password' }] })

export type NewPassword = z.infer<typeof NewPasswordSchema>

export const OperatingSystemListSchema = z
  .object({ operating_systems: z.array(OperatingSystemSchema).exactOptional() })
  .meta({
    examples: [
      {
        operating_systems: [
          {
            default_operating_system: true,
            distro: 'distro',
            preinstallable: true,
            licensed: true,
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            provisionable_on: ['provisionable_on', 'provisionable_on'],
            version: 'version',
            pricing: '{}',
            slug: 'slug',
            distro_label: 'distro_label',
          },
          {
            default_operating_system: true,
            distro: 'distro',
            preinstallable: true,
            licensed: true,
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            provisionable_on: ['provisionable_on', 'provisionable_on'],
            version: 'version',
            pricing: '{}',
            slug: 'slug',
            distro_label: 'distro_label',
          },
        ],
      },
    ],
  })

export type OperatingSystemList = z.infer<typeof OperatingSystemListSchema>

export const OrganizationInputSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    billing_address: AddressSchema.exactOptional(),
    customdata: z.object({}).exactOptional(),
    description: z.string().exactOptional(),
    enforce_2fa_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
      })
      .exactOptional(),
    logo: z
      .string()
      .meta({ description: 'The logo for the organization; must be base64-encoded image data' })
      .exactOptional(),
    name: z.string().exactOptional(),
    twitter: z.string().exactOptional(),
    website: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        twitter: 'twitter',
        website: 'website',
        address: {
          country: 'country',
          address: 'address',
          address2: 'address2',
          city: 'city',
          coordinates: { latitude: 'latitude', longitude: 'longitude' },
          state: 'state',
          zip_code: 'zip_code',
        },
        name: 'name',
        description: 'description',
        logo: 'logo',
        billing_address: {
          country: 'country',
          address: 'address',
          address2: 'address2',
          city: 'city',
          coordinates: { latitude: 'latitude', longitude: 'longitude' },
          state: 'state',
          zip_code: 'zip_code',
        },
        customdata: '{}',
        enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
      },
    ],
  })

export type OrganizationInput = z.infer<typeof OrganizationInputSchema>

export const OrganizationListSchema = z
  .object({
    meta: MetaSchema.exactOptional(),
    organizations: z.array(OrganizationSchema).exactOptional(),
  })
  .meta({
    examples: [
      {
        meta: {
          next: { href: 'href' },
          total: 0,
          last: { href: 'href' },
          previous: { href: 'href' },
          last_page: 1,
          self: { href: 'href' },
          first: { href: 'href' },
          current_page: 6,
        },
        organizations: [
          {
            website: 'website',
            address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            projects: [{ href: 'href' }, { href: 'href' }],
            credit_amount: 1.4658129,
            created_at: '2000-01-23T04:56:07.000+00:00',
            description: 'description',
            billing_address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            memberships: [{ href: 'href' }, { href: 'href' }],
            enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
            twitter: 'twitter',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            terms: 5,
            members: [{ href: 'href' }, { href: 'href' }],
            name: 'name',
            logo: 'logo',
            customdata: '{}',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          {
            website: 'website',
            address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            projects: [{ href: 'href' }, { href: 'href' }],
            credit_amount: 1.4658129,
            created_at: '2000-01-23T04:56:07.000+00:00',
            description: 'description',
            billing_address: {
              country: 'country',
              address: 'address',
              address2: 'address2',
              city: 'city',
              coordinates: { latitude: 'latitude', longitude: 'longitude' },
              state: 'state',
              zip_code: 'zip_code',
            },
            memberships: [{ href: 'href' }, { href: 'href' }],
            enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
            twitter: 'twitter',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            terms: 5,
            members: [{ href: 'href' }, { href: 'href' }],
            name: 'name',
            logo: 'logo',
            customdata: '{}',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
        ],
      },
    ],
  })

export type OrganizationList = z.infer<typeof OrganizationListSchema>

export const PaymentMethodBillingAddressSchema = z
  .object({
    country_code_alpha2: z.string().exactOptional(),
    postal_code: z.string().exactOptional(),
    street_address: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        street_address: 'street_address',
        country_code_alpha2: 'country_code_alpha2',
        postal_code: 'postal_code',
      },
    ],
  })

export type PaymentMethodBillingAddress = z.infer<typeof PaymentMethodBillingAddressSchema>

export const PaymentMethodSchema = z
  .object({
    billing_address: PaymentMethodBillingAddressSchema.exactOptional(),
    card_type: z.string().exactOptional(),
    cardholder_name: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by_user: HrefSchema.exactOptional(),
    default: z.boolean().exactOptional(),
    email: z.string().exactOptional(),
    expiration_month: z.string().exactOptional(),
    expiration_year: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    organization: HrefSchema.exactOptional(),
    projects: z.array(HrefSchema).exactOptional(),
    type: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    examples: [
      {
        projects: [{ href: 'href' }, { href: 'href' }],
        created_at: '2000-01-23T04:56:07.000+00:00',
        billing_address: {
          street_address: 'street_address',
          country_code_alpha2: 'country_code_alpha2',
          postal_code: 'postal_code',
        },
        card_type: 'card_type',
        cardholder_name: 'cardholder_name',
        type: 'type',
        created_by_user: { href: 'href' },
        expiration_year: 'expiration_year',
        default: true,
        updated_at: '2000-01-23T04:56:07.000+00:00',
        organization: { href: 'href' },
        expiration_month: 'expiration_month',
        name: 'name',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        email: 'email',
      },
    ],
  })

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const PaymentMethodCreateInputSchema = z
  .object({ default: z.boolean().exactOptional(), name: z.string(), nonce: z.string() })
  .meta({ examples: [{ default: true, name: 'name', nonce: 'nonce' }] })

export type PaymentMethodCreateInput = z.infer<typeof PaymentMethodCreateInputSchema>

export const PaymentMethodListSchema = z
  .object({ payment_methods: z.array(PaymentMethodSchema).exactOptional() })
  .meta({
    examples: [
      {
        payment_methods: [
          {
            projects: [{ href: 'href' }, { href: 'href' }],
            created_at: '2000-01-23T04:56:07.000+00:00',
            billing_address: {
              street_address: 'street_address',
              country_code_alpha2: 'country_code_alpha2',
              postal_code: 'postal_code',
            },
            card_type: 'card_type',
            cardholder_name: 'cardholder_name',
            type: 'type',
            created_by_user: { href: 'href' },
            expiration_year: 'expiration_year',
            default: true,
            updated_at: '2000-01-23T04:56:07.000+00:00',
            organization: { href: 'href' },
            expiration_month: 'expiration_month',
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            email: 'email',
          },
          {
            projects: [{ href: 'href' }, { href: 'href' }],
            created_at: '2000-01-23T04:56:07.000+00:00',
            billing_address: {
              street_address: 'street_address',
              country_code_alpha2: 'country_code_alpha2',
              postal_code: 'postal_code',
            },
            card_type: 'card_type',
            cardholder_name: 'cardholder_name',
            type: 'type',
            created_by_user: { href: 'href' },
            expiration_year: 'expiration_year',
            default: true,
            updated_at: '2000-01-23T04:56:07.000+00:00',
            organization: { href: 'href' },
            expiration_month: 'expiration_month',
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            email: 'email',
          },
        ],
      },
    ],
  })

export type PaymentMethodList = z.infer<typeof PaymentMethodListSchema>

export const PaymentMethodUpdateInputSchema = z
  .object({
    billing_address: z.object({}).exactOptional(),
    cardholder_name: z.string().exactOptional(),
    default: z.boolean().exactOptional(),
    expiration_month: z.string().exactOptional(),
    expiration_year: z.int().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        expiration_year: 0,
        default: true,
        expiration_month: 'expiration_month',
        name: 'name',
        billing_address: '{}',
        cardholder_name: 'cardholder_name',
      },
    ],
  })

export type PaymentMethodUpdateInput = z.infer<typeof PaymentMethodUpdateInputSchema>

export const PlanListSchema = z.object({ plans: z.array(PlanSchema).exactOptional() }).meta({
  examples: [
    {
      plans: [
        {
          legacy: true,
          line: 'line',
          available_in_metros: [
            { price: { hour: 1.23 }, href: 'href' },
            { price: { hour: 1.23 }, href: 'href' },
          ],
          description: 'description',
          available_in: [
            { price: { hour: 1.23 }, href: 'href' },
            { price: { hour: 1.23 }, href: 'href' },
          ],
          type: null,
          specs: {
            features: { txt: true, uefi: true, raid: true },
            memory: { total: 'total' },
            cpus: [
              { count: 6, type: 'type' },
              { count: 6, type: 'type' },
            ],
            drives: [
              { size: '3.84TB', count: 1, type: 'type', category: null },
              { size: '3.84TB', count: 1, type: 'type', category: null },
            ],
            nics: [
              { count: 2, type: 'type' },
              { count: 2, type: 'type' },
            ],
          },
          deployment_types: [null, null],
          name: 'name',
          categories: ['categories', 'categories'],
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          class: 'm3.large.x86',
          pricing: '{}',
          slug: 'm3.large.x86',
        },
        {
          legacy: true,
          line: 'line',
          available_in_metros: [
            { price: { hour: 1.23 }, href: 'href' },
            { price: { hour: 1.23 }, href: 'href' },
          ],
          description: 'description',
          available_in: [
            { price: { hour: 1.23 }, href: 'href' },
            { price: { hour: 1.23 }, href: 'href' },
          ],
          type: null,
          specs: {
            features: { txt: true, uefi: true, raid: true },
            memory: { total: 'total' },
            cpus: [
              { count: 6, type: 'type' },
              { count: 6, type: 'type' },
            ],
            drives: [
              { size: '3.84TB', count: 1, type: 'type', category: null },
              { size: '3.84TB', count: 1, type: 'type', category: null },
            ],
            nics: [
              { count: 2, type: 'type' },
              { count: 2, type: 'type' },
            ],
          },
          deployment_types: [null, null],
          name: 'name',
          categories: ['categories', 'categories'],
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          class: 'm3.large.x86',
          pricing: '{}',
          slug: 'm3.large.x86',
        },
      ],
    },
  ],
})

export type PlanList = z.infer<typeof PlanListSchema>

export const PortAssignInputSchema = z
  .object({
    vnid: z
      .string()
      .meta({
        description:
          'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
        examples: ['1001'],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ vnid: '1001' }] })

export type PortAssignInput = z.infer<typeof PortAssignInputSchema>

export const PortConvertLayer3InputRequestIpsInnerSchema = z
  .object({ address_family: z.int().exactOptional(), public: z.boolean().exactOptional() })
  .meta({ examples: [{ address_family: 0, public: true }] })

export type PortConvertLayer3InputRequestIpsInner = z.infer<
  typeof PortConvertLayer3InputRequestIpsInnerSchema
>

export const PortConvertLayer3InputSchema = z
  .object({ request_ips: z.array(PortConvertLayer3InputRequestIpsInnerSchema).exactOptional() })
  .meta({
    examples: [
      {
        request_ips: [
          { address_family: 0, public: true },
          { address_family: 0, public: true },
        ],
      },
    ],
  })

export type PortConvertLayer3Input = z.infer<typeof PortConvertLayer3InputSchema>

export const PortVlanAssignmentStateSchema = z.enum(['assigned', 'unassigning'])

export type PortVlanAssignmentState = z.infer<typeof PortVlanAssignmentStateSchema>

export const PortVlanAssignmentSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.uuid().exactOptional(),
    native: z.boolean().exactOptional(),
    port: HrefSchema.exactOptional(),
    state: PortVlanAssignmentStateSchema.exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    virtual_network: HrefSchema.exactOptional(),
    vlan: z.int().exactOptional(),
  })
  .meta({
    examples: [
      {
        virtual_network: { href: 'href' },
        updated_at: '2000-01-23T04:56:07.000+00:00',
        vlan: 0,
        native: true,
        port: { href: 'href' },
        created_at: '2000-01-23T04:56:07.000+00:00',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        state: null,
      },
    ],
  })

export type PortVlanAssignment = z.infer<typeof PortVlanAssignmentSchema>

export const PortVlanAssignmentBatchStateSchema = z.enum([
  'queued',
  'in_progress',
  'completed',
  'failed',
])

export type PortVlanAssignmentBatchState = z.infer<typeof PortVlanAssignmentBatchStateSchema>

export const PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema = z.enum([
  'assigned',
  'unassigned',
])

export type PortVlanAssignmentBatchVlanAssignmentsInnerState = z.infer<
  typeof PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema
>

export const PortVlanAssignmentBatchVlanAssignmentsInnerSchema = z
  .object({
    id: z.uuid().exactOptional(),
    native: z.boolean().exactOptional(),
    state: PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema.exactOptional(),
    vlan: z.int().exactOptional(),
  })
  .meta({
    examples: [{ vlan: 6, native: true, id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91', state: null }],
  })

export type PortVlanAssignmentBatchVlanAssignmentsInner = z.infer<
  typeof PortVlanAssignmentBatchVlanAssignmentsInnerSchema
>

export const PortVlanAssignmentBatchSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    error_messages: z.array(z.string()).exactOptional(),
    id: z.uuid().exactOptional(),
    port: PortSchema.exactOptional(),
    quantity: z.int().exactOptional(),
    state: PortVlanAssignmentBatchStateSchema.exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    vlan_assignments: z.array(PortVlanAssignmentBatchVlanAssignmentsInnerSchema).exactOptional(),
    project: HrefSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        quantity: 0,
        updated_at: '2000-01-23T04:56:07.000+00:00',
        port: {
          native_virtual_network: {
            vxlan: 4,
            instances: [{ href: 'href' }, { href: 'href' }],
            description: 'description',
            created_at: '2000-01-23T04:56:07.000+00:00',
            assigned_to_virtual_circuit: true,
            tags: ['tags', 'tags'],
            metal_gateways: [
              {
                gateway_address: '10.1.2.1/27',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                vlan: 1001,
                created_at: '2000-01-23T04:56:07.000+00:00',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
              },
              {
                gateway_address: '10.1.2.1/27',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                vlan: 1001,
                created_at: '2000-01-23T04:56:07.000+00:00',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
              },
            ],
            metro_code: 'metro_code',
            metro: { href: 'href' },
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            facility: { href: 'href' },
            assigned_to: { href: 'href' },
          },
          disbond_operation_supported: true,
          data: { bonded: true, mac: 'mac' },
          name: 'bond0',
          virtual_networks: [{ href: 'href' }, { href: 'href' }],
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          type: null,
          network_type: null,
          bond: { name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
        },
        created_at: '2000-01-23T04:56:07.000+00:00',
        project: { href: 'href' },
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        state: null,
        error_messages: ['error_messages', 'error_messages'],
        vlan_assignments: [
          { vlan: 6, native: true, id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91', state: null },
          { vlan: 6, native: true, id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91', state: null },
        ],
      },
    ],
  })

export type PortVlanAssignmentBatch = z.infer<typeof PortVlanAssignmentBatchSchema>

export const PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema = z
  .object({
    native: z.boolean().exactOptional(),
    state: PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema.exactOptional(),
    vlan: z.string().exactOptional(),
  })
  .meta({ examples: [{ vlan: 'vlan', native: true, state: null }] })

export type PortVlanAssignmentBatchCreateInputVlanAssignmentsInner = z.infer<
  typeof PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema
>

export const PortVlanAssignmentBatchCreateInputSchema = z
  .object({
    vlan_assignments: z
      .array(PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema)
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        vlan_assignments: [
          { vlan: 'vlan', native: true, state: null },
          { vlan: 'vlan', native: true, state: null },
        ],
      },
    ],
  })

export type PortVlanAssignmentBatchCreateInput = z.infer<
  typeof PortVlanAssignmentBatchCreateInputSchema
>

export const PortVlanAssignmentBatchListSchema = z
  .object({ batches: z.array(PortVlanAssignmentBatchSchema).exactOptional() })
  .meta({
    examples: [
      {
        batches: [
          {
            quantity: 0,
            updated_at: '2000-01-23T04:56:07.000+00:00',
            port: {
              native_virtual_network: {
                vxlan: 4,
                instances: [{ href: 'href' }, { href: 'href' }],
                description: 'description',
                created_at: '2000-01-23T04:56:07.000+00:00',
                assigned_to_virtual_circuit: true,
                tags: ['tags', 'tags'],
                metal_gateways: [
                  {
                    gateway_address: '10.1.2.1/27',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    vlan: 1001,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    state: null,
                  },
                  {
                    gateway_address: '10.1.2.1/27',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    vlan: 1001,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    state: null,
                  },
                ],
                metro_code: 'metro_code',
                metro: { href: 'href' },
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                facility: { href: 'href' },
                assigned_to: { href: 'href' },
              },
              disbond_operation_supported: true,
              data: { bonded: true, mac: 'mac' },
              name: 'bond0',
              virtual_networks: [{ href: 'href' }, { href: 'href' }],
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              type: null,
              network_type: null,
              bond: { name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
            },
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: { href: 'href' },
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: null,
            error_messages: ['error_messages', 'error_messages'],
            vlan_assignments: [
              { vlan: 6, native: true, id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91', state: null },
              { vlan: 6, native: true, id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91', state: null },
            ],
          },
          {
            quantity: 0,
            updated_at: '2000-01-23T04:56:07.000+00:00',
            port: {
              native_virtual_network: {
                vxlan: 4,
                instances: [{ href: 'href' }, { href: 'href' }],
                description: 'description',
                created_at: '2000-01-23T04:56:07.000+00:00',
                assigned_to_virtual_circuit: true,
                tags: ['tags', 'tags'],
                metal_gateways: [
                  {
                    gateway_address: '10.1.2.1/27',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    vlan: 1001,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    state: null,
                  },
                  {
                    gateway_address: '10.1.2.1/27',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    vlan: 1001,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    state: null,
                  },
                ],
                metro_code: 'metro_code',
                metro: { href: 'href' },
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                facility: { href: 'href' },
                assigned_to: { href: 'href' },
              },
              disbond_operation_supported: true,
              data: { bonded: true, mac: 'mac' },
              name: 'bond0',
              virtual_networks: [{ href: 'href' }, { href: 'href' }],
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              type: null,
              network_type: null,
              bond: { name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
            },
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: { href: 'href' },
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: null,
            error_messages: ['error_messages', 'error_messages'],
            vlan_assignments: [
              { vlan: 6, native: true, id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91', state: null },
              { vlan: 6, native: true, id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91', state: null },
            ],
          },
        ],
      },
    ],
  })

export type PortVlanAssignmentBatchList = z.infer<typeof PortVlanAssignmentBatchListSchema>

export const PortVlanAssignmentListSchema = z
  .object({ vlan_assignments: z.array(PortVlanAssignmentSchema).exactOptional() })
  .meta({
    examples: [
      {
        vlan_assignments: [
          {
            virtual_network: { href: 'href' },
            updated_at: '2000-01-23T04:56:07.000+00:00',
            vlan: 0,
            native: true,
            port: { href: 'href' },
            created_at: '2000-01-23T04:56:07.000+00:00',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: null,
          },
          {
            virtual_network: { href: 'href' },
            updated_at: '2000-01-23T04:56:07.000+00:00',
            vlan: 0,
            native: true,
            port: { href: 'href' },
            created_at: '2000-01-23T04:56:07.000+00:00',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: null,
          },
        ],
      },
    ],
  })

export type PortVlanAssignmentList = z.infer<typeof PortVlanAssignmentListSchema>

export const ProjectCreateFromRootInputTypeSchema = z
  .enum(['default', 'vmce'])
  .meta({
    description:
      "The type of the project. If no type is specified the project type will automatically be `default` Projects of type 'vmce' are part of an in development feature and not available to all customers.",
  })

export type ProjectCreateFromRootInputType = z.infer<typeof ProjectCreateFromRootInputTypeSchema>

export const ProjectCreateFromRootInputSchema = z
  .object({
    customdata: z.object({}).exactOptional(),
    name: z
      .string()
      .min(1)
      .max(80)
      .meta({
        description:
          'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
      }),
    organization_id: z.uuid().exactOptional(),
    payment_method_id: z.uuid().exactOptional(),
    type: ProjectCreateFromRootInputTypeSchema.exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      {
        payment_method_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        name: 'name',
        customdata: '{}',
        type: null,
        tags: ['tags', 'tags'],
      },
    ],
  })

export type ProjectCreateFromRootInput = z.infer<typeof ProjectCreateFromRootInputSchema>

export const ProjectCreateInputSchema = z
  .object({
    customdata: z.object({}).exactOptional(),
    name: z
      .string()
      .min(1)
      .max(80)
      .meta({
        description:
          'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
      }),
    payment_method_id: z.uuid().exactOptional(),
    type: ProjectCreateFromRootInputTypeSchema.exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      {
        payment_method_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        name: 'name',
        customdata: '{}',
        type: null,
        tags: ['tags', 'tags'],
      },
    ],
  })

export type ProjectCreateInput = z.infer<typeof ProjectCreateInputSchema>

export const ProjectListSchema = z
  .object({ meta: MetaSchema.exactOptional(), projects: z.array(ProjectSchema).exactOptional() })
  .meta({
    examples: [
      {
        projects: [
          {
            devices: [{ href: 'href' }, { href: 'href' }],
            volumes: [{ href: 'href' }, { href: 'href' }],
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            memberships: [{ href: 'href' }, { href: 'href' }],
            bgp_config: { href: 'href' },
            tags: ['tags', 'tags'],
            max_devices: '{}',
            ssh_keys: [{ href: 'href' }, { href: 'href' }],
            updated_at: '2000-01-23T04:56:07.000+00:00',
            invitations: [{ href: 'href' }, { href: 'href' }],
            members: [{ href: 'href' }, { href: 'href' }],
            organization: {
              website: 'website',
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              projects: [{ href: 'href' }, { href: 'href' }],
              credit_amount: 1.4658129,
              created_at: '2000-01-23T04:56:07.000+00:00',
              description: 'description',
              billing_address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              memberships: [{ href: 'href' }, { href: 'href' }],
              enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
              twitter: 'twitter',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              terms: 5,
              members: [{ href: 'href' }, { href: 'href' }],
              name: 'name',
              logo: 'logo',
              customdata: '{}',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            name: 'name',
            network_status: '{}',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payment_method: { href: 'href' },
          },
          {
            devices: [{ href: 'href' }, { href: 'href' }],
            volumes: [{ href: 'href' }, { href: 'href' }],
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            memberships: [{ href: 'href' }, { href: 'href' }],
            bgp_config: { href: 'href' },
            tags: ['tags', 'tags'],
            max_devices: '{}',
            ssh_keys: [{ href: 'href' }, { href: 'href' }],
            updated_at: '2000-01-23T04:56:07.000+00:00',
            invitations: [{ href: 'href' }, { href: 'href' }],
            members: [{ href: 'href' }, { href: 'href' }],
            organization: {
              website: 'website',
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              projects: [{ href: 'href' }, { href: 'href' }],
              credit_amount: 1.4658129,
              created_at: '2000-01-23T04:56:07.000+00:00',
              description: 'description',
              billing_address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              memberships: [{ href: 'href' }, { href: 'href' }],
              enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
              twitter: 'twitter',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              terms: 5,
              members: [{ href: 'href' }, { href: 'href' }],
              name: 'name',
              logo: 'logo',
              customdata: '{}',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            name: 'name',
            network_status: '{}',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payment_method: { href: 'href' },
          },
        ],
        meta: {
          next: { href: 'href' },
          total: 0,
          last: { href: 'href' },
          previous: { href: 'href' },
          last_page: 1,
          self: { href: 'href' },
          first: { href: 'href' },
          current_page: 6,
        },
      },
    ],
  })

export type ProjectList = z.infer<typeof ProjectListSchema>

export const ProjectUpdateInputSchema = z
  .object({
    backend_transfer_enabled: z.boolean().exactOptional(),
    customdata: z.object({}).exactOptional(),
    name: z
      .string()
      .min(1)
      .max(80)
      .meta({
        description:
          'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
      })
      .exactOptional(),
    payment_method_id: z.uuid().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      {
        payment_method_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        name: 'name',
        backend_transfer_enabled: true,
        customdata: '{}',
        tags: ['tags', 'tags'],
      },
    ],
  })

export type ProjectUpdateInput = z.infer<typeof ProjectUpdateInputSchema>

export const ProjectUsageSchema = z
  .object({
    facility: z.string().exactOptional(),
    name: z.string().exactOptional(),
    plan: z.string().exactOptional(),
    plan_version: z.string().exactOptional(),
    price: z.string().exactOptional(),
    quantity: z.string().exactOptional(),
    total: z.string().exactOptional(),
    type: z.string().exactOptional(),
    unit: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        total: 'total',
        unit: 'unit',
        quantity: 'quantity',
        plan_version: 'plan_version',
        price: 'price',
        name: 'name',
        type: 'type',
        facility: 'facility',
        plan: 'plan',
      },
    ],
  })

export type ProjectUsage = z.infer<typeof ProjectUsageSchema>

export const ProjectUsageListSchema = z
  .object({ usages: z.array(ProjectUsageSchema).exactOptional() })
  .meta({
    examples: [
      {
        usages: [
          {
            total: 'total',
            unit: 'unit',
            quantity: 'quantity',
            plan_version: 'plan_version',
            price: 'price',
            name: 'name',
            type: 'type',
            facility: 'facility',
            plan: 'plan',
          },
          {
            total: 'total',
            unit: 'unit',
            quantity: 'quantity',
            plan_version: 'plan_version',
            price: 'price',
            name: 'name',
            type: 'type',
            facility: 'facility',
            plan: 'plan',
          },
        ],
      },
    ],
  })

export type ProjectUsageList = z.infer<typeof ProjectUsageListSchema>

export const RecoveryCodeListSchema = z
  .object({ recovery_codes: z.array(z.string()).exactOptional() })
  .meta({ examples: [{ recovery_codes: ['recovery_codes', 'recovery_codes'] }] })

export type RecoveryCodeList = z.infer<typeof RecoveryCodeListSchema>

export const SSHKeySchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    entity: HrefSchema.exactOptional(),
    fingerprint: z.string().exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    key: z.string().exactOptional(),
    label: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      {
        updated_at: '2000-01-23T04:56:07.000+00:00',
        fingerprint: 'fingerprint',
        created_at: '2000-01-23T04:56:07.000+00:00',
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        label: 'label',
        entity: { href: 'href' },
        key: 'key',
        tags: ['tags', 'tags'],
      },
    ],
  })

export type SSHKey = z.infer<typeof SSHKeySchema>

export const SSHKeyCreateInputSchema = z
  .object({
    instances_ids: z
      .array(z.uuid())
      .meta({
        description:
          'List of instance UUIDs to associate SSH key with, when empty array is sent all instances belonging\n      to entity will be included',
      })
      .exactOptional(),
    key: z.string().exactOptional(),
    label: z.string().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      {
        label: 'label',
        instances_ids: [
          '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        ],
        key: 'key',
        tags: ['tags', 'tags'],
      },
    ],
  })

export type SSHKeyCreateInput = z.infer<typeof SSHKeyCreateInputSchema>

export const SSHKeyListSchema = z.object({ ssh_keys: z.array(SSHKeySchema).exactOptional() }).meta({
  examples: [
    {
      ssh_keys: [
        {
          updated_at: '2000-01-23T04:56:07.000+00:00',
          fingerprint: 'fingerprint',
          created_at: '2000-01-23T04:56:07.000+00:00',
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          label: 'label',
          entity: { href: 'href' },
          key: 'key',
          tags: ['tags', 'tags'],
        },
        {
          updated_at: '2000-01-23T04:56:07.000+00:00',
          fingerprint: 'fingerprint',
          created_at: '2000-01-23T04:56:07.000+00:00',
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          label: 'label',
          entity: { href: 'href' },
          key: 'key',
          tags: ['tags', 'tags'],
        },
      ],
    },
  ],
})

export type SSHKeyList = z.infer<typeof SSHKeyListSchema>

export const SelfServiceReservationItemResponseSchema = z
  .object({
    amount: z.float32().exactOptional(),
    id: z.string().exactOptional(),
    metro_code: z.string().exactOptional(),
    metro_id: z.uuid().exactOptional(),
    metro_name: z.string().exactOptional(),
    plan_id: z.uuid().exactOptional(),
    plan_name: z.string().exactOptional(),
    plan_slug: z.string().exactOptional(),
    plan_categories: z.array(z.string()).exactOptional(),
    quantity: z.int().exactOptional(),
    term: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        plan_slug: 'plan_slug',
        amount: 0.8008282,
        metro_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        quantity: 6,
        metro_code: 'metro_code',
        metro_name: 'metro_name',
        term: 'term',
        id: 'id',
        plan_categories: ['plan_categories', 'plan_categories'],
        plan_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        plan_name: 'plan_name',
      },
    ],
  })

export type SelfServiceReservationItemResponse = z.infer<
  typeof SelfServiceReservationItemResponseSchema
>

export const SelfServiceReservationResponseSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    item: z.array(SelfServiceReservationItemResponseSchema).exactOptional(),
    notes: z.string().exactOptional(),
    organization: z.string().exactOptional(),
    organization_id: z.uuid().exactOptional(),
    period: CreateSelfServiceReservationRequestPeriodSchema.exactOptional(),
    project: z.string().exactOptional(),
    project_id: z.uuid().exactOptional(),
    start_date: z.iso.datetime({ offset: true }).exactOptional(),
    status: z.string().exactOptional(),
    total_cost: z.int().exactOptional(),
  })
  .meta({
    examples: [
      {
        item: [
          {
            plan_slug: 'plan_slug',
            amount: 0.8008282,
            metro_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            quantity: 6,
            metro_code: 'metro_code',
            metro_name: 'metro_name',
            term: 'term',
            id: 'id',
            plan_categories: ['plan_categories', 'plan_categories'],
            plan_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            plan_name: 'plan_name',
          },
          {
            plan_slug: 'plan_slug',
            amount: 0.8008282,
            metro_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            quantity: 6,
            metro_code: 'metro_code',
            metro_name: 'metro_name',
            term: 'term',
            id: 'id',
            plan_categories: ['plan_categories', 'plan_categories'],
            plan_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            plan_name: 'plan_name',
          },
        ],
        period: { unit: null, count: null },
        notes: 'notes',
        total_cost: 1,
        project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        organization: 'organization',
        organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        created_at: '2000-01-23T04:56:07.000+00:00',
        project: 'project',
        start_date: '2000-01-23T04:56:07.000+00:00',
        status: 'status',
      },
    ],
  })

export type SelfServiceReservationResponse = z.infer<typeof SelfServiceReservationResponseSchema>

export const SelfServiceReservationListSchema = z
  .object({ reservations: z.array(SelfServiceReservationResponseSchema).exactOptional() })
  .meta({
    examples: [
      {
        reservations: [
          {
            item: [
              {
                plan_slug: 'plan_slug',
                amount: 0.8008282,
                metro_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                quantity: 6,
                metro_code: 'metro_code',
                metro_name: 'metro_name',
                term: 'term',
                id: 'id',
                plan_categories: ['plan_categories', 'plan_categories'],
                plan_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                plan_name: 'plan_name',
              },
              {
                plan_slug: 'plan_slug',
                amount: 0.8008282,
                metro_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                quantity: 6,
                metro_code: 'metro_code',
                metro_name: 'metro_name',
                term: 'term',
                id: 'id',
                plan_categories: ['plan_categories', 'plan_categories'],
                plan_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                plan_name: 'plan_name',
              },
            ],
            period: { unit: null, count: null },
            notes: 'notes',
            total_cost: 1,
            project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            organization: 'organization',
            organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: 'project',
            start_date: '2000-01-23T04:56:07.000+00:00',
            status: 'status',
          },
          {
            item: [
              {
                plan_slug: 'plan_slug',
                amount: 0.8008282,
                metro_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                quantity: 6,
                metro_code: 'metro_code',
                metro_name: 'metro_name',
                term: 'term',
                id: 'id',
                plan_categories: ['plan_categories', 'plan_categories'],
                plan_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                plan_name: 'plan_name',
              },
              {
                plan_slug: 'plan_slug',
                amount: 0.8008282,
                metro_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                quantity: 6,
                metro_code: 'metro_code',
                metro_name: 'metro_name',
                term: 'term',
                id: 'id',
                plan_categories: ['plan_categories', 'plan_categories'],
                plan_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                plan_name: 'plan_name',
              },
            ],
            period: { unit: null, count: null },
            notes: 'notes',
            total_cost: 1,
            project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            organization: 'organization',
            organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: 'project',
            start_date: '2000-01-23T04:56:07.000+00:00',
            status: 'status',
          },
        ],
      },
    ],
  })

export type SelfServiceReservationList = z.infer<typeof SelfServiceReservationListSchema>

export const SpotPricesPerBaremetalSchema = z
  .object({ price: z.float32().exactOptional() })
  .meta({ examples: [{ price: 0.8008282 }] })

export type SpotPricesPerBaremetal = z.infer<typeof SpotPricesPerBaremetalSchema>

export const SpotPricesPerFacilitySchema = z
  .object({
    baremetal_0: SpotPricesPerBaremetalSchema.exactOptional(),
    baremetal_1: SpotPricesPerBaremetalSchema.exactOptional(),
    baremetal_2: SpotPricesPerBaremetalSchema.exactOptional(),
    baremetal_2a: SpotPricesPerBaremetalSchema.exactOptional(),
    baremetal_2a2: SpotPricesPerBaremetalSchema.exactOptional(),
    baremetal_3: SpotPricesPerBaremetalSchema.exactOptional(),
    baremetal_s: SpotPricesPerBaremetalSchema.exactOptional(),
    'c2.medium.x86': SpotPricesPerBaremetalSchema.exactOptional(),
    'm2.xlarge.x86': SpotPricesPerBaremetalSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        'c2.medium.x86': { price: 0.8008282 },
        baremetal_2a2: { price: 0.8008282 },
        'm2.xlarge.x86': { price: 0.8008282 },
        baremetal_1: { price: 0.8008282 },
        baremetal_0: { price: 0.8008282 },
        baremetal_2a: { price: 0.8008282 },
        baremetal_3: { price: 0.8008282 },
        baremetal_s: { price: 0.8008282 },
        baremetal_2: { price: 0.8008282 },
      },
    ],
  })

export type SpotPricesPerFacility = z.infer<typeof SpotPricesPerFacilitySchema>

export const SpotPricesPerNewFacilitySchema = z
  .object({ baremetal_1e: SpotPricesPerBaremetalSchema.exactOptional() })
  .meta({ examples: [{ baremetal_1e: { price: 0.8008282 } }] })

export type SpotPricesPerNewFacility = z.infer<typeof SpotPricesPerNewFacilitySchema>

export const SpotPricesReportSchema = z
  .object({
    ams1: SpotPricesPerFacilitySchema.exactOptional(),
    atl1: SpotPricesPerNewFacilitySchema.exactOptional(),
    dfw1: SpotPricesPerNewFacilitySchema.exactOptional(),
    ewr1: SpotPricesPerFacilitySchema.exactOptional(),
    fra1: SpotPricesPerNewFacilitySchema.exactOptional(),
    iad1: SpotPricesPerNewFacilitySchema.exactOptional(),
    lax1: SpotPricesPerNewFacilitySchema.exactOptional(),
    nrt1: SpotPricesPerFacilitySchema.exactOptional(),
    ord1: SpotPricesPerNewFacilitySchema.exactOptional(),
    sea1: SpotPricesPerNewFacilitySchema.exactOptional(),
    sin1: SpotPricesPerNewFacilitySchema.exactOptional(),
    sjc1: SpotPricesPerFacilitySchema.exactOptional(),
    syd1: SpotPricesPerNewFacilitySchema.exactOptional(),
    yyz1: SpotPricesPerNewFacilitySchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        ord1: { baremetal_1e: { price: 0.8008282 } },
        syd1: { baremetal_1e: { price: 0.8008282 } },
        ams1: {
          'c2.medium.x86': { price: 0.8008282 },
          baremetal_2a2: { price: 0.8008282 },
          'm2.xlarge.x86': { price: 0.8008282 },
          baremetal_1: { price: 0.8008282 },
          baremetal_0: { price: 0.8008282 },
          baremetal_2a: { price: 0.8008282 },
          baremetal_3: { price: 0.8008282 },
          baremetal_s: { price: 0.8008282 },
          baremetal_2: { price: 0.8008282 },
        },
        fra1: { baremetal_1e: { price: 0.8008282 } },
        sin1: { baremetal_1e: { price: 0.8008282 } },
        yyz1: { baremetal_1e: { price: 0.8008282 } },
        sjc1: {
          'c2.medium.x86': { price: 0.8008282 },
          baremetal_2a2: { price: 0.8008282 },
          'm2.xlarge.x86': { price: 0.8008282 },
          baremetal_1: { price: 0.8008282 },
          baremetal_0: { price: 0.8008282 },
          baremetal_2a: { price: 0.8008282 },
          baremetal_3: { price: 0.8008282 },
          baremetal_s: { price: 0.8008282 },
          baremetal_2: { price: 0.8008282 },
        },
        nrt1: {
          'c2.medium.x86': { price: 0.8008282 },
          baremetal_2a2: { price: 0.8008282 },
          'm2.xlarge.x86': { price: 0.8008282 },
          baremetal_1: { price: 0.8008282 },
          baremetal_0: { price: 0.8008282 },
          baremetal_2a: { price: 0.8008282 },
          baremetal_3: { price: 0.8008282 },
          baremetal_s: { price: 0.8008282 },
          baremetal_2: { price: 0.8008282 },
        },
        dfw1: { baremetal_1e: { price: 0.8008282 } },
        iad1: { baremetal_1e: { price: 0.8008282 } },
        atl1: { baremetal_1e: { price: 0.8008282 } },
        sea1: { baremetal_1e: { price: 0.8008282 } },
        lax1: { baremetal_1e: { price: 0.8008282 } },
        ewr1: {
          'c2.medium.x86': { price: 0.8008282 },
          baremetal_2a2: { price: 0.8008282 },
          'm2.xlarge.x86': { price: 0.8008282 },
          baremetal_1: { price: 0.8008282 },
          baremetal_0: { price: 0.8008282 },
          baremetal_2a: { price: 0.8008282 },
          baremetal_3: { price: 0.8008282 },
          baremetal_s: { price: 0.8008282 },
          baremetal_2: { price: 0.8008282 },
        },
      },
    ],
  })

export type SpotPricesReport = z.infer<typeof SpotPricesReportSchema>

export const SpotMarketPricesListSchema = z
  .object({ spot_market_prices: SpotPricesReportSchema.exactOptional() })
  .meta({
    examples: [
      {
        spot_market_prices: {
          ord1: { baremetal_1e: { price: 0.8008282 } },
          syd1: { baremetal_1e: { price: 0.8008282 } },
          ams1: {
            'c2.medium.x86': { price: 0.8008282 },
            baremetal_2a2: { price: 0.8008282 },
            'm2.xlarge.x86': { price: 0.8008282 },
            baremetal_1: { price: 0.8008282 },
            baremetal_0: { price: 0.8008282 },
            baremetal_2a: { price: 0.8008282 },
            baremetal_3: { price: 0.8008282 },
            baremetal_s: { price: 0.8008282 },
            baremetal_2: { price: 0.8008282 },
          },
          fra1: { baremetal_1e: { price: 0.8008282 } },
          sin1: { baremetal_1e: { price: 0.8008282 } },
          yyz1: { baremetal_1e: { price: 0.8008282 } },
          sjc1: {
            'c2.medium.x86': { price: 0.8008282 },
            baremetal_2a2: { price: 0.8008282 },
            'm2.xlarge.x86': { price: 0.8008282 },
            baremetal_1: { price: 0.8008282 },
            baremetal_0: { price: 0.8008282 },
            baremetal_2a: { price: 0.8008282 },
            baremetal_3: { price: 0.8008282 },
            baremetal_s: { price: 0.8008282 },
            baremetal_2: { price: 0.8008282 },
          },
          nrt1: {
            'c2.medium.x86': { price: 0.8008282 },
            baremetal_2a2: { price: 0.8008282 },
            'm2.xlarge.x86': { price: 0.8008282 },
            baremetal_1: { price: 0.8008282 },
            baremetal_0: { price: 0.8008282 },
            baremetal_2a: { price: 0.8008282 },
            baremetal_3: { price: 0.8008282 },
            baremetal_s: { price: 0.8008282 },
            baremetal_2: { price: 0.8008282 },
          },
          dfw1: { baremetal_1e: { price: 0.8008282 } },
          iad1: { baremetal_1e: { price: 0.8008282 } },
          atl1: { baremetal_1e: { price: 0.8008282 } },
          sea1: { baremetal_1e: { price: 0.8008282 } },
          lax1: { baremetal_1e: { price: 0.8008282 } },
          ewr1: {
            'c2.medium.x86': { price: 0.8008282 },
            baremetal_2a2: { price: 0.8008282 },
            'm2.xlarge.x86': { price: 0.8008282 },
            baremetal_1: { price: 0.8008282 },
            baremetal_0: { price: 0.8008282 },
            baremetal_2a: { price: 0.8008282 },
            baremetal_3: { price: 0.8008282 },
            baremetal_s: { price: 0.8008282 },
            baremetal_2: { price: 0.8008282 },
          },
        },
      },
    ],
  })

export type SpotMarketPricesList = z.infer<typeof SpotMarketPricesListSchema>

export const SpotMarketPricesPerMetroReportSchema = z
  .object({
    am: SpotPricesPerFacilitySchema.exactOptional(),
    ch: SpotPricesPerFacilitySchema.exactOptional(),
    da: SpotPricesPerFacilitySchema.exactOptional(),
    la: SpotPricesPerFacilitySchema.exactOptional(),
    ny: SpotPricesPerFacilitySchema.exactOptional(),
    sg: SpotPricesPerFacilitySchema.exactOptional(),
    sv: SpotPricesPerFacilitySchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        sv: {
          'c2.medium.x86': { price: 0.8008282 },
          baremetal_2a2: { price: 0.8008282 },
          'm2.xlarge.x86': { price: 0.8008282 },
          baremetal_1: { price: 0.8008282 },
          baremetal_0: { price: 0.8008282 },
          baremetal_2a: { price: 0.8008282 },
          baremetal_3: { price: 0.8008282 },
          baremetal_s: { price: 0.8008282 },
          baremetal_2: { price: 0.8008282 },
        },
        sg: {
          'c2.medium.x86': { price: 0.8008282 },
          baremetal_2a2: { price: 0.8008282 },
          'm2.xlarge.x86': { price: 0.8008282 },
          baremetal_1: { price: 0.8008282 },
          baremetal_0: { price: 0.8008282 },
          baremetal_2a: { price: 0.8008282 },
          baremetal_3: { price: 0.8008282 },
          baremetal_s: { price: 0.8008282 },
          baremetal_2: { price: 0.8008282 },
        },
        ch: {
          'c2.medium.x86': { price: 0.8008282 },
          baremetal_2a2: { price: 0.8008282 },
          'm2.xlarge.x86': { price: 0.8008282 },
          baremetal_1: { price: 0.8008282 },
          baremetal_0: { price: 0.8008282 },
          baremetal_2a: { price: 0.8008282 },
          baremetal_3: { price: 0.8008282 },
          baremetal_s: { price: 0.8008282 },
          baremetal_2: { price: 0.8008282 },
        },
        la: {
          'c2.medium.x86': { price: 0.8008282 },
          baremetal_2a2: { price: 0.8008282 },
          'm2.xlarge.x86': { price: 0.8008282 },
          baremetal_1: { price: 0.8008282 },
          baremetal_0: { price: 0.8008282 },
          baremetal_2a: { price: 0.8008282 },
          baremetal_3: { price: 0.8008282 },
          baremetal_s: { price: 0.8008282 },
          baremetal_2: { price: 0.8008282 },
        },
        ny: {
          'c2.medium.x86': { price: 0.8008282 },
          baremetal_2a2: { price: 0.8008282 },
          'm2.xlarge.x86': { price: 0.8008282 },
          baremetal_1: { price: 0.8008282 },
          baremetal_0: { price: 0.8008282 },
          baremetal_2a: { price: 0.8008282 },
          baremetal_3: { price: 0.8008282 },
          baremetal_s: { price: 0.8008282 },
          baremetal_2: { price: 0.8008282 },
        },
        am: {
          'c2.medium.x86': { price: 0.8008282 },
          baremetal_2a2: { price: 0.8008282 },
          'm2.xlarge.x86': { price: 0.8008282 },
          baremetal_1: { price: 0.8008282 },
          baremetal_0: { price: 0.8008282 },
          baremetal_2a: { price: 0.8008282 },
          baremetal_3: { price: 0.8008282 },
          baremetal_s: { price: 0.8008282 },
          baremetal_2: { price: 0.8008282 },
        },
        da: {
          'c2.medium.x86': { price: 0.8008282 },
          baremetal_2a2: { price: 0.8008282 },
          'm2.xlarge.x86': { price: 0.8008282 },
          baremetal_1: { price: 0.8008282 },
          baremetal_0: { price: 0.8008282 },
          baremetal_2a: { price: 0.8008282 },
          baremetal_3: { price: 0.8008282 },
          baremetal_s: { price: 0.8008282 },
          baremetal_2: { price: 0.8008282 },
        },
      },
    ],
  })

export type SpotMarketPricesPerMetroReport = z.infer<typeof SpotMarketPricesPerMetroReportSchema>

export const SpotMarketPricesPerMetroListSchema = z
  .object({ spot_market_prices: SpotMarketPricesPerMetroReportSchema.exactOptional() })
  .meta({
    examples: [
      {
        spot_market_prices: {
          sv: {
            'c2.medium.x86': { price: 0.8008282 },
            baremetal_2a2: { price: 0.8008282 },
            'm2.xlarge.x86': { price: 0.8008282 },
            baremetal_1: { price: 0.8008282 },
            baremetal_0: { price: 0.8008282 },
            baremetal_2a: { price: 0.8008282 },
            baremetal_3: { price: 0.8008282 },
            baremetal_s: { price: 0.8008282 },
            baremetal_2: { price: 0.8008282 },
          },
          sg: {
            'c2.medium.x86': { price: 0.8008282 },
            baremetal_2a2: { price: 0.8008282 },
            'm2.xlarge.x86': { price: 0.8008282 },
            baremetal_1: { price: 0.8008282 },
            baremetal_0: { price: 0.8008282 },
            baremetal_2a: { price: 0.8008282 },
            baremetal_3: { price: 0.8008282 },
            baremetal_s: { price: 0.8008282 },
            baremetal_2: { price: 0.8008282 },
          },
          ch: {
            'c2.medium.x86': { price: 0.8008282 },
            baremetal_2a2: { price: 0.8008282 },
            'm2.xlarge.x86': { price: 0.8008282 },
            baremetal_1: { price: 0.8008282 },
            baremetal_0: { price: 0.8008282 },
            baremetal_2a: { price: 0.8008282 },
            baremetal_3: { price: 0.8008282 },
            baremetal_s: { price: 0.8008282 },
            baremetal_2: { price: 0.8008282 },
          },
          la: {
            'c2.medium.x86': { price: 0.8008282 },
            baremetal_2a2: { price: 0.8008282 },
            'm2.xlarge.x86': { price: 0.8008282 },
            baremetal_1: { price: 0.8008282 },
            baremetal_0: { price: 0.8008282 },
            baremetal_2a: { price: 0.8008282 },
            baremetal_3: { price: 0.8008282 },
            baremetal_s: { price: 0.8008282 },
            baremetal_2: { price: 0.8008282 },
          },
          ny: {
            'c2.medium.x86': { price: 0.8008282 },
            baremetal_2a2: { price: 0.8008282 },
            'm2.xlarge.x86': { price: 0.8008282 },
            baremetal_1: { price: 0.8008282 },
            baremetal_0: { price: 0.8008282 },
            baremetal_2a: { price: 0.8008282 },
            baremetal_3: { price: 0.8008282 },
            baremetal_s: { price: 0.8008282 },
            baremetal_2: { price: 0.8008282 },
          },
          am: {
            'c2.medium.x86': { price: 0.8008282 },
            baremetal_2a2: { price: 0.8008282 },
            'm2.xlarge.x86': { price: 0.8008282 },
            baremetal_1: { price: 0.8008282 },
            baremetal_0: { price: 0.8008282 },
            baremetal_2a: { price: 0.8008282 },
            baremetal_3: { price: 0.8008282 },
            baremetal_s: { price: 0.8008282 },
            baremetal_2: { price: 0.8008282 },
          },
          da: {
            'c2.medium.x86': { price: 0.8008282 },
            baremetal_2a2: { price: 0.8008282 },
            'm2.xlarge.x86': { price: 0.8008282 },
            baremetal_1: { price: 0.8008282 },
            baremetal_0: { price: 0.8008282 },
            baremetal_2a: { price: 0.8008282 },
            baremetal_3: { price: 0.8008282 },
            baremetal_s: { price: 0.8008282 },
            baremetal_2: { price: 0.8008282 },
          },
        },
      },
    ],
  })

export type SpotMarketPricesPerMetroList = z.infer<typeof SpotMarketPricesPerMetroListSchema>

export const SpotMarketRequestMetroSchema = z.intersection(
  MetroSchema,
  z.object({}).meta({ description: 'The metro the spot market request was created in' }),
)

export type SpotMarketRequestMetro = z.infer<typeof SpotMarketRequestMetroSchema>

export const SpotMarketRequestSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    devices_max: z.int().exactOptional(),
    devices_min: z.int().exactOptional(),
    end_at: z.iso.datetime({ offset: true }).exactOptional(),
    facilities: HrefSchema.exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    instances: HrefSchema.exactOptional(),
    max_bid_price: z.float32().exactOptional(),
    metro: SpotMarketRequestMetroSchema.exactOptional(),
    project: HrefSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        end_at: '2000-01-23T04:56:07.000+00:00',
        instances: { href: 'href' },
        metro: null,
        created_at: '2000-01-23T04:56:07.000+00:00',
        devices_min: 6,
        project: { href: 'href' },
        devices_max: 0,
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        max_bid_price: 1.4658129,
        facilities: { href: 'href' },
      },
    ],
  })

export type SpotMarketRequest = z.infer<typeof SpotMarketRequestSchema>

export const SpotMarketRequestCreateInputInstanceParametersSchema = z
  .object({
    always_pxe: z.boolean().exactOptional(),
    billing_cycle: z.string().exactOptional(),
    customdata: z.object({}).exactOptional(),
    description: z.string().exactOptional(),
    features: z.array(z.string()).exactOptional(),
    hostname: z.string().exactOptional(),
    hostnames: z.array(z.string()).exactOptional(),
    locked: z
      .boolean()
      .meta({ description: 'Whether the device should be locked, preventing accidental deletion.' })
      .exactOptional(),
    no_ssh_keys: z.boolean().exactOptional(),
    operating_system: z.string().exactOptional(),
    plan: z.string().exactOptional(),
    private_ipv4_subnet_size: z.int().exactOptional(),
    project_ssh_keys: z.array(z.uuid()).exactOptional(),
    public_ipv4_subnet_size: z.int().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    termination_time: z.iso.datetime({ offset: true }).exactOptional(),
    user_ssh_keys: z
      .array(z.uuid())
      .meta({
        description:
          'The UUIDs of users whose SSH keys should be included on the provisioned device.',
      })
      .exactOptional(),
    userdata: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        user_ssh_keys: [
          '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        ],
        private_ipv4_subnet_size: 1,
        description: 'description',
        hostnames: ['hostnames', 'hostnames'],
        termination_time: '2000-01-23T04:56:07.000+00:00',
        project_ssh_keys: [
          '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        ],
        tags: ['tags', 'tags'],
        features: ['features', 'features'],
        userdata: 'userdata',
        hostname: 'hostname',
        no_ssh_keys: true,
        public_ipv4_subnet_size: 5,
        operating_system: 'operating_system',
        always_pxe: true,
        billing_cycle: 'billing_cycle',
        customdata: '{}',
        locked: true,
        plan: 'plan',
      },
    ],
  })

export type SpotMarketRequestCreateInputInstanceParameters = z.infer<
  typeof SpotMarketRequestCreateInputInstanceParametersSchema
>

export const SpotMarketRequestCreateInputSchema = z
  .object({
    devices_max: z.int().exactOptional(),
    devices_min: z.int().exactOptional(),
    end_at: z.iso.datetime({ offset: true }).exactOptional(),
    facilities: z.array(z.uuid()).meta({ deprecated: true }).exactOptional(),
    instance_parameters: SpotMarketRequestCreateInputInstanceParametersSchema.exactOptional(),
    max_bid_price: z.float32().exactOptional(),
    metro: z
      .string()
      .meta({ description: 'The metro ID or code the spot market request will be created in.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        end_at: '2000-01-23T04:56:07.000+00:00',
        instance_parameters: {
          user_ssh_keys: [
            '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          ],
          private_ipv4_subnet_size: 1,
          description: 'description',
          hostnames: ['hostnames', 'hostnames'],
          termination_time: '2000-01-23T04:56:07.000+00:00',
          project_ssh_keys: [
            '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          ],
          tags: ['tags', 'tags'],
          features: ['features', 'features'],
          userdata: 'userdata',
          hostname: 'hostname',
          no_ssh_keys: true,
          public_ipv4_subnet_size: 5,
          operating_system: 'operating_system',
          always_pxe: true,
          billing_cycle: 'billing_cycle',
          customdata: '{}',
          locked: true,
          plan: 'plan',
        },
        metro: 'metro',
        devices_min: 6,
        devices_max: 0,
        max_bid_price: 5.637377,
        facilities: [
          '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        ],
      },
    ],
  })

export type SpotMarketRequestCreateInput = z.infer<typeof SpotMarketRequestCreateInputSchema>

export const SpotMarketRequestListSchema = z
  .object({ spot_market_requests: z.array(SpotMarketRequestSchema).exactOptional() })
  .meta({
    examples: [
      {
        spot_market_requests: [
          {
            end_at: '2000-01-23T04:56:07.000+00:00',
            instances: { href: 'href' },
            metro: null,
            created_at: '2000-01-23T04:56:07.000+00:00',
            devices_min: 6,
            project: { href: 'href' },
            devices_max: 0,
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            max_bid_price: 1.4658129,
            facilities: { href: 'href' },
          },
          {
            end_at: '2000-01-23T04:56:07.000+00:00',
            instances: { href: 'href' },
            metro: null,
            created_at: '2000-01-23T04:56:07.000+00:00',
            devices_min: 6,
            project: { href: 'href' },
            devices_max: 0,
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            max_bid_price: 1.4658129,
            facilities: { href: 'href' },
          },
        ],
      },
    ],
  })

export type SpotMarketRequestList = z.infer<typeof SpotMarketRequestListSchema>

export const SpotPricesDatapointsListSchema = z.array(z.number())

export type SpotPricesDatapointsList = z.infer<typeof SpotPricesDatapointsListSchema>

export const SpotPricesDatapointsSchema = z
  .object({ datapoints: z.array(SpotPricesDatapointsListSchema).exactOptional() })
  .meta({ examples: [{ datapoints: [null, null] }] })

export type SpotPricesDatapoints = z.infer<typeof SpotPricesDatapointsSchema>

export const SpotPricesHistoryReportSchema = z
  .object({ prices_history: SpotPricesDatapointsSchema.exactOptional() })
  .meta({ examples: [{ prices_history: { datapoints: [null, null] } }] })

export type SpotPricesHistoryReport = z.infer<typeof SpotPricesHistoryReportSchema>

export const SupportRequestInputPrioritySchema = z.enum(['urgent', 'high', 'medium', 'low'])

export type SupportRequestInputPriority = z.infer<typeof SupportRequestInputPrioritySchema>

export const SupportRequestInputSchema = z
  .object({
    device_id: z.string().exactOptional(),
    message: z.string(),
    priority: SupportRequestInputPrioritySchema.exactOptional(),
    project_id: z.string().exactOptional(),
    subject: z.string(),
  })
  .meta({
    examples: [
      {
        device_id: 'device_id',
        project_id: 'project_id',
        subject: 'subject',
        message: 'message',
        priority: null,
      },
    ],
  })

export type SupportRequestInput = z.infer<typeof SupportRequestInputSchema>

export const TransferRequestSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    href: z.string().exactOptional(),
    id: z.uuid().exactOptional(),
    project: HrefSchema.exactOptional(),
    target_organization: HrefSchema.exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    examples: [
      {
        updated_at: '2000-01-23T04:56:07.000+00:00',
        target_organization: { href: 'href' },
        created_at: '2000-01-23T04:56:07.000+00:00',
        project: { href: 'href' },
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  })

export type TransferRequest = z.infer<typeof TransferRequestSchema>

export const TransferRequestInputSchema = z
  .object({ target_organization_id: z.uuid().exactOptional() })
  .meta({ examples: [{ target_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }] })

export type TransferRequestInput = z.infer<typeof TransferRequestInputSchema>

export const TransferRequestListSchema = z
  .object({ transfers: z.array(TransferRequestSchema).exactOptional() })
  .meta({
    examples: [
      {
        transfers: [
          {
            updated_at: '2000-01-23T04:56:07.000+00:00',
            target_organization: { href: 'href' },
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: { href: 'href' },
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          {
            updated_at: '2000-01-23T04:56:07.000+00:00',
            target_organization: { href: 'href' },
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: { href: 'href' },
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
        ],
      },
    ],
  })

export type TransferRequestList = z.infer<typeof TransferRequestListSchema>

export const UpdateEmailInputSchema = z
  .object({ default: z.boolean().exactOptional() })
  .meta({ examples: [{ default: true }] })

export type UpdateEmailInput = z.infer<typeof UpdateEmailInputSchema>

export const UserCreateInputSchema = z
  .object({
    avatar: z.file().exactOptional(),
    company_name: z.string().exactOptional(),
    company_url: z.string().exactOptional(),
    customdata: z.object({}).exactOptional(),
    emails: z.array(EmailInputSchema),
    first_name: z.string(),
    last_name: z.string(),
    level: z.string().exactOptional(),
    password: z.string().exactOptional(),
    phone_number: z.string().exactOptional(),
    social_accounts: z.object({}).exactOptional(),
    timezone: z.string().exactOptional(),
    title: z.string().exactOptional(),
    two_factor_auth: z.string().exactOptional(),
    verified_at: z.iso.datetime({ offset: true }).exactOptional(),
    invitation_id: z.uuid().exactOptional(),
    nonce: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        invitation_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        level: 'level',
        timezone: 'timezone',
        last_name: 'last_name',
        avatar: '',
        title: 'title',
        nonce: 'nonce',
        emails: [
          { default: true, address: 'address' },
          { default: true, address: 'address' },
        ],
        social_accounts: '{}',
        password: 'password',
        verified_at: '2000-01-23T04:56:07.000+00:00',
        company_name: 'company_name',
        company_url: 'company_url',
        phone_number: 'phone_number',
        customdata: '{}',
        first_name: 'first_name',
        two_factor_auth: 'two_factor_auth',
      },
    ],
  })

export type UserCreateInput = z.infer<typeof UserCreateInputSchema>

export const UserdataSchema = z
  .object({ userdata: z.string().exactOptional() })
  .meta({ examples: [{ userdata: 'userdata' }] })

export type Userdata = z.infer<typeof UserdataSchema>

export const UserListSchema = z
  .object({ meta: MetaSchema.exactOptional(), users: z.array(UserSchema).exactOptional() })
  .meta({
    examples: [
      {
        meta: {
          next: { href: 'href' },
          total: 0,
          last: { href: 'href' },
          previous: { href: 'href' },
          last_page: 1,
          self: { href: 'href' },
          first: { href: 'href' },
          current_page: 6,
        },
        users: [
          {
            avatar_thumb_url: 'avatar_thumb_url',
            last_login_at: '2000-01-23T04:56:07.000+00:00',
            max_projects: 2,
            timezone: 'timezone',
            default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            created_at: '2000-01-23T04:56:07.000+00:00',
            last_name: 'last_name',
            short_id: 'short_id',
            fraud_score: 'fraud_score',
            emails: [{ href: 'href' }, { href: 'href' }],
            default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            full_name: 'full_name',
            avatar_url: 'avatar_url',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            phone_number: 'phone_number',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            first_name: 'first_name',
            max_organizations: 3,
            two_factor_auth: 'two_factor_auth',
            email: 'email',
          },
          {
            avatar_thumb_url: 'avatar_thumb_url',
            last_login_at: '2000-01-23T04:56:07.000+00:00',
            max_projects: 2,
            timezone: 'timezone',
            default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            created_at: '2000-01-23T04:56:07.000+00:00',
            last_name: 'last_name',
            short_id: 'short_id',
            fraud_score: 'fraud_score',
            emails: [{ href: 'href' }, { href: 'href' }],
            default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            full_name: 'full_name',
            avatar_url: 'avatar_url',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            phone_number: 'phone_number',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            first_name: 'first_name',
            max_organizations: 3,
            two_factor_auth: 'two_factor_auth',
            email: 'email',
          },
        ],
      },
    ],
  })

export type UserList = z.infer<typeof UserListSchema>

export const UserUpdateInputSchema = z
  .object({
    customdata: z.object({}).exactOptional(),
    first_name: z.string().exactOptional(),
    last_name: z.string().exactOptional(),
    password: z.string().exactOptional(),
    phone_number: z.string().exactOptional(),
    timezone: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        password: 'password',
        timezone: 'timezone',
        last_name: 'last_name',
        phone_number: 'phone_number',
        customdata: '{}',
        first_name: 'first_name',
      },
    ],
  })

export type UserUpdateInput = z.infer<typeof UserUpdateInputSchema>

export const VerifyEmailSchema = z
  .object({
    user_token: z.string().meta({ description: 'User verification token', writeOnly: true }),
  })
  .meta({ examples: [{ user_token: 'user_token' }] })

export type VerifyEmail = z.infer<typeof VerifyEmailSchema>

export const VlanVirtualCircuitCreateInputSchema = z.object({
  description: z.string().exactOptional(),
  name: z.string().exactOptional(),
  nni_vlan: z.int().min(2).max(4094).exactOptional(),
  project_id: z.uuid(),
  speed: z
    .int()
    .meta({
      description:
        "speed can be passed as integer number representing bps speed or string (e.g. '52m' or '100g' or '4 gbps')",
    })
    .exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  vnid: z
    .uuid()
    .meta({
      description:
        'A Virtual Network record UUID or the VNID of a Metro Virtual Network in your project (sent as integer).',
    })
    .exactOptional(),
})

export type VlanVirtualCircuitCreateInput = z.infer<typeof VlanVirtualCircuitCreateInputSchema>

export const VrfVirtualCircuitCreateInputSchema = z.object({
  customer_ip: z
    .string()
    .meta({
      description:
        'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
      examples: ['12.0.0.2'],
    })
    .exactOptional(),
  description: z.string().exactOptional(),
  md5: z
    .string()
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{10,20}$/)
    .nullable()
    .meta({
      description:
        'The plaintext BGP peering password shared by neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
    })
    .exactOptional(),
  metal_ip: z
    .string()
    .meta({
      description:
        'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
      examples: ['12.0.0.1'],
    })
    .exactOptional(),
  name: z.string().exactOptional(),
  nni_vlan: z.int().min(2).max(4094),
  peer_asn: z
    .int()
    .meta({ description: 'The peer ASN that will be used with the VRF on the Virtual Circuit.' }),
  project_id: z.uuid(),
  speed: z
    .int()
    .meta({
      description:
        "speed can be passed as integer number representing bps speed or string (e.g. '52m' or '100g' or '4 gbps')",
    })
    .exactOptional(),
  subnet: z
    .string()
    .meta({
      description:
        'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP. The subnet specified must be contained within an already-defined IP Range for the VRF.',
      examples: ['12.0.0.0/30'],
    }),
  tags: z.array(z.string()).exactOptional(),
  vrf: z
    .uuid()
    .meta({ description: 'The UUID of the VRF that will be associated with the Virtual Circuit.' }),
})

export type VrfVirtualCircuitCreateInput = z.infer<typeof VrfVirtualCircuitCreateInputSchema>

export const VirtualCircuitCreateInputSchema = z.xor([
  VlanVirtualCircuitCreateInputSchema,
  VrfVirtualCircuitCreateInputSchema,
])

export type VirtualCircuitCreateInput = z.infer<typeof VirtualCircuitCreateInputSchema>

export const VirtualCircuitListSchema = z
  .object({ virtual_circuits: z.array(VirtualCircuitSchema).exactOptional() })
  .meta({ examples: [{ virtual_circuits: [null, null] }] })

export type VirtualCircuitList = z.infer<typeof VirtualCircuitListSchema>

export const VlanVirtualCircuitUpdateInputSchema = z.object({
  description: z.string().exactOptional(),
  name: z.string().exactOptional(),
  speed: z
    .string()
    .meta({
      description: 'Speed can be changed only if it is an interconnection on a Dedicated Port',
    })
    .exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  vnid: z
    .string()
    .meta({
      description:
        'A Virtual Network record UUID or the VNID of a Metro Virtual Network in your project.',
    })
    .exactOptional(),
})

export type VlanVirtualCircuitUpdateInput = z.infer<typeof VlanVirtualCircuitUpdateInputSchema>

export const VrfVirtualCircuitUpdateInputSchema = z.object({
  customer_ip: z
    .string()
    .meta({
      description:
        'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
      examples: ['12.0.0.2'],
    })
    .exactOptional(),
  description: z.string().exactOptional(),
  md5: z
    .string()
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{10,20}$/)
    .meta({
      description:
        'The plaintext BGP peering password shared by neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
    })
    .exactOptional(),
  metal_ip: z
    .string()
    .meta({
      description:
        'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
      examples: ['12.0.0.1'],
    })
    .exactOptional(),
  name: z.string().exactOptional(),
  peer_asn: z
    .int()
    .meta({ description: 'The peer ASN that will be used with the VRF on the Virtual Circuit.' })
    .exactOptional(),
  speed: z
    .string()
    .meta({
      description: 'Speed can be changed only if it is an interconnection on a Dedicated Port',
    })
    .exactOptional(),
  subnet: z
    .string()
    .meta({
      description:
        'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP.',
      examples: ['12.0.0.0/30'],
    })
    .exactOptional(),
  tags: z.array(z.string()).exactOptional(),
})

export type VrfVirtualCircuitUpdateInput = z.infer<typeof VrfVirtualCircuitUpdateInputSchema>

export const VirtualCircuitUpdateInputSchema = z.xor([
  VlanVirtualCircuitUpdateInputSchema,
  VrfVirtualCircuitUpdateInputSchema,
])

export type VirtualCircuitUpdateInput = z.infer<typeof VirtualCircuitUpdateInputSchema>

export const VirtualNetworkCreateInputSchema = z
  .object({
    description: z.string().exactOptional(),
    facility: z
      .string()
      .meta({
        description:
          'The UUID (or facility code) for the Facility in which to create this Virtual network.',
        deprecated: true,
      })
      .exactOptional(),
    metro: z
      .string()
      .meta({
        description:
          'The UUID (or metro code) for the Metro in which to create this Virtual Network.',
      })
      .exactOptional(),
    vxlan: z
      .int()
      .meta({
        description:
          'VLAN ID between 2-3999. Must be unique for the project within the Metro in which this Virtual Network is being created. If no value is specified, the next-available VLAN ID in the range 1000-1999 will be automatically selected.',
        examples: [1099],
      })
      .exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      {
        vxlan: 1099,
        metro: 'metro',
        description: 'description',
        facility: 'facility',
        tags: ['tags', 'tags'],
      },
    ],
  })

export type VirtualNetworkCreateInput = z.infer<typeof VirtualNetworkCreateInputSchema>

export const VirtualNetworkListSchema = z
  .object({ virtual_networks: z.array(VirtualNetworkSchema).exactOptional() })
  .meta({
    examples: [
      {
        virtual_networks: [
          {
            vxlan: 4,
            instances: [{ href: 'href' }, { href: 'href' }],
            description: 'description',
            created_at: '2000-01-23T04:56:07.000+00:00',
            assigned_to_virtual_circuit: true,
            tags: ['tags', 'tags'],
            metal_gateways: [
              {
                gateway_address: '10.1.2.1/27',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                vlan: 1001,
                created_at: '2000-01-23T04:56:07.000+00:00',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
              },
              {
                gateway_address: '10.1.2.1/27',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                vlan: 1001,
                created_at: '2000-01-23T04:56:07.000+00:00',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
              },
            ],
            metro_code: 'metro_code',
            metro: { href: 'href' },
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            facility: { href: 'href' },
            assigned_to: { href: 'href' },
          },
          {
            vxlan: 4,
            instances: [{ href: 'href' }, { href: 'href' }],
            description: 'description',
            created_at: '2000-01-23T04:56:07.000+00:00',
            assigned_to_virtual_circuit: true,
            tags: ['tags', 'tags'],
            metal_gateways: [
              {
                gateway_address: '10.1.2.1/27',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                vlan: 1001,
                created_at: '2000-01-23T04:56:07.000+00:00',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
              },
              {
                gateway_address: '10.1.2.1/27',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                vlan: 1001,
                created_at: '2000-01-23T04:56:07.000+00:00',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
              },
            ],
            metro_code: 'metro_code',
            metro: { href: 'href' },
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            facility: { href: 'href' },
            assigned_to: { href: 'href' },
          },
        ],
      },
    ],
  })

export type VirtualNetworkList = z.infer<typeof VirtualNetworkListSchema>

export const VlanFabricVcCreateInputServiceTokenTypeSchema = z
  .enum(['a_side', 'z_side'])
  .meta({
    description:
      "Either 'a_side' or 'z_side'. Setting this field to 'a_side' will create an interconnection with Fabric VCs (Metal Billed). Setting this field to 'z_side' will create an interconnection with Fabric VCs (Fabric Billed). This is required when the 'type' is 'shared', but this is not applicable when the 'type' is 'dedicated'. This parameter is included in the specification as a developer preview and is generally unavailable. Please contact our Support team for more details.",
    examples: ['a_side'],
  })

export type VlanFabricVcCreateInputServiceTokenType = z.infer<
  typeof VlanFabricVcCreateInputServiceTokenTypeSchema
>

export const VlanFabricVcCreateInputTypeSchema = z
  .literal('shared')
  .meta({
    description: "When requesting for a Fabric VC, the value of this field should be 'shared'.",
  })

export type VlanFabricVcCreateInputType = z.infer<typeof VlanFabricVcCreateInputTypeSchema>

export const VlanFabricVcCreateInputSchema = z.object({
  contact_email: z
    .email()
    .meta({
      description:
        'The preferred email used for communication and notifications about the Equinix Fabric interconnection. Required when using a Project API key. Optional and defaults to the primary user email address when using a User API key.',
    })
    .exactOptional(),
  description: z.string().exactOptional(),
  metro: z
    .string()
    .meta({
      description:
        'A Metro ID or code. When creating Fabric VCs (Metal Billed), this is where interconnection will be originating from, as we pre-authorize the use of one of our shared ports as the origin of the interconnection using A-Side service tokens. We only allow local connections for Fabric VCs (Metal Billed), so the destination location must be the same as the origin. For Fabric VCs (Fabric Billed), or shared connections, this will be the destination of the interconnection. We allow remote connections for Fabric VCs (Fabric Billed), so the origin of the interconnection can be a different metro set here.',
    }),
  name: z.string(),
  project: z.string().exactOptional(),
  redundancy: z.string().meta({ description: "Either 'primary' or 'redundant'." }),
  service_token_type: VlanFabricVcCreateInputServiceTokenTypeSchema,
  speed: z
    .int()
    .meta({
      description:
        "A interconnection speed, in bps, mbps, or gbps. For Fabric VCs, this represents the maximum speed of the interconnection. For Fabric VCs (Metal Billed), this can only be one of the following: \n''50mbps'', ''200mbps'', ''500mbps'', ''1gbps'', ''2gbps'', ''5gbps'' or ''10gbps'', and is required for creation. For Fabric VCs (Fabric Billed), this field will always default to ''10gbps'' even if it is not provided.\nFor example, ''500000000'', ''50m'', or' ''500mbps'' will all work as valid inputs.",
      examples: [10000000000],
    })
    .exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  type: VlanFabricVcCreateInputTypeSchema,
  vlans: z
    .array(z.int())
    .meta({
      description:
        'A list of one or two metro-based VLANs that will be set on the virtual circuits of primary and/or secondary (if redundant) interconnections respectively when creating Fabric VCs. VLANs can also be set after the interconnection is created, but are required to fully activate the virtual circuits.',
      examples: [[1000, 1001]],
    })
    .exactOptional(),
})

export type VlanFabricVcCreateInput = z.infer<typeof VlanFabricVcCreateInputSchema>

export const VrfCreateInputSchema = z
  .object({
    bgp_dynamic_neighbors_enabled: z
      .boolean()
      .meta({ description: 'Toggle to enable the dynamic bgp neighbors feature on the VRF' })
      .exactOptional(),
    bgp_dynamic_neighbors_export_route_map: z
      .boolean()
      .meta({ description: 'Toggle to export the VRF route-map to the dynamic bgp neighbors' })
      .exactOptional(),
    bgp_dynamic_neighbors_bfd_enabled: z
      .boolean()
      .meta({ description: 'Toggle BFD on dynamic bgp neighbors sessions' })
      .exactOptional(),
    description: z.string().exactOptional(),
    ip_ranges: z
      .array(z.string())
      .meta({
        description:
          'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits.',
      })
      .exactOptional(),
    local_asn: z.int32().exactOptional(),
    metro: z
      .string()
      .meta({ description: 'The UUID (or metro code) for the Metro in which to create this VRF.' }),
    name: z.string(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      {
        bgp_dynamic_neighbors_export_route_map: true,
        bgp_dynamic_neighbors_bfd_enabled: true,
        ip_ranges: ['ip_ranges', 'ip_ranges'],
        local_asn: 0,
        metro: 'metro',
        name: 'name',
        bgp_dynamic_neighbors_enabled: true,
        description: 'description',
        tags: ['tags', 'tags'],
      },
    ],
  })

export type VrfCreateInput = z.infer<typeof VrfCreateInputSchema>

export const VrfFabricVcCreateInputSchema = z.object({
  contact_email: z
    .email()
    .meta({
      description:
        'The preferred email used for communication and notifications about the Equinix Fabric interconnection. Required when using a Project API key. Optional and defaults to the primary user email address when using a User API key.',
    })
    .exactOptional(),
  description: z.string().exactOptional(),
  metro: z
    .string()
    .meta({
      description:
        'A Metro ID or code. When creating Fabric VCs (Metal Billed), this is where interconnection will be originating from, as we pre-authorize the use of one of our shared ports as the origin of the interconnection using A-Side service tokens. We only allow local connections for Fabric VCs (Metal Billed), so the destination location must be the same as the origin. For Fabric VCs (Fabric Billed), or shared connections, this will be the destination of the interconnection. We allow remote connections for Fabric VCs (Fabric Billed), so the origin of the interconnection can be a different metro set here.',
    }),
  name: z.string(),
  project: z.string().exactOptional(),
  redundancy: z.string().meta({ description: "Either 'primary' or 'redundant'." }),
  service_token_type: VlanFabricVcCreateInputServiceTokenTypeSchema,
  speed: z
    .int()
    .meta({
      description:
        "A interconnection speed, in bps, mbps, or gbps. For Fabric VCs, this represents the maximum speed of the interconnection. For Fabric VCs (Metal Billed), this can only be one of the following: \n''50mbps'', ''200mbps'', ''500mbps'', ''1gbps'', ''2gbps'', ''5gbps'' or ''10gbps'', and is required for creation. For Fabric VCs (Fabric Billed), this field will always default to ''10gbps'' even if it is not provided.\nFor example, ''500000000'', ''50m'', or' ''500mbps'' will all work as valid inputs.",
      examples: [10000000000],
    })
    .exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  type: VlanFabricVcCreateInputTypeSchema,
  vrfs: z
    .array(z.uuid())
    .meta({
      description:
        'This field holds a list of VRF UUIDs that will be set automatically on the virtual circuits of Fabric VCs on creation, and can hold up to two UUIDs. Two UUIDs are required when requesting redundant Fabric VCs. The first UUID will be set on the primary virtual circuit, while the second UUID will be set on the secondary. The two UUIDs can be the same if both the primary and secondary virtual circuits will be in the same VRF. This parameter is included in the specification as a developer preview and is generally unavailable. Please contact our Support team for more details.',
    }),
})

export type VrfFabricVcCreateInput = z.infer<typeof VrfFabricVcCreateInputSchema>

export const VrfIpRangeCreateInputSchema = z
  .array(z.string())
  .meta({
    description:
      'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits.',
  })

export type VrfIpRangeCreateInput = z.infer<typeof VrfIpRangeCreateInputSchema>

export const VrfIpRangeListSchema = z
  .array(z.string())
  .meta({ description: 'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"].' })

export type VrfIpRangeList = z.infer<typeof VrfIpRangeListSchema>

export const VrfIpRangeUpdateInputSchema = z
  .array(z.string())
  .meta({
    description:
      'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits. Adding a new CIDR address to the list will result in the creation of a new IP Range for this VRF. Removal of an existing CIDR address from the list will result in the deletion of an existing IP Range for this VRF. Deleting an IP Range will result in the deletion of any VRF IP Reservations contained within the IP Range, as well as the VRF IP Reservation\\\'s associated Metal Gateways or Virtual Circuits. If you do not wish to add or remove IP Ranges, either include the full existing list of IP Ranges in the update request, or do not specify the `ip_ranges` field in the update request. Specifying a value of `[]` will remove all existing IP Ranges from the VRF.',
  })

export type VrfIpRangeUpdateInput = z.infer<typeof VrfIpRangeUpdateInputSchema>

export const VrfIpReservationCreateInputSchema = z.object({
  cidr: z
    .int()
    .meta({ description: "The size of the VRF IP Reservation's subnet", examples: [16] }),
  customdata: z.object({}).exactOptional(),
  details: z.string().exactOptional(),
  network: z
    .string()
    .meta({
      description: "The starting address for this VRF IP Reservation's subnet",
      examples: ['10.1.2.0'],
    }),
  tags: z.array(z.string()).exactOptional(),
  type: z.string().meta({ description: "Must be set to 'vrf'", examples: ['vrf'] }),
  vrf_id: z
    .uuid()
    .meta({
      description:
        "The ID of the VRF in which this VRF IP Reservation is created. The VRF must have an existing IP Range that contains the requested subnet. This field may be aliased as just 'vrf'.",
    }),
})

export type VrfIpReservationCreateInput = z.infer<typeof VrfIpReservationCreateInputSchema>

export const VrfIpReservationListSchema = z
  .object({ ip_addresses: z.array(VrfIpReservationSchema).exactOptional() })
  .meta({
    examples: [
      {
        ip_addresses: [
          {
            address: 'address',
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: {
              devices: [{ href: 'href' }, { href: 'href' }],
              volumes: [{ href: 'href' }, { href: 'href' }],
              created_at: '2000-01-23T04:56:07.000+00:00',
              type: null,
              memberships: [{ href: 'href' }, { href: 'href' }],
              bgp_config: { href: 'href' },
              tags: ['tags', 'tags'],
              max_devices: '{}',
              ssh_keys: [{ href: 'href' }, { href: 'href' }],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              invitations: [{ href: 'href' }, { href: 'href' }],
              members: [{ href: 'href' }, { href: 'href' }],
              organization: {
                website: 'website',
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                projects: [{ href: 'href' }, { href: 'href' }],
                credit_amount: 1.4658129,
                created_at: '2000-01-23T04:56:07.000+00:00',
                description: 'description',
                billing_address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                memberships: [{ href: 'href' }, { href: 'href' }],
                enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                twitter: 'twitter',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                terms: 5,
                members: [{ href: 'href' }, { href: 'href' }],
                name: 'name',
                logo: 'logo',
                customdata: '{}',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              network_status: '{}',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payment_method: { href: 'href' },
            },
            bill: true,
            project_lite: {
              devices: [{ href: 'href' }, { href: 'href' }],
              volumes: [{ href: 'href' }, { href: 'href' }],
              created_at: '2000-01-23T04:56:07.000+00:00',
              type: null,
              memberships: [{ href: 'href' }, { href: 'href' }],
              bgp_config: { href: 'href' },
              tags: ['tags', 'tags'],
              max_devices: '{}',
              ssh_keys: [{ href: 'href' }, { href: 'href' }],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              invitations: [{ href: 'href' }, { href: 'href' }],
              members: [{ href: 'href' }, { href: 'href' }],
              organization: {
                website: 'website',
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                projects: [{ href: 'href' }, { href: 'href' }],
                credit_amount: 1.4658129,
                created_at: '2000-01-23T04:56:07.000+00:00',
                description: 'description',
                billing_address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                memberships: [{ href: 'href' }, { href: 'href' }],
                enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                twitter: 'twitter',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                terms: 5,
                members: [{ href: 'href' }, { href: 'href' }],
                name: 'name',
                logo: 'logo',
                customdata: '{}',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              network_status: '{}',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payment_method: { href: 'href' },
            },
            vrf: {
              bgp_dynamic_neighbors_export_route_map: true,
              bgp_dynamic_neighbors_bfd_enabled: true,
              local_asn: 5,
              description: 'description',
              bill: false,
              bgp_dynamic_neighbors_enabled: true,
              project: {
                devices: [{ href: 'href' }, { href: 'href' }],
                volumes: [{ href: 'href' }, { href: 'href' }],
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                memberships: [{ href: 'href' }, { href: 'href' }],
                bgp_config: { href: 'href' },
                tags: ['tags', 'tags'],
                max_devices: '{}',
                ssh_keys: [{ href: 'href' }, { href: 'href' }],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                invitations: [{ href: 'href' }, { href: 'href' }],
                members: [{ href: 'href' }, { href: 'href' }],
                organization: {
                  website: 'website',
                  address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  projects: [{ href: 'href' }, { href: 'href' }],
                  credit_amount: 1.4658129,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  description: 'description',
                  billing_address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                  twitter: 'twitter',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  terms: 5,
                  members: [{ href: 'href' }, { href: 'href' }],
                  name: 'name',
                  logo: 'logo',
                  customdata: '{}',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                network_status: '{}',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payment_method: { href: 'href' },
              },
              created_at: '2000-01-23T04:56:07.000+00:00',
              created_by: {
                avatar_thumb_url: 'avatar_thumb_url',
                last_login_at: '2000-01-23T04:56:07.000+00:00',
                max_projects: 2,
                timezone: 'timezone',
                default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                created_at: '2000-01-23T04:56:07.000+00:00',
                last_name: 'last_name',
                short_id: 'short_id',
                fraud_score: 'fraud_score',
                emails: [{ href: 'href' }, { href: 'href' }],
                default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                full_name: 'full_name',
                avatar_url: 'avatar_url',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                phone_number: 'phone_number',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                first_name: 'first_name',
                max_organizations: 3,
                two_factor_auth: 'two_factor_auth',
                email: 'email',
              },
              tags: ['tags', 'tags'],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              virtual_circuits: [
                {
                  subnet: '12.0.0.0/30',
                  customer_ip: '12.0.0.2',
                  description: 'description',
                  project: { href: 'href' },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  vrf: null,
                  type: null,
                  metal_ip: '12.0.0.1',
                  speed: 9,
                  tags: ['tags', 'tags'],
                  nni_vlan: 2,
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  port: { href: 'href' },
                  name: 'name',
                  peer_asn: 7,
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  md5: 'md5',
                  status: null,
                },
                {
                  subnet: '12.0.0.0/30',
                  customer_ip: '12.0.0.2',
                  description: 'description',
                  project: { href: 'href' },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  vrf: null,
                  type: null,
                  metal_ip: '12.0.0.1',
                  speed: 9,
                  tags: ['tags', 'tags'],
                  nni_vlan: 2,
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  port: { href: 'href' },
                  name: 'name',
                  peer_asn: 7,
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  md5: 'md5',
                  status: null,
                },
              ],
              ip_ranges: ['ip_ranges', 'ip_ranges'],
              metro: {
                country: 'country',
                code: 'code',
                name: 'name',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              href: 'href',
            },
            type: null,
            created_by: { href: 'href' },
            network: 'network',
            tags: ['tags', 'tags'],
            manageable: true,
            metal_gateway: {
              gateway_address: '10.1.2.1/27',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              vlan: 1001,
              created_at: '2000-01-23T04:56:07.000+00:00',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              state: null,
            },
            address_family: 0,
            public: true,
            netmask: 'netmask',
            management: true,
            metro: {
              country: 'country',
              code: 'code',
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            cidr: 6,
            details: 'details',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: 'state',
            customdata: '{}',
            gateway: 'gateway',
          },
          {
            address: 'address',
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: {
              devices: [{ href: 'href' }, { href: 'href' }],
              volumes: [{ href: 'href' }, { href: 'href' }],
              created_at: '2000-01-23T04:56:07.000+00:00',
              type: null,
              memberships: [{ href: 'href' }, { href: 'href' }],
              bgp_config: { href: 'href' },
              tags: ['tags', 'tags'],
              max_devices: '{}',
              ssh_keys: [{ href: 'href' }, { href: 'href' }],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              invitations: [{ href: 'href' }, { href: 'href' }],
              members: [{ href: 'href' }, { href: 'href' }],
              organization: {
                website: 'website',
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                projects: [{ href: 'href' }, { href: 'href' }],
                credit_amount: 1.4658129,
                created_at: '2000-01-23T04:56:07.000+00:00',
                description: 'description',
                billing_address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                memberships: [{ href: 'href' }, { href: 'href' }],
                enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                twitter: 'twitter',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                terms: 5,
                members: [{ href: 'href' }, { href: 'href' }],
                name: 'name',
                logo: 'logo',
                customdata: '{}',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              network_status: '{}',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payment_method: { href: 'href' },
            },
            bill: true,
            project_lite: {
              devices: [{ href: 'href' }, { href: 'href' }],
              volumes: [{ href: 'href' }, { href: 'href' }],
              created_at: '2000-01-23T04:56:07.000+00:00',
              type: null,
              memberships: [{ href: 'href' }, { href: 'href' }],
              bgp_config: { href: 'href' },
              tags: ['tags', 'tags'],
              max_devices: '{}',
              ssh_keys: [{ href: 'href' }, { href: 'href' }],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              invitations: [{ href: 'href' }, { href: 'href' }],
              members: [{ href: 'href' }, { href: 'href' }],
              organization: {
                website: 'website',
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                projects: [{ href: 'href' }, { href: 'href' }],
                credit_amount: 1.4658129,
                created_at: '2000-01-23T04:56:07.000+00:00',
                description: 'description',
                billing_address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                memberships: [{ href: 'href' }, { href: 'href' }],
                enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                twitter: 'twitter',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                terms: 5,
                members: [{ href: 'href' }, { href: 'href' }],
                name: 'name',
                logo: 'logo',
                customdata: '{}',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              network_status: '{}',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payment_method: { href: 'href' },
            },
            vrf: {
              bgp_dynamic_neighbors_export_route_map: true,
              bgp_dynamic_neighbors_bfd_enabled: true,
              local_asn: 5,
              description: 'description',
              bill: false,
              bgp_dynamic_neighbors_enabled: true,
              project: {
                devices: [{ href: 'href' }, { href: 'href' }],
                volumes: [{ href: 'href' }, { href: 'href' }],
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                memberships: [{ href: 'href' }, { href: 'href' }],
                bgp_config: { href: 'href' },
                tags: ['tags', 'tags'],
                max_devices: '{}',
                ssh_keys: [{ href: 'href' }, { href: 'href' }],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                invitations: [{ href: 'href' }, { href: 'href' }],
                members: [{ href: 'href' }, { href: 'href' }],
                organization: {
                  website: 'website',
                  address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  projects: [{ href: 'href' }, { href: 'href' }],
                  credit_amount: 1.4658129,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  description: 'description',
                  billing_address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                  twitter: 'twitter',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  terms: 5,
                  members: [{ href: 'href' }, { href: 'href' }],
                  name: 'name',
                  logo: 'logo',
                  customdata: '{}',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                network_status: '{}',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payment_method: { href: 'href' },
              },
              created_at: '2000-01-23T04:56:07.000+00:00',
              created_by: {
                avatar_thumb_url: 'avatar_thumb_url',
                last_login_at: '2000-01-23T04:56:07.000+00:00',
                max_projects: 2,
                timezone: 'timezone',
                default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                created_at: '2000-01-23T04:56:07.000+00:00',
                last_name: 'last_name',
                short_id: 'short_id',
                fraud_score: 'fraud_score',
                emails: [{ href: 'href' }, { href: 'href' }],
                default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                full_name: 'full_name',
                avatar_url: 'avatar_url',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                phone_number: 'phone_number',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                first_name: 'first_name',
                max_organizations: 3,
                two_factor_auth: 'two_factor_auth',
                email: 'email',
              },
              tags: ['tags', 'tags'],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              virtual_circuits: [
                {
                  subnet: '12.0.0.0/30',
                  customer_ip: '12.0.0.2',
                  description: 'description',
                  project: { href: 'href' },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  vrf: null,
                  type: null,
                  metal_ip: '12.0.0.1',
                  speed: 9,
                  tags: ['tags', 'tags'],
                  nni_vlan: 2,
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  port: { href: 'href' },
                  name: 'name',
                  peer_asn: 7,
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  md5: 'md5',
                  status: null,
                },
                {
                  subnet: '12.0.0.0/30',
                  customer_ip: '12.0.0.2',
                  description: 'description',
                  project: { href: 'href' },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  vrf: null,
                  type: null,
                  metal_ip: '12.0.0.1',
                  speed: 9,
                  tags: ['tags', 'tags'],
                  nni_vlan: 2,
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  port: { href: 'href' },
                  name: 'name',
                  peer_asn: 7,
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  md5: 'md5',
                  status: null,
                },
              ],
              ip_ranges: ['ip_ranges', 'ip_ranges'],
              metro: {
                country: 'country',
                code: 'code',
                name: 'name',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              href: 'href',
            },
            type: null,
            created_by: { href: 'href' },
            network: 'network',
            tags: ['tags', 'tags'],
            manageable: true,
            metal_gateway: {
              gateway_address: '10.1.2.1/27',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              vlan: 1001,
              created_at: '2000-01-23T04:56:07.000+00:00',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              state: null,
            },
            address_family: 0,
            public: true,
            netmask: 'netmask',
            management: true,
            metro: {
              country: 'country',
              code: 'code',
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            cidr: 6,
            details: 'details',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: 'state',
            customdata: '{}',
            gateway: 'gateway',
          },
        ],
      },
    ],
  })

export type VrfIpReservationList = z.infer<typeof VrfIpReservationListSchema>

export const VrfListSchema = z.object({ vrfs: z.array(VrfSchema).exactOptional() }).meta({
  examples: [
    {
      vrfs: [
        {
          bgp_dynamic_neighbors_export_route_map: true,
          bgp_dynamic_neighbors_bfd_enabled: true,
          local_asn: 5,
          description: 'description',
          bill: false,
          bgp_dynamic_neighbors_enabled: true,
          project: {
            devices: [{ href: 'href' }, { href: 'href' }],
            volumes: [{ href: 'href' }, { href: 'href' }],
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            memberships: [{ href: 'href' }, { href: 'href' }],
            bgp_config: { href: 'href' },
            tags: ['tags', 'tags'],
            max_devices: '{}',
            ssh_keys: [{ href: 'href' }, { href: 'href' }],
            updated_at: '2000-01-23T04:56:07.000+00:00',
            invitations: [{ href: 'href' }, { href: 'href' }],
            members: [{ href: 'href' }, { href: 'href' }],
            organization: {
              website: 'website',
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              projects: [{ href: 'href' }, { href: 'href' }],
              credit_amount: 1.4658129,
              created_at: '2000-01-23T04:56:07.000+00:00',
              description: 'description',
              billing_address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              memberships: [{ href: 'href' }, { href: 'href' }],
              enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
              twitter: 'twitter',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              terms: 5,
              members: [{ href: 'href' }, { href: 'href' }],
              name: 'name',
              logo: 'logo',
              customdata: '{}',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            name: 'name',
            network_status: '{}',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payment_method: { href: 'href' },
          },
          created_at: '2000-01-23T04:56:07.000+00:00',
          created_by: {
            avatar_thumb_url: 'avatar_thumb_url',
            last_login_at: '2000-01-23T04:56:07.000+00:00',
            max_projects: 2,
            timezone: 'timezone',
            default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            created_at: '2000-01-23T04:56:07.000+00:00',
            last_name: 'last_name',
            short_id: 'short_id',
            fraud_score: 'fraud_score',
            emails: [{ href: 'href' }, { href: 'href' }],
            default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            full_name: 'full_name',
            avatar_url: 'avatar_url',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            phone_number: 'phone_number',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            first_name: 'first_name',
            max_organizations: 3,
            two_factor_auth: 'two_factor_auth',
            email: 'email',
          },
          tags: ['tags', 'tags'],
          updated_at: '2000-01-23T04:56:07.000+00:00',
          virtual_circuits: [
            {
              subnet: '12.0.0.0/30',
              customer_ip: '12.0.0.2',
              description: 'description',
              project: { href: 'href' },
              created_at: '2000-01-23T04:56:07.000+00:00',
              vrf: null,
              type: null,
              metal_ip: '12.0.0.1',
              speed: 9,
              tags: ['tags', 'tags'],
              nni_vlan: 2,
              updated_at: '2000-01-23T04:56:07.000+00:00',
              port: { href: 'href' },
              name: 'name',
              peer_asn: 7,
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              md5: 'md5',
              status: null,
            },
            {
              subnet: '12.0.0.0/30',
              customer_ip: '12.0.0.2',
              description: 'description',
              project: { href: 'href' },
              created_at: '2000-01-23T04:56:07.000+00:00',
              vrf: null,
              type: null,
              metal_ip: '12.0.0.1',
              speed: 9,
              tags: ['tags', 'tags'],
              nni_vlan: 2,
              updated_at: '2000-01-23T04:56:07.000+00:00',
              port: { href: 'href' },
              name: 'name',
              peer_asn: 7,
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              md5: 'md5',
              status: null,
            },
          ],
          ip_ranges: ['ip_ranges', 'ip_ranges'],
          metro: {
            country: 'country',
            code: 'code',
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          name: 'name',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          href: 'href',
        },
        {
          bgp_dynamic_neighbors_export_route_map: true,
          bgp_dynamic_neighbors_bfd_enabled: true,
          local_asn: 5,
          description: 'description',
          bill: false,
          bgp_dynamic_neighbors_enabled: true,
          project: {
            devices: [{ href: 'href' }, { href: 'href' }],
            volumes: [{ href: 'href' }, { href: 'href' }],
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            memberships: [{ href: 'href' }, { href: 'href' }],
            bgp_config: { href: 'href' },
            tags: ['tags', 'tags'],
            max_devices: '{}',
            ssh_keys: [{ href: 'href' }, { href: 'href' }],
            updated_at: '2000-01-23T04:56:07.000+00:00',
            invitations: [{ href: 'href' }, { href: 'href' }],
            members: [{ href: 'href' }, { href: 'href' }],
            organization: {
              website: 'website',
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              projects: [{ href: 'href' }, { href: 'href' }],
              credit_amount: 1.4658129,
              created_at: '2000-01-23T04:56:07.000+00:00',
              description: 'description',
              billing_address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              memberships: [{ href: 'href' }, { href: 'href' }],
              enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
              twitter: 'twitter',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              terms: 5,
              members: [{ href: 'href' }, { href: 'href' }],
              name: 'name',
              logo: 'logo',
              customdata: '{}',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            name: 'name',
            network_status: '{}',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payment_method: { href: 'href' },
          },
          created_at: '2000-01-23T04:56:07.000+00:00',
          created_by: {
            avatar_thumb_url: 'avatar_thumb_url',
            last_login_at: '2000-01-23T04:56:07.000+00:00',
            max_projects: 2,
            timezone: 'timezone',
            default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            created_at: '2000-01-23T04:56:07.000+00:00',
            last_name: 'last_name',
            short_id: 'short_id',
            fraud_score: 'fraud_score',
            emails: [{ href: 'href' }, { href: 'href' }],
            default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            full_name: 'full_name',
            avatar_url: 'avatar_url',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            phone_number: 'phone_number',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            first_name: 'first_name',
            max_organizations: 3,
            two_factor_auth: 'two_factor_auth',
            email: 'email',
          },
          tags: ['tags', 'tags'],
          updated_at: '2000-01-23T04:56:07.000+00:00',
          virtual_circuits: [
            {
              subnet: '12.0.0.0/30',
              customer_ip: '12.0.0.2',
              description: 'description',
              project: { href: 'href' },
              created_at: '2000-01-23T04:56:07.000+00:00',
              vrf: null,
              type: null,
              metal_ip: '12.0.0.1',
              speed: 9,
              tags: ['tags', 'tags'],
              nni_vlan: 2,
              updated_at: '2000-01-23T04:56:07.000+00:00',
              port: { href: 'href' },
              name: 'name',
              peer_asn: 7,
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              md5: 'md5',
              status: null,
            },
            {
              subnet: '12.0.0.0/30',
              customer_ip: '12.0.0.2',
              description: 'description',
              project: { href: 'href' },
              created_at: '2000-01-23T04:56:07.000+00:00',
              vrf: null,
              type: null,
              metal_ip: '12.0.0.1',
              speed: 9,
              tags: ['tags', 'tags'],
              nni_vlan: 2,
              updated_at: '2000-01-23T04:56:07.000+00:00',
              port: { href: 'href' },
              name: 'name',
              peer_asn: 7,
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              md5: 'md5',
              status: null,
            },
          ],
          ip_ranges: ['ip_ranges', 'ip_ranges'],
          metro: {
            country: 'country',
            code: 'code',
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          name: 'name',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          href: 'href',
        },
      ],
    },
  ],
})

export type VrfList = z.infer<typeof VrfListSchema>

export const VrfMetalGatewayCreateInputSchema = z.object({
  ip_reservation_id: z
    .uuid()
    .meta({
      description:
        'The UUID an a VRF IP Reservation that belongs to the same project as the one in which the Metal Gateway is to be created. Additionally, the VRF IP Reservation and the Virtual Network must reside in the same Metro.',
    }),
  virtual_network_id: z
    .uuid()
    .meta({
      description:
        'THe UUID of a Metro Virtual Network that belongs to the same project as the one in which the Metal Gateway is to be created. Additionally, the Virtual Network and the VRF IP Reservation must reside in the same metro.',
    }),
})

export type VrfMetalGatewayCreateInput = z.infer<typeof VrfMetalGatewayCreateInputSchema>

export const VrfRouteStatusSchema = z
  .enum(['pending', 'active', 'deleting', 'error'])
  .meta({
    description:
      'The status of the route. Potential values are "pending", "active", "deleting", and "error", representing various lifecycle states of the route and whether or not it has been successfully configured on the network',
    examples: ['active'],
    readOnly: true,
  })

export type VrfRouteStatus = z.infer<typeof VrfRouteStatusSchema>

export const VrfRouteTypeSchema = z
  .literal('static')
  .meta({
    description:
      "VRF route type, like 'bgp', 'connected', and 'static'. Currently, only static routes are supported",
    examples: ['static'],
    readOnly: true,
  })

export type VrfRouteType = z.infer<typeof VrfRouteTypeSchema>

export const VrfRouteSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description: 'The unique identifier for the newly-created resource',
        examples: ['e1ff9c2b-051a-4688-965f-153e274f77e0'],
        readOnly: true,
      })
      .exactOptional(),
    status: VrfRouteStatusSchema.exactOptional(),
    prefix: z
      .string()
      .meta({
        description: 'The IPv4 prefix for the route, in CIDR-style notation',
        examples: ['0.0.0.0/0'],
      })
      .exactOptional(),
    next_hop: z
      .ipv4()
      .meta({ description: 'The next-hop IPv4 address for the route', examples: ['192.168.1.254'] })
      .exactOptional(),
    type: VrfRouteTypeSchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    metal_gateway: VrfMetalGatewaySchema.exactOptional(),
    virtual_network: VirtualNetworkSchema.exactOptional(),
    vrf: VrfSchema.exactOptional(),
    href: z
      .string()
      .meta({ examples: ['/routes/e1ff9c2b-051a-4688-965f-153e274f77e0'], readOnly: true })
      .exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      {
        metal_gateway: {
          virtual_network: {
            vxlan: 4,
            instances: [{ href: 'href' }, { href: 'href' }],
            description: 'description',
            created_at: '2000-01-23T04:56:07.000+00:00',
            assigned_to_virtual_circuit: true,
            tags: ['tags', 'tags'],
            metal_gateways: [
              {
                gateway_address: '10.1.2.1/27',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                vlan: 1001,
                created_at: '2000-01-23T04:56:07.000+00:00',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
              },
              {
                gateway_address: '10.1.2.1/27',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                vlan: 1001,
                created_at: '2000-01-23T04:56:07.000+00:00',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: null,
              },
            ],
            metro_code: 'metro_code',
            metro: { href: 'href' },
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            facility: { href: 'href' },
            assigned_to: { href: 'href' },
          },
          updated_at: '2000-01-23T04:56:07.000+00:00',
          ip_reservation: {
            address: 'address',
            created_at: '2000-01-23T04:56:07.000+00:00',
            project: {
              devices: [{ href: 'href' }, { href: 'href' }],
              volumes: [{ href: 'href' }, { href: 'href' }],
              created_at: '2000-01-23T04:56:07.000+00:00',
              type: null,
              memberships: [{ href: 'href' }, { href: 'href' }],
              bgp_config: { href: 'href' },
              tags: ['tags', 'tags'],
              max_devices: '{}',
              ssh_keys: [{ href: 'href' }, { href: 'href' }],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              invitations: [{ href: 'href' }, { href: 'href' }],
              members: [{ href: 'href' }, { href: 'href' }],
              organization: {
                website: 'website',
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                projects: [{ href: 'href' }, { href: 'href' }],
                credit_amount: 1.4658129,
                created_at: '2000-01-23T04:56:07.000+00:00',
                description: 'description',
                billing_address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                memberships: [{ href: 'href' }, { href: 'href' }],
                enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                twitter: 'twitter',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                terms: 5,
                members: [{ href: 'href' }, { href: 'href' }],
                name: 'name',
                logo: 'logo',
                customdata: '{}',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              network_status: '{}',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payment_method: { href: 'href' },
            },
            bill: true,
            project_lite: {
              devices: [{ href: 'href' }, { href: 'href' }],
              volumes: [{ href: 'href' }, { href: 'href' }],
              created_at: '2000-01-23T04:56:07.000+00:00',
              type: null,
              memberships: [{ href: 'href' }, { href: 'href' }],
              bgp_config: { href: 'href' },
              tags: ['tags', 'tags'],
              max_devices: '{}',
              ssh_keys: [{ href: 'href' }, { href: 'href' }],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              invitations: [{ href: 'href' }, { href: 'href' }],
              members: [{ href: 'href' }, { href: 'href' }],
              organization: {
                website: 'website',
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                projects: [{ href: 'href' }, { href: 'href' }],
                credit_amount: 1.4658129,
                created_at: '2000-01-23T04:56:07.000+00:00',
                description: 'description',
                billing_address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                memberships: [{ href: 'href' }, { href: 'href' }],
                enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                twitter: 'twitter',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                terms: 5,
                members: [{ href: 'href' }, { href: 'href' }],
                name: 'name',
                logo: 'logo',
                customdata: '{}',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              network_status: '{}',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payment_method: { href: 'href' },
            },
            vrf: {
              bgp_dynamic_neighbors_export_route_map: true,
              bgp_dynamic_neighbors_bfd_enabled: true,
              local_asn: 5,
              description: 'description',
              bill: false,
              bgp_dynamic_neighbors_enabled: true,
              project: {
                devices: [{ href: 'href' }, { href: 'href' }],
                volumes: [{ href: 'href' }, { href: 'href' }],
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                memberships: [{ href: 'href' }, { href: 'href' }],
                bgp_config: { href: 'href' },
                tags: ['tags', 'tags'],
                max_devices: '{}',
                ssh_keys: [{ href: 'href' }, { href: 'href' }],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                invitations: [{ href: 'href' }, { href: 'href' }],
                members: [{ href: 'href' }, { href: 'href' }],
                organization: {
                  website: 'website',
                  address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  projects: [{ href: 'href' }, { href: 'href' }],
                  credit_amount: 1.4658129,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  description: 'description',
                  billing_address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                  twitter: 'twitter',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  terms: 5,
                  members: [{ href: 'href' }, { href: 'href' }],
                  name: 'name',
                  logo: 'logo',
                  customdata: '{}',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                network_status: '{}',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payment_method: { href: 'href' },
              },
              created_at: '2000-01-23T04:56:07.000+00:00',
              created_by: {
                avatar_thumb_url: 'avatar_thumb_url',
                last_login_at: '2000-01-23T04:56:07.000+00:00',
                max_projects: 2,
                timezone: 'timezone',
                default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                created_at: '2000-01-23T04:56:07.000+00:00',
                last_name: 'last_name',
                short_id: 'short_id',
                fraud_score: 'fraud_score',
                emails: [{ href: 'href' }, { href: 'href' }],
                default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                full_name: 'full_name',
                avatar_url: 'avatar_url',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                phone_number: 'phone_number',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                first_name: 'first_name',
                max_organizations: 3,
                two_factor_auth: 'two_factor_auth',
                email: 'email',
              },
              tags: ['tags', 'tags'],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              virtual_circuits: [
                {
                  subnet: '12.0.0.0/30',
                  customer_ip: '12.0.0.2',
                  description: 'description',
                  project: { href: 'href' },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  vrf: null,
                  type: null,
                  metal_ip: '12.0.0.1',
                  speed: 9,
                  tags: ['tags', 'tags'],
                  nni_vlan: 2,
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  port: { href: 'href' },
                  name: 'name',
                  peer_asn: 7,
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  md5: 'md5',
                  status: null,
                },
                {
                  subnet: '12.0.0.0/30',
                  customer_ip: '12.0.0.2',
                  description: 'description',
                  project: { href: 'href' },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  vrf: null,
                  type: null,
                  metal_ip: '12.0.0.1',
                  speed: 9,
                  tags: ['tags', 'tags'],
                  nni_vlan: 2,
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  port: { href: 'href' },
                  name: 'name',
                  peer_asn: 7,
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  md5: 'md5',
                  status: null,
                },
              ],
              ip_ranges: ['ip_ranges', 'ip_ranges'],
              metro: {
                country: 'country',
                code: 'code',
                name: 'name',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              href: 'href',
            },
            type: null,
            created_by: { href: 'href' },
            network: 'network',
            tags: ['tags', 'tags'],
            manageable: true,
            metal_gateway: {
              gateway_address: '10.1.2.1/27',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              vlan: 1001,
              created_at: '2000-01-23T04:56:07.000+00:00',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              state: null,
            },
            address_family: 0,
            public: true,
            netmask: 'netmask',
            management: true,
            metro: {
              country: 'country',
              code: 'code',
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            cidr: 6,
            details: 'details',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            state: 'state',
            customdata: '{}',
            gateway: 'gateway',
          },
          created_at: '2000-01-23T04:56:07.000+00:00',
          project: {
            devices: [{ href: 'href' }, { href: 'href' }],
            volumes: [{ href: 'href' }, { href: 'href' }],
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            memberships: [{ href: 'href' }, { href: 'href' }],
            bgp_config: { href: 'href' },
            tags: ['tags', 'tags'],
            max_devices: '{}',
            ssh_keys: [{ href: 'href' }, { href: 'href' }],
            updated_at: '2000-01-23T04:56:07.000+00:00',
            invitations: [{ href: 'href' }, { href: 'href' }],
            members: [{ href: 'href' }, { href: 'href' }],
            organization: {
              website: 'website',
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              projects: [{ href: 'href' }, { href: 'href' }],
              credit_amount: 1.4658129,
              created_at: '2000-01-23T04:56:07.000+00:00',
              description: 'description',
              billing_address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              memberships: [{ href: 'href' }, { href: 'href' }],
              enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
              twitter: 'twitter',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              terms: 5,
              members: [{ href: 'href' }, { href: 'href' }],
              name: 'name',
              logo: 'logo',
              customdata: '{}',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            name: 'name',
            network_status: '{}',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payment_method: { href: 'href' },
          },
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          state: null,
          vrf: {
            bgp_dynamic_neighbors_export_route_map: true,
            bgp_dynamic_neighbors_bfd_enabled: true,
            local_asn: 5,
            description: 'description',
            bill: false,
            bgp_dynamic_neighbors_enabled: true,
            project: {
              devices: [{ href: 'href' }, { href: 'href' }],
              volumes: [{ href: 'href' }, { href: 'href' }],
              created_at: '2000-01-23T04:56:07.000+00:00',
              type: null,
              memberships: [{ href: 'href' }, { href: 'href' }],
              bgp_config: { href: 'href' },
              tags: ['tags', 'tags'],
              max_devices: '{}',
              ssh_keys: [{ href: 'href' }, { href: 'href' }],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              invitations: [{ href: 'href' }, { href: 'href' }],
              members: [{ href: 'href' }, { href: 'href' }],
              organization: {
                website: 'website',
                address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                projects: [{ href: 'href' }, { href: 'href' }],
                credit_amount: 1.4658129,
                created_at: '2000-01-23T04:56:07.000+00:00',
                description: 'description',
                billing_address: {
                  country: 'country',
                  address: 'address',
                  address2: 'address2',
                  city: 'city',
                  coordinates: { latitude: 'latitude', longitude: 'longitude' },
                  state: 'state',
                  zip_code: 'zip_code',
                },
                memberships: [{ href: 'href' }, { href: 'href' }],
                enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                twitter: 'twitter',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                terms: 5,
                members: [{ href: 'href' }, { href: 'href' }],
                name: 'name',
                logo: 'logo',
                customdata: '{}',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              network_status: '{}',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payment_method: { href: 'href' },
            },
            created_at: '2000-01-23T04:56:07.000+00:00',
            created_by: {
              avatar_thumb_url: 'avatar_thumb_url',
              last_login_at: '2000-01-23T04:56:07.000+00:00',
              max_projects: 2,
              timezone: 'timezone',
              default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              created_at: '2000-01-23T04:56:07.000+00:00',
              last_name: 'last_name',
              short_id: 'short_id',
              fraud_score: 'fraud_score',
              emails: [{ href: 'href' }, { href: 'href' }],
              default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              full_name: 'full_name',
              avatar_url: 'avatar_url',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              phone_number: 'phone_number',
              customdata: '{}',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              first_name: 'first_name',
              max_organizations: 3,
              two_factor_auth: 'two_factor_auth',
              email: 'email',
            },
            tags: ['tags', 'tags'],
            updated_at: '2000-01-23T04:56:07.000+00:00',
            virtual_circuits: [
              {
                subnet: '12.0.0.0/30',
                customer_ip: '12.0.0.2',
                description: 'description',
                project: { href: 'href' },
                created_at: '2000-01-23T04:56:07.000+00:00',
                vrf: null,
                type: null,
                metal_ip: '12.0.0.1',
                speed: 9,
                tags: ['tags', 'tags'],
                nni_vlan: 2,
                updated_at: '2000-01-23T04:56:07.000+00:00',
                port: { href: 'href' },
                name: 'name',
                peer_asn: 7,
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                md5: 'md5',
                status: null,
              },
              {
                subnet: '12.0.0.0/30',
                customer_ip: '12.0.0.2',
                description: 'description',
                project: { href: 'href' },
                created_at: '2000-01-23T04:56:07.000+00:00',
                vrf: null,
                type: null,
                metal_ip: '12.0.0.1',
                speed: 9,
                tags: ['tags', 'tags'],
                nni_vlan: 2,
                updated_at: '2000-01-23T04:56:07.000+00:00',
                port: { href: 'href' },
                name: 'name',
                peer_asn: 7,
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                md5: 'md5',
                status: null,
              },
            ],
            ip_ranges: ['ip_ranges', 'ip_ranges'],
            metro: {
              country: 'country',
              code: 'code',
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            href: 'href',
          },
          created_by: { href: 'href' },
        },
        virtual_network: {
          vxlan: 4,
          instances: [{ href: 'href' }, { href: 'href' }],
          description: 'description',
          created_at: '2000-01-23T04:56:07.000+00:00',
          assigned_to_virtual_circuit: true,
          tags: ['tags', 'tags'],
          metal_gateways: [
            {
              gateway_address: '10.1.2.1/27',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              vlan: 1001,
              created_at: '2000-01-23T04:56:07.000+00:00',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              state: null,
            },
            {
              gateway_address: '10.1.2.1/27',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              vlan: 1001,
              created_at: '2000-01-23T04:56:07.000+00:00',
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              state: null,
            },
          ],
          metro_code: 'metro_code',
          metro: { href: 'href' },
          href: 'href',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          facility: { href: 'href' },
          assigned_to: { href: 'href' },
        },
        updated_at: '2000-01-23T04:56:07.000+00:00',
        prefix: '0.0.0.0/0',
        next_hop: '192.168.1.254',
        created_at: '2000-01-23T04:56:07.000+00:00',
        id: 'e1ff9c2b-051a-4688-965f-153e274f77e0',
        vrf: {
          bgp_dynamic_neighbors_export_route_map: true,
          bgp_dynamic_neighbors_bfd_enabled: true,
          local_asn: 5,
          description: 'description',
          bill: false,
          bgp_dynamic_neighbors_enabled: true,
          project: {
            devices: [{ href: 'href' }, { href: 'href' }],
            volumes: [{ href: 'href' }, { href: 'href' }],
            created_at: '2000-01-23T04:56:07.000+00:00',
            type: null,
            memberships: [{ href: 'href' }, { href: 'href' }],
            bgp_config: { href: 'href' },
            tags: ['tags', 'tags'],
            max_devices: '{}',
            ssh_keys: [{ href: 'href' }, { href: 'href' }],
            updated_at: '2000-01-23T04:56:07.000+00:00',
            invitations: [{ href: 'href' }, { href: 'href' }],
            members: [{ href: 'href' }, { href: 'href' }],
            organization: {
              website: 'website',
              address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              projects: [{ href: 'href' }, { href: 'href' }],
              credit_amount: 1.4658129,
              created_at: '2000-01-23T04:56:07.000+00:00',
              description: 'description',
              billing_address: {
                country: 'country',
                address: 'address',
                address2: 'address2',
                city: 'city',
                coordinates: { latitude: 'latitude', longitude: 'longitude' },
                state: 'state',
                zip_code: 'zip_code',
              },
              memberships: [{ href: 'href' }, { href: 'href' }],
              enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
              twitter: 'twitter',
              updated_at: '2000-01-23T04:56:07.000+00:00',
              terms: 5,
              members: [{ href: 'href' }, { href: 'href' }],
              name: 'name',
              logo: 'logo',
              customdata: '{}',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            name: 'name',
            network_status: '{}',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payment_method: { href: 'href' },
          },
          created_at: '2000-01-23T04:56:07.000+00:00',
          created_by: {
            avatar_thumb_url: 'avatar_thumb_url',
            last_login_at: '2000-01-23T04:56:07.000+00:00',
            max_projects: 2,
            timezone: 'timezone',
            default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            created_at: '2000-01-23T04:56:07.000+00:00',
            last_name: 'last_name',
            short_id: 'short_id',
            fraud_score: 'fraud_score',
            emails: [{ href: 'href' }, { href: 'href' }],
            default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            full_name: 'full_name',
            avatar_url: 'avatar_url',
            updated_at: '2000-01-23T04:56:07.000+00:00',
            phone_number: 'phone_number',
            customdata: '{}',
            href: 'href',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            first_name: 'first_name',
            max_organizations: 3,
            two_factor_auth: 'two_factor_auth',
            email: 'email',
          },
          tags: ['tags', 'tags'],
          updated_at: '2000-01-23T04:56:07.000+00:00',
          virtual_circuits: [
            {
              subnet: '12.0.0.0/30',
              customer_ip: '12.0.0.2',
              description: 'description',
              project: { href: 'href' },
              created_at: '2000-01-23T04:56:07.000+00:00',
              vrf: null,
              type: null,
              metal_ip: '12.0.0.1',
              speed: 9,
              tags: ['tags', 'tags'],
              nni_vlan: 2,
              updated_at: '2000-01-23T04:56:07.000+00:00',
              port: { href: 'href' },
              name: 'name',
              peer_asn: 7,
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              md5: 'md5',
              status: null,
            },
            {
              subnet: '12.0.0.0/30',
              customer_ip: '12.0.0.2',
              description: 'description',
              project: { href: 'href' },
              created_at: '2000-01-23T04:56:07.000+00:00',
              vrf: null,
              type: null,
              metal_ip: '12.0.0.1',
              speed: 9,
              tags: ['tags', 'tags'],
              nni_vlan: 2,
              updated_at: '2000-01-23T04:56:07.000+00:00',
              port: { href: 'href' },
              name: 'name',
              peer_asn: 7,
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              md5: 'md5',
              status: null,
            },
          ],
          ip_ranges: ['ip_ranges', 'ip_ranges'],
          metro: {
            country: 'country',
            code: 'code',
            name: 'name',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          name: 'name',
          id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          href: 'href',
        },
        href: '/routes/e1ff9c2b-051a-4688-965f-153e274f77e0',
        type: 'static',
        status: 'active',
        tags: ['tags', 'tags'],
      },
    ],
  })

export type VrfRoute = z.infer<typeof VrfRouteSchema>

export const VrfRouteCreateInputSchema = z
  .object({
    prefix: z
      .string()
      .meta({
        description:
          'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
        examples: ['0.0.0.0/0'],
      }),
    next_hop: z
      .ipv4()
      .meta({
        description: 'The IPv4 address within the VRF of the host that will handle this route',
        examples: ['192.168.1.254'],
      }),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({ examples: [{ prefix: '0.0.0.0/0', next_hop: '192.168.1.254', tags: ['tags', 'tags'] }] })

export type VrfRouteCreateInput = z.infer<typeof VrfRouteCreateInputSchema>

export const VrfRouteUpdateInputSchema = z
  .object({
    prefix: z
      .string()
      .meta({
        description:
          'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
        examples: ['0.0.0.0/0'],
      })
      .exactOptional(),
    next_hop: z
      .ipv4()
      .meta({
        description: 'The IPv4 address within the VRF of the host that will handle this route',
        examples: ['192.168.1.254'],
      })
      .exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({ examples: [{ prefix: '0.0.0.0/0', next_hop: '192.168.1.254', tags: ['tags', 'tags'] }] })

export type VrfRouteUpdateInput = z.infer<typeof VrfRouteUpdateInputSchema>

export const VrfRouteListSchema = z
  .object({ routes: z.array(VrfRouteSchema).exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({
    examples: [
      {
        routes: [
          {
            metal_gateway: {
              virtual_network: {
                vxlan: 4,
                instances: [{ href: 'href' }, { href: 'href' }],
                description: 'description',
                created_at: '2000-01-23T04:56:07.000+00:00',
                assigned_to_virtual_circuit: true,
                tags: ['tags', 'tags'],
                metal_gateways: [
                  {
                    gateway_address: '10.1.2.1/27',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    vlan: 1001,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    state: null,
                  },
                  {
                    gateway_address: '10.1.2.1/27',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    vlan: 1001,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    state: null,
                  },
                ],
                metro_code: 'metro_code',
                metro: { href: 'href' },
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                facility: { href: 'href' },
                assigned_to: { href: 'href' },
              },
              updated_at: '2000-01-23T04:56:07.000+00:00',
              ip_reservation: {
                address: 'address',
                created_at: '2000-01-23T04:56:07.000+00:00',
                project: {
                  devices: [{ href: 'href' }, { href: 'href' }],
                  volumes: [{ href: 'href' }, { href: 'href' }],
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  type: null,
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  bgp_config: { href: 'href' },
                  tags: ['tags', 'tags'],
                  max_devices: '{}',
                  ssh_keys: [{ href: 'href' }, { href: 'href' }],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  invitations: [{ href: 'href' }, { href: 'href' }],
                  members: [{ href: 'href' }, { href: 'href' }],
                  organization: {
                    website: 'website',
                    address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    projects: [{ href: 'href' }, { href: 'href' }],
                    credit_amount: 1.4658129,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    description: 'description',
                    billing_address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                    twitter: 'twitter',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    terms: 5,
                    members: [{ href: 'href' }, { href: 'href' }],
                    name: 'name',
                    logo: 'logo',
                    customdata: '{}',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  network_status: '{}',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  payment_method: { href: 'href' },
                },
                bill: true,
                project_lite: {
                  devices: [{ href: 'href' }, { href: 'href' }],
                  volumes: [{ href: 'href' }, { href: 'href' }],
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  type: null,
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  bgp_config: { href: 'href' },
                  tags: ['tags', 'tags'],
                  max_devices: '{}',
                  ssh_keys: [{ href: 'href' }, { href: 'href' }],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  invitations: [{ href: 'href' }, { href: 'href' }],
                  members: [{ href: 'href' }, { href: 'href' }],
                  organization: {
                    website: 'website',
                    address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    projects: [{ href: 'href' }, { href: 'href' }],
                    credit_amount: 1.4658129,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    description: 'description',
                    billing_address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                    twitter: 'twitter',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    terms: 5,
                    members: [{ href: 'href' }, { href: 'href' }],
                    name: 'name',
                    logo: 'logo',
                    customdata: '{}',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  network_status: '{}',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  payment_method: { href: 'href' },
                },
                vrf: {
                  bgp_dynamic_neighbors_export_route_map: true,
                  bgp_dynamic_neighbors_bfd_enabled: true,
                  local_asn: 5,
                  description: 'description',
                  bill: false,
                  bgp_dynamic_neighbors_enabled: true,
                  project: {
                    devices: [{ href: 'href' }, { href: 'href' }],
                    volumes: [{ href: 'href' }, { href: 'href' }],
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    type: null,
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    bgp_config: { href: 'href' },
                    tags: ['tags', 'tags'],
                    max_devices: '{}',
                    ssh_keys: [{ href: 'href' }, { href: 'href' }],
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    invitations: [{ href: 'href' }, { href: 'href' }],
                    members: [{ href: 'href' }, { href: 'href' }],
                    organization: {
                      website: 'website',
                      address: {
                        country: 'country',
                        address: 'address',
                        address2: 'address2',
                        city: 'city',
                        coordinates: { latitude: 'latitude', longitude: 'longitude' },
                        state: 'state',
                        zip_code: 'zip_code',
                      },
                      projects: [{ href: 'href' }, { href: 'href' }],
                      credit_amount: 1.4658129,
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      description: 'description',
                      billing_address: {
                        country: 'country',
                        address: 'address',
                        address2: 'address2',
                        city: 'city',
                        coordinates: { latitude: 'latitude', longitude: 'longitude' },
                        state: 'state',
                        zip_code: 'zip_code',
                      },
                      memberships: [{ href: 'href' }, { href: 'href' }],
                      enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                      twitter: 'twitter',
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      terms: 5,
                      members: [{ href: 'href' }, { href: 'href' }],
                      name: 'name',
                      logo: 'logo',
                      customdata: '{}',
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    },
                    name: 'name',
                    network_status: '{}',
                    customdata: '{}',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    payment_method: { href: 'href' },
                  },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  created_by: {
                    avatar_thumb_url: 'avatar_thumb_url',
                    last_login_at: '2000-01-23T04:56:07.000+00:00',
                    max_projects: 2,
                    timezone: 'timezone',
                    default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    last_name: 'last_name',
                    short_id: 'short_id',
                    fraud_score: 'fraud_score',
                    emails: [{ href: 'href' }, { href: 'href' }],
                    default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    full_name: 'full_name',
                    avatar_url: 'avatar_url',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    phone_number: 'phone_number',
                    customdata: '{}',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    first_name: 'first_name',
                    max_organizations: 3,
                    two_factor_auth: 'two_factor_auth',
                    email: 'email',
                  },
                  tags: ['tags', 'tags'],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  virtual_circuits: [
                    {
                      subnet: '12.0.0.0/30',
                      customer_ip: '12.0.0.2',
                      description: 'description',
                      project: { href: 'href' },
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      vrf: null,
                      type: null,
                      metal_ip: '12.0.0.1',
                      speed: 9,
                      tags: ['tags', 'tags'],
                      nni_vlan: 2,
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      port: { href: 'href' },
                      name: 'name',
                      peer_asn: 7,
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      md5: 'md5',
                      status: null,
                    },
                    {
                      subnet: '12.0.0.0/30',
                      customer_ip: '12.0.0.2',
                      description: 'description',
                      project: { href: 'href' },
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      vrf: null,
                      type: null,
                      metal_ip: '12.0.0.1',
                      speed: 9,
                      tags: ['tags', 'tags'],
                      nni_vlan: 2,
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      port: { href: 'href' },
                      name: 'name',
                      peer_asn: 7,
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      md5: 'md5',
                      status: null,
                    },
                  ],
                  ip_ranges: ['ip_ranges', 'ip_ranges'],
                  metro: {
                    country: 'country',
                    code: 'code',
                    name: 'name',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  href: 'href',
                },
                type: null,
                created_by: { href: 'href' },
                network: 'network',
                tags: ['tags', 'tags'],
                manageable: true,
                metal_gateway: {
                  gateway_address: '10.1.2.1/27',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  vlan: 1001,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  state: null,
                },
                address_family: 0,
                public: true,
                netmask: 'netmask',
                management: true,
                metro: {
                  country: 'country',
                  code: 'code',
                  name: 'name',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                cidr: 6,
                details: 'details',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: 'state',
                customdata: '{}',
                gateway: 'gateway',
              },
              created_at: '2000-01-23T04:56:07.000+00:00',
              project: {
                devices: [{ href: 'href' }, { href: 'href' }],
                volumes: [{ href: 'href' }, { href: 'href' }],
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                memberships: [{ href: 'href' }, { href: 'href' }],
                bgp_config: { href: 'href' },
                tags: ['tags', 'tags'],
                max_devices: '{}',
                ssh_keys: [{ href: 'href' }, { href: 'href' }],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                invitations: [{ href: 'href' }, { href: 'href' }],
                members: [{ href: 'href' }, { href: 'href' }],
                organization: {
                  website: 'website',
                  address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  projects: [{ href: 'href' }, { href: 'href' }],
                  credit_amount: 1.4658129,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  description: 'description',
                  billing_address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                  twitter: 'twitter',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  terms: 5,
                  members: [{ href: 'href' }, { href: 'href' }],
                  name: 'name',
                  logo: 'logo',
                  customdata: '{}',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                network_status: '{}',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payment_method: { href: 'href' },
              },
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              state: null,
              vrf: {
                bgp_dynamic_neighbors_export_route_map: true,
                bgp_dynamic_neighbors_bfd_enabled: true,
                local_asn: 5,
                description: 'description',
                bill: false,
                bgp_dynamic_neighbors_enabled: true,
                project: {
                  devices: [{ href: 'href' }, { href: 'href' }],
                  volumes: [{ href: 'href' }, { href: 'href' }],
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  type: null,
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  bgp_config: { href: 'href' },
                  tags: ['tags', 'tags'],
                  max_devices: '{}',
                  ssh_keys: [{ href: 'href' }, { href: 'href' }],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  invitations: [{ href: 'href' }, { href: 'href' }],
                  members: [{ href: 'href' }, { href: 'href' }],
                  organization: {
                    website: 'website',
                    address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    projects: [{ href: 'href' }, { href: 'href' }],
                    credit_amount: 1.4658129,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    description: 'description',
                    billing_address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                    twitter: 'twitter',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    terms: 5,
                    members: [{ href: 'href' }, { href: 'href' }],
                    name: 'name',
                    logo: 'logo',
                    customdata: '{}',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  network_status: '{}',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  payment_method: { href: 'href' },
                },
                created_at: '2000-01-23T04:56:07.000+00:00',
                created_by: {
                  avatar_thumb_url: 'avatar_thumb_url',
                  last_login_at: '2000-01-23T04:56:07.000+00:00',
                  max_projects: 2,
                  timezone: 'timezone',
                  default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  last_name: 'last_name',
                  short_id: 'short_id',
                  fraud_score: 'fraud_score',
                  emails: [{ href: 'href' }, { href: 'href' }],
                  default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  full_name: 'full_name',
                  avatar_url: 'avatar_url',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  phone_number: 'phone_number',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  first_name: 'first_name',
                  max_organizations: 3,
                  two_factor_auth: 'two_factor_auth',
                  email: 'email',
                },
                tags: ['tags', 'tags'],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                virtual_circuits: [
                  {
                    subnet: '12.0.0.0/30',
                    customer_ip: '12.0.0.2',
                    description: 'description',
                    project: { href: 'href' },
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    vrf: null,
                    type: null,
                    metal_ip: '12.0.0.1',
                    speed: 9,
                    tags: ['tags', 'tags'],
                    nni_vlan: 2,
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    port: { href: 'href' },
                    name: 'name',
                    peer_asn: 7,
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    md5: 'md5',
                    status: null,
                  },
                  {
                    subnet: '12.0.0.0/30',
                    customer_ip: '12.0.0.2',
                    description: 'description',
                    project: { href: 'href' },
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    vrf: null,
                    type: null,
                    metal_ip: '12.0.0.1',
                    speed: 9,
                    tags: ['tags', 'tags'],
                    nni_vlan: 2,
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    port: { href: 'href' },
                    name: 'name',
                    peer_asn: 7,
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    md5: 'md5',
                    status: null,
                  },
                ],
                ip_ranges: ['ip_ranges', 'ip_ranges'],
                metro: {
                  country: 'country',
                  code: 'code',
                  name: 'name',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                href: 'href',
              },
              created_by: { href: 'href' },
            },
            virtual_network: {
              vxlan: 4,
              instances: [{ href: 'href' }, { href: 'href' }],
              description: 'description',
              created_at: '2000-01-23T04:56:07.000+00:00',
              assigned_to_virtual_circuit: true,
              tags: ['tags', 'tags'],
              metal_gateways: [
                {
                  gateway_address: '10.1.2.1/27',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  vlan: 1001,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  state: null,
                },
                {
                  gateway_address: '10.1.2.1/27',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  vlan: 1001,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  state: null,
                },
              ],
              metro_code: 'metro_code',
              metro: { href: 'href' },
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              facility: { href: 'href' },
              assigned_to: { href: 'href' },
            },
            updated_at: '2000-01-23T04:56:07.000+00:00',
            prefix: '0.0.0.0/0',
            next_hop: '192.168.1.254',
            created_at: '2000-01-23T04:56:07.000+00:00',
            id: 'e1ff9c2b-051a-4688-965f-153e274f77e0',
            vrf: {
              bgp_dynamic_neighbors_export_route_map: true,
              bgp_dynamic_neighbors_bfd_enabled: true,
              local_asn: 5,
              description: 'description',
              bill: false,
              bgp_dynamic_neighbors_enabled: true,
              project: {
                devices: [{ href: 'href' }, { href: 'href' }],
                volumes: [{ href: 'href' }, { href: 'href' }],
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                memberships: [{ href: 'href' }, { href: 'href' }],
                bgp_config: { href: 'href' },
                tags: ['tags', 'tags'],
                max_devices: '{}',
                ssh_keys: [{ href: 'href' }, { href: 'href' }],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                invitations: [{ href: 'href' }, { href: 'href' }],
                members: [{ href: 'href' }, { href: 'href' }],
                organization: {
                  website: 'website',
                  address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  projects: [{ href: 'href' }, { href: 'href' }],
                  credit_amount: 1.4658129,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  description: 'description',
                  billing_address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                  twitter: 'twitter',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  terms: 5,
                  members: [{ href: 'href' }, { href: 'href' }],
                  name: 'name',
                  logo: 'logo',
                  customdata: '{}',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                network_status: '{}',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payment_method: { href: 'href' },
              },
              created_at: '2000-01-23T04:56:07.000+00:00',
              created_by: {
                avatar_thumb_url: 'avatar_thumb_url',
                last_login_at: '2000-01-23T04:56:07.000+00:00',
                max_projects: 2,
                timezone: 'timezone',
                default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                created_at: '2000-01-23T04:56:07.000+00:00',
                last_name: 'last_name',
                short_id: 'short_id',
                fraud_score: 'fraud_score',
                emails: [{ href: 'href' }, { href: 'href' }],
                default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                full_name: 'full_name',
                avatar_url: 'avatar_url',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                phone_number: 'phone_number',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                first_name: 'first_name',
                max_organizations: 3,
                two_factor_auth: 'two_factor_auth',
                email: 'email',
              },
              tags: ['tags', 'tags'],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              virtual_circuits: [
                {
                  subnet: '12.0.0.0/30',
                  customer_ip: '12.0.0.2',
                  description: 'description',
                  project: { href: 'href' },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  vrf: null,
                  type: null,
                  metal_ip: '12.0.0.1',
                  speed: 9,
                  tags: ['tags', 'tags'],
                  nni_vlan: 2,
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  port: { href: 'href' },
                  name: 'name',
                  peer_asn: 7,
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  md5: 'md5',
                  status: null,
                },
                {
                  subnet: '12.0.0.0/30',
                  customer_ip: '12.0.0.2',
                  description: 'description',
                  project: { href: 'href' },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  vrf: null,
                  type: null,
                  metal_ip: '12.0.0.1',
                  speed: 9,
                  tags: ['tags', 'tags'],
                  nni_vlan: 2,
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  port: { href: 'href' },
                  name: 'name',
                  peer_asn: 7,
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  md5: 'md5',
                  status: null,
                },
              ],
              ip_ranges: ['ip_ranges', 'ip_ranges'],
              metro: {
                country: 'country',
                code: 'code',
                name: 'name',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              href: 'href',
            },
            href: '/routes/e1ff9c2b-051a-4688-965f-153e274f77e0',
            type: 'static',
            status: 'active',
            tags: ['tags', 'tags'],
          },
          {
            metal_gateway: {
              virtual_network: {
                vxlan: 4,
                instances: [{ href: 'href' }, { href: 'href' }],
                description: 'description',
                created_at: '2000-01-23T04:56:07.000+00:00',
                assigned_to_virtual_circuit: true,
                tags: ['tags', 'tags'],
                metal_gateways: [
                  {
                    gateway_address: '10.1.2.1/27',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    vlan: 1001,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    state: null,
                  },
                  {
                    gateway_address: '10.1.2.1/27',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    vlan: 1001,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    state: null,
                  },
                ],
                metro_code: 'metro_code',
                metro: { href: 'href' },
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                facility: { href: 'href' },
                assigned_to: { href: 'href' },
              },
              updated_at: '2000-01-23T04:56:07.000+00:00',
              ip_reservation: {
                address: 'address',
                created_at: '2000-01-23T04:56:07.000+00:00',
                project: {
                  devices: [{ href: 'href' }, { href: 'href' }],
                  volumes: [{ href: 'href' }, { href: 'href' }],
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  type: null,
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  bgp_config: { href: 'href' },
                  tags: ['tags', 'tags'],
                  max_devices: '{}',
                  ssh_keys: [{ href: 'href' }, { href: 'href' }],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  invitations: [{ href: 'href' }, { href: 'href' }],
                  members: [{ href: 'href' }, { href: 'href' }],
                  organization: {
                    website: 'website',
                    address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    projects: [{ href: 'href' }, { href: 'href' }],
                    credit_amount: 1.4658129,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    description: 'description',
                    billing_address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                    twitter: 'twitter',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    terms: 5,
                    members: [{ href: 'href' }, { href: 'href' }],
                    name: 'name',
                    logo: 'logo',
                    customdata: '{}',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  network_status: '{}',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  payment_method: { href: 'href' },
                },
                bill: true,
                project_lite: {
                  devices: [{ href: 'href' }, { href: 'href' }],
                  volumes: [{ href: 'href' }, { href: 'href' }],
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  type: null,
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  bgp_config: { href: 'href' },
                  tags: ['tags', 'tags'],
                  max_devices: '{}',
                  ssh_keys: [{ href: 'href' }, { href: 'href' }],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  invitations: [{ href: 'href' }, { href: 'href' }],
                  members: [{ href: 'href' }, { href: 'href' }],
                  organization: {
                    website: 'website',
                    address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    projects: [{ href: 'href' }, { href: 'href' }],
                    credit_amount: 1.4658129,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    description: 'description',
                    billing_address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                    twitter: 'twitter',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    terms: 5,
                    members: [{ href: 'href' }, { href: 'href' }],
                    name: 'name',
                    logo: 'logo',
                    customdata: '{}',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  network_status: '{}',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  payment_method: { href: 'href' },
                },
                vrf: {
                  bgp_dynamic_neighbors_export_route_map: true,
                  bgp_dynamic_neighbors_bfd_enabled: true,
                  local_asn: 5,
                  description: 'description',
                  bill: false,
                  bgp_dynamic_neighbors_enabled: true,
                  project: {
                    devices: [{ href: 'href' }, { href: 'href' }],
                    volumes: [{ href: 'href' }, { href: 'href' }],
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    type: null,
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    bgp_config: { href: 'href' },
                    tags: ['tags', 'tags'],
                    max_devices: '{}',
                    ssh_keys: [{ href: 'href' }, { href: 'href' }],
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    invitations: [{ href: 'href' }, { href: 'href' }],
                    members: [{ href: 'href' }, { href: 'href' }],
                    organization: {
                      website: 'website',
                      address: {
                        country: 'country',
                        address: 'address',
                        address2: 'address2',
                        city: 'city',
                        coordinates: { latitude: 'latitude', longitude: 'longitude' },
                        state: 'state',
                        zip_code: 'zip_code',
                      },
                      projects: [{ href: 'href' }, { href: 'href' }],
                      credit_amount: 1.4658129,
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      description: 'description',
                      billing_address: {
                        country: 'country',
                        address: 'address',
                        address2: 'address2',
                        city: 'city',
                        coordinates: { latitude: 'latitude', longitude: 'longitude' },
                        state: 'state',
                        zip_code: 'zip_code',
                      },
                      memberships: [{ href: 'href' }, { href: 'href' }],
                      enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                      twitter: 'twitter',
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      terms: 5,
                      members: [{ href: 'href' }, { href: 'href' }],
                      name: 'name',
                      logo: 'logo',
                      customdata: '{}',
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    },
                    name: 'name',
                    network_status: '{}',
                    customdata: '{}',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    payment_method: { href: 'href' },
                  },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  created_by: {
                    avatar_thumb_url: 'avatar_thumb_url',
                    last_login_at: '2000-01-23T04:56:07.000+00:00',
                    max_projects: 2,
                    timezone: 'timezone',
                    default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    last_name: 'last_name',
                    short_id: 'short_id',
                    fraud_score: 'fraud_score',
                    emails: [{ href: 'href' }, { href: 'href' }],
                    default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    full_name: 'full_name',
                    avatar_url: 'avatar_url',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    phone_number: 'phone_number',
                    customdata: '{}',
                    href: 'href',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    first_name: 'first_name',
                    max_organizations: 3,
                    two_factor_auth: 'two_factor_auth',
                    email: 'email',
                  },
                  tags: ['tags', 'tags'],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  virtual_circuits: [
                    {
                      subnet: '12.0.0.0/30',
                      customer_ip: '12.0.0.2',
                      description: 'description',
                      project: { href: 'href' },
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      vrf: null,
                      type: null,
                      metal_ip: '12.0.0.1',
                      speed: 9,
                      tags: ['tags', 'tags'],
                      nni_vlan: 2,
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      port: { href: 'href' },
                      name: 'name',
                      peer_asn: 7,
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      md5: 'md5',
                      status: null,
                    },
                    {
                      subnet: '12.0.0.0/30',
                      customer_ip: '12.0.0.2',
                      description: 'description',
                      project: { href: 'href' },
                      created_at: '2000-01-23T04:56:07.000+00:00',
                      vrf: null,
                      type: null,
                      metal_ip: '12.0.0.1',
                      speed: 9,
                      tags: ['tags', 'tags'],
                      nni_vlan: 2,
                      updated_at: '2000-01-23T04:56:07.000+00:00',
                      port: { href: 'href' },
                      name: 'name',
                      peer_asn: 7,
                      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                      md5: 'md5',
                      status: null,
                    },
                  ],
                  ip_ranges: ['ip_ranges', 'ip_ranges'],
                  metro: {
                    country: 'country',
                    code: 'code',
                    name: 'name',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  href: 'href',
                },
                type: null,
                created_by: { href: 'href' },
                network: 'network',
                tags: ['tags', 'tags'],
                manageable: true,
                metal_gateway: {
                  gateway_address: '10.1.2.1/27',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  vlan: 1001,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  state: null,
                },
                address_family: 0,
                public: true,
                netmask: 'netmask',
                management: true,
                metro: {
                  country: 'country',
                  code: 'code',
                  name: 'name',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                cidr: 6,
                details: 'details',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                state: 'state',
                customdata: '{}',
                gateway: 'gateway',
              },
              created_at: '2000-01-23T04:56:07.000+00:00',
              project: {
                devices: [{ href: 'href' }, { href: 'href' }],
                volumes: [{ href: 'href' }, { href: 'href' }],
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                memberships: [{ href: 'href' }, { href: 'href' }],
                bgp_config: { href: 'href' },
                tags: ['tags', 'tags'],
                max_devices: '{}',
                ssh_keys: [{ href: 'href' }, { href: 'href' }],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                invitations: [{ href: 'href' }, { href: 'href' }],
                members: [{ href: 'href' }, { href: 'href' }],
                organization: {
                  website: 'website',
                  address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  projects: [{ href: 'href' }, { href: 'href' }],
                  credit_amount: 1.4658129,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  description: 'description',
                  billing_address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                  twitter: 'twitter',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  terms: 5,
                  members: [{ href: 'href' }, { href: 'href' }],
                  name: 'name',
                  logo: 'logo',
                  customdata: '{}',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                network_status: '{}',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payment_method: { href: 'href' },
              },
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              state: null,
              vrf: {
                bgp_dynamic_neighbors_export_route_map: true,
                bgp_dynamic_neighbors_bfd_enabled: true,
                local_asn: 5,
                description: 'description',
                bill: false,
                bgp_dynamic_neighbors_enabled: true,
                project: {
                  devices: [{ href: 'href' }, { href: 'href' }],
                  volumes: [{ href: 'href' }, { href: 'href' }],
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  type: null,
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  bgp_config: { href: 'href' },
                  tags: ['tags', 'tags'],
                  max_devices: '{}',
                  ssh_keys: [{ href: 'href' }, { href: 'href' }],
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  invitations: [{ href: 'href' }, { href: 'href' }],
                  members: [{ href: 'href' }, { href: 'href' }],
                  organization: {
                    website: 'website',
                    address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    projects: [{ href: 'href' }, { href: 'href' }],
                    credit_amount: 1.4658129,
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    description: 'description',
                    billing_address: {
                      country: 'country',
                      address: 'address',
                      address2: 'address2',
                      city: 'city',
                      coordinates: { latitude: 'latitude', longitude: 'longitude' },
                      state: 'state',
                      zip_code: 'zip_code',
                    },
                    memberships: [{ href: 'href' }, { href: 'href' }],
                    enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                    twitter: 'twitter',
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    terms: 5,
                    members: [{ href: 'href' }, { href: 'href' }],
                    name: 'name',
                    logo: 'logo',
                    customdata: '{}',
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  },
                  name: 'name',
                  network_status: '{}',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  payment_method: { href: 'href' },
                },
                created_at: '2000-01-23T04:56:07.000+00:00',
                created_by: {
                  avatar_thumb_url: 'avatar_thumb_url',
                  last_login_at: '2000-01-23T04:56:07.000+00:00',
                  max_projects: 2,
                  timezone: 'timezone',
                  default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  last_name: 'last_name',
                  short_id: 'short_id',
                  fraud_score: 'fraud_score',
                  emails: [{ href: 'href' }, { href: 'href' }],
                  default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  full_name: 'full_name',
                  avatar_url: 'avatar_url',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  phone_number: 'phone_number',
                  customdata: '{}',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  first_name: 'first_name',
                  max_organizations: 3,
                  two_factor_auth: 'two_factor_auth',
                  email: 'email',
                },
                tags: ['tags', 'tags'],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                virtual_circuits: [
                  {
                    subnet: '12.0.0.0/30',
                    customer_ip: '12.0.0.2',
                    description: 'description',
                    project: { href: 'href' },
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    vrf: null,
                    type: null,
                    metal_ip: '12.0.0.1',
                    speed: 9,
                    tags: ['tags', 'tags'],
                    nni_vlan: 2,
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    port: { href: 'href' },
                    name: 'name',
                    peer_asn: 7,
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    md5: 'md5',
                    status: null,
                  },
                  {
                    subnet: '12.0.0.0/30',
                    customer_ip: '12.0.0.2',
                    description: 'description',
                    project: { href: 'href' },
                    created_at: '2000-01-23T04:56:07.000+00:00',
                    vrf: null,
                    type: null,
                    metal_ip: '12.0.0.1',
                    speed: 9,
                    tags: ['tags', 'tags'],
                    nni_vlan: 2,
                    updated_at: '2000-01-23T04:56:07.000+00:00',
                    port: { href: 'href' },
                    name: 'name',
                    peer_asn: 7,
                    id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                    md5: 'md5',
                    status: null,
                  },
                ],
                ip_ranges: ['ip_ranges', 'ip_ranges'],
                metro: {
                  country: 'country',
                  code: 'code',
                  name: 'name',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                href: 'href',
              },
              created_by: { href: 'href' },
            },
            virtual_network: {
              vxlan: 4,
              instances: [{ href: 'href' }, { href: 'href' }],
              description: 'description',
              created_at: '2000-01-23T04:56:07.000+00:00',
              assigned_to_virtual_circuit: true,
              tags: ['tags', 'tags'],
              metal_gateways: [
                {
                  gateway_address: '10.1.2.1/27',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  vlan: 1001,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  state: null,
                },
                {
                  gateway_address: '10.1.2.1/27',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  vlan: 1001,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  href: 'href',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  state: null,
                },
              ],
              metro_code: 'metro_code',
              metro: { href: 'href' },
              href: 'href',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              facility: { href: 'href' },
              assigned_to: { href: 'href' },
            },
            updated_at: '2000-01-23T04:56:07.000+00:00',
            prefix: '0.0.0.0/0',
            next_hop: '192.168.1.254',
            created_at: '2000-01-23T04:56:07.000+00:00',
            id: 'e1ff9c2b-051a-4688-965f-153e274f77e0',
            vrf: {
              bgp_dynamic_neighbors_export_route_map: true,
              bgp_dynamic_neighbors_bfd_enabled: true,
              local_asn: 5,
              description: 'description',
              bill: false,
              bgp_dynamic_neighbors_enabled: true,
              project: {
                devices: [{ href: 'href' }, { href: 'href' }],
                volumes: [{ href: 'href' }, { href: 'href' }],
                created_at: '2000-01-23T04:56:07.000+00:00',
                type: null,
                memberships: [{ href: 'href' }, { href: 'href' }],
                bgp_config: { href: 'href' },
                tags: ['tags', 'tags'],
                max_devices: '{}',
                ssh_keys: [{ href: 'href' }, { href: 'href' }],
                updated_at: '2000-01-23T04:56:07.000+00:00',
                invitations: [{ href: 'href' }, { href: 'href' }],
                members: [{ href: 'href' }, { href: 'href' }],
                organization: {
                  website: 'website',
                  address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  projects: [{ href: 'href' }, { href: 'href' }],
                  credit_amount: 1.4658129,
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  description: 'description',
                  billing_address: {
                    country: 'country',
                    address: 'address',
                    address2: 'address2',
                    city: 'city',
                    coordinates: { latitude: 'latitude', longitude: 'longitude' },
                    state: 'state',
                    zip_code: 'zip_code',
                  },
                  memberships: [{ href: 'href' }, { href: 'href' }],
                  enforce_2fa_at: '2000-01-23T04:56:07.000+00:00',
                  twitter: 'twitter',
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  terms: 5,
                  members: [{ href: 'href' }, { href: 'href' }],
                  name: 'name',
                  logo: 'logo',
                  customdata: '{}',
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                },
                name: 'name',
                network_status: '{}',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payment_method: { href: 'href' },
              },
              created_at: '2000-01-23T04:56:07.000+00:00',
              created_by: {
                avatar_thumb_url: 'avatar_thumb_url',
                last_login_at: '2000-01-23T04:56:07.000+00:00',
                max_projects: 2,
                timezone: 'timezone',
                default_project_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                created_at: '2000-01-23T04:56:07.000+00:00',
                last_name: 'last_name',
                short_id: 'short_id',
                fraud_score: 'fraud_score',
                emails: [{ href: 'href' }, { href: 'href' }],
                default_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                full_name: 'full_name',
                avatar_url: 'avatar_url',
                updated_at: '2000-01-23T04:56:07.000+00:00',
                phone_number: 'phone_number',
                customdata: '{}',
                href: 'href',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                first_name: 'first_name',
                max_organizations: 3,
                two_factor_auth: 'two_factor_auth',
                email: 'email',
              },
              tags: ['tags', 'tags'],
              updated_at: '2000-01-23T04:56:07.000+00:00',
              virtual_circuits: [
                {
                  subnet: '12.0.0.0/30',
                  customer_ip: '12.0.0.2',
                  description: 'description',
                  project: { href: 'href' },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  vrf: null,
                  type: null,
                  metal_ip: '12.0.0.1',
                  speed: 9,
                  tags: ['tags', 'tags'],
                  nni_vlan: 2,
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  port: { href: 'href' },
                  name: 'name',
                  peer_asn: 7,
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  md5: 'md5',
                  status: null,
                },
                {
                  subnet: '12.0.0.0/30',
                  customer_ip: '12.0.0.2',
                  description: 'description',
                  project: { href: 'href' },
                  created_at: '2000-01-23T04:56:07.000+00:00',
                  vrf: null,
                  type: null,
                  metal_ip: '12.0.0.1',
                  speed: 9,
                  tags: ['tags', 'tags'],
                  nni_vlan: 2,
                  updated_at: '2000-01-23T04:56:07.000+00:00',
                  port: { href: 'href' },
                  name: 'name',
                  peer_asn: 7,
                  id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                  md5: 'md5',
                  status: null,
                },
              ],
              ip_ranges: ['ip_ranges', 'ip_ranges'],
              metro: {
                country: 'country',
                code: 'code',
                name: 'name',
                id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              name: 'name',
              id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              href: 'href',
            },
            href: '/routes/e1ff9c2b-051a-4688-965f-153e274f77e0',
            type: 'static',
            status: 'active',
            tags: ['tags', 'tags'],
          },
        ],
        meta: {
          next: { href: 'href' },
          total: 0,
          last: { href: 'href' },
          previous: { href: 'href' },
          last_page: 1,
          self: { href: 'href' },
          first: { href: 'href' },
          current_page: 6,
        },
      },
    ],
  })

export type VrfRouteList = z.infer<typeof VrfRouteListSchema>

export const VrfUpdateInputSchema = z
  .object({
    bgp_dynamic_neighbors_enabled: z
      .boolean()
      .meta({ description: 'Toggle to enable the dynamic bgp neighbors feature on the VRF' })
      .exactOptional(),
    bgp_dynamic_neighbors_export_route_map: z
      .boolean()
      .meta({ description: 'Toggle to export the VRF route-map to the dynamic bgp neighbors' })
      .exactOptional(),
    bgp_dynamic_neighbors_bfd_enabled: z
      .boolean()
      .meta({ description: 'Toggle BFD on dynamic bgp neighbors sessions' })
      .exactOptional(),
    description: z.string().exactOptional(),
    ip_ranges: z
      .array(z.string())
      .meta({
        description:
          'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits. Adding a new CIDR address to the list will result in the creation of a new IP Range for this VRF. Removal of an existing CIDR address from the list will result in the deletion of an existing IP Range for this VRF. Deleting an IP Range will result in the deletion of any VRF IP Reservations contained within the IP Range, as well as the VRF IP Reservation\\\'s associated Metal Gateways or Virtual Circuits. If you do not wish to add or remove IP Ranges, either include the full existing list of IP Ranges in the update request, or do not specify the `ip_ranges` field in the update request. Specifying a value of `[]` will remove all existing IP Ranges from the VRF.',
      })
      .exactOptional(),
    local_asn: z
      .int32()
      .meta({
        description:
          "The new `local_asn` value for the VRF. This field cannot be updated when there are active Interconnection Virtual Circuits associated to the VRF, or if any of the VLANs of the VRF's metal gateway has been assigned on an instance.",
      })
      .exactOptional(),
    name: z.string().exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({
    examples: [
      {
        bgp_dynamic_neighbors_export_route_map: true,
        bgp_dynamic_neighbors_bfd_enabled: true,
        ip_ranges: ['ip_ranges', 'ip_ranges'],
        local_asn: 0,
        name: 'name',
        bgp_dynamic_neighbors_enabled: true,
        description: 'description',
        tags: ['tags', 'tags'],
      },
    ],
  })

export type VrfUpdateInput = z.infer<typeof VrfUpdateInputSchema>

export const DeviceActionInputTypeSchema = z
  .enum(['power_on', 'power_off', 'reboot', 'rescue', 'reinstall'])
  .meta({ description: 'Action to perform. See Device.actions for possible actions.' })

export type DeviceActionInputType = z.infer<typeof DeviceActionInputTypeSchema>

export const DeviceActionInputSchema = z
  .object({
    type: DeviceActionInputTypeSchema,
    force_delete: z
      .boolean()
      .meta({ description: 'May be required to perform actions under certain conditions' })
      .exactOptional(),
    deprovision_fast: z
      .boolean()
      .meta({
        description:
          'When type is `reinstall`, enabling fast deprovisioning will bypass full disk wiping.',
      })
      .exactOptional(),
    preserve_data: z
      .boolean()
      .meta({
        description:
          'When type is `reinstall`, preserve the existing data on all disks except the operating-system disk.',
      })
      .exactOptional(),
    operating_system: z
      .string()
      .meta({
        description:
          'When type is `reinstall`, use this `operating_system` (defaults to the current `operating system`)',
        examples: ['ubuntu_22_04'],
      })
      .exactOptional(),
    ipxe_script_url: z
      .string()
      .meta({
        description:
          'When type is `reinstall`, use this `ipxe_script_url` (`operating_system` must be `custom_ipxe`, defaults to the current `ipxe_script_url`)',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        preserve_data: true,
        force_delete: true,
        operating_system: 'ubuntu_22_04',
        ipxe_script_url: 'ipxe_script_url',
        type: null,
        deprovision_fast: true,
      },
    ],
  })

export type DeviceActionInput = z.infer<typeof DeviceActionInputSchema>

export const IPAssignmentUpdateInputSchema = z
  .object({
    details: z.string().exactOptional(),
    customdata: z.object({}).exactOptional(),
    tags: z.array(z.string()).exactOptional(),
  })
  .meta({ examples: [{ details: 'details', customdata: '{}', tags: ['tags', 'tags'] }] })

export type IPAssignmentUpdateInput = z.infer<typeof IPAssignmentUpdateInputSchema>

export const FindTrafficDirectionParameterSchema = z.enum(['inbound', 'outbound'])

export type FindTrafficDirectionParameter = z.infer<typeof FindTrafficDirectionParameterSchema>

export const FindTrafficIntervalParameterSchema = z.enum([
  'minute',
  'hour',
  'day',
  'week',
  'month',
  'year',
  'hour_of_day',
  'day_of_week',
  'day_of_month',
  'month_of_year',
])

export type FindTrafficIntervalParameter = z.infer<typeof FindTrafficIntervalParameterSchema>

export const FindTrafficBucketParameterSchema = z.enum(['internal', 'external'])

export type FindTrafficBucketParameter = z.infer<typeof FindTrafficBucketParameterSchema>

export const FindTrafficTimeframeParameterSchema = z.object({
  ended_at: z.iso.datetime({ offset: true }),
  started_at: z.iso.datetime({ offset: true }),
})

export type FindTrafficTimeframeParameter = z.infer<typeof FindTrafficTimeframeParameterSchema>

export const FindFacilitiesIncludeParameterInnerSchema = z.enum(['address', 'labels'])

export type FindFacilitiesIncludeParameterInner = z.infer<
  typeof FindFacilitiesIncludeParameterInnerSchema
>

export const ActivateHardwareReservationRequestSchema = z.object({
  description: z.string().exactOptional(),
})

export type ActivateHardwareReservationRequest = z.infer<
  typeof ActivateHardwareReservationRequestSchema
>

export const MoveHardwareReservationRequestSchema = z.object({
  project_id: z.uuid().exactOptional(),
})

export type MoveHardwareReservationRequest = z.infer<typeof MoveHardwareReservationRequestSchema>

export const FindIPAddressById200ResponseSchema = z.xor([
  IPAssignmentSchema,
  IPReservationSchema,
  VrfIpReservationSchema,
])

export type FindIPAddressById200Response = z.infer<typeof FindIPAddressById200ResponseSchema>

export const FindIPAvailabilitiesCidrParameterSchema = z.enum([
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
])

export type FindIPAvailabilitiesCidrParameter = z.infer<
  typeof FindIPAvailabilitiesCidrParameterSchema
>

export const FindMetalGatewayById200ResponseSchema = z.xor([
  MetalGatewaySchema,
  VrfMetalGatewaySchema,
])

export type FindMetalGatewayById200Response = z.infer<typeof FindMetalGatewayById200ResponseSchema>

export const FindOrganizationsPersonalParameterSchema = z.enum(['include', 'exclude', 'only'])

export type FindOrganizationsPersonalParameter = z.infer<
  typeof FindOrganizationsPersonalParameterSchema
>

export const FindOrganizationDevicesCategoriesParameterInnerSchema = z
  .enum(['compute', 'storage', 'vmce', 'legacy_gen', 'current_gen'])
  .meta({ examples: ['compute'] })

export type FindOrganizationDevicesCategoriesParameterInner = z.infer<
  typeof FindOrganizationDevicesCategoriesParameterInnerSchema
>

export const CreateOrganizationInterconnectionRequestSchema = z.xor([
  DedicatedPortCreateInputSchema,
  VlanFabricVcCreateInputSchema,
  VrfFabricVcCreateInputSchema,
])

export type CreateOrganizationInterconnectionRequest = z.infer<
  typeof CreateOrganizationInterconnectionRequestSchema
>

export const FindPlansTypeParameterSchema = z
  .enum(['standard', 'workload_optimized', 'custom'])
  .meta({ examples: ['standard'] })

export type FindPlansTypeParameter = z.infer<typeof FindPlansTypeParameterSchema>

export const CreateDeviceRequestSchema = z.xor([
  DeviceCreateInMetroInputSchema,
  DeviceCreateInFacilityInputSchema,
])

export type CreateDeviceRequest = z.infer<typeof CreateDeviceRequestSchema>

export const FindProjectHardwareReservationsStateParameterSchema = z.enum([
  'active',
  'spare',
  'need_of_service',
])

export type FindProjectHardwareReservationsStateParameter = z.infer<
  typeof FindProjectHardwareReservationsStateParameterSchema
>

export const FindProjectHardwareReservationsProvisionableParameterSchema = z.literal('only')

export type FindProjectHardwareReservationsProvisionableParameter = z.infer<
  typeof FindProjectHardwareReservationsProvisionableParameterSchema
>

export const FindIPReservationsTypesParameterInnerSchema = z.enum([
  'global_ipv4',
  'private_ipv4',
  'public_ipv4',
  'public_ipv6',
  'vrf',
])

export type FindIPReservationsTypesParameterInner = z.infer<
  typeof FindIPReservationsTypesParameterInnerSchema
>

export const RequestIPReservationRequestSchema = z.xor([
  IPReservationRequestInputSchema,
  VrfIpReservationCreateInputSchema,
])

export type RequestIPReservationRequest = z.infer<typeof RequestIPReservationRequestSchema>

export const RequestIPReservation201ResponseSchema = z.xor([
  IPReservationSchema,
  VrfIpReservationSchema,
])

export type RequestIPReservation201Response = z.infer<typeof RequestIPReservation201ResponseSchema>

export const CreateMetalGatewayRequestSchema = z.xor([
  MetalGatewayCreateInputSchema,
  VrfMetalGatewayCreateInputSchema,
])

export type CreateMetalGatewayRequest = z.infer<typeof CreateMetalGatewayRequestSchema>

export const DeviceSearchParamsSchema = z.string()
export const ProjectNameParamsSchema = z.string()
export const PageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(100000),
  )
  .default(1)
export const PerPageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(1000),
  )
  .default(10)
export const IncludeParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const ExcludeParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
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

export const deleteApiKeysIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getBatchesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: BatchSchema,
})

export const deleteBatchesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ remove_associated_instances: z.stringbool().default(false).exactOptional() }),
})

export const getBgpSessionsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: BgpSessionSchema,
})

export const putBgpSessionsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.boolean(),
})

export const deleteBgpSessionsIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getBgpDynamicNeighborsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: BgpDynamicNeighborSchema,
})

export const deleteBgpDynamicNeighborsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: BgpDynamicNeighborSchema,
})

export const getCapacityHandler = defineHandler({ response: CapacityListSchema })

export const postCapacityHandler = defineHandler({
  json: CapacityInputSchema,
  response: CapacityCheckPerFacilityListSchema,
})

export const getCapacityMetrosHandler = defineHandler({ response: CapacityListSchema })

export const postCapacityMetrosHandler = defineHandler({
  json: CapacityInputSchema,
  response: CapacityCheckPerMetroListSchema,
})

export const getConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connection_id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: InterconnectionSchema,
})

export const putConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connection_id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: InterconnectionUpdateInputSchema,
  response: InterconnectionSchema,
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connection_id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: InterconnectionSchema,
})

export const getConnectionsConnectionIdEventsHandler = defineHandler({
  param: z.object({ connection_id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: EventListSchema,
})

export const getConnectionsConnectionIdPortsHandler = defineHandler({
  param: z.object({ connection_id: z.uuid() }),
  response: InterconnectionPortListSchema,
})

export const getConnectionsConnectionIdVirtualCircuitsHandler = defineHandler({
  param: z.object({ connection_id: z.uuid() }),
  response: VirtualCircuitListSchema,
})

export const getConnectionsConnectionIdPortsIdHandler = defineHandler({
  param: z.object({ connection_id: z.uuid(), id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: InterconnectionPortSchema,
})

export const getConnectionsConnectionIdPortsIdEventsHandler = defineHandler({
  param: z.object({ connection_id: z.uuid(), id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: EventSchema,
})

export const getConnectionsConnectionIdPortsPortIdVirtualCircuitsHandler = defineHandler({
  param: z.object({ connection_id: z.uuid(), port_id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: VirtualCircuitListSchema,
})

export const postConnectionsConnectionIdPortsPortIdVirtualCircuitsHandler = defineHandler({
  param: z.object({ connection_id: z.uuid(), port_id: z.uuid() }),
  json: VirtualCircuitCreateInputSchema,
  response: VirtualCircuitSchema,
})

export const getDevicesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: DeviceSchema,
})

export const putDevicesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: DeviceUpdateInputSchema,
  response: DeviceSchema,
})

export const deleteDevicesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ force_delete: z.stringbool().exactOptional() }),
})

export const postDevicesIdActionsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: DeviceActionInputSchema,
})

export const getDevicesIdBandwidthHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ from: z.string(), until: z.string() }),
})

export const getDevicesIdBgpNeighborsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: BgpSessionNeighborsSchema,
})

export const getDevicesIdBgpSessionsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: BgpSessionListSchema,
})

export const postDevicesIdBgpSessionsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: BGPSessionInputSchema,
  response: BgpSessionSchema,
})

export const getDevicesIdCustomdataHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getDevicesIdDiagnosticsScreenshotHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
})

export const getDevicesIdDiagnosticsHealthRollupHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: DeviceHealthRollupSchema,
})

export const getDevicesIdEventsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: EventListSchema,
})

export const getDevicesIdFirmwareSetsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: FirmwareSetResponseSchema,
})

export const getDevicesIdIpsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: IPAssignmentListSchema,
})

export const postDevicesIdIpsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: IPAssignmentInputSchema,
  response: IPAssignmentSchema,
})

export const getDevicesIdMetadataHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: MetadataSchema,
})

export const getDevicesIdSshKeysHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    'Search string': z.string().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: SSHKeyListSchema,
})

export const getDevicesIdTrafficHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    direction: FindTrafficDirectionParameterSchema,
    interval: FindTrafficIntervalParameterSchema.exactOptional(),
    bucket: FindTrafficBucketParameterSchema.exactOptional(),
    timeframe: FindTrafficTimeframeParameterSchema.exactOptional(),
  }),
})

export const getDevicesIdUsagesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    'created[after]': z.string().exactOptional(),
    'created[before]': z.string().exactOptional(),
  }),
  response: DeviceUsageListSchema,
})

export const getDevicesIdUserdataHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: UserdataSchema,
})

export const getDevicesInstanceIdIpsIdCustomdataHandler = defineHandler({
  param: z.object({ instance_id: z.uuid(), id: z.uuid() }),
})

export const postEmailsHandler = defineHandler({
  json: CreateEmailInputSchema,
  response: EmailSchema,
})

export const getEmailsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: EmailSchema,
})

export const putEmailsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: UpdateEmailInputSchema,
  response: EmailSchema,
})

export const deleteEmailsIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getEventsHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: EventListSchema,
})

export const getEventsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: EventSchema,
})

export const getFacilitiesHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(FindFacilitiesIncludeParameterInnerSchema),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(FindFacilitiesIncludeParameterInnerSchema),
      )
      .default(['address'])
      .exactOptional(),
  }),
  response: FacilityListSchema,
})

export const getHardwareReservationsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: HardwareReservationSchema,
})

export const postHardwareReservationsIdActivateHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: ActivateHardwareReservationRequestSchema,
  response: HardwareReservationSchema,
})

export const postHardwareReservationsIdMoveHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: MoveHardwareReservationRequestSchema,
  response: HardwareReservationSchema,
})

export const getIncidentsHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getInvitationsHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: InvitationListSchema,
})

export const getInvitationsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: InvitationSchema,
})

export const putInvitationsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: MembershipSchema,
})

export const deleteInvitationsIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getInvoicesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: InvoiceSchema,
})

export const getIpsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: FindIPAddressById200ResponseSchema,
})

export const deleteIpsIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const patchIpsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: IPAssignmentUpdateInputSchema,
  response: FindIPAddressById200ResponseSchema,
})

export const getIpsIdAvailableHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ cidr: FindIPAvailabilitiesCidrParameterSchema }),
  response: IPAvailabilitiesListSchema,
})

export const getIpsIdCustomdataHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getLicensesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: LicenseSchema,
})

export const putLicensesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: LicenseUpdateInputSchema,
  response: LicenseSchema,
})

export const deleteLicensesIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getLocationsMetrosHandler = defineHandler({ response: MetroListSchema })

export const getLocationsMetrosIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: MetroSchema,
})

export const getMarketSpotPricesHandler = defineHandler({
  query: z.object({ facility: z.string().exactOptional(), plan: z.string().exactOptional() }),
  response: SpotMarketPricesListSchema,
})

export const getMarketSpotPricesHistoryHandler = defineHandler({
  query: z.object({
    facility: z.string(),
    plan: z.string(),
    metro: z.string().exactOptional(),
    from: z.string(),
    until: z.string(),
  }),
  response: SpotPricesHistoryReportSchema,
})

export const getMarketSpotPricesMetrosHandler = defineHandler({
  query: z.object({ metro: z.string().exactOptional(), plan: z.string().exactOptional() }),
  response: SpotMarketPricesPerMetroListSchema,
})

export const getMembershipsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: MembershipSchema,
})

export const putMembershipsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: MembershipInputSchema,
  response: MembershipSchema,
})

export const deleteMembershipsIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getMetalGatewaysIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: FindMetalGatewayById200ResponseSchema,
})

export const deleteMetalGatewaysIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: FindMetalGatewayById200ResponseSchema,
})

export const getMetalGatewaysIdBgpDynamicNeighborsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: BgpDynamicNeighborListSchema,
})

export const postMetalGatewaysIdBgpDynamicNeighborsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: BgpDynamicNeighborCreateInputSchema,
  response: BgpDynamicNeighborSchema,
})

export const getMetalGatewaysIdIpsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: IPAssignmentListSchema,
})

export const postMetalGatewaysIdIpsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: MetalGatewayElasticIpCreateInputSchema,
  response: IPAssignmentSchema,
})

export const getOperatingSystemVersionsHandler = defineHandler({
  response: OperatingSystemListSchema,
})

export const getOperatingSystemsHandler = defineHandler({ response: OperatingSystemListSchema })

export const getOrganizationsHandler = defineHandler({
  query: z.object({
    personal: FindOrganizationsPersonalParameterSchema.exactOptional(),
    without_projects: FindOrganizationsPersonalParameterSchema.exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: OrganizationListSchema,
})

export const postOrganizationsHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: OrganizationInputSchema,
  response: OrganizationSchema,
})

export const getOrganizationsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: OrganizationSchema,
})

export const putOrganizationsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: OrganizationInputSchema,
  response: OrganizationSchema,
})

export const deleteOrganizationsIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getOrganizationsIdCapacityHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: CapacityListSchema,
})

export const getOrganizationsIdCapacityMetrosHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: CapacityListSchema,
})

export const getOrganizationsIdCustomdataHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
})

export const getOrganizationsIdDevicesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    search: z.string().exactOptional(),
    categories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
      )
      .exactOptional(),
    facility: z.string().exactOptional(),
    hostname: z.string().exactOptional(),
    reserved: z.stringbool().exactOptional(),
    tag: z.string().exactOptional(),
    type: z.string().exactOptional(),
    has_termination_time: z.stringbool().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: DeviceListSchema,
})

export const getOrganizationsIdEventsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: EventListSchema,
})

export const getOrganizationsIdFacilitiesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: FacilityListSchema,
})

export const getOrganizationsIdFirmwareSetsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: FirmwareSetListResponseSchema,
})

export const getOrganizationsIdInvitationsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: InvitationListSchema,
})

export const postOrganizationsIdInvitationsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: InvitationInputSchema,
  response: InvitationSchema,
})

export const getOrganizationsIdInvoicesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z.string().exactOptional(),
  }),
  response: InvoiceListSchema,
})

export const getOrganizationsIdOperatingSystemsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: OperatingSystemListSchema,
})

export const getOrganizationsIdPaymentMethodsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: PaymentMethodListSchema,
})

export const postOrganizationsIdPaymentMethodsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: PaymentMethodCreateInputSchema,
  response: PaymentMethodSchema,
})

export const getOrganizationsIdPlansHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PlanListSchema,
})

export const getOrganizationsIdProjectsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    name: z.string().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: ProjectListSchema,
})

export const postOrganizationsIdProjectsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: ProjectCreateInputSchema,
  response: ProjectSchema,
})

export const getOrganizationsIdTransfersHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: TransferRequestListSchema,
})

export const getOrganizationsOrganizationIdConnectionsHandler = defineHandler({
  param: z.object({ organization_id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: InterconnectionListSchema,
})

export const postOrganizationsOrganizationIdConnectionsHandler = defineHandler({
  param: z.object({ organization_id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: CreateOrganizationInterconnectionRequestSchema,
  response: InterconnectionSchema,
})

export const getPaymentMethodsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PaymentMethodSchema,
})

export const putPaymentMethodsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: PaymentMethodUpdateInputSchema,
  response: PaymentMethodSchema,
})

export const deletePaymentMethodsIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getPlansHandler = defineHandler({
  query: z.object({
    categories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
      )
      .exactOptional(),
    type: FindPlansTypeParameterSchema.exactOptional(),
    slug: z
      .string()
      .meta({ examples: ['c3.small.x86'] })
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PlanListSchema,
})

export const getPortsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PortSchema,
})

export const postPortsIdAssignHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: PortAssignInputSchema,
  response: PortSchema,
})

export const postPortsIdBondHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    bulk_enable: z.stringbool().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PortSchema,
})

export const postPortsIdConvertLayer2Handler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: PortAssignInputSchema,
  response: PortSchema,
})

export const postPortsIdConvertLayer3Handler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: PortConvertLayer3InputSchema,
  response: PortSchema,
})

export const postPortsIdDisbondHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    bulk_disable: z.stringbool().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PortSchema,
})

export const postPortsIdNativeVlanHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    vnid: z.string(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PortSchema,
})

export const deletePortsIdNativeVlanHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PortSchema,
})

export const postPortsIdUnassignHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: PortAssignInputSchema,
  response: PortSchema,
})

export const getPortsIdVlanAssignmentsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['port', 'virtual_network'])
      .exactOptional(),
  }),
  response: PortVlanAssignmentListSchema,
})

export const getPortsIdVlanAssignmentsAssignmentIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), assignment_id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['port', 'virtual_network'])
      .exactOptional(),
  }),
  response: PortVlanAssignmentSchema,
})

export const getPortsIdVlanAssignmentsBatchesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: PortVlanAssignmentBatchListSchema,
})

export const postPortsIdVlanAssignmentsBatchesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: PortVlanAssignmentBatchCreateInputSchema,
  response: PortVlanAssignmentBatchSchema,
})

export const getPortsIdVlanAssignmentsBatchesBatchIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), batch_id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PortVlanAssignmentBatchSchema,
})

export const getProjectsHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: ProjectListSchema,
})

export const postProjectsHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: ProjectCreateFromRootInputSchema,
  response: ProjectSchema,
})

export const getProjectsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: ProjectSchema,
})

export const putProjectsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: ProjectUpdateInputSchema,
  response: ProjectSchema,
})

export const deleteProjectsIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getProjectsIdApiKeysHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: AuthTokenListSchema,
})

export const postProjectsIdApiKeysHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: AuthTokenInputSchema,
  response: AuthTokenSchema,
})

export const getProjectsIdBatchesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: BatchesListSchema,
})

export const getProjectsIdBgpConfigHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: BgpConfigSchema,
})

export const postProjectsIdBgpConfigsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: BgpConfigRequestInputSchema,
})

export const getProjectsIdBgpSessionsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: BgpSessionListSchema,
})

export const getProjectsIdCustomdataHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getProjectsIdDevicesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    search: z.string().exactOptional(),
    categories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
      )
      .exactOptional(),
    facility: z.string().exactOptional(),
    metro: z.string().exactOptional(),
    hostname: z.string().exactOptional(),
    reserved: z.stringbool().exactOptional(),
    tag: z.string().exactOptional(),
    type: z.string().exactOptional(),
    has_termination_time: z.stringbool().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: DeviceListSchema,
})

export const postProjectsIdDevicesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: CreateDeviceRequestSchema,
  response: DeviceSchema,
})

export const postProjectsIdDevicesBatchHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: InstancesBatchCreateInputSchema,
  response: BatchesListSchema,
})

export const getProjectsIdEventsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: EventListSchema,
})

export const getProjectsIdFacilitiesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: FacilityListSchema,
})

export const getProjectsIdFirmwareSetsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: FirmwareSetListResponseSchema,
})

export const getProjectsIdGlobalBgpRangesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: GlobalBgpRangeListSchema,
})

export const getProjectsIdHardwareReservationsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    query: z.string().exactOptional(),
    state: FindProjectHardwareReservationsStateParameterSchema.exactOptional(),
    provisionable: FindProjectHardwareReservationsProvisionableParameterSchema.exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: HardwareReservationListSchema,
})

export const getProjectsIdIpsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(FindIPReservationsTypesParameterInnerSchema),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(250)
      .exactOptional(),
  }),
  response: IPReservationListSchema,
})

export const postProjectsIdIpsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: RequestIPReservationRequestSchema,
  response: RequestIPReservation201ResponseSchema,
})

export const getProjectsIdLicensesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: LicenseListSchema,
})

export const postProjectsIdLicensesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: LicenseCreateInputSchema,
  response: LicenseSchema,
})

export const getProjectsIdPlansHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PlanListSchema,
})

export const getProjectsIdSpotMarketRequestsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SpotMarketRequestListSchema,
})

export const postProjectsIdSpotMarketRequestsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: SpotMarketRequestCreateInputSchema,
  response: SpotMarketRequestSchema,
})

export const getProjectsIdSshKeysHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    query: z.string().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: SSHKeyListSchema,
})

export const postProjectsIdSshKeysHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: SSHKeyCreateInputSchema,
  response: SSHKeySchema,
})

export const postProjectsIdTransfersHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: TransferRequestInputSchema,
  response: TransferRequestSchema,
})

export const getProjectsIdUsagesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    'created[after]': z.string().exactOptional(),
    'created[before]': z.string().exactOptional(),
  }),
  response: ProjectUsageListSchema,
})

export const getProjectsIdVirtualNetworksHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    facility: z.string().exactOptional(),
    metro: z.string().exactOptional(),
  }),
  response: VirtualNetworkListSchema,
})

export const postProjectsIdVirtualNetworksHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: VirtualNetworkCreateInputSchema,
  response: VirtualNetworkSchema,
})

export const getProjectsIdVrfsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metro: z.string().exactOptional(),
  }),
  response: VrfListSchema,
})

export const postProjectsIdVrfsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: VrfCreateInputSchema,
  response: VrfSchema,
})

export const getProjectsProjectIdConnectionsHandler = defineHandler({
  param: z.object({ project_id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: InterconnectionListSchema,
})

export const postProjectsProjectIdConnectionsHandler = defineHandler({
  param: z.object({ project_id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: CreateOrganizationInterconnectionRequestSchema,
  response: InterconnectionSchema,
})

export const getProjectsProjectIdInvitationsHandler = defineHandler({
  param: z.object({ project_id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: InvitationListSchema,
})

export const postProjectsProjectIdInvitationsHandler = defineHandler({
  param: z.object({ project_id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: InvitationInputSchema,
  response: InvitationSchema,
})

export const getProjectsProjectIdIpsIdCustomdataHandler = defineHandler({
  param: z.object({ project_id: z.uuid(), id: z.uuid() }),
})

export const getProjectsProjectIdMembershipsHandler = defineHandler({
  param: z.object({ project_id: z.uuid() }),
  query: z.object({
    search: z.string().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: MembershipListSchema,
})

export const getProjectsProjectIdMetalGatewaysHandler = defineHandler({
  param: z.object({ project_id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: MetalGatewayListSchema,
})

export const postProjectsProjectIdMetalGatewaysHandler = defineHandler({
  param: z.object({ project_id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  json: CreateMetalGatewayRequestSchema,
  response: FindMetalGatewayById200ResponseSchema,
})

export const getProjectsProjectIdSelfServiceReservationsHandler = defineHandler({
  param: z.object({ project_id: z.uuid() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
    categories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
      )
      .exactOptional(),
  }),
  response: SelfServiceReservationListSchema,
})

export const postProjectsProjectIdSelfServiceReservationsHandler = defineHandler({
  param: z.object({ project_id: z.uuid() }),
  json: CreateSelfServiceReservationRequestSchema,
  response: SelfServiceReservationResponseSchema,
})

export const getProjectsProjectIdSelfServiceReservationsIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), project_id: z.uuid() }),
  response: SelfServiceReservationResponseSchema,
})

export const postResetPasswordHandler = defineHandler({ query: z.object({ email: z.string() }) })

export const deleteResetPasswordHandler = defineHandler({ response: NewPasswordSchema })

export const getRoutesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: VrfRouteSchema,
})

export const putRoutesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: VrfRouteUpdateInputSchema,
  response: VrfRouteSchema,
})

export const deleteRoutesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: VrfRouteSchema,
})

export const getRoutesIdEventsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: EventSchema,
})

export const getSpotMarketRequestsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: SpotMarketRequestSchema,
})

export const deleteSpotMarketRequestsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ force_termination: z.stringbool().exactOptional() }),
})

export const getSshKeysHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: SSHKeyListSchema,
})

export const postSshKeysHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: SSHKeyCreateInputSchema,
  response: SSHKeySchema,
})

export const getSshKeysIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: SSHKeySchema,
})

export const putSshKeysIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: SSHKeyInputSchema,
  response: SSHKeySchema,
})

export const deleteSshKeysIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const postSupportRequestsHandler = defineHandler({ json: SupportRequestInputSchema })

export const getTransfersIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: TransferRequestSchema,
})

export const putTransfersIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const deleteTransfersIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getUserHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: UserSchema,
})

export const putUserHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: UserUpdateInputSchema,
  response: UserSchema,
})

export const getUserApiKeysHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: AuthTokenListSchema,
})

export const postUserApiKeysHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: AuthTokenInputSchema,
  response: AuthTokenSchema,
})

export const deleteUserApiKeysIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const postUserOtpAppHandler = defineHandler({})

export const deleteUserOtpAppHandler = defineHandler({})

export const getUserOtpRecoveryCodesHandler = defineHandler({ response: RecoveryCodeListSchema })

export const postUserOtpRecoveryCodesHandler = defineHandler({ response: RecoveryCodeListSchema })

export const postUserOtpSmsHandler = defineHandler({})

export const deleteUserOtpSmsHandler = defineHandler({})

export const postUserOtpSmsReceiveHandler = defineHandler({})

export const postUserOtpVerifyOtpHandler = defineHandler({ param: z.object({ otp: z.string() }) })

export const postUserdataValidateHandler = defineHandler({
  query: z.object({ userdata: z.string().exactOptional() }),
})

export const getUsersHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: UserListSchema,
})

export const postUsersHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: UserCreateInputSchema,
  response: UserSchema,
})

export const getUsersIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: UserSchema,
})

export const getUsersIdCustomdataHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const putVerifyEmailHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: VerifyEmailSchema,
})

export const postVerifyEmailHandler = defineHandler({
  query: z.object({
    login: z.string(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getVirtualCircuitsIdEventsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100000),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: EventSchema,
})

export const getVirtualCircuitsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: VirtualCircuitSchema,
})

export const putVirtualCircuitsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: VirtualCircuitUpdateInputSchema,
  response: VirtualCircuitSchema,
})

export const deleteVirtualCircuitsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: VirtualCircuitSchema,
})

export const getVirtualNetworksIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: VirtualNetworkSchema,
})

export const deleteVirtualNetworksIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: VirtualNetworkSchema,
})

export const getVrfsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: VrfSchema,
})

export const putVrfsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: VrfUpdateInputSchema,
  response: VrfSchema,
})

export const deleteVrfsIdHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const getVrfsIdIpsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: VrfIpReservationListSchema,
})

export const getVrfsVrfIdIpsIdHandler = defineHandler({
  param: z.object({ vrf_id: z.uuid(), id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: VrfIpReservationSchema,
})

export const getVrfsIdRoutesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: VrfRouteListSchema,
})

export const postVrfsIdRoutesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: VrfRouteCreateInputSchema,
  response: VrfRouteSchema,
})
