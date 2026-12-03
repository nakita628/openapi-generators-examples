import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CoordinatesSchema = Type.Object(
  { latitude: Type.Optional(Type.String()), longitude: Type.Optional(Type.String()) },
  { ref: 'Coordinates', examples: [{ latitude: 'latitude', longitude: 'longitude' }] },
)

export type Coordinates = Static<typeof CoordinatesSchema>

export const AddressSchema = Type.Object(
  {
    address: Type.String(),
    address2: Type.Optional(Type.String()),
    city: Type.Optional(Type.String()),
    coordinates: Type.Optional(CoordinatesSchema),
    country: Type.String(),
    state: Type.Optional(Type.String()),
    zip_code: Type.String(),
  },
  {
    ref: 'Address',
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
  },
)

export type Address = Static<typeof AddressSchema>

export const AttributeDataSchema = Type.Object(
  {
    latest: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag to know if the firmware set is the latest for the model and vendor',
        readOnly: true,
      }),
    ),
    model: Type.Optional(
      Type.String({
        description: 'Model on which this firmware set can be applied',
        readOnly: true,
      }),
    ),
    vendor: Type.Optional(
      Type.String({
        description: 'Vendor on which this firmware set can be applied',
        readOnly: true,
      }),
    ),
    plan: Type.Optional(
      Type.String({ description: 'Plan where the firmware set can be applied', readOnly: true }),
    ),
  },
  {
    ref: 'AttributeData',
    examples: [{ vendor: 'vendor', model: 'model', plan: 'plan', latest: true }],
  },
)

export type AttributeData = Static<typeof AttributeDataSchema>

export const AttributeSchema = Type.Object(
  {
    namespace: Type.Optional(Type.String({ description: 'Attribute namespace', readOnly: true })),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Datetime when the block was created.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Datetime when the block was updated.',
        readOnly: true,
      }),
    ),
    data: Type.Optional(AttributeDataSchema),
  },
  {
    ref: 'Attribute',
    examples: [
      {
        updated_at: '2000-01-23T04:56:07.000+00:00',
        data: { vendor: 'vendor', model: 'model', plan: 'plan', latest: true },
        namespace: 'namespace',
        created_at: '2000-01-23T04:56:07.000+00:00',
      },
    ],
  },
)

export type Attribute = Static<typeof AttributeSchema>

export const HrefSchema = Type.Object(
  { href: Type.String() },
  { ref: 'Href', examples: [{ href: 'href' }] },
)

export type Href = Static<typeof HrefSchema>

export const OrganizationSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    billing_address: Type.Optional(AddressSchema),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    credit_amount: Type.Optional(Type.Number()),
    customdata: Type.Optional(Type.Object({})),
    description: Type.Optional(Type.String()),
    enforce_2fa_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
      }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    logo: Type.Optional(Type.String()),
    members: Type.Optional(Type.Array(HrefSchema)),
    memberships: Type.Optional(Type.Array(HrefSchema)),
    name: Type.Optional(Type.String()),
    projects: Type.Optional(Type.Array(HrefSchema)),
    terms: Type.Optional(Type.Integer()),
    twitter: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    website: Type.Optional(Type.String()),
  },
  {
    ref: 'Organization',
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
  },
)

export type Organization = Static<typeof OrganizationSchema>

export const ProjectTypeSchema = Type.Union([Type.Literal('default'), Type.Literal('vmce')], {
  ref: 'Project_type',
  description:
    'The type of the project. Projects of type `vmce` are part of an in development feature and not available to all customers.',
})

export type ProjectType = Static<typeof ProjectTypeSchema>

export const ProjectSchema = Type.Object(
  {
    bgp_config: Type.Optional(HrefSchema),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    customdata: Type.Optional(Type.Object({})),
    devices: Type.Optional(Type.Array(HrefSchema)),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    invitations: Type.Optional(Type.Array(HrefSchema)),
    max_devices: Type.Optional(Type.Object({})),
    members: Type.Optional(Type.Array(HrefSchema)),
    memberships: Type.Optional(Type.Array(HrefSchema)),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 80,
        description:
          'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
      }),
    ),
    network_status: Type.Optional(Type.Object({})),
    organization: Type.Optional(OrganizationSchema),
    payment_method: Type.Optional(HrefSchema),
    ssh_keys: Type.Optional(Type.Array(HrefSchema)),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    volumes: Type.Optional(Type.Array(HrefSchema)),
    type: Type.Optional(ProjectTypeSchema),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'Project',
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
  },
)

export type Project = Static<typeof ProjectSchema>

export const AuthTokenProjectSchema = Type.Intersect(
  [ProjectSchema, Type.Object({}, { description: 'Available only for project tokens' })],
  { ref: 'AuthToken_project' },
)

export type AuthTokenProject = Static<typeof AuthTokenProjectSchema>

export const UserSchema = Type.Object(
  {
    avatar_thumb_url: Type.Optional(Type.String()),
    avatar_url: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    customdata: Type.Optional(Type.Object({})),
    default_organization_id: Type.Optional(Type.String({ format: 'uuid' })),
    default_project_id: Type.Optional(Type.String({ format: 'uuid' })),
    email: Type.Optional(Type.String()),
    emails: Type.Optional(Type.Array(HrefSchema)),
    first_name: Type.Optional(Type.String()),
    fraud_score: Type.Optional(Type.String()),
    full_name: Type.Optional(Type.String()),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    last_login_at: Type.Optional(Type.String({ format: 'date-time' })),
    last_name: Type.Optional(Type.String()),
    max_organizations: Type.Optional(Type.Integer()),
    max_projects: Type.Optional(Type.Integer()),
    phone_number: Type.Optional(Type.String()),
    short_id: Type.Optional(Type.String()),
    timezone: Type.Optional(Type.String()),
    two_factor_auth: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'User',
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
  },
)

export type User = Static<typeof UserSchema>

export const AuthTokenUserSchema = Type.Intersect(
  [UserSchema, Type.Object({}, { description: 'Available only for user tokens' })],
  { ref: 'AuthToken_user' },
)

export type AuthTokenUser = Static<typeof AuthTokenUserSchema>

export const AuthTokenSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String({ description: 'Available only for API keys' })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project: Type.Optional(AuthTokenProjectSchema),
    read_only: Type.Optional(Type.Boolean()),
    token: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    user: Type.Optional(AuthTokenUserSchema),
  },
  {
    ref: 'AuthToken',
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
  },
)

export type AuthToken = Static<typeof AuthTokenSchema>

export const AuthTokenInputSchema = Type.Object(
  { description: Type.Optional(Type.String()), read_only: Type.Optional(Type.Boolean()) },
  { ref: 'AuthTokenInput', examples: [{ read_only: true, description: 'description' }] },
)

export type AuthTokenInput = Static<typeof AuthTokenInputSchema>

export const AuthTokenListSchema = Type.Object(
  { api_keys: Type.Optional(Type.Array(AuthTokenSchema)) },
  {
    ref: 'AuthTokenList',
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
  },
)

export type AuthTokenList = Static<typeof AuthTokenListSchema>

export const BGPSessionInputAddressFamilySchema = Type.Union(
  [Type.Literal('ipv4'), Type.Literal('ipv6')],
  {
    ref: 'BGPSessionInput_address_family',
    description: 'Address family for BGP session.',
    examples: ['ipv4'],
  },
)

export type BGPSessionInputAddressFamily = Static<typeof BGPSessionInputAddressFamilySchema>

export const BGPSessionInputSchema = Type.Object(
  {
    address_family: Type.Optional(BGPSessionInputAddressFamilySchema),
    default_route: Type.Optional(
      Type.Boolean({ description: 'Set the default route policy.', default: false }),
    ),
  },
  { ref: 'BGPSessionInput', examples: [{ address_family: 'ipv4', default_route: false }] },
)

export type BGPSessionInput = Static<typeof BGPSessionInputSchema>

export const BatchSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    devices: Type.Optional(Type.Array(HrefSchema)),
    error_messages: Type.Optional(Type.Array(Type.String())),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project: Type.Optional(HrefSchema),
    quantity: Type.Optional(Type.Integer()),
    state: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'Batch',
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
  },
)

export type Batch = Static<typeof BatchSchema>

export const BatchesListSchema = Type.Object(
  { batches: Type.Optional(Type.Array(BatchSchema)) },
  {
    ref: 'BatchesList',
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
  },
)

export type BatchesList = Static<typeof BatchesListSchema>

export const BgpConfigDeploymentTypeSchema = Type.Union(
  [Type.Literal('global'), Type.Literal('local')],
  {
    ref: 'BgpConfig_deployment_type',
    description:
      'In a Local BGP deployment, a customer uses an internal ASN to control routes within a single Equinix Metal datacenter. This means that the routes are never advertised to the global Internet. Global BGP, on the other hand, requires a customer to have a registered ASN and IP space.\n',
    examples: ['local'],
  },
)

export type BgpConfigDeploymentType = Static<typeof BgpConfigDeploymentTypeSchema>

export const GlobalBgpRangeSchema = Type.Object(
  {
    address_family: Type.Optional(Type.Integer()),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project: Type.Optional(HrefSchema),
    range: Type.Optional(Type.String()),
  },
  {
    ref: 'GlobalBgpRange',
    examples: [
      {
        address_family: 6,
        project: { href: 'href' },
        range: 'range',
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  },
)

export type GlobalBgpRange = Static<typeof GlobalBgpRangeSchema>

export const BgpSessionAddressFamilySchema = Type.Union(
  [Type.Literal('ipv4'), Type.Literal('ipv6')],
  { ref: 'BgpSession_address_family' },
)

export type BgpSessionAddressFamily = Static<typeof BgpSessionAddressFamilySchema>

export const BgpSessionSchema = Type.Object(
  {
    address_family: BgpSessionAddressFamilySchema,
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    default_route: Type.Optional(Type.Boolean()),
    device: Type.Optional(HrefSchema),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    learned_routes: Type.Optional(
      Type.Array(Type.String({ description: 'IPv4 or IPv6 range', examples: ['10.32.16.0/31'] })),
    ),
    status: Type.Optional(
      Type.String({
        description:
          ' The status of the BGP Session. Multiple status values may be reported when the device is connected to multiple switches, one value per switch. Each status will start with "unknown" and progress to "up" or "down" depending on the connected device. Subsequent "unknown" values indicate a problem acquiring status from the switch. ',
      }),
    ),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'BgpSession',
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
  },
)

export type BgpSession = Static<typeof BgpSessionSchema>

export const BgpConfigStatusSchema = Type.Union(
  [Type.Literal('requested'), Type.Literal('enabled'), Type.Literal('disabled')],
  {
    ref: 'BgpConfig_status',
    description:
      'Status of the BGP Config. Status "requested" is valid only with the "global" deployment_type.',
  },
)

export type BgpConfigStatus = Static<typeof BgpConfigStatusSchema>

export const BgpConfigSchema = Type.Object(
  {
    asn: Type.Optional(
      Type.Integer({
        description:
          'Autonomous System Number. ASN is required with Global BGP. With Local BGP the private ASN, 65000, is assigned.',
        examples: [65000],
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    deployment_type: Type.Optional(BgpConfigDeploymentTypeSchema),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    max_prefix: Type.Optional(
      Type.Integer({
        description: 'The maximum number of route filters allowed per server',
        default: 10,
      }),
    ),
    md5: Type.Optional(
      Type.Union([
        Type.String({
          description: '(Optional) Password for BGP session in plaintext (not a checksum)',
        }),
        Type.Null(),
      ]),
    ),
    project: Type.Optional(HrefSchema),
    ranges: Type.Optional(
      Type.Array(GlobalBgpRangeSchema, {
        description: 'The IP block ranges associated to the ASN (Populated in Global BGP only)',
      }),
    ),
    requested_at: Type.Optional(Type.String({ format: 'date-time' })),
    route_object: Type.Optional(
      Type.String({
        description: 'Specifies AS-MACRO (aka AS-SET) to use when building client route filters',
      }),
    ),
    sessions: Type.Optional(
      Type.Array(BgpSessionSchema, {
        description:
          'The direct connections between neighboring routers that want to exchange routing information.',
      }),
    ),
    status: Type.Optional(BgpConfigStatusSchema),
  },
  {
    ref: 'BgpConfig',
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
  },
)

export type BgpConfig = Static<typeof BgpConfigSchema>

export const BgpConfigRequestInputDeploymentTypeSchema = Type.Union(
  [Type.Literal('local'), Type.Literal('global')],
  {
    ref: 'BgpConfigRequestInput_deployment_type',
    description:
      'Wether the BGP deployment is local or global. Local deployments are configured immediately. Global deployments will need to be reviewed by Equinix Metal engineers.',
    examples: ['local'],
  },
)

export type BgpConfigRequestInputDeploymentType = Static<
  typeof BgpConfigRequestInputDeploymentTypeSchema
>

export const BgpConfigRequestInputSchema = Type.Object(
  {
    asn: Type.Integer({
      minimum: 0,
      maximum: 4294967295,
      description: 'Autonomous System Number for local BGP deployment.',
      examples: [65000],
    }),
    deployment_type: BgpConfigRequestInputDeploymentTypeSchema,
    md5: Type.Optional(
      Type.String({
        pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d]{10,20}$',
        description:
          'The plaintext password to share between BGP neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
      }),
    ),
    use_case: Type.Optional(
      Type.String({
        description: 'A use case explanation (necessary for global BGP request review).',
      }),
    ),
  },
  {
    ref: 'BgpConfigRequestInput',
    examples: [{ use_case: 'use_case', deployment_type: 'local', asn: 65000, md5: 'md5' }],
  },
)

export type BgpConfigRequestInput = Static<typeof BgpConfigRequestInputSchema>

export const MetalGatewayStateSchema = Type.Union(
  [Type.Literal('ready'), Type.Literal('active'), Type.Literal('deleting')],
  {
    ref: 'MetalGateway_state',
    description:
      "The current state of the Metal Gateway. 'Ready' indicates the gateway record has been configured, but is currently not active on the network. 'Active' indicates the gateway has been configured on the network. 'Deleting' is a temporary state used to indicate that the gateway is in the process of being un-configured from the network, after which the gateway record will be deleted.",
  },
)

export type MetalGatewayState = Static<typeof MetalGatewayStateSchema>

export const MetalGatewayLiteSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    gateway_address: Type.Optional(
      Type.String({
        description:
          'The gateway address with subnet CIDR value for this Metal Gateway. For example, a Metal Gateway using an IP reservation with block 10.1.2.0/27 would have a gateway address of 10.1.2.1/27.',
        examples: ['10.1.2.1/27'],
      }),
    ),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    state: Type.Optional(MetalGatewayStateSchema),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    vlan: Type.Optional(
      Type.Integer({
        description: 'The VLAN id of the Virtual Network record associated to this Metal Gateway.',
        examples: [1001],
      }),
    ),
  },
  {
    ref: 'MetalGatewayLite',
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
  },
)

export type MetalGatewayLite = Static<typeof MetalGatewayLiteSchema>

export const VrfIpReservationTypeSchema = Type.Literal('vrf', { ref: 'VrfIpReservation_type' })

export type VrfIpReservationType = Static<typeof VrfIpReservationTypeSchema>

export const VrfVirtualCircuitStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('waiting_on_peering_details'),
    Type.Literal('activating'),
    Type.Literal('changing_peering_details'),
    Type.Literal('deactivating'),
    Type.Literal('deleting'),
    Type.Literal('active'),
    Type.Literal('expired'),
    Type.Literal('activation_failed'),
    Type.Literal('changing_peering_details_failed'),
    Type.Literal('deactivation_failed'),
    Type.Literal('delete_failed'),
  ],
  {
    ref: 'VrfVirtualCircuit_status',
    description:
      "The status changes of a VRF virtual circuit are generally the same as Virtual Circuits that aren't in a VRF. However, for VRF Virtual Circuits on Fabric VCs, the status will change to 'waiting_on_peering_details' once the Fabric service token associated with the virtual circuit has been redeemed on Fabric, and Metal has found the associated Fabric connection. At this point, users can update the subnet, MD5 password, customer IP and/or metal IP accordingly. For VRF Virtual Circuits on Dedicated Ports, we require all peering details to be set on creation of a VRF Virtual Circuit. The status will change to `changing_peering_details` whenever an active VRF Virtual Circuit has any of its peering details updated.",
  },
)

export type VrfVirtualCircuitStatus = Static<typeof VrfVirtualCircuitStatusSchema>

export const MetroSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
  },
  {
    ref: 'Metro',
    examples: [
      {
        country: 'country',
        code: 'code',
        name: 'name',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  },
)

export type Metro = Static<typeof MetroSchema>

export const VrfSchema = Type.Cyclic(
  {
    VrfVirtualCircuitSchema: Type.Object(
      {
        customer_ip: Type.Optional(
          Type.String({
            description:
              'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
            examples: ['12.0.0.2'],
          }),
        ),
        description: Type.Optional(Type.String()),
        id: Type.Optional(Type.String({ format: 'uuid' })),
        md5: Type.Optional(
          Type.String({
            description: 'The MD5 password for the BGP peering in plaintext (not a checksum).',
          }),
        ),
        metal_ip: Type.Optional(
          Type.String({
            description:
              'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
            examples: ['12.0.0.1'],
          }),
        ),
        name: Type.Optional(Type.String()),
        port: Type.Optional(HrefSchema),
        nni_vlan: Type.Optional(Type.Integer()),
        peer_asn: Type.Optional(
          Type.Integer({
            description: 'The peer ASN that will be used with the VRF on the Virtual Circuit.',
          }),
        ),
        project: Type.Optional(HrefSchema),
        speed: Type.Optional(Type.Integer({ description: 'integer representing bps speed' })),
        status: Type.Optional(VrfVirtualCircuitStatusSchema),
        subnet: Type.Optional(
          Type.String({
            description:
              'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP.',
            examples: ['12.0.0.0/30'],
          }),
        ),
        tags: Type.Optional(Type.Array(Type.String())),
        type: Type.Optional(VrfIpReservationTypeSchema),
        vrf: Type.Ref('VrfSchema'),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
      },
      {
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
      },
    ),
    VrfSchema: Type.Object(
      {
        id: Type.Optional(Type.String({ format: 'uuid' })),
        name: Type.Optional(Type.String()),
        description: Type.Optional(
          Type.String({ description: 'Optional field that can be set to describe the VRF' }),
        ),
        bill: Type.Optional(
          Type.Boolean({
            description:
              'True if the VRF is being billed. Usage will start when the first VRF Virtual Circuit is active, and will only stop when the VRF has been deleted.',
            default: false,
          }),
        ),
        bgp_dynamic_neighbors_enabled: Type.Optional(
          Type.Boolean({
            description: 'Toggle to enable the dynamic bgp neighbors feature on the VRF',
          }),
        ),
        bgp_dynamic_neighbors_export_route_map: Type.Optional(
          Type.Boolean({
            description: 'Toggle to export the VRF route-map to the dynamic bgp neighbors',
          }),
        ),
        bgp_dynamic_neighbors_bfd_enabled: Type.Optional(
          Type.Boolean({ description: 'Toggle BFD on dynamic bgp neighbors sessions' }),
        ),
        local_asn: Type.Optional(
          Type.Integer({ description: 'A 4-byte ASN associated with the VRF.' }),
        ),
        virtual_circuits: Type.Optional(
          Type.Array(Type.Ref('VrfVirtualCircuitSchema'), {
            description: 'Virtual circuits that are in the VRF',
          }),
        ),
        ip_ranges: Type.Optional(
          Type.Array(Type.String(), {
            description: 'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"].',
          }),
        ),
        project: Type.Optional(ProjectSchema),
        metro: Type.Optional(MetroSchema),
        created_by: Type.Optional(UserSchema),
        href: Type.Optional(Type.String()),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
        tags: Type.Optional(Type.Array(Type.String())),
      },
      {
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
      },
    ),
  },
  'VrfSchema',
  { ref: 'Vrf' },
)

export type Vrf = Static<typeof VrfSchema>

export const VrfVirtualCircuitSchema = Type.Cyclic(
  {
    VrfSchema: Type.Object(
      {
        id: Type.Optional(Type.String({ format: 'uuid' })),
        name: Type.Optional(Type.String()),
        description: Type.Optional(
          Type.String({ description: 'Optional field that can be set to describe the VRF' }),
        ),
        bill: Type.Optional(
          Type.Boolean({
            description:
              'True if the VRF is being billed. Usage will start when the first VRF Virtual Circuit is active, and will only stop when the VRF has been deleted.',
            default: false,
          }),
        ),
        bgp_dynamic_neighbors_enabled: Type.Optional(
          Type.Boolean({
            description: 'Toggle to enable the dynamic bgp neighbors feature on the VRF',
          }),
        ),
        bgp_dynamic_neighbors_export_route_map: Type.Optional(
          Type.Boolean({
            description: 'Toggle to export the VRF route-map to the dynamic bgp neighbors',
          }),
        ),
        bgp_dynamic_neighbors_bfd_enabled: Type.Optional(
          Type.Boolean({ description: 'Toggle BFD on dynamic bgp neighbors sessions' }),
        ),
        local_asn: Type.Optional(
          Type.Integer({ description: 'A 4-byte ASN associated with the VRF.' }),
        ),
        virtual_circuits: Type.Optional(
          Type.Array(Type.Ref('VrfVirtualCircuitSchema'), {
            description: 'Virtual circuits that are in the VRF',
          }),
        ),
        ip_ranges: Type.Optional(
          Type.Array(Type.String(), {
            description: 'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"].',
          }),
        ),
        project: Type.Optional(ProjectSchema),
        metro: Type.Optional(MetroSchema),
        created_by: Type.Optional(UserSchema),
        href: Type.Optional(Type.String()),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
        tags: Type.Optional(Type.Array(Type.String())),
      },
      {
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
      },
    ),
    VrfVirtualCircuitSchema: Type.Object(
      {
        customer_ip: Type.Optional(
          Type.String({
            description:
              'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
            examples: ['12.0.0.2'],
          }),
        ),
        description: Type.Optional(Type.String()),
        id: Type.Optional(Type.String({ format: 'uuid' })),
        md5: Type.Optional(
          Type.String({
            description: 'The MD5 password for the BGP peering in plaintext (not a checksum).',
          }),
        ),
        metal_ip: Type.Optional(
          Type.String({
            description:
              'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
            examples: ['12.0.0.1'],
          }),
        ),
        name: Type.Optional(Type.String()),
        port: Type.Optional(HrefSchema),
        nni_vlan: Type.Optional(Type.Integer()),
        peer_asn: Type.Optional(
          Type.Integer({
            description: 'The peer ASN that will be used with the VRF on the Virtual Circuit.',
          }),
        ),
        project: Type.Optional(HrefSchema),
        speed: Type.Optional(Type.Integer({ description: 'integer representing bps speed' })),
        status: Type.Optional(VrfVirtualCircuitStatusSchema),
        subnet: Type.Optional(
          Type.String({
            description:
              'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP.',
            examples: ['12.0.0.0/30'],
          }),
        ),
        tags: Type.Optional(Type.Array(Type.String())),
        type: Type.Optional(VrfIpReservationTypeSchema),
        vrf: Type.Ref('VrfSchema'),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
      },
      {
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
      },
    ),
  },
  'VrfVirtualCircuitSchema',
  { ref: 'VrfVirtualCircuit' },
)

export type VrfVirtualCircuit = Static<typeof VrfVirtualCircuitSchema>

export const VrfIpReservationSchema = Type.Object(
  {
    address_family: Type.Optional(Type.Integer()),
    cidr: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_by: Type.Optional(HrefSchema),
    details: Type.Optional(Type.String()),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    metal_gateway: Type.Optional(MetalGatewayLiteSchema),
    netmask: Type.Optional(Type.String()),
    network: Type.Optional(Type.String()),
    project: Type.Optional(ProjectSchema),
    state: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    type: VrfIpReservationTypeSchema,
    vrf: VrfSchema,
    public: Type.Optional(Type.Boolean()),
    management: Type.Optional(Type.Boolean()),
    manageable: Type.Optional(Type.Boolean()),
    customdata: Type.Optional(Type.Object({})),
    bill: Type.Optional(Type.Boolean()),
    project_lite: Type.Optional(ProjectSchema),
    address: Type.Optional(Type.String()),
    gateway: Type.Optional(Type.String()),
    metro: Type.Optional(MetroSchema),
  },
  {
    ref: 'VrfIpReservation',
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
  },
)

export type VrfIpReservation = Static<typeof VrfIpReservationSchema>

export const VirtualNetworkSchema = Type.Object(
  {
    assigned_to: Type.Optional(HrefSchema),
    assigned_to_virtual_circuit: Type.Optional(
      Type.Boolean({
        description: 'True if the virtual network is attached to a virtual circuit. False if not.',
      }),
    ),
    description: Type.Optional(Type.String()),
    facility: Type.Optional(HrefSchema),
    href: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    instances: Type.Optional(
      Type.Array(HrefSchema, {
        description: 'A list of instances with ports currently associated to this Virtual Network.',
      }),
    ),
    metal_gateways: Type.Optional(
      Type.Array(MetalGatewayLiteSchema, {
        description: 'A list of metal gateways currently associated to this Virtual Network.',
      }),
    ),
    metro: Type.Optional(HrefSchema),
    metro_code: Type.Optional(
      Type.String({
        description: 'The Metro code of the metro in which this Virtual Network is defined.',
      }),
    ),
    vxlan: Type.Optional(Type.Integer()),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'VirtualNetwork',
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
  },
)

export type VirtualNetwork = Static<typeof VirtualNetworkSchema>

export const VrfMetalGatewaySchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_by: Type.Optional(HrefSchema),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    ip_reservation: Type.Optional(VrfIpReservationSchema),
    project: Type.Optional(ProjectSchema),
    state: Type.Optional(MetalGatewayStateSchema),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    virtual_network: Type.Optional(VirtualNetworkSchema),
    vrf: Type.Optional(VrfSchema),
  },
  {
    ref: 'VrfMetalGateway',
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
  },
)

export type VrfMetalGateway = Static<typeof VrfMetalGatewaySchema>

export const BgpDynamicNeighborStateSchema = Type.Union(
  [
    Type.Literal('active'),
    Type.Literal('deleting'),
    Type.Literal('pending'),
    Type.Literal('ready'),
  ],
  { ref: 'BgpDynamicNeighbor_state', readOnly: true },
)

export type BgpDynamicNeighborState = Static<typeof BgpDynamicNeighborStateSchema>

export const UserLimitedSchema = Type.Object(
  {
    avatar_thumb_url: Type.Optional(
      Type.String({ description: 'Avatar thumbnail URL of the User' }),
    ),
    avatar_url: Type.Optional(Type.String({ description: 'Avatar URL of the User' })),
    full_name: Type.Optional(Type.String({ description: 'Full name of the User' })),
    href: Type.Optional(Type.String({ description: 'API URL uniquely representing the User' })),
    id: Type.String({ format: 'uuid', description: 'ID of the User' }),
  },
  {
    ref: 'UserLimited',
    examples: [
      {
        avatar_thumb_url: 'avatar_thumb_url',
        full_name: 'full_name',
        avatar_url: 'avatar_url',
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  },
)

export type UserLimited = Static<typeof UserLimitedSchema>

export const BgpDynamicNeighborSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The unique identifier for the resource',
        examples: ['aea82f16-57ec-412c-9523-b7f2b27635b2'],
        readOnly: true,
      }),
    ),
    bgp_neighbor_asn: Type.Optional(
      Type.Integer({ description: 'The ASN of the dynamic BGP neighbor', examples: [12345] }),
    ),
    bgp_neighbor_range: Type.Optional(
      Type.String({
        description: 'Network range of the dynamic BGP neighbor in CIDR format',
        examples: ['192.168.1.0/25'],
      }),
    ),
    metal_gateway: Type.Optional(VrfMetalGatewaySchema),
    state: Type.Optional(BgpDynamicNeighborStateSchema),
    href: Type.Optional(
      Type.String({
        examples: ['/bgp-dynamic-neighbors/aea82f16-57ec-412c-9523-b7f2b27635b2'],
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(UserLimitedSchema),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'BgpDynamicNeighbor',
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
  },
)

export type BgpDynamicNeighbor = Static<typeof BgpDynamicNeighborSchema>

export const BgpDynamicNeighborCreateInputSchema = Type.Object(
  {
    bgp_neighbor_range: Type.String({
      description: 'Network range of the dynamic BGP neighbor in CIDR format',
      examples: ['192.168.1.0/25'],
    }),
    bgp_neighbor_asn: Type.Integer({
      description: 'The ASN of the dynamic BGP neighbor',
      examples: [12345],
    }),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'BgpDynamicNeighborCreateInput',
    examples: [
      { bgp_neighbor_asn: 12345, bgp_neighbor_range: '192.168.1.0/25', tags: ['tags', 'tags'] },
    ],
  },
)

export type BgpDynamicNeighborCreateInput = Static<typeof BgpDynamicNeighborCreateInputSchema>

export const MetaSchema = Type.Object(
  {
    first: Type.Optional(HrefSchema),
    last: Type.Optional(HrefSchema),
    next: Type.Optional(HrefSchema),
    previous: Type.Optional(HrefSchema),
    self: Type.Optional(HrefSchema),
    total: Type.Optional(Type.Integer()),
    current_page: Type.Optional(Type.Integer()),
    last_page: Type.Optional(Type.Integer()),
  },
  {
    ref: 'Meta',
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
  },
)

export type Meta = Static<typeof MetaSchema>

export const BgpDynamicNeighborListSchema = Type.Object(
  {
    bgp_dynamic_neighbors: Type.Optional(Type.Array(BgpDynamicNeighborSchema)),
    meta: Type.Optional(MetaSchema),
  },
  {
    ref: 'BgpDynamicNeighborList',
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
  },
)

export type BgpDynamicNeighborList = Static<typeof BgpDynamicNeighborListSchema>

export const BgpRouteSchema = Type.Object(
  {
    exact: Type.Optional(Type.Boolean()),
    route: Type.Optional(Type.String({ examples: ['10.32.16.0/31'] })),
  },
  { ref: 'BgpRoute' },
)

export type BgpRoute = Static<typeof BgpRouteSchema>

export const BgpNeighborDataSchema = Type.Object(
  {
    address_family: Type.Optional(
      Type.Integer({
        description: 'Address Family for IP Address. Accepted values are 4 or 6',
        examples: [4],
      }),
    ),
    customer_as: Type.Optional(
      Type.Integer({
        description:
          "The customer's ASN. In a local BGP deployment, this will be an internal ASN used to route within the data center. For a global BGP deployment, this will be the your own ASN, configured when you set up BGP for your project.",
        examples: [65000],
      }),
    ),
    customer_ip: Type.Optional(
      Type.String({
        description:
          "The device's IP address. For an IPv4 BGP session, this is typically the private bond0 address for the device.",
        examples: ['10.32.16.1 (IPv4) or 2604:1380:4111:2700::1 (IPv6)'],
      }),
    ),
    md5_enabled: Type.Optional(
      Type.Boolean({ description: 'True if an MD5 password is configured for the project.' }),
    ),
    md5_password: Type.Optional(
      Type.String({ description: 'The MD5 password configured for the project, if set.' }),
    ),
    multihop: Type.Optional(
      Type.Boolean({ description: 'True when the BGP session should be configured as multihop.' }),
    ),
    peer_as: Type.Optional(
      Type.Integer({
        description: 'The Peer ASN to use when configuring BGP on your device.',
        examples: [65530],
      }),
    ),
    peer_ips: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of one or more IP addresses to use for the Peer IP section of your BGP configuration. For non-multihop sessions, this will typically be a single gateway address for the device. For multihop sessions, it will be a list of IPs.',
        examples: [['169.254.255.1', '169.254.255.2']],
      }),
    ),
    routes_in: Type.Optional(
      Type.Array(BgpRouteSchema, {
        description: 'A list of project subnets',
        examples: [[{ exact: true, route: '10.32.16.0/31' }]],
      }),
    ),
    routes_out: Type.Optional(
      Type.Array(BgpRouteSchema, {
        description:
          'A list of outgoing routes. Only populated if the BGP session has default route enabled.',
        examples: [[{ exact: true, route: '0.0.0.0/0' }]],
      }),
    ),
  },
  {
    ref: 'BgpNeighborData',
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
  },
)

export type BgpNeighborData = Static<typeof BgpNeighborDataSchema>

export const BgpSessionListSchema = Type.Object(
  { bgp_sessions: Type.Optional(Type.Array(BgpSessionSchema)) },
  {
    ref: 'BgpSessionList',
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
  },
)

export type BgpSessionList = Static<typeof BgpSessionListSchema>

export const BgpSessionNeighborsSchema = Type.Object(
  {
    bgp_neighbors: Type.Optional(
      Type.Array(BgpNeighborDataSchema, { description: 'A list of BGP session neighbor data' }),
    ),
  },
  {
    ref: 'BgpSessionNeighbors',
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
  },
)

export type BgpSessionNeighbors = Static<typeof BgpSessionNeighborsSchema>

export const CapacityCheckPerFacilityInfoSchema = Type.Object(
  {
    available: Type.Optional(Type.Boolean()),
    facility: Type.Optional(Type.String()),
    plan: Type.Optional(Type.String()),
    quantity: Type.Optional(Type.String()),
  },
  {
    ref: 'CapacityCheckPerFacilityInfo',
    examples: [{ quantity: 'quantity', available: true, facility: 'facility', plan: 'plan' }],
  },
)

export type CapacityCheckPerFacilityInfo = Static<typeof CapacityCheckPerFacilityInfoSchema>

export const CapacityCheckPerFacilityListSchema = Type.Object(
  { servers: Type.Optional(Type.Array(CapacityCheckPerFacilityInfoSchema)) },
  {
    ref: 'CapacityCheckPerFacilityList',
    examples: [
      {
        servers: [
          { quantity: 'quantity', available: true, facility: 'facility', plan: 'plan' },
          { quantity: 'quantity', available: true, facility: 'facility', plan: 'plan' },
        ],
      },
    ],
  },
)

export type CapacityCheckPerFacilityList = Static<typeof CapacityCheckPerFacilityListSchema>

export const CapacityCheckPerMetroInfoSchema = Type.Object(
  {
    available: Type.Optional(
      Type.Boolean({
        description:
          'Returns true if there is enough capacity in the metro to fulfill the quantity set. Returns false if there is not enough.',
      }),
    ),
    metro: Type.Optional(
      Type.String({ description: 'The metro ID or code sent to check capacity.' }),
    ),
    plan: Type.Optional(
      Type.String({ description: 'The plan ID or slug sent to check capacity.' }),
    ),
    quantity: Type.Optional(
      Type.String({ description: 'The number of servers sent to check capacity.' }),
    ),
  },
  {
    ref: 'CapacityCheckPerMetroInfo',
    examples: [{ quantity: 'quantity', metro: 'metro', available: true, plan: 'plan' }],
  },
)

export type CapacityCheckPerMetroInfo = Static<typeof CapacityCheckPerMetroInfoSchema>

export const CapacityCheckPerMetroListSchema = Type.Object(
  { servers: Type.Optional(Type.Array(CapacityCheckPerMetroInfoSchema)) },
  {
    ref: 'CapacityCheckPerMetroList',
    examples: [
      {
        servers: [
          { quantity: 'quantity', metro: 'metro', available: true, plan: 'plan' },
          { quantity: 'quantity', metro: 'metro', available: true, plan: 'plan' },
        ],
      },
    ],
  },
)

export type CapacityCheckPerMetroList = Static<typeof CapacityCheckPerMetroListSchema>

export const ServerInfoSchema = Type.Object(
  {
    facility: Type.Optional(Type.String({ deprecated: true })),
    metro: Type.Optional(
      Type.String({ description: 'The metro ID or code to check the capacity in.' }),
    ),
    plan: Type.Optional(
      Type.String({ description: 'The plan ID or slug to check the capacity of.' }),
    ),
    quantity: Type.Optional(
      Type.String({ description: 'The number of servers to check the capacity of.' }),
    ),
  },
  {
    ref: 'ServerInfo',
    examples: [{ quantity: 'quantity', metro: 'metro', facility: 'facility', plan: 'plan' }],
  },
)

export type ServerInfo = Static<typeof ServerInfoSchema>

export const CapacityInputSchema = Type.Object(
  { servers: Type.Optional(Type.Array(ServerInfoSchema)) },
  {
    ref: 'CapacityInput',
    examples: [
      {
        servers: [
          { quantity: 'quantity', metro: 'metro', facility: 'facility', plan: 'plan' },
          { quantity: 'quantity', metro: 'metro', facility: 'facility', plan: 'plan' },
        ],
      },
    ],
  },
)

export type CapacityInput = Static<typeof CapacityInputSchema>

export const CapacityLevelPerBaremetalSchema = Type.Object(
  { level: Type.Optional(Type.String()) },
  { ref: 'CapacityLevelPerBaremetal', examples: [{ level: 'level' }] },
)

export type CapacityLevelPerBaremetal = Static<typeof CapacityLevelPerBaremetalSchema>

export const CapacityListSchema = Type.Object(
  {
    capacity: Type.Optional(
      Type.Record(Type.String(), Type.Record(Type.String(), CapacityLevelPerBaremetalSchema)),
    ),
  },
  { ref: 'CapacityList', examples: [{ capacity: { key: { key: { level: 'level' } } } }] },
)

export type CapacityList = Static<typeof CapacityListSchema>

export const CapacityReportSchema = Type.Record(
  Type.String(),
  Type.Record(Type.String(), CapacityLevelPerBaremetalSchema),
  { ref: 'CapacityReport' },
)

export type CapacityReport = Static<typeof CapacityReportSchema>

export const ComponentSchema = Type.Object(
  {
    uuid: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Component UUID',
        examples: ['0516463a-47ee-4809-9a66-ece8c740eed9'],
        readOnly: true,
      }),
    ),
    vendor: Type.Optional(
      Type.String({ description: 'Component vendor', examples: ['equinix'], readOnly: true }),
    ),
    model: Type.Optional(
      Type.Array(Type.String({ examples: ['romed8hm3'] }), {
        description: 'List of models where this component version can be applied',
        readOnly: true,
      }),
    ),
    filename: Type.Optional(Type.String({ description: 'name of the file', readOnly: true })),
    version: Type.Optional(
      Type.String({ description: 'Version of the component', examples: ['1.5.0'], readOnly: true }),
    ),
    component: Type.Optional(
      Type.String({ description: 'Component type', examples: ['bmc'], readOnly: true }),
    ),
    checksum: Type.Optional(Type.String({ description: 'File checksum', readOnly: true })),
    upstream_url: Type.Optional(
      Type.String({ description: 'Location of the file', readOnly: true }),
    ),
    repository_url: Type.Optional(
      Type.String({ description: 'Location of the file in the repository', readOnly: true }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Datetime when the block was created.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Datetime when the block was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Component',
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
  },
)

export type Component = Static<typeof ComponentSchema>

export const CreateEmailInputSchema = Type.Object(
  { address: Type.String() },
  { ref: 'CreateEmailInput', examples: [{ address: 'address' }] },
)

export type CreateEmailInput = Static<typeof CreateEmailInputSchema>

export const SelfServiceReservationItemRequestSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number()),
    metro_id: Type.Optional(Type.String({ format: 'uuid' })),
    plan_id: Type.Optional(Type.String({ format: 'uuid' })),
    quantity: Type.Optional(Type.Integer()),
    term: Type.Optional(Type.String()),
  },
  {
    ref: 'SelfServiceReservationItemRequest',
    examples: [
      {
        amount: 0.8008282,
        metro_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        quantity: 6,
        term: 'term',
        plan_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  },
)

export type SelfServiceReservationItemRequest = Static<
  typeof SelfServiceReservationItemRequestSchema
>

export const CreateSelfServiceReservationRequestPeriodCountSchema = Type.Union(
  [Type.Literal(12), Type.Literal(36)],
  { ref: 'CreateSelfServiceReservationRequest_period_count' },
)

export type CreateSelfServiceReservationRequestPeriodCount = Static<
  typeof CreateSelfServiceReservationRequestPeriodCountSchema
>

export const CreateSelfServiceReservationRequestPeriodUnitSchema = Type.Literal('monthly', {
  ref: 'CreateSelfServiceReservationRequest_period_unit',
})

export type CreateSelfServiceReservationRequestPeriodUnit = Static<
  typeof CreateSelfServiceReservationRequestPeriodUnitSchema
>

export const CreateSelfServiceReservationRequestPeriodSchema = Type.Object(
  {
    count: Type.Optional(CreateSelfServiceReservationRequestPeriodCountSchema),
    unit: Type.Optional(CreateSelfServiceReservationRequestPeriodUnitSchema),
  },
  { ref: 'CreateSelfServiceReservationRequest_period', examples: [{ unit: null, count: null }] },
)

export type CreateSelfServiceReservationRequestPeriod = Static<
  typeof CreateSelfServiceReservationRequestPeriodSchema
>

export const CreateSelfServiceReservationRequestSchema = Type.Object(
  {
    item: Type.Optional(Type.Array(SelfServiceReservationItemRequestSchema)),
    notes: Type.Optional(Type.String()),
    period: Type.Optional(CreateSelfServiceReservationRequestPeriodSchema),
    start_date: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'CreateSelfServiceReservationRequest',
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
  },
)

export type CreateSelfServiceReservationRequest = Static<
  typeof CreateSelfServiceReservationRequestSchema
>

export const DedicatedPortCreateInputModeSchema = Type.Union(
  [Type.Literal('standard'), Type.Literal('tunnel')],
  {
    ref: 'DedicatedPortCreateInput_mode',
    description:
      "The mode of the interconnection (only relevant to Dedicated Ports). Fabric VCs won't have this field. Can be either 'standard' or 'tunnel'.\n  The default mode of an interconnection on a Dedicated Port is 'standard'. The mode can only be changed when there are no associated virtual circuits on the interconnection.\n  In tunnel mode, an 802.1q tunnel is added to a port to send/receive double tagged packets from server instances.",
    examples: ['standard'],
  },
)

export type DedicatedPortCreateInputMode = Static<typeof DedicatedPortCreateInputModeSchema>

export const DedicatedPortCreateInputTypeSchema = Type.Literal('dedicated', {
  ref: 'DedicatedPortCreateInput_type',
  description:
    "When requesting for a dedicated port, the value of this field should be 'dedicated'.",
})

export type DedicatedPortCreateInputType = Static<typeof DedicatedPortCreateInputTypeSchema>

export const DedicatedPortCreateInputSchema = Type.Object(
  {
    billing_account_name: Type.Optional(
      Type.String({ description: 'The billing account name of the Equinix Fabric account.' }),
    ),
    contact_email: Type.Optional(
      Type.String({
        format: 'email',
        description:
          'The preferred email used for communication and notifications about the Equinix Fabric interconnection. Required when using a Project API key. Optional and defaults to the primary user email address when using a User API key.',
      }),
    ),
    description: Type.Optional(Type.String()),
    metro: Type.String({
      description:
        'A Metro ID or code. For interconnections with Dedicated Ports, this will be the location of the issued Dedicated Ports.',
    }),
    mode: Type.Optional(DedicatedPortCreateInputModeSchema),
    name: Type.String(),
    project: Type.Optional(Type.String()),
    redundancy: Type.String({ description: "Either 'primary' or 'redundant'." }),
    speed: Type.Optional(
      Type.Integer({
        description:
          'A interconnection speed, in bps, mbps, or gbps. For Dedicated Ports, this can be 10Gbps or 100Gbps.',
        examples: [10000000000],
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
    type: DedicatedPortCreateInputTypeSchema,
    use_case: Type.Optional(
      Type.String({ description: 'The intended use case of the dedicated port.' }),
    ),
  },
  { ref: 'DedicatedPortCreateInput' },
)

export type DedicatedPortCreateInput = Static<typeof DedicatedPortCreateInputSchema>

export const UserLiteSchema = Type.Object(
  {
    avatar_thumb_url: Type.Optional(
      Type.String({ description: 'Avatar thumbnail URL of the User' }),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the user was created' }),
    ),
    email: Type.Optional(Type.String({ description: 'Primary email address of the User' })),
    first_name: Type.Optional(Type.String({ description: 'First name of the User' })),
    full_name: Type.Optional(Type.String({ description: 'Full name of the User' })),
    href: Type.Optional(Type.String({ description: 'API URL uniquely representing the User' })),
    id: Type.String({ format: 'uuid', description: 'ID of the User' }),
    last_name: Type.Optional(Type.String({ description: 'Last name of the User' })),
    short_id: Type.String({ description: 'Short ID of the User' }),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the user details were last updated' }),
    ),
  },
  { ref: 'UserLite' },
)

export type UserLite = Static<typeof UserLiteSchema>

export const DeviceCreatedBySchema = Type.Intersect(
  [UserLiteSchema, Type.Object({}, { description: 'The user that created the device.' })],
  { ref: 'Device_created_by' },
)

export type DeviceCreatedBy = Static<typeof DeviceCreatedBySchema>

export const FacilityFeaturesInnerSchema = Type.Union(
  [
    Type.Literal('baremetal'),
    Type.Literal('backend_transfer'),
    Type.Literal('layer_2'),
    Type.Literal('global_ipv4'),
    Type.Literal('ibx'),
  ],
  { ref: 'Facility_features_inner' },
)

export type FacilityFeaturesInner = Static<typeof FacilityFeaturesInnerSchema>

export const DeviceMetroSchema = Type.Intersect(
  [MetroSchema, Type.Object({}, { description: 'The metro the facility is in' })],
  { ref: 'Device_metro' },
)

export type DeviceMetro = Static<typeof DeviceMetroSchema>

export const FacilitySchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    code: Type.Optional(Type.String()),
    features: Type.Optional(
      Type.Array(FacilityFeaturesInnerSchema, {
        examples: [['baremetal', 'backend_transfer', 'global_ipv4']],
      }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    ip_ranges: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IP ranges registered in facility. Can be used for GeoIP location',
        examples: [['2604:1380::/36', '147.75.192.0/21']],
      }),
    ),
    metro: Type.Optional(DeviceMetroSchema),
    name: Type.Optional(Type.String()),
  },
  {
    ref: 'Facility',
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
  },
)

export type Facility = Static<typeof FacilitySchema>

export const PlanAvailableInInnerPriceSchema = Type.Object(
  { hour: Type.Optional(Type.Number({ examples: [1.23] })) },
  { ref: 'Plan_available_in_inner_price', examples: [{ hour: 1.23 }] },
)

export type PlanAvailableInInnerPrice = Static<typeof PlanAvailableInInnerPriceSchema>

export const PlanAvailableInInnerSchema = Type.Object(
  {
    href: Type.Optional(Type.String({ description: 'href to the Facility' })),
    price: Type.Optional(PlanAvailableInInnerPriceSchema),
  },
  { ref: 'Plan_available_in_inner', examples: [{ price: { hour: 1.23 }, href: 'href' }] },
)

export type PlanAvailableInInner = Static<typeof PlanAvailableInInnerSchema>

export const PlanAvailableInMetrosInnerSchema = Type.Object(
  {
    href: Type.Optional(Type.String({ description: 'href to the Metro' })),
    price: Type.Optional(PlanAvailableInInnerPriceSchema),
  },
  { ref: 'Plan_available_in_metros_inner', examples: [{ price: { hour: 1.23 }, href: 'href' }] },
)

export type PlanAvailableInMetrosInner = Static<typeof PlanAvailableInMetrosInnerSchema>

export const PlanDeploymentTypesInnerSchema = Type.Union(
  [Type.Literal('on_demand'), Type.Literal('spot_market')],
  { ref: 'Plan_deployment_types_inner' },
)

export type PlanDeploymentTypesInner = Static<typeof PlanDeploymentTypesInnerSchema>

export const PlanSpecsCpusInnerSchema = Type.Object(
  { count: Type.Optional(Type.Integer()), type: Type.Optional(Type.String()) },
  { ref: 'Plan_specs_cpus_inner', examples: [{ count: 6, type: 'type' }] },
)

export type PlanSpecsCpusInner = Static<typeof PlanSpecsCpusInnerSchema>

export const PlanSpecsMemorySchema = Type.Object(
  { total: Type.Optional(Type.String()) },
  { ref: 'Plan_specs_memory', examples: [{ total: 'total' }] },
)

export type PlanSpecsMemory = Static<typeof PlanSpecsMemorySchema>

export const PlanSpecsDrivesInnerCategorySchema = Type.Union(
  [Type.Literal('boot'), Type.Literal('cache'), Type.Literal('storage')],
  { ref: 'Plan_specs_drives_inner_category' },
)

export type PlanSpecsDrivesInnerCategory = Static<typeof PlanSpecsDrivesInnerCategorySchema>

export const PlanSpecsDrivesInnerSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
    size: Type.Optional(Type.String({ examples: ['3.84TB'] })),
    category: Type.Optional(PlanSpecsDrivesInnerCategorySchema),
  },
  {
    ref: 'Plan_specs_drives_inner',
    examples: [{ size: '3.84TB', count: 1, type: 'type', category: null }],
  },
)

export type PlanSpecsDrivesInner = Static<typeof PlanSpecsDrivesInnerSchema>

export const PlanSpecsNicsInnerSchema = Type.Object(
  { count: Type.Optional(Type.Integer({ examples: [2] })), type: Type.Optional(Type.String()) },
  { ref: 'Plan_specs_nics_inner', examples: [{ count: 2, type: 'type' }] },
)

export type PlanSpecsNicsInner = Static<typeof PlanSpecsNicsInnerSchema>

export const PlanSpecsFeaturesSchema = Type.Object(
  {
    raid: Type.Optional(Type.Boolean()),
    txt: Type.Optional(Type.Boolean()),
    uefi: Type.Optional(Type.Boolean()),
  },
  { ref: 'Plan_specs_features', examples: [{ txt: true, uefi: true, raid: true }] },
)

export type PlanSpecsFeatures = Static<typeof PlanSpecsFeaturesSchema>

export const PlanSpecsSchema = Type.Object(
  {
    cpus: Type.Optional(Type.Array(PlanSpecsCpusInnerSchema)),
    memory: Type.Optional(PlanSpecsMemorySchema),
    drives: Type.Optional(Type.Array(PlanSpecsDrivesInnerSchema)),
    nics: Type.Optional(Type.Array(PlanSpecsNicsInnerSchema)),
    features: Type.Optional(PlanSpecsFeaturesSchema),
  },
  {
    ref: 'Plan_specs',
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
  },
)

export type PlanSpecs = Static<typeof PlanSpecsSchema>

export const PlanTypeSchema = Type.Union(
  [Type.Literal('standard'), Type.Literal('workload_optimized'), Type.Literal('custom')],
  { ref: 'Plan_type', description: 'The plan type' },
)

export type PlanType = Static<typeof PlanTypeSchema>

export const PlanSchema = Type.Object(
  {
    available_in: Type.Optional(
      Type.Array(PlanAvailableInInnerSchema, {
        description:
          'Shows which facilities the plan is available in, and the facility-based price if it is different from the default price.',
      }),
    ),
    available_in_metros: Type.Optional(
      Type.Array(PlanAvailableInMetrosInnerSchema, {
        description:
          'Shows which metros the plan is available in, and the metro-based price if it is different from the default price.',
      }),
    ),
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Categories of the plan, like compute or storage. A Plan can belong to multiple categories.',
      }),
    ),
    class: Type.Optional(Type.String({ examples: ['m3.large.x86'] })),
    description: Type.Optional(Type.String()),
    deployment_types: Type.Optional(
      Type.Array(PlanDeploymentTypesInnerSchema, { minItems: 0, uniqueItems: true }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    legacy: Type.Optional(Type.Boolean({ description: 'Deprecated. Always return false' })),
    line: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    pricing: Type.Optional(Type.Object({})),
    slug: Type.Optional(Type.String({ examples: ['m3.large.x86'] })),
    specs: Type.Optional(PlanSpecsSchema),
    type: Type.Optional(PlanTypeSchema),
  },
  {
    ref: 'Plan',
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
  },
)

export type Plan = Static<typeof PlanSchema>

export const IPAssignmentMetroSchema = Type.Intersect(
  [MetroSchema, Type.Object({}, { description: 'The metro the IP address is in' })],
  { ref: 'IPAssignment_metro' },
)

export type IPAssignmentMetro = Static<typeof IPAssignmentMetroSchema>

export const ParentBlockSchema = Type.Object(
  {
    cidr: Type.Optional(Type.Integer()),
    href: Type.Optional(Type.String()),
    netmask: Type.Optional(Type.String()),
    network: Type.Optional(Type.String()),
  },
  {
    ref: 'ParentBlock',
    examples: [{ netmask: 'netmask', cidr: 2, href: 'href', network: 'network' }],
  },
)

export type ParentBlock = Static<typeof ParentBlockSchema>

export const IPAssignmentStateSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('active'), Type.Literal('deleting')],
  {
    ref: 'IPAssignment_state',
    description:
      'Only set when this is a Metal Gateway Elastic IP Assignment.\n\nDescribes the current configuration state of this IP on the network.\n',
  },
)

export type IPAssignmentState = Static<typeof IPAssignmentStateSchema>

export const IPAssignmentTypeSchema = Type.Literal('IPAssignment', { ref: 'IPAssignment_type' })

export type IPAssignmentType = Static<typeof IPAssignmentTypeSchema>

export const IPAssignmentSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    address_family: Type.Optional(Type.Integer()),
    assigned_to: Type.Optional(HrefSchema),
    cidr: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    enabled: Type.Optional(Type.Boolean()),
    gateway: Type.Optional(Type.String()),
    global_ip: Type.Optional(Type.Boolean()),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    manageable: Type.Optional(Type.Boolean()),
    management: Type.Optional(Type.Boolean()),
    metro: Type.Optional(IPAssignmentMetroSchema),
    netmask: Type.Optional(Type.String()),
    network: Type.Optional(Type.String()),
    parent_block: Type.Optional(ParentBlockSchema),
    public: Type.Optional(Type.Boolean()),
    state: Type.Optional(IPAssignmentStateSchema),
    next_hop: Type.Optional(
      Type.String({
        format: 'ipv4',
        description:
          'Only set when this is a Metal Gateway Elastic IP Assignment.\n\nThe IP address within the Metal Gateway to which requests to the Elastic IP are forwarded.\n',
      }),
    ),
    type: Type.Optional(IPAssignmentTypeSchema),
  },
  {
    ref: 'IPAssignment',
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
  },
)

export type IPAssignment = Static<typeof IPAssignmentSchema>

export const BondPortDataSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'ID of the bonding port' })),
    name: Type.Optional(
      Type.String({ description: 'Name of the port interface for the bond ("bond0")' }),
    ),
  },
  { ref: 'BondPortData', examples: [{ name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }] },
)

export type BondPortData = Static<typeof BondPortDataSchema>

export const PortDataSchema = Type.Object(
  {
    mac: Type.Optional(Type.String({ description: 'MAC address is set for NetworkPort ports' })),
    bonded: Type.Optional(
      Type.Boolean({
        description:
          'Bonded is true for NetworkPort ports in a bond and NetworkBondPort ports that are active',
      }),
    ),
  },
  { ref: 'PortData', examples: [{ bonded: true, mac: 'mac' }] },
)

export type PortData = Static<typeof PortDataSchema>

export const PortTypeSchema = Type.Union(
  [Type.Literal('NetworkPort'), Type.Literal('NetworkBondPort')],
  {
    ref: 'Port_type',
    description:
      'Type is either "NetworkBondPort" for bond ports or "NetworkPort" for bondable ethernet ports',
  },
)

export type PortType = Static<typeof PortTypeSchema>

export const PortNetworkTypeSchema = Type.Union(
  [
    Type.Literal('layer2-bonded'),
    Type.Literal('layer2-individual'),
    Type.Literal('layer3'),
    Type.Literal('hybrid'),
    Type.Literal('hybrid-bonded'),
  ],
  { ref: 'Port_network_type', description: 'Composite network type of the bond' },
)

export type PortNetworkType = Static<typeof PortNetworkTypeSchema>

export const PortSchema = Type.Object(
  {
    bond: Type.Optional(BondPortDataSchema),
    data: Type.Optional(PortDataSchema),
    disbond_operation_supported: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether or not the bond can be broken on the port (when applicable).',
      }),
    ),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String({ examples: ['bond0'] })),
    type: Type.Optional(PortTypeSchema),
    network_type: Type.Optional(PortNetworkTypeSchema),
    native_virtual_network: Type.Optional(VirtualNetworkSchema),
    virtual_networks: Type.Optional(Type.Array(HrefSchema)),
  },
  {
    ref: 'Port',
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
  },
)

export type Port = Static<typeof PortSchema>

export const OperatingSystemSchema = Type.Object(
  {
    distro: Type.Optional(Type.String()),
    distro_label: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    licensed: Type.Optional(
      Type.Boolean({ description: 'Licenced OS is priced according to pricing property' }),
    ),
    name: Type.Optional(Type.String()),
    preinstallable: Type.Optional(
      Type.Boolean({
        description:
          'Servers can be already preinstalled with OS in order to shorten provision time.',
      }),
    ),
    pricing: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'This object contains price per time unit and optional multiplier value if licence price depends on hardware plan or components (e.g. number of cores)',
        },
      ),
    ),
    provisionable_on: Type.Optional(Type.Array(Type.String())),
    slug: Type.Optional(Type.String()),
    version: Type.Optional(Type.String()),
    default_operating_system: Type.Optional(
      Type.Boolean({ description: 'Default operating system for the distro.', readOnly: true }),
    ),
  },
  {
    ref: 'OperatingSystem',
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
  },
)

export type OperatingSystem = Static<typeof OperatingSystemSchema>

export const DeviceActionsInnerSchema = Type.Object(
  { type: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'Device_actions_inner', examples: [{ name: 'name', type: 'type' }] },
)

export type DeviceActionsInner = Static<typeof DeviceActionsInnerSchema>

export const DeviceProjectLiteSchema = Type.Intersect(
  [HrefSchema, Type.Object({}, { description: 'Lite version of project object when included' })],
  { ref: 'Device_project_lite' },
)

export type DeviceProjectLite = Static<typeof DeviceProjectLiteSchema>

export const EventSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    interpolated: Type.Optional(Type.String()),
    relationships: Type.Optional(Type.Array(HrefSchema)),
    state: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    modified_by: Type.Optional(Type.Object({})),
    ip: Type.Optional(Type.String()),
  },
  {
    ref: 'Event',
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
  },
)

export type Event = Static<typeof EventSchema>

export const DeviceStateSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('provisioning'),
    Type.Literal('deprovisioning'),
    Type.Literal('reinstalling'),
    Type.Literal('active'),
    Type.Literal('inactive'),
    Type.Literal('failed'),
    Type.Literal('powering_on'),
    Type.Literal('powering_off'),
    Type.Literal('deleted'),
  ],
  {
    ref: 'Device_state',
    description:
      "The current state the instance is in.\n\n* When an instance is initially created it will be in the `queued` state until it is picked up by the provisioner.\n* Once provisioning has begun on the instance it's state will move to `provisioning`.\n* When an instance is deleted, it will move to `deprovisioning` state until the deprovision is completed and the instance state moves to `deleted`.\n* If an instance fails to provision or deprovision it will move to `failed` state.\n* Once an instance has completed provisioning it will move to `active` state.\n* If an instance is currently powering off or powering on it will move to `powering_off` or `powering_on` states respectively. \n* When the instance is powered off completely it will move to the `inactive` state.\n* When an instance is powered on completely it will move to the `active` state.\n* Using the reinstall action to install a new OS on the instance will cause the instance state to change to `reinstalling`.\n* When the reinstall action is complete the instance will move to `active` state.",
  },
)

export type DeviceState = Static<typeof DeviceStateSchema>

export const PartitionSchema = Type.Object(
  {
    label: Type.Optional(Type.String()),
    number: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.String()),
  },
  { ref: 'Partition', examples: [{ number: 3, size: 'size', label: 'label' }] },
)

export type Partition = Static<typeof PartitionSchema>

export const DiskSchema = Type.Object(
  {
    device: Type.Optional(Type.String()),
    wipeTable: Type.Optional(Type.Boolean()),
    partitions: Type.Optional(Type.Array(PartitionSchema)),
  },
  {
    ref: 'Disk',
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
  },
)

export type Disk = Static<typeof DiskSchema>

export const RaidSchema = Type.Object(
  {
    devices: Type.Optional(Type.Array(Type.String())),
    level: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Raid', examples: [{ devices: ['devices', 'devices'], level: 'level', name: 'name' }] },
)

export type Raid = Static<typeof RaidSchema>

export const MountSchema = Type.Object(
  {
    device: Type.Optional(Type.String()),
    format: Type.Optional(Type.String()),
    point: Type.Optional(Type.String()),
    options: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'Mount',
    examples: [
      { format: 'format', options: ['options', 'options'], device: 'device', point: 'point' },
    ],
  },
)

export type Mount = Static<typeof MountSchema>

export const FilesystemSchema = Type.Object(
  { mount: Type.Optional(MountSchema) },
  {
    ref: 'Filesystem',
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
  },
)

export type Filesystem = Static<typeof FilesystemSchema>

export const StorageSchema = Type.Object(
  {
    disks: Type.Optional(Type.Array(DiskSchema)),
    raid: Type.Optional(Type.Array(RaidSchema)),
    filesystems: Type.Optional(Type.Array(FilesystemSchema)),
  },
  {
    ref: 'Storage',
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
  },
)

export type Storage = Static<typeof StorageSchema>

export const DeviceSchema = Type.Cyclic(
  {
    HardwareReservationSchema: Type.Object(
      {
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        custom_rate: Type.Optional(
          Type.Number({
            description: 'Amount that will be charged for every billing_cycle.',
            examples: [1050.5],
          }),
        ),
        device: Type.Optional(Type.Ref('DeviceSchema')),
        facility: Type.Optional(FacilitySchema),
        href: Type.Optional(Type.String()),
        id: Type.Optional(Type.String({ format: 'uuid' })),
        need_of_service: Type.Optional(
          Type.Boolean({
            description: 'Whether this Device requires assistance from Equinix Metal.',
          }),
        ),
        plan: Type.Optional(PlanSchema),
        project: Type.Optional(ProjectSchema),
        provisionable: Type.Optional(
          Type.Boolean({
            description:
              "Whether the reserved server is provisionable or not. Spare devices can't be provisioned unless they are activated first.",
          }),
        ),
        short_id: Type.Optional(Type.String({ description: 'Short version of the ID.' })),
        spare: Type.Optional(
          Type.Boolean({
            description:
              'Whether the Hardware Reservation is a spare. Spare Hardware Reservations are used when a Hardware Reservations requires service from Equinix Metal',
          }),
        ),
        switch_uuid: Type.Optional(
          Type.String({
            description:
              'Switch short id. This can be used to determine if two devices are connected to the same switch, for example.',
          }),
        ),
        termination_time: Type.Optional(
          Type.String({ format: 'date-time', description: 'Expiration date for the reservation.' }),
        ),
      },
      {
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
      },
    ),
    DeviceSchema: Type.Object(
      {
        always_pxe: Type.Optional(Type.Boolean()),
        billing_cycle: Type.Optional(Type.String()),
        bonding_mode: Type.Optional(Type.Integer()),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        created_by: Type.Optional(DeviceCreatedBySchema),
        customdata: Type.Optional(Type.Any({ default: {} })),
        description: Type.Optional(Type.String()),
        facility: Type.Optional(FacilitySchema),
        firmware_set_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'The UUID of the firmware set to associate with the device.',
          }),
        ),
        hardware_reservation: Type.Optional(Type.Ref('HardwareReservationSchema')),
        hostname: Type.Optional(Type.String()),
        href: Type.Optional(Type.String()),
        id: Type.Optional(Type.String({ format: 'uuid' })),
        image_url: Type.Optional(Type.String()),
        ip_addresses: Type.Optional(Type.Array(IPAssignmentSchema)),
        ipxe_script_url: Type.Optional(Type.String()),
        iqn: Type.Optional(Type.String()),
        locked: Type.Optional(
          Type.Boolean({
            description: 'Prevents accidental deletion of this resource when set to true.',
          }),
        ),
        metro: Type.Optional(DeviceMetroSchema),
        network_frozen: Type.Optional(
          Type.Boolean({
            description:
              'Whether network mode changes such as converting to/from Layer2 or Layer3 networking, bonding or disbonding network interfaces are permitted for the device.',
          }),
        ),
        network_ports: Type.Optional(
          Type.Array(PortSchema, {
            description:
              'By default, servers at Equinix Metal are configured in a “bonded” mode using LACP (Link Aggregation Control Protocol). Each 2-NIC server is configured with a single bond (namely bond0) with both interfaces eth0 and eth1 as members of the bond in a default Layer 3 mode. Some device plans may have a different number of ports and bonds available.',
          }),
        ),
        operating_system: Type.Optional(OperatingSystemSchema),
        actions: Type.Optional(
          Type.Array(DeviceActionsInnerSchema, {
            description: 'Actions supported by the device instance.',
          }),
        ),
        plan: Type.Optional(PlanSchema),
        project: Type.Optional(ProjectSchema),
        project_lite: Type.Optional(DeviceProjectLiteSchema),
        provisioning_events: Type.Optional(Type.Array(EventSchema)),
        provisioning_percentage: Type.Optional(
          Type.Number({ description: 'Only visible while device provisioning' }),
        ),
        root_password: Type.Optional(
          Type.String({
            description:
              'Root password is automatically generated when server is provisioned and it is removed after 24 hours',
          }),
        ),
        short_id: Type.Optional(Type.String()),
        spot_instance: Type.Optional(
          Type.Boolean({ description: 'Whether or not the device is a spot instance.' }),
        ),
        spot_price_max: Type.Optional(
          Type.Number({
            description:
              'The maximum price per hour you are willing to pay to keep this spot\ninstance.  If you are outbid, the termination will be set allowing two\nminutes before shutdown.',
          }),
        ),
        ssh_keys: Type.Optional(Type.Array(HrefSchema)),
        state: Type.Optional(DeviceStateSchema),
        storage: Type.Optional(StorageSchema),
        switch_uuid: Type.Optional(
          Type.String({
            description:
              'Switch short id. This can be used to determine if two devices are\nconnected to the same switch, for example.',
          }),
        ),
        tags: Type.Optional(Type.Array(Type.String())),
        termination_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "When the device will be terminated. If you don't supply timezone info, the timestamp is assumed to be in UTC.\n\nThis is commonly set in advance for\nephemeral spot market instances but this field may also be set with\non-demand and reservation instances to automatically delete the resource\nat a given time. The termination time can also be used to release a\nhardware reservation instance at a given time, keeping the reservation\nopen for other uses.  On a spot market device, the termination time will\nbe set automatically when outbid.",
            examples: ['2021-09-03T16:32:00+03:00'],
          }),
        ),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
        user: Type.Optional(Type.String()),
        userdata: Type.Optional(Type.String()),
        volumes: Type.Optional(Type.Array(HrefSchema)),
        sos: Type.Optional(
          Type.String({
            description:
              'Hostname used to connect to the instance via the SOS (Serial over SSH) out-of-band console.',
          }),
        ),
      },
      {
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
      },
    ),
  },
  'DeviceSchema',
  { ref: 'Device' },
)

export type Device = Static<typeof DeviceSchema>

export const HardwareReservationSchema = Type.Cyclic(
  {
    DeviceSchema: Type.Object(
      {
        always_pxe: Type.Optional(Type.Boolean()),
        billing_cycle: Type.Optional(Type.String()),
        bonding_mode: Type.Optional(Type.Integer()),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        created_by: Type.Optional(DeviceCreatedBySchema),
        customdata: Type.Optional(Type.Any({ default: {} })),
        description: Type.Optional(Type.String()),
        facility: Type.Optional(FacilitySchema),
        firmware_set_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'The UUID of the firmware set to associate with the device.',
          }),
        ),
        hardware_reservation: Type.Optional(Type.Ref('HardwareReservationSchema')),
        hostname: Type.Optional(Type.String()),
        href: Type.Optional(Type.String()),
        id: Type.Optional(Type.String({ format: 'uuid' })),
        image_url: Type.Optional(Type.String()),
        ip_addresses: Type.Optional(Type.Array(IPAssignmentSchema)),
        ipxe_script_url: Type.Optional(Type.String()),
        iqn: Type.Optional(Type.String()),
        locked: Type.Optional(
          Type.Boolean({
            description: 'Prevents accidental deletion of this resource when set to true.',
          }),
        ),
        metro: Type.Optional(DeviceMetroSchema),
        network_frozen: Type.Optional(
          Type.Boolean({
            description:
              'Whether network mode changes such as converting to/from Layer2 or Layer3 networking, bonding or disbonding network interfaces are permitted for the device.',
          }),
        ),
        network_ports: Type.Optional(
          Type.Array(PortSchema, {
            description:
              'By default, servers at Equinix Metal are configured in a “bonded” mode using LACP (Link Aggregation Control Protocol). Each 2-NIC server is configured with a single bond (namely bond0) with both interfaces eth0 and eth1 as members of the bond in a default Layer 3 mode. Some device plans may have a different number of ports and bonds available.',
          }),
        ),
        operating_system: Type.Optional(OperatingSystemSchema),
        actions: Type.Optional(
          Type.Array(DeviceActionsInnerSchema, {
            description: 'Actions supported by the device instance.',
          }),
        ),
        plan: Type.Optional(PlanSchema),
        project: Type.Optional(ProjectSchema),
        project_lite: Type.Optional(DeviceProjectLiteSchema),
        provisioning_events: Type.Optional(Type.Array(EventSchema)),
        provisioning_percentage: Type.Optional(
          Type.Number({ description: 'Only visible while device provisioning' }),
        ),
        root_password: Type.Optional(
          Type.String({
            description:
              'Root password is automatically generated when server is provisioned and it is removed after 24 hours',
          }),
        ),
        short_id: Type.Optional(Type.String()),
        spot_instance: Type.Optional(
          Type.Boolean({ description: 'Whether or not the device is a spot instance.' }),
        ),
        spot_price_max: Type.Optional(
          Type.Number({
            description:
              'The maximum price per hour you are willing to pay to keep this spot\ninstance.  If you are outbid, the termination will be set allowing two\nminutes before shutdown.',
          }),
        ),
        ssh_keys: Type.Optional(Type.Array(HrefSchema)),
        state: Type.Optional(DeviceStateSchema),
        storage: Type.Optional(StorageSchema),
        switch_uuid: Type.Optional(
          Type.String({
            description:
              'Switch short id. This can be used to determine if two devices are\nconnected to the same switch, for example.',
          }),
        ),
        tags: Type.Optional(Type.Array(Type.String())),
        termination_time: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "When the device will be terminated. If you don't supply timezone info, the timestamp is assumed to be in UTC.\n\nThis is commonly set in advance for\nephemeral spot market instances but this field may also be set with\non-demand and reservation instances to automatically delete the resource\nat a given time. The termination time can also be used to release a\nhardware reservation instance at a given time, keeping the reservation\nopen for other uses.  On a spot market device, the termination time will\nbe set automatically when outbid.",
            examples: ['2021-09-03T16:32:00+03:00'],
          }),
        ),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
        user: Type.Optional(Type.String()),
        userdata: Type.Optional(Type.String()),
        volumes: Type.Optional(Type.Array(HrefSchema)),
        sos: Type.Optional(
          Type.String({
            description:
              'Hostname used to connect to the instance via the SOS (Serial over SSH) out-of-band console.',
          }),
        ),
      },
      {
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
      },
    ),
    HardwareReservationSchema: Type.Object(
      {
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        custom_rate: Type.Optional(
          Type.Number({
            description: 'Amount that will be charged for every billing_cycle.',
            examples: [1050.5],
          }),
        ),
        device: Type.Optional(Type.Ref('DeviceSchema')),
        facility: Type.Optional(FacilitySchema),
        href: Type.Optional(Type.String()),
        id: Type.Optional(Type.String({ format: 'uuid' })),
        need_of_service: Type.Optional(
          Type.Boolean({
            description: 'Whether this Device requires assistance from Equinix Metal.',
          }),
        ),
        plan: Type.Optional(PlanSchema),
        project: Type.Optional(ProjectSchema),
        provisionable: Type.Optional(
          Type.Boolean({
            description:
              "Whether the reserved server is provisionable or not. Spare devices can't be provisioned unless they are activated first.",
          }),
        ),
        short_id: Type.Optional(Type.String({ description: 'Short version of the ID.' })),
        spare: Type.Optional(
          Type.Boolean({
            description:
              'Whether the Hardware Reservation is a spare. Spare Hardware Reservations are used when a Hardware Reservations requires service from Equinix Metal',
          }),
        ),
        switch_uuid: Type.Optional(
          Type.String({
            description:
              'Switch short id. This can be used to determine if two devices are connected to the same switch, for example.',
          }),
        ),
        termination_time: Type.Optional(
          Type.String({ format: 'date-time', description: 'Expiration date for the reservation.' }),
        ),
      },
      {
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
      },
    ),
  },
  'HardwareReservationSchema',
  { ref: 'HardwareReservation' },
)

export type HardwareReservation = Static<typeof HardwareReservationSchema>

export const DeviceCreateInputBillingCycleSchema = Type.Union(
  [Type.Literal('hourly'), Type.Literal('daily'), Type.Literal('monthly'), Type.Literal('yearly')],
  { ref: 'DeviceCreateInput_billing_cycle', description: 'The billing cycle of the device.' },
)

export type DeviceCreateInputBillingCycle = Static<typeof DeviceCreateInputBillingCycleSchema>

export const IPAddressAddressFamilySchema = Type.Union([Type.Literal(4), Type.Literal(6)], {
  ref: 'IPAddress_address_family',
  description: 'Address Family for IP Address',
  examples: [4],
})

export type IPAddressAddressFamily = Static<typeof IPAddressAddressFamilySchema>

export const IPAddressSchema = Type.Object(
  {
    address_family: Type.Optional(IPAddressAddressFamilySchema),
    cidr: Type.Optional(
      Type.Integer({
        description:
          'Cidr Size for the IP Block created. Valid values depends on the operating system being provisioned. (28..32 for IPv4 addresses, 124..127 for IPv6 addresses)',
        examples: [28],
      }),
    ),
    ip_reservations: Type.Optional(
      Type.Array(Type.String(), {
        description: 'UUIDs of any IP reservations to use when assigning IPs',
      }),
    ),
    public: Type.Optional(
      Type.Boolean({
        description: 'Address Type for IP Address',
        examples: [false],
        default: true,
      }),
    ),
  },
  { ref: 'IPAddress' },
)

export type IPAddress = Static<typeof IPAddressSchema>

export const SSHKeyInputSchema = Type.Object(
  {
    key: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'SSHKeyInput', examples: [{ label: 'label', key: 'key', tags: ['tags', 'tags'] }] },
)

export type SSHKeyInput = Static<typeof SSHKeyInputSchema>

export const DeviceCreateInputSchema = Type.Object(
  {
    always_pxe: Type.Optional(
      Type.Boolean({
        description:
          'When true, devices with a `custom_ipxe` OS will always boot to iPXE. The\ndefault setting of false ensures that iPXE will be used on only the\nfirst boot.',
        default: false,
      }),
    ),
    billing_cycle: Type.Optional(DeviceCreateInputBillingCycleSchema),
    customdata: Type.Optional(
      Type.Any({
        description:
          'Customdata is an arbitrary JSON value that can be accessed via the\nmetadata service.',
        default: {},
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Any description of the device or how it will be used. This may be used\nto inform other API consumers with project access.',
      }),
    ),
    features: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The features attribute allows you to optionally specify what features your server should have.\n\nIn the API shorthand syntax, all features listed are `required`:\n\n```\n{ "features": ["tpm"] }\n```\n\nAlternatively, if you do not require a certain feature, but would prefer to be assigned a server with that feature if there are any available, you may specify that feature with a `preferred` value. The request will not fail if we have no servers with that feature in our inventory. The API offers an alternative syntax for mixing preferred and required features:\n\n```\n{ "features": { "tpm": "required", "raid": "preferred" } }\n```\n\nThe request will only fail if there are no available servers matching the required `tpm` criteria.',
      }),
    ),
    hardware_reservation_id: Type.Optional(
      Type.String({
        description:
          'The Hardware Reservation UUID to provision. Alternatively, `next-available` can be specified to select from any of the available hardware reservations. An error will be returned if the requested reservation option is not available.\n\nSee [Reserved Hardware](https://metal.equinix.com/developers/docs/deploy/reserved/) for more details.',
        examples: ['next-available'],
        default: '',
      }),
    ),
    hostname: Type.Optional(
      Type.String({
        description:
          'The hostname to use within the operating system. The same hostname may be used on multiple devices within a project.',
      }),
    ),
    ip_addresses: Type.Optional(
      Type.Array(IPAddressSchema, {
        description:
          'The `ip_addresses attribute will allow you to specify the addresses you want created with your device.\n\nThe default value configures public IPv4, public IPv6, and private IPv4.\n\nPrivate IPv4 address is required. When specifying `ip_addresses`, one of the array items must enable private IPv4.\n\nSome operating systems require public IPv4 address. In those cases you will receive an error message if public IPv4 is not enabled.\n\nFor example, to only configure your server with a private IPv4 address, you can send `{ "ip_addresses": [{ "address_family": 4, "public": false }] }`.\n\nIt is possible to request a subnet size larger than a `/30` by assigning addresses using the UUID(s) of ip_reservations in your project.\n\nFor example, `{ "ip_addresses": [..., {"address_family": 4, "public": true, "ip_reservations": ["uuid1", "uuid2"]}] }`\n\nTo access a server without public IPs, you can use our Out-of-Band console access (SOS) or proxy through another server in the project with public IPs enabled.',
        default: [
          { address_family: 4, public: true },
          { address_family: 4, public: false },
          { address_family: 6, public: true },
        ],
      }),
    ),
    ipxe_script_url: Type.Optional(
      Type.String({
        description:
          'When set, the device will chainload an iPXE Script at boot fetched from the supplied URL.\n\nSee [Custom iPXE](https://metal.equinix.com/developers/docs/operating-systems/custom-ipxe/) for more details.',
        externalDocs: {
          url: 'https://metal.equinix.com/developers/docs/operating-systems/custom-ipxe/',
        },
      }),
    ),
    locked: Type.Optional(
      Type.Boolean({
        description: 'Whether the device should be locked, preventing accidental deletion.',
        default: false,
      }),
    ),
    network_frozen: Type.Optional(
      Type.Boolean({
        description: 'If true, this instance can not be converted to a different network type.',
      }),
    ),
    no_ssh_keys: Type.Optional(
      Type.Boolean({
        description:
          'Overrides default behaviour of attaching all of the organization members ssh keys and project ssh keys to device if no specific keys specified',
        default: false,
      }),
    ),
    operating_system: Type.String({
      description:
        'The slug of the operating system to provision. Check the Equinix Metal operating system documentation for rules that may be imposed per operating system, including restrictions on IP address options and device plans.',
    }),
    plan: Type.String({
      description: 'The slug of the device plan to provision.',
      examples: ['c3.large.x86'],
    }),
    private_ipv4_subnet_size: Type.Optional(
      Type.Integer({
        description:
          'Deprecated. Use ip_addresses. Subnet range for addresses allocated to this device.',
        default: 28,
      }),
    ),
    project_ssh_keys: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          "A list of UUIDs identifying the device parent project\nthat should be authorized to access this device (typically\nvia /root/.ssh/authorized_keys). These keys will also appear in the device metadata.\n\nIf no SSH keys are specified (`user_ssh_keys`, `project_ssh_keys`, and `ssh_keys` are all empty lists or omitted),\nall parent project keys, parent project members keys and organization members keys will be included. This behaviour can\nbe changed with 'no_ssh_keys' option to omit any SSH key being added.\n",
      }),
    ),
    public_ipv4_subnet_size: Type.Optional(
      Type.Integer({
        description:
          'Deprecated. Use ip_addresses. Subnet range for addresses allocated to this device. Your project must have addresses available for a non-default request.',
        default: 31,
      }),
    ),
    spot_instance: Type.Optional(
      Type.Boolean({
        description:
          'Create a spot instance. Spot instances are created with a maximum bid price. If the bid price is not met, the spot instance will be terminated as indicated by the `termination_time` field.',
      }),
    ),
    spot_price_max: Type.Optional(
      Type.Number({
        description: 'The maximum amount to bid for a spot instance.',
        examples: [1.23],
      }),
    ),
    ssh_keys: Type.Optional(
      Type.Array(SSHKeyInputSchema, {
        description:
          'A list of new or existing project ssh_keys\nthat should be authorized to access this device (typically\nvia /root/.ssh/authorized_keys). These keys will also\nappear in the device metadata.\n\nThese keys are added in addition to any keys defined by\n  `project_ssh_keys` and `user_ssh_keys`.\n',
      }),
    ),
    storage: Type.Optional(StorageSchema),
    tags: Type.Optional(Type.Array(Type.String())),
    termination_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "When the device will be terminated. If you don't supply timezone info, the timestamp is assumed to be in UTC.\n\nThis is commonly set in advance for\nephemeral spot market instances but this field may also be set with\non-demand and reservation instances to automatically delete the resource\nat a given time. The termination time can also be used to release a\nhardware reservation instance at a given time, keeping the reservation\nopen for other uses.  On a spot market device, the termination time will\nbe set automatically when outbid.\n",
        examples: ['2021-09-03T16:32:00+03:00'],
      }),
    ),
    user_ssh_keys: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          "A list of UUIDs identifying the users\nthat should be authorized to access this device (typically\nvia /root/.ssh/authorized_keys).  These keys will also\nappear in the device metadata.\n\nThe users must be members of the project or organization.\n\nIf no SSH keys are specified (`user_ssh_keys`, `project_ssh_keys`, and `ssh_keys` are all empty lists or omitted),\nall parent project keys, parent project members keys and organization members keys will be included. This behaviour can\nbe changed with 'no_ssh_keys' option to omit any SSH key being added.\n",
      }),
    ),
    userdata: Type.Optional(
      Type.String({
        description:
          'The userdata presented in the metadata service for this device.  Userdata is fetched and interpreted by the operating system installed on the device. Acceptable formats are determined by the operating system, with the exception of a special iPXE enabling syntax which is handled before the operating system starts.\n\nSee [Server User Data](https://metal.equinix.com/developers/docs/servers/user-data/) and [Provisioning with Custom iPXE](https://metal.equinix.com/developers/docs/operating-systems/custom-ipxe/#provisioning-with-custom-ipxe) for more details.',
        externalDocs: { url: 'https://metal.equinix.com/developers/docs/servers/user-data/' },
      }),
    ),
  },
  { ref: 'DeviceCreateInput' },
)

export type DeviceCreateInput = Static<typeof DeviceCreateInputSchema>

export const DeviceHealthRollupHealthRollupSchema = Type.Union(
  [Type.Literal('ok'), Type.Literal('warning'), Type.Literal('critical')],
  { ref: 'DeviceHealthRollup_health_rollup', description: 'Health Status', readOnly: true },
)

export type DeviceHealthRollupHealthRollup = Static<typeof DeviceHealthRollupHealthRollupSchema>

export const DeviceHealthRollupSchema = Type.Object(
  {
    health_rollup: Type.Optional(DeviceHealthRollupHealthRollupSchema),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Last update of health status.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'DeviceHealthRollup',
    description: 'Represents a Device Health Status',
    examples: [{ health_rollup: null, updated_at: '2000-01-23T04:56:07.000+00:00' }],
  },
)

export type DeviceHealthRollup = Static<typeof DeviceHealthRollupSchema>

export const FacilityInputSchema = Type.Object(
  {
    facility: Type.Array(Type.String(), {
      description:
        'The datacenter where the device should be created.\n\nEither metro or facility must be provided.\n\nThe API will accept either a single facility `{ "facility": "f1" }`, or it can be instructed to create the device in the best available datacenter `{ "facility": "any" }`.\n\nAdditionally it is possible to set a prioritized location selection. For example `{ "facility": ["f3", "f2", "any"] }` can be used to prioritize `f3` and then `f2` before accepting `any` facility. If none of the facilities provided have availability for the requested device the request will fail.',
      examples: [['sv15']],
      deprecated: true,
    }),
  },
  { ref: 'FacilityInput' },
)

export type FacilityInput = Static<typeof FacilityInputSchema>

export const DeviceCreateInFacilityInputSchema = Type.Intersect(
  [FacilityInputSchema, DeviceCreateInputSchema],
  { ref: 'DeviceCreateInFacilityInput' },
)

export type DeviceCreateInFacilityInput = Static<typeof DeviceCreateInFacilityInputSchema>

export const MetroInputSchema = Type.Object(
  {
    metro: Type.String({
      description:
        'Metro code or ID of where the instance should be provisioned in.\nEither metro or facility must be provided.',
      examples: ['sv'],
    }),
  },
  { ref: 'MetroInput' },
)

export type MetroInput = Static<typeof MetroInputSchema>

export const DeviceCreateInMetroInputSchema = Type.Intersect(
  [MetroInputSchema, DeviceCreateInputSchema],
  { ref: 'DeviceCreateInMetroInput' },
)

export type DeviceCreateInMetroInput = Static<typeof DeviceCreateInMetroInputSchema>

export const DeviceListSchema = Type.Object(
  { devices: Type.Optional(Type.Array(DeviceSchema)), meta: Type.Optional(MetaSchema) },
  {
    ref: 'DeviceList',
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
  },
)

export type DeviceList = Static<typeof DeviceListSchema>

export const DeviceUpdateInputSchema = Type.Object(
  {
    always_pxe: Type.Optional(Type.Boolean()),
    billing_cycle: Type.Optional(Type.String()),
    customdata: Type.Optional(Type.Any({ default: {} })),
    description: Type.Optional(Type.String()),
    hostname: Type.Optional(Type.String()),
    firmware_set_id: Type.Optional(Type.String()),
    ipxe_script_url: Type.Optional(Type.String()),
    locked: Type.Optional(
      Type.Boolean({
        description: 'Whether the device should be locked, preventing accidental deletion.',
      }),
    ),
    network_frozen: Type.Optional(
      Type.Boolean({
        description: 'If true, this instance can not be converted to a different network type.',
      }),
    ),
    spot_instance: Type.Optional(
      Type.Boolean({
        description: 'Can be set to false to convert a spot-market instance to on-demand.',
        externalDocs: {
          url: 'https://metal.equinix.com/developers/docs/deploy/spot-market/#converting-a-spot-market-server-to-on-demand',
        },
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
    userdata: Type.Optional(Type.String()),
  },
  {
    ref: 'DeviceUpdateInput',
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
  },
)

export type DeviceUpdateInput = Static<typeof DeviceUpdateInputSchema>

export const DeviceUsageSchema = Type.Object(
  {
    quantity: Type.Optional(Type.String()),
    total: Type.Optional(Type.String()),
    unit: Type.Optional(Type.String()),
  },
  { ref: 'DeviceUsage', examples: [{ total: 'total', unit: 'unit', quantity: 'quantity' }] },
)

export type DeviceUsage = Static<typeof DeviceUsageSchema>

export const DeviceUsageListSchema = Type.Object(
  { usages: Type.Optional(Type.Array(DeviceUsageSchema)) },
  {
    ref: 'DeviceUsageList',
    examples: [
      {
        usages: [
          { total: 'total', unit: 'unit', quantity: 'quantity' },
          { total: 'total', unit: 'unit', quantity: 'quantity' },
        ],
      },
    ],
  },
)

export type DeviceUsageList = Static<typeof DeviceUsageListSchema>

export const EmailSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    default: Type.Optional(Type.Boolean()),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    verified: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'Email',
    examples: [
      {
        default: true,
        address: 'address',
        verified: true,
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  },
)

export type Email = Static<typeof EmailSchema>

export const EmailInputSchema = Type.Object(
  { address: Type.String(), default: Type.Optional(Type.Boolean()) },
  { ref: 'EmailInput', examples: [{ default: true, address: 'address' }] },
)

export type EmailInput = Static<typeof EmailInputSchema>

export const EntitlementSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    feature_access: Type.Optional(Type.Object({})),
    href: Type.Optional(Type.String()),
    id: Type.String({ format: 'uuid' }),
    instance_quota: Type.Optional(Type.Object({})),
    ip_quota: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.String()),
    project_quota: Type.Optional(Type.Integer({ default: 0 })),
    slug: Type.String(),
    volume_limits: Type.Optional(Type.Object({})),
    volume_quota: Type.Optional(Type.Object({})),
    weight: Type.Integer(),
  },
  { ref: 'Entitlement' },
)

export type Entitlement = Static<typeof EntitlementSchema>

export const ErrorSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'A description of the error that caused the request to fail.' }),
    ),
    errors: Type.Optional(
      Type.Array(
        Type.String({ description: 'An error message that contributed to the request failing.' }),
        { description: 'A list of errors that contributed to the request failing.' },
      ),
    ),
  },
  {
    ref: 'Error',
    description:
      'Error responses are included with 4xx and 5xx HTTP responses from the API service. Either "error" or "errors" will be set.',
  },
)

export type Error = Static<typeof ErrorSchema>

export const EventListSchema = Type.Object(
  { events: Type.Optional(Type.Array(EventSchema)), meta: Type.Optional(MetaSchema) },
  {
    ref: 'EventList',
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
  },
)

export type EventList = Static<typeof EventListSchema>

export const FabricServiceTokenRoleSchema = Type.Union(
  [Type.Literal('primary'), Type.Literal('secondary')],
  {
    ref: 'FabricServiceToken_role',
    description:
      'Either primary or secondary, depending on which interconnection the service token is associated to.',
  },
)

export type FabricServiceTokenRole = Static<typeof FabricServiceTokenRoleSchema>

export const FabricServiceTokenServiceTokenTypeSchema = Type.Union(
  [Type.Literal('a_side'), Type.Literal('z_side')],
  {
    ref: 'FabricServiceToken_service_token_type',
    description: "Either 'a_side' or 'z_side', depending on which type of Fabric VC was requested.",
  },
)

export type FabricServiceTokenServiceTokenType = Static<
  typeof FabricServiceTokenServiceTokenTypeSchema
>

export const FabricServiceTokenStateSchema = Type.Union(
  [Type.Literal('inactive'), Type.Literal('active'), Type.Literal('expired')],
  {
    ref: 'FabricServiceToken_state',
    description:
      "The state of the service token that corresponds with the service\ntoken state on Fabric. An 'inactive' state refers to a token that has not been\nredeemed yet on the Fabric side, an 'active' state refers to a token that has\nalready been redeemed, and an 'expired' state refers to a token that has reached\nits expiry time.",
  },
)

export type FabricServiceTokenState = Static<typeof FabricServiceTokenStateSchema>

export const FabricServiceTokenSchema = Type.Object(
  {
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The expiration date and time of the Fabric service token. Once a service token is expired, it is no longer redeemable.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The UUID that can be used on the Fabric Portal to redeem either an A-Side or Z-Side Service Token.\nFor Fabric VCs (Metal Billed), this UUID will represent an A-Side Service Token, which will allow interconnections\nto be made from Equinix Metal to other Service Providers on Fabric. For Fabric VCs (Fabric Billed), this UUID will\nrepresent a Z-Side Service Token, which will allow interconnections to be made to connect an owned Fabric Port or \nVirtual Device to Equinix Metal.',
      }),
    ),
    max_allowed_speed: Type.Optional(
      Type.Integer({
        description:
          "The maximum speed that can be selected on the Fabric Portal when configuring a interconnection with either \nan A-Side or Z-Side Service Token. For Fabric VCs (Metal Billed), this is what the billing is based off of, and can be one\nof the following options, '50mbps', '200mbps', '500mbps', '1gbps', '2gbps', '5gbps' or '10gbps'. For Fabric VCs\n(Fabric Billed), this will default to 10Gbps.",
        examples: [10000000000],
      }),
    ),
    role: Type.Optional(FabricServiceTokenRoleSchema),
    service_token_type: Type.Optional(FabricServiceTokenServiceTokenTypeSchema),
    state: Type.Optional(FabricServiceTokenStateSchema),
  },
  {
    ref: 'FabricServiceToken',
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
  },
)

export type FabricServiceToken = Static<typeof FabricServiceTokenSchema>

export const FacilityListSchema = Type.Object(
  { facilities: Type.Optional(Type.Array(FacilitySchema)) },
  {
    ref: 'FacilityList',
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
  },
)

export type FacilityList = Static<typeof FacilityListSchema>

export const FirmwareSetSchema = Type.Object(
  {
    uuid: Type.String({
      format: 'uuid',
      description: 'Firmware Set UUID',
      examples: ['0516463a-47ee-4809-9a66-ece8c740eed9'],
      readOnly: true,
    }),
    name: Type.String({ description: 'Firmware Set Name', readOnly: true }),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Datetime when the block was created.',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Datetime when the block was updated.',
        readOnly: true,
      }),
    ),
    attributes: Type.Optional(
      Type.Array(AttributeSchema, { description: 'Represents a list of attributes' }),
    ),
    component_firmware: Type.Optional(
      Type.Array(ComponentSchema, { description: 'List of components versions' }),
    ),
  },
  {
    ref: 'FirmwareSet',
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
  },
)

export type FirmwareSet = Static<typeof FirmwareSetSchema>

export const FirmwareSetListSchema = Type.Array(FirmwareSetSchema, {
  ref: 'FirmwareSetList',
  description: 'Represents a list of FirmwareSets',
})

export type FirmwareSetList = Static<typeof FirmwareSetListSchema>

export const FirmwareSetListResponseSchema = Type.Object(
  {
    page_size: Type.Optional(
      Type.Integer({ description: 'Max number of items returned in a page' }),
    ),
    page: Type.Optional(Type.Integer({ description: 'Page returned' })),
    page_count: Type.Optional(Type.Integer({ description: 'Items returned in current page' })),
    total_pages: Type.Optional(Type.Integer({ description: 'Total count of pages' })),
    total_record_count: Type.Optional(Type.Integer({ description: 'Total count of items' })),
    records: Type.Optional(
      Type.Array(FirmwareSetSchema, { description: 'Represents a list of FirmwareSets' }),
    ),
  },
  {
    ref: 'FirmwareSetListResponse',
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
  },
)

export type FirmwareSetListResponse = Static<typeof FirmwareSetListResponseSchema>

export const FirmwareSetResponseSchema = Type.Object(
  { record: Type.Optional(FirmwareSetSchema) },
  {
    ref: 'FirmwareSetResponse',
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
  },
)

export type FirmwareSetResponse = Static<typeof FirmwareSetResponseSchema>

export const GlobalBgpRangeListSchema = Type.Object(
  { global_bgp_ranges: Type.Optional(Type.Array(GlobalBgpRangeSchema)) },
  {
    ref: 'GlobalBgpRangeList',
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
  },
)

export type GlobalBgpRangeList = Static<typeof GlobalBgpRangeListSchema>

export const HardwareReservationListSchema = Type.Object(
  {
    hardware_reservations: Type.Optional(Type.Array(HardwareReservationSchema)),
    meta: Type.Optional(MetaSchema),
  },
  {
    ref: 'HardwareReservationList',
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
  },
)

export type HardwareReservationList = Static<typeof HardwareReservationListSchema>

export const IPAssignmentInputSchema = Type.Object(
  { address: Type.String(), customdata: Type.Optional(Type.Object({})) },
  { ref: 'IPAssignmentInput', examples: [{ address: 'address', customdata: '{}' }] },
)

export type IPAssignmentInput = Static<typeof IPAssignmentInputSchema>

export const IPAssignmentListSchema = Type.Object(
  { ip_addresses: Type.Optional(Type.Array(IPAssignmentSchema)) },
  {
    ref: 'IPAssignmentList',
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
  },
)

export type IPAssignmentList = Static<typeof IPAssignmentListSchema>

export const IPAvailabilitiesListSchema = Type.Object(
  { available: Type.Optional(Type.Array(Type.String())) },
  { ref: 'IPAvailabilitiesList', examples: [{ available: ['available', 'available'] }] },
)

export type IPAvailabilitiesList = Static<typeof IPAvailabilitiesListSchema>

export const IPReservationFacilitySchema = Type.Intersect(
  [
    FacilitySchema,
    Type.Object(
      {},
      {
        description:
          'The facility the IP reservation is in. If the facility the IP reservation was requested in is in a metro, a metro value will also be set, and the subsequent IP reservation can be used on a metro level. Can be null if requesting an IP reservation in a metro.',
      },
    ),
  ],
  { ref: 'IPReservation_facility' },
)

export type IPReservationFacility = Static<typeof IPReservationFacilitySchema>

export const IPReservationMetroSchema = Type.Intersect(
  [
    MetroSchema,
    Type.Object(
      {},
      {
        description:
          'The metro the IP reservation is in. As long as the IP reservation has a metro, it can be used on a metro level. Can be null if requesting an IP reservation in a facility that is not in a metro.',
      },
    ),
  ],
  { ref: 'IPReservation_metro' },
)

export type IPReservationMetro = Static<typeof IPReservationMetroSchema>

export const IPReservationTypeSchema = Type.Union(
  [
    Type.Literal('global_ipv4'),
    Type.Literal('public_ipv4'),
    Type.Literal('private_ipv4'),
    Type.Literal('public_ipv6'),
  ],
  { ref: 'IPReservation_type' },
)

export type IPReservationType = Static<typeof IPReservationTypeSchema>

export const IPReservationSchema = Type.Object(
  {
    addon: Type.Optional(Type.Boolean()),
    address: Type.Optional(Type.String()),
    address_family: Type.Optional(Type.Integer()),
    assignments: Type.Optional(Type.Array(IPAssignmentSchema)),
    available: Type.Optional(Type.String()),
    bill: Type.Optional(Type.Boolean()),
    cidr: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    customdata: Type.Optional(Type.Object({})),
    enabled: Type.Optional(Type.Boolean()),
    details: Type.Optional(Type.String()),
    facility: Type.Optional(IPReservationFacilitySchema),
    gateway: Type.Optional(Type.String()),
    global_ip: Type.Optional(Type.Boolean()),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    manageable: Type.Optional(Type.Boolean()),
    management: Type.Optional(Type.Boolean()),
    metal_gateway: Type.Optional(MetalGatewayLiteSchema),
    metro: Type.Optional(IPReservationMetroSchema),
    netmask: Type.Optional(Type.String()),
    network: Type.Optional(Type.String()),
    project: Type.Optional(ProjectSchema),
    project_lite: Type.Optional(HrefSchema),
    requested_by: Type.Optional(HrefSchema),
    public: Type.Optional(Type.Boolean()),
    state: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    type: IPReservationTypeSchema,
  },
  { ref: 'IPReservation', additionalProperties: false },
)

export type IPReservation = Static<typeof IPReservationSchema>

export const IPReservationListIpAddressesInnerSchema = Type.Union(
  [IPReservationSchema, VrfIpReservationSchema],
  { ref: 'IPReservationList_ip_addresses_inner' },
)

export type IPReservationListIpAddressesInner = Static<
  typeof IPReservationListIpAddressesInnerSchema
>

export const IPReservationListSchema = Type.Object(
  {
    ip_addresses: Type.Optional(Type.Array(IPReservationListIpAddressesInnerSchema)),
    meta: Type.Optional(MetaSchema),
  },
  {
    ref: 'IPReservationList',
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
  },
)

export type IPReservationList = Static<typeof IPReservationListSchema>

export const IPReservationRequestInputSchema = Type.Object(
  {
    comments: Type.Optional(Type.String()),
    customdata: Type.Optional(Type.Object({})),
    details: Type.Optional(Type.String()),
    facility: Type.Optional(Type.String()),
    fail_on_approval_required: Type.Optional(Type.Boolean()),
    metro: Type.Optional(
      Type.String({
        description: 'The code of the metro you are requesting the IP reservation in.',
        examples: ['SV'],
      }),
    ),
    quantity: Type.Integer(),
    tags: Type.Optional(Type.Array(Type.String())),
    type: Type.String(),
  },
  { ref: 'IPReservationRequestInput' },
)

export type IPReservationRequestInput = Static<typeof IPReservationRequestInputSchema>

export const InstancesBatchCreateInputBatchesInnerSchema = Type.Intersect(
  [
    Type.Object({
      hostnames: Type.Optional(Type.Array(Type.String())),
      quantity: Type.Optional(
        Type.Integer({
          description:
            'The number of devices to create in this batch. The hostname may contain an `{{index}}` placeholder, which will be replaced with the index of the device in the batch. For example, if the hostname is `device-{{index}}`, the first device in the batch will have the hostname `device-01`, the second device will have the hostname `device-02`, and so on.',
        }),
      ),
    }),
    Type.Union([DeviceCreateInMetroInputSchema, DeviceCreateInFacilityInputSchema]),
  ],
  { ref: 'InstancesBatchCreateInput_batches_inner' },
)

export type InstancesBatchCreateInputBatchesInner = Static<
  typeof InstancesBatchCreateInputBatchesInnerSchema
>

export const InstancesBatchCreateInputSchema = Type.Object(
  { batches: Type.Optional(Type.Array(InstancesBatchCreateInputBatchesInnerSchema)) },
  { ref: 'InstancesBatchCreateInput', examples: [{ batches: [null, null] }] },
)

export type InstancesBatchCreateInput = Static<typeof InstancesBatchCreateInputSchema>

export const InterconnectionModeSchema = Type.Union(
  [Type.Literal('standard'), Type.Literal('tunnel')],
  {
    ref: 'Interconnection_mode',
    description:
      "The mode of the interconnection (only relevant to Dedicated Ports). Shared connections won't have this field. Can be either 'standard' or 'tunnel'.\n  The default mode of an interconnection on a Dedicated Port is 'standard'. The mode can only be changed when there are no associated virtual circuits on the interconnection.\n  In tunnel mode, an 802.1q tunnel is added to a port to send/receive double tagged packets from server instances.",
    examples: ['standard'],
  },
)

export type InterconnectionMode = Static<typeof InterconnectionModeSchema>

export const InterconnectionPortRoleSchema = Type.Union(
  [Type.Literal('primary'), Type.Literal('secondary')],
  { ref: 'InterconnectionPort_role', description: "Either 'primary' or 'secondary'." },
)

export type InterconnectionPortRole = Static<typeof InterconnectionPortRoleSchema>

export const InterconnectionPortStatusSchema = Type.Union(
  [
    Type.Literal('requested'),
    Type.Literal('active'),
    Type.Literal('deleting'),
    Type.Literal('expired'),
    Type.Literal('delete_failed'),
  ],
  {
    ref: 'InterconnectionPort_status',
    description:
      "For both Fabric VCs and Dedicated Ports, this will be 'requested' on creation and 'deleting' on deletion. Once the Fabric VC has found its corresponding Fabric connection, this will turn to 'active'. For Dedicated Ports, once the dedicated port is associated, this will also turn to 'active'. For Fabric VCs, this can turn into an 'expired' state if the service token associated is expired.",
  },
)

export type InterconnectionPortStatus = Static<typeof InterconnectionPortStatusSchema>

export const VlanVirtualCircuitStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('waiting_on_customer_vlan'),
    Type.Literal('activating'),
    Type.Literal('changing_vlan'),
    Type.Literal('deactivating'),
    Type.Literal('deleting'),
    Type.Literal('active'),
    Type.Literal('expired'),
    Type.Literal('activation_failed'),
    Type.Literal('changing_vlan_failed'),
    Type.Literal('deactivation_failed'),
    Type.Literal('delete_failed'),
  ],
  {
    ref: 'VlanVirtualCircuit_status',
    description:
      "The status of a Virtual Circuit is always 'pending' on creation. The status can turn to 'Waiting on Customer VLAN' if a Metro VLAN was not set yet on the Virtual Circuit and is the last step needed for full activation. For Dedicated interconnections, as long as the Dedicated Port has been associated to the Virtual Circuit and a NNI VNID has been set, it will turn to 'waiting_on_customer_vlan'. For Fabric VCs, it will only change to 'waiting_on_customer_vlan' once the corresponding Fabric connection has been found on the Fabric side. If the Fabric service token associated with the Virtual Circuit hasn't been redeemed on Fabric within the expiry time, it will change to an `expired` status. Once a Metro VLAN is set on the Virtual Circuit (which for Fabric VCs, can be set on creation of a Fabric VC) and the necessary set up is done, it will turn into 'Activating' status as it tries to activate the Virtual Circuit. Once the Virtual Circuit fully activates and is configured on the switch, it will turn to staus 'active'. For Fabric VCs (Metal Billed), we will start billing the moment the status of the Virtual Circuit turns to 'active'. If there are any changes to the VLAN after the Virtual Circuit is in an 'active' status, the status will show 'changing_vlan' if a new VLAN has been provided, or 'deactivating' if we are removing the VLAN. When a deletion request is issued for the Virtual Circuit, it will move to a 'deleting' status, and we will immediately unconfigure the switch for the Virtual Circuit and issue a deletion on any associated Fabric connections. Any associated Metro VLANs on the virtual circuit will also be unassociated after the switch has been successfully unconfigured. If there are any associated Fabric connections, we will only fully delete the Virtual Circuit once we have checked that the Fabric connection was fully deprovisioned on Fabric.",
  },
)

export type VlanVirtualCircuitStatus = Static<typeof VlanVirtualCircuitStatusSchema>

export const VlanVirtualCircuitTypeSchema = Type.Literal('vlan', { ref: 'VlanVirtualCircuit_type' })

export type VlanVirtualCircuitType = Static<typeof VlanVirtualCircuitTypeSchema>

export const VlanVirtualCircuitSchema = Type.Object(
  {
    bill: Type.Optional(
      Type.Boolean({
        description:
          'True if the Virtual Circuit is being billed. Currently, only Virtual Circuits of Fabric VCs (Metal Billed) will be billed. Usage will start the first time the Virtual Circuit becomes active, and will not stop until it is deleted from Metal.',
        default: false,
      }),
    ),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    nni_vlan: Type.Optional(Type.Integer()),
    port: Type.Optional(HrefSchema),
    project: Type.Optional(HrefSchema),
    speed: Type.Optional(
      Type.Integer({
        description:
          'For Virtual Circuits on shared and dedicated connections, this speed should match the one set on their Interconnection Ports. For Virtual Circuits on Fabric VCs (both Metal and Fabric Billed) that have found their corresponding Fabric connection, this is the actual speed of the interconnection that was configured when setting up the interconnection on the Fabric Portal. Details on Fabric VCs are included in the specification as a developer preview and is generally unavailable. Please contact our Support team for more details.',
      }),
    ),
    status: Type.Optional(VlanVirtualCircuitStatusSchema),
    tags: Type.Optional(Type.Array(Type.String())),
    type: Type.Optional(VlanVirtualCircuitTypeSchema),
    virtual_network: Type.Optional(HrefSchema),
    vnid: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'VlanVirtualCircuit' },
)

export type VlanVirtualCircuit = Static<typeof VlanVirtualCircuitSchema>

export const VirtualCircuitSchema = Type.Union(
  [VlanVirtualCircuitSchema, VrfVirtualCircuitSchema],
  { ref: 'VirtualCircuit' },
)

export type VirtualCircuit = Static<typeof VirtualCircuitSchema>

export const InterconnectionPortSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    organization: Type.Optional(HrefSchema),
    role: Type.Optional(InterconnectionPortRoleSchema),
    status: Type.Optional(InterconnectionPortStatusSchema),
    switch_id: Type.Optional(Type.String({ description: "A switch 'short ID'" })),
    virtual_circuits: Type.Optional(Type.Array(VirtualCircuitSchema)),
    name: Type.Optional(Type.String()),
    speed: Type.Optional(Type.Integer()),
    link_status: Type.Optional(Type.String()),
    href: Type.Optional(Type.String()),
  },
  {
    ref: 'InterconnectionPort',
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
  },
)

export type InterconnectionPort = Static<typeof InterconnectionPortSchema>

export const InterconnectionRedundancySchema = Type.Union(
  [Type.Literal('primary'), Type.Literal('redundant')],
  {
    ref: 'Interconnection_redundancy',
    description:
      "Either 'primary', meaning a single interconnection, or 'redundant', meaning a redundant interconnection.",
  },
)

export type InterconnectionRedundancy = Static<typeof InterconnectionRedundancySchema>

export const InterconnectionTypeSchema = Type.Union(
  [Type.Literal('shared'), Type.Literal('dedicated')],
  {
    ref: 'Interconnection_type',
    description:
      "The 'shared' type of interconnection refers to shared connections, or later also known as Fabric Virtual Connections (or Fabric VCs). The 'dedicated' type of interconnection refers to interconnections created with Dedicated Ports.",
  },
)

export type InterconnectionType = Static<typeof InterconnectionTypeSchema>

export const InterconnectionSchema = Type.Object(
  {
    contact_email: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    facility: Type.Optional(HrefSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    metro: Type.Optional(MetroSchema),
    mode: Type.Optional(InterconnectionModeSchema),
    name: Type.Optional(Type.String()),
    organization: Type.Optional(HrefSchema),
    ports: Type.Optional(
      Type.Array(InterconnectionPortSchema, {
        description:
          'For Fabric VCs, these represent Virtual Port(s) created for the interconnection. For dedicated interconnections, these represent the Dedicated Port(s).',
      }),
    ),
    redundancy: Type.Optional(InterconnectionRedundancySchema),
    service_tokens: Type.Optional(
      Type.Array(FabricServiceTokenSchema, {
        description:
          'For Fabric VCs (Metal Billed), this will show details of the A-Side service tokens issued for the interconnection. For Fabric VCs (Fabric Billed), this will show the details of the Z-Side service tokens issued for the interconnection. Dedicated interconnections will not have any service tokens issued. There will be one per interconnection, so for redundant interconnections, there should be two service tokens issued.',
      }),
    ),
    speed: Type.Optional(
      Type.Integer({
        description:
          "For interconnections on Dedicated Ports and shared connections, this represents the interconnection's speed in bps. For Fabric VCs, this field refers to the maximum speed of the interconnection in bps. This value will default to 10Gbps for Fabric VCs (Fabric Billed).",
        examples: [10000000000],
      }),
    ),
    status: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    token: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'This token is used for shared interconnections to be used as the Fabric Token. This field is entirely deprecated.',
      }),
    ),
    type: Type.Optional(InterconnectionTypeSchema),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    requested_by: Type.Optional(HrefSchema),
  },
  {
    ref: 'Interconnection',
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
  },
)

export type Interconnection = Static<typeof InterconnectionSchema>

export const InterconnectionListSchema = Type.Object(
  {
    interconnections: Type.Optional(Type.Array(InterconnectionSchema)),
    meta: Type.Optional(MetaSchema),
  },
  {
    ref: 'InterconnectionList',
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
  },
)

export type InterconnectionList = Static<typeof InterconnectionListSchema>

export const InterconnectionPortListSchema = Type.Object(
  { ports: Type.Optional(Type.Array(InterconnectionPortSchema)) },
  {
    ref: 'InterconnectionPortList',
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
  },
)

export type InterconnectionPortList = Static<typeof InterconnectionPortListSchema>

export const InterconnectionUpdateInputSchema = Type.Object(
  {
    contact_email: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    mode: Type.Optional(InterconnectionModeSchema),
    name: Type.Optional(Type.String()),
    redundancy: Type.Optional(
      Type.String({
        description:
          "Updating from 'redundant' to 'primary' will remove a secondary port, while updating from 'primary' to 'redundant' will add one.",
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'InterconnectionUpdateInput',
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
  },
)

export type InterconnectionUpdateInput = Static<typeof InterconnectionUpdateInputSchema>

export const InvitationRolesInnerSchema = Type.Union(
  [
    Type.Literal('admin'),
    Type.Literal('billing'),
    Type.Literal('collaborator'),
    Type.Literal('limited_collaborator'),
  ],
  { ref: 'Invitation_roles_inner' },
)

export type InvitationRolesInner = Static<typeof InvitationRolesInnerSchema>

export const InvitationSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    invitation: Type.Optional(HrefSchema),
    invited_by: Type.Optional(HrefSchema),
    invitee: Type.Optional(Type.String({ format: 'email' })),
    nonce: Type.Optional(Type.String()),
    organization: Type.Optional(HrefSchema),
    projects: Type.Optional(Type.Array(HrefSchema)),
    roles: Type.Optional(Type.Array(InvitationRolesInnerSchema)),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'Invitation',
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
  },
)

export type Invitation = Static<typeof InvitationSchema>

export const InvitationInputSchema = Type.Object(
  {
    invitee: Type.String({ format: 'email' }),
    message: Type.Optional(Type.String()),
    organization_id: Type.Optional(Type.String({ format: 'uuid' })),
    projects_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    roles: Type.Optional(Type.Array(InvitationRolesInnerSchema)),
  },
  {
    ref: 'InvitationInput',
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
  },
)

export type InvitationInput = Static<typeof InvitationInputSchema>

export const MembershipSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project: Type.Optional(HrefSchema),
    roles: Type.Optional(Type.Array(Type.String())),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    user: Type.Optional(HrefSchema),
  },
  {
    ref: 'Membership',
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
  },
)

export type Membership = Static<typeof MembershipSchema>

export const InvitationListSchema = Type.Object(
  { invitations: Type.Optional(Type.Array(MembershipSchema)) },
  {
    ref: 'InvitationList',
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
  },
)

export type InvitationList = Static<typeof InvitationListSchema>

export const LineItemSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number()),
    currency: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    details: Type.Optional(Type.String()),
    plan: Type.Optional(PlanSchema),
    unit: Type.Optional(Type.String()),
    unit_price: Type.Optional(Type.Number()),
  },
  {
    ref: 'LineItem',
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
  },
)

export type LineItem = Static<typeof LineItemSchema>

export const ProjectIdNameSchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid' })), name: Type.Optional(Type.String()) },
  {
    ref: 'ProjectIdName',
    examples: [{ name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }],
  },
)

export type ProjectIdName = Static<typeof ProjectIdNameSchema>

export const InvoiceSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number()),
    balance: Type.Optional(Type.Number()),
    created_on: Type.Optional(Type.String({ format: 'date' })),
    credit_amount: Type.Optional(Type.Number()),
    credits_applied: Type.Optional(Type.Number()),
    currency: Type.Optional(Type.String({ examples: ['USD'] })),
    due_on: Type.Optional(Type.String({ format: 'date' })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    items: Type.Optional(Type.Array(LineItemSchema)),
    number: Type.Optional(Type.String()),
    project: Type.Optional(ProjectIdNameSchema),
    reference_number: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    target_date: Type.Optional(Type.String({ format: 'date' })),
  },
  {
    ref: 'Invoice',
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
  },
)

export type Invoice = Static<typeof InvoiceSchema>

export const InvoiceListSchema = Type.Object(
  { invoices: Type.Optional(Type.Array(InvoiceSchema)) },
  {
    ref: 'InvoiceList',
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
  },
)

export type InvoiceList = Static<typeof InvoiceListSchema>

export const LicenseSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    license_key: Type.Optional(Type.String()),
    licensee_product: Type.Optional(HrefSchema),
    project: Type.Optional(HrefSchema),
    size: Type.Optional(Type.Number()),
  },
  {
    ref: 'License',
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
  },
)

export type License = Static<typeof LicenseSchema>

export const LicenseCreateInputSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    licensee_product_id: Type.Optional(Type.String()),
    size: Type.Optional(Type.Number()),
  },
  {
    ref: 'LicenseCreateInput',
    examples: [
      {
        size: 0.8008281904610115,
        licensee_product_id: 'licensee_product_id',
        description: 'description',
      },
    ],
  },
)

export type LicenseCreateInput = Static<typeof LicenseCreateInputSchema>

export const LicenseListSchema = Type.Object(
  { licenses: Type.Optional(Type.Array(LicenseSchema)) },
  {
    ref: 'LicenseList',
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
  },
)

export type LicenseList = Static<typeof LicenseListSchema>

export const LicenseUpdateInputSchema = Type.Object(
  { description: Type.Optional(Type.String()), size: Type.Optional(Type.Number()) },
  {
    ref: 'LicenseUpdateInput',
    examples: [{ size: 0.8008281904610115, description: 'description' }],
  },
)

export type LicenseUpdateInput = Static<typeof LicenseUpdateInputSchema>

export const MembershipInputSchema = Type.Object(
  { role: Type.Optional(Type.Array(Type.String())) },
  { ref: 'MembershipInput', examples: [{ role: ['role', 'role'] }] },
)

export type MembershipInput = Static<typeof MembershipInputSchema>

export const MembershipListSchema = Type.Object(
  { memberships: Type.Optional(Type.Array(MembershipSchema)) },
  {
    ref: 'MembershipList',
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
  },
)

export type MembershipList = Static<typeof MembershipListSchema>

export const MetadataNetworkNetworkBondingSchema = Type.Object(
  {
    link_aggregation: Type.Optional(Type.String()),
    mac: Type.Optional(Type.String()),
    mode: Type.Optional(Type.Integer()),
  },
  {
    ref: 'Metadata_network_network_bonding',
    examples: [{ link_aggregation: 'link_aggregation', mode: 0, mac: 'mac' }],
  },
)

export type MetadataNetworkNetworkBonding = Static<typeof MetadataNetworkNetworkBondingSchema>

export const MetadataNetworkNetworkSchema = Type.Object(
  { bonding: Type.Optional(MetadataNetworkNetworkBondingSchema) },
  {
    ref: 'Metadata_network_network',
    examples: [{ bonding: { link_aggregation: 'link_aggregation', mode: 0, mac: 'mac' } }],
  },
)

export type MetadataNetworkNetwork = Static<typeof MetadataNetworkNetworkSchema>

export const MetadataNetworkSchema = Type.Object(
  {
    addresses: Type.Optional(Type.Array(Type.String())),
    interfaces: Type.Optional(Type.Array(Type.Object({}))),
    network: Type.Optional(MetadataNetworkNetworkSchema),
  },
  {
    ref: 'Metadata_network',
    examples: [
      {
        addresses: ['addresses', 'addresses'],
        interfaces: ['{}', '{}'],
        network: { bonding: { link_aggregation: 'link_aggregation', mode: 0, mac: 'mac' } },
      },
    ],
  },
)

export type MetadataNetwork = Static<typeof MetadataNetworkSchema>

export const MetadataSchema = Type.Object(
  {
    class: Type.Optional(Type.String()),
    customdata: Type.Optional(Type.Any({ default: {} })),
    facility: Type.Optional(Type.String({ description: 'The facility code of the instance' })),
    hostname: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    iqn: Type.Optional(Type.String()),
    metro: Type.Optional(Type.String({ description: 'The metro code of the instance' })),
    network: Type.Optional(MetadataNetworkSchema),
    operating_system: Type.Optional(Type.Object({})),
    plan: Type.Optional(Type.String({ description: 'The plan slug of the instance' })),
    private_subnets: Type.Optional(
      Type.Array(Type.String(), { description: 'An array of the private subnets' }),
    ),
    reserved: Type.Optional(Type.Boolean()),
    specs: Type.Optional(
      Type.Object({}, { description: 'The specs of the plan version of the instance' }),
    ),
    ssh_keys: Type.Optional(Type.Array(Type.String())),
    switch_short_id: Type.Optional(Type.String()),
    state: Type.Optional(DeviceStateSchema),
    tags: Type.Optional(Type.Array(Type.String())),
    volumes: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'Metadata',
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
  },
)

export type Metadata = Static<typeof MetadataSchema>

export const MetalGatewaySchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_by: Type.Optional(HrefSchema),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    ip_reservation: Type.Optional(IPReservationSchema),
    project: Type.Optional(ProjectSchema),
    state: Type.Optional(MetalGatewayStateSchema),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    virtual_network: Type.Optional(VirtualNetworkSchema),
  },
  { ref: 'MetalGateway' },
)

export type MetalGateway = Static<typeof MetalGatewaySchema>

export const MetalGatewayCreateInputSchema = Type.Object(
  {
    ip_reservation_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The UUID of an IP reservation that belongs to the same project as where the metal gateway will be created in. This field is required unless the private IPv4 subnet size is specified.',
      }),
    ),
    private_ipv4_subnet_size: Type.Optional(
      Type.Integer({
        description:
          'The subnet size (8, 16, 32, 64, or 128) of the private IPv4 reservation that will be created for the metal gateway. This field is required unless a project IP reservation was specified.\n          Please keep in mind that the number of private metal gateway ranges are limited per project. If you would like to increase the limit per project, please contact support for assistance.',
      }),
    ),
    virtual_network_id: Type.String({
      format: 'uuid',
      description:
        'The UUID of a metro virtual network that belongs to the same project as where the metal gateway will be created in.',
    }),
  },
  { ref: 'MetalGatewayCreateInput' },
)

export type MetalGatewayCreateInput = Static<typeof MetalGatewayCreateInputSchema>

export const MetalGatewayElasticIpCreateInputSchema = Type.Object(
  {
    address: Type.String({
      description:
        "An IP address (or IP Address range) contained within one of the project's IP Reservations",
      examples: ['147.75.234.8/31'],
    }),
    next_hop: Type.String({
      format: 'ipv4',
      description: "An IP address contained within the Metal Gateways' IP Reservation range.",
      examples: ['192.168.12.13'],
    }),
    customdata: Type.Optional(
      Type.Any({ description: 'Optional User-defined JSON object value.' }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional list of User-defined tags. Can be used by users to provide additional details or context regarding the purpose or usage of this resource.',
        examples: [['NY', 'prod', 'public']],
      }),
    ),
  },
  {
    ref: 'MetalGatewayElasticIpCreateInput',
    examples: [
      {
        address: '147.75.234.8/31',
        next_hop: '192.168.12.13',
        customdata: { key: '' },
        tags: ['NY', 'prod', 'public'],
      },
    ],
  },
)

export type MetalGatewayElasticIpCreateInput = Static<typeof MetalGatewayElasticIpCreateInputSchema>

export const MetalGatewayListMetalGatewaysInnerSchema = Type.Union(
  [MetalGatewaySchema, VrfMetalGatewaySchema],
  { ref: 'MetalGatewayList_metal_gateways_inner' },
)

export type MetalGatewayListMetalGatewaysInner = Static<
  typeof MetalGatewayListMetalGatewaysInnerSchema
>

export const MetalGatewayListSchema = Type.Object(
  {
    metal_gateways: Type.Optional(Type.Array(MetalGatewayListMetalGatewaysInnerSchema)),
    meta: Type.Optional(MetaSchema),
  },
  {
    ref: 'MetalGatewayList',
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
  },
)

export type MetalGatewayList = Static<typeof MetalGatewayListSchema>

export const MetroListSchema = Type.Object(
  { metros: Type.Optional(Type.Array(MetroSchema)) },
  {
    ref: 'MetroList',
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
  },
)

export type MetroList = Static<typeof MetroListSchema>

export const NewPasswordSchema = Type.Object(
  { new_password: Type.Optional(Type.String()) },
  { ref: 'NewPassword', examples: [{ new_password: 'new_password' }] },
)

export type NewPassword = Static<typeof NewPasswordSchema>

export const OperatingSystemListSchema = Type.Object(
  { operating_systems: Type.Optional(Type.Array(OperatingSystemSchema)) },
  {
    ref: 'OperatingSystemList',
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
  },
)

export type OperatingSystemList = Static<typeof OperatingSystemListSchema>

export const OrganizationInputSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    billing_address: Type.Optional(AddressSchema),
    customdata: Type.Optional(Type.Object({})),
    description: Type.Optional(Type.String()),
    enforce_2fa_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
      }),
    ),
    logo: Type.Optional(
      Type.String({
        description: 'The logo for the organization; must be base64-encoded image data',
      }),
    ),
    name: Type.Optional(Type.String()),
    twitter: Type.Optional(Type.String()),
    website: Type.Optional(Type.String()),
  },
  {
    ref: 'OrganizationInput',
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
  },
)

export type OrganizationInput = Static<typeof OrganizationInputSchema>

export const OrganizationListSchema = Type.Object(
  { meta: Type.Optional(MetaSchema), organizations: Type.Optional(Type.Array(OrganizationSchema)) },
  {
    ref: 'OrganizationList',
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
  },
)

export type OrganizationList = Static<typeof OrganizationListSchema>

export const PaymentMethodBillingAddressSchema = Type.Object(
  {
    country_code_alpha2: Type.Optional(Type.String()),
    postal_code: Type.Optional(Type.String()),
    street_address: Type.Optional(Type.String()),
  },
  {
    ref: 'PaymentMethodBillingAddress',
    examples: [
      {
        street_address: 'street_address',
        country_code_alpha2: 'country_code_alpha2',
        postal_code: 'postal_code',
      },
    ],
  },
)

export type PaymentMethodBillingAddress = Static<typeof PaymentMethodBillingAddressSchema>

export const PaymentMethodSchema = Type.Object(
  {
    billing_address: Type.Optional(PaymentMethodBillingAddressSchema),
    card_type: Type.Optional(Type.String()),
    cardholder_name: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_by_user: Type.Optional(HrefSchema),
    default: Type.Optional(Type.Boolean()),
    email: Type.Optional(Type.String()),
    expiration_month: Type.Optional(Type.String()),
    expiration_year: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    organization: Type.Optional(HrefSchema),
    projects: Type.Optional(Type.Array(HrefSchema)),
    type: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'PaymentMethod',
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
  },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const PaymentMethodCreateInputSchema = Type.Object(
  { default: Type.Optional(Type.Boolean()), name: Type.String(), nonce: Type.String() },
  { ref: 'PaymentMethodCreateInput', examples: [{ default: true, name: 'name', nonce: 'nonce' }] },
)

export type PaymentMethodCreateInput = Static<typeof PaymentMethodCreateInputSchema>

export const PaymentMethodListSchema = Type.Object(
  { payment_methods: Type.Optional(Type.Array(PaymentMethodSchema)) },
  {
    ref: 'PaymentMethodList',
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
  },
)

export type PaymentMethodList = Static<typeof PaymentMethodListSchema>

export const PaymentMethodUpdateInputSchema = Type.Object(
  {
    billing_address: Type.Optional(Type.Object({})),
    cardholder_name: Type.Optional(Type.String()),
    default: Type.Optional(Type.Boolean()),
    expiration_month: Type.Optional(Type.String()),
    expiration_year: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
  },
  {
    ref: 'PaymentMethodUpdateInput',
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
  },
)

export type PaymentMethodUpdateInput = Static<typeof PaymentMethodUpdateInputSchema>

export const PlanListSchema = Type.Object(
  { plans: Type.Optional(Type.Array(PlanSchema)) },
  {
    ref: 'PlanList',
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
  },
)

export type PlanList = Static<typeof PlanListSchema>

export const PortAssignInputSchema = Type.Object(
  {
    vnid: Type.Optional(
      Type.String({
        description:
          'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
        examples: ['1001'],
      }),
    ),
  },
  { ref: 'PortAssignInput', examples: [{ vnid: '1001' }] },
)

export type PortAssignInput = Static<typeof PortAssignInputSchema>

export const PortConvertLayer3InputRequestIpsInnerSchema = Type.Object(
  { address_family: Type.Optional(Type.Integer()), public: Type.Optional(Type.Boolean()) },
  {
    ref: 'PortConvertLayer3Input_request_ips_inner',
    examples: [{ address_family: 0, public: true }],
  },
)

export type PortConvertLayer3InputRequestIpsInner = Static<
  typeof PortConvertLayer3InputRequestIpsInnerSchema
>

export const PortConvertLayer3InputSchema = Type.Object(
  { request_ips: Type.Optional(Type.Array(PortConvertLayer3InputRequestIpsInnerSchema)) },
  {
    ref: 'PortConvertLayer3Input',
    examples: [
      {
        request_ips: [
          { address_family: 0, public: true },
          { address_family: 0, public: true },
        ],
      },
    ],
  },
)

export type PortConvertLayer3Input = Static<typeof PortConvertLayer3InputSchema>

export const PortVlanAssignmentStateSchema = Type.Union(
  [Type.Literal('assigned'), Type.Literal('unassigning')],
  { ref: 'PortVlanAssignment_state' },
)

export type PortVlanAssignmentState = Static<typeof PortVlanAssignmentStateSchema>

export const PortVlanAssignmentSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    native: Type.Optional(Type.Boolean()),
    port: Type.Optional(HrefSchema),
    state: Type.Optional(PortVlanAssignmentStateSchema),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    virtual_network: Type.Optional(HrefSchema),
    vlan: Type.Optional(Type.Integer()),
  },
  {
    ref: 'PortVlanAssignment',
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
  },
)

export type PortVlanAssignment = Static<typeof PortVlanAssignmentSchema>

export const PortVlanAssignmentBatchStateSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('in_progress'),
    Type.Literal('completed'),
    Type.Literal('failed'),
  ],
  { ref: 'PortVlanAssignmentBatch_state' },
)

export type PortVlanAssignmentBatchState = Static<typeof PortVlanAssignmentBatchStateSchema>

export const PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema = Type.Union(
  [Type.Literal('assigned'), Type.Literal('unassigned')],
  { ref: 'PortVlanAssignmentBatch_vlan_assignments_inner_state' },
)

export type PortVlanAssignmentBatchVlanAssignmentsInnerState = Static<
  typeof PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema
>

export const PortVlanAssignmentBatchVlanAssignmentsInnerSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    native: Type.Optional(Type.Boolean()),
    state: Type.Optional(PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema),
    vlan: Type.Optional(Type.Integer()),
  },
  {
    ref: 'PortVlanAssignmentBatch_vlan_assignments_inner',
    examples: [{ vlan: 6, native: true, id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91', state: null }],
  },
)

export type PortVlanAssignmentBatchVlanAssignmentsInner = Static<
  typeof PortVlanAssignmentBatchVlanAssignmentsInnerSchema
>

export const PortVlanAssignmentBatchSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    error_messages: Type.Optional(Type.Array(Type.String())),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    port: Type.Optional(PortSchema),
    quantity: Type.Optional(Type.Integer()),
    state: Type.Optional(PortVlanAssignmentBatchStateSchema),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    vlan_assignments: Type.Optional(Type.Array(PortVlanAssignmentBatchVlanAssignmentsInnerSchema)),
    project: Type.Optional(HrefSchema),
  },
  {
    ref: 'PortVlanAssignmentBatch',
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
  },
)

export type PortVlanAssignmentBatch = Static<typeof PortVlanAssignmentBatchSchema>

export const PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema = Type.Object(
  {
    native: Type.Optional(Type.Boolean()),
    state: Type.Optional(PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema),
    vlan: Type.Optional(Type.String()),
  },
  {
    ref: 'PortVlanAssignmentBatchCreateInput_vlan_assignments_inner',
    examples: [{ vlan: 'vlan', native: true, state: null }],
  },
)

export type PortVlanAssignmentBatchCreateInputVlanAssignmentsInner = Static<
  typeof PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema
>

export const PortVlanAssignmentBatchCreateInputSchema = Type.Object(
  {
    vlan_assignments: Type.Optional(
      Type.Array(PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema),
    ),
  },
  {
    ref: 'PortVlanAssignmentBatchCreateInput',
    examples: [
      {
        vlan_assignments: [
          { vlan: 'vlan', native: true, state: null },
          { vlan: 'vlan', native: true, state: null },
        ],
      },
    ],
  },
)

export type PortVlanAssignmentBatchCreateInput = Static<
  typeof PortVlanAssignmentBatchCreateInputSchema
>

export const PortVlanAssignmentBatchListSchema = Type.Object(
  { batches: Type.Optional(Type.Array(PortVlanAssignmentBatchSchema)) },
  {
    ref: 'PortVlanAssignmentBatchList',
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
  },
)

export type PortVlanAssignmentBatchList = Static<typeof PortVlanAssignmentBatchListSchema>

export const PortVlanAssignmentListSchema = Type.Object(
  { vlan_assignments: Type.Optional(Type.Array(PortVlanAssignmentSchema)) },
  {
    ref: 'PortVlanAssignmentList',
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
  },
)

export type PortVlanAssignmentList = Static<typeof PortVlanAssignmentListSchema>

export const ProjectCreateFromRootInputTypeSchema = Type.Union(
  [Type.Literal('default'), Type.Literal('vmce')],
  {
    ref: 'ProjectCreateFromRootInput_type',
    description:
      "The type of the project. If no type is specified the project type will automatically be `default` Projects of type 'vmce' are part of an in development feature and not available to all customers.",
  },
)

export type ProjectCreateFromRootInputType = Static<typeof ProjectCreateFromRootInputTypeSchema>

export const ProjectCreateFromRootInputSchema = Type.Object(
  {
    customdata: Type.Optional(Type.Object({})),
    name: Type.String({
      minLength: 1,
      maxLength: 80,
      description:
        'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
    }),
    organization_id: Type.Optional(Type.String({ format: 'uuid' })),
    payment_method_id: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(ProjectCreateFromRootInputTypeSchema),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'ProjectCreateFromRootInput',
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
  },
)

export type ProjectCreateFromRootInput = Static<typeof ProjectCreateFromRootInputSchema>

export const ProjectCreateInputSchema = Type.Object(
  {
    customdata: Type.Optional(Type.Object({})),
    name: Type.String({
      minLength: 1,
      maxLength: 80,
      description:
        'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
    }),
    payment_method_id: Type.Optional(Type.String({ format: 'uuid' })),
    type: Type.Optional(ProjectCreateFromRootInputTypeSchema),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'ProjectCreateInput',
    examples: [
      {
        payment_method_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        name: 'name',
        customdata: '{}',
        type: null,
        tags: ['tags', 'tags'],
      },
    ],
  },
)

export type ProjectCreateInput = Static<typeof ProjectCreateInputSchema>

export const ProjectListSchema = Type.Object(
  { meta: Type.Optional(MetaSchema), projects: Type.Optional(Type.Array(ProjectSchema)) },
  {
    ref: 'ProjectList',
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
  },
)

export type ProjectList = Static<typeof ProjectListSchema>

export const ProjectUpdateInputSchema = Type.Object(
  {
    backend_transfer_enabled: Type.Optional(Type.Boolean()),
    customdata: Type.Optional(Type.Object({})),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 80,
        description:
          'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
      }),
    ),
    payment_method_id: Type.Optional(Type.String({ format: 'uuid' })),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'ProjectUpdateInput',
    examples: [
      {
        payment_method_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        name: 'name',
        backend_transfer_enabled: true,
        customdata: '{}',
        tags: ['tags', 'tags'],
      },
    ],
  },
)

export type ProjectUpdateInput = Static<typeof ProjectUpdateInputSchema>

export const ProjectUsageSchema = Type.Object(
  {
    facility: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    plan: Type.Optional(Type.String()),
    plan_version: Type.Optional(Type.String()),
    price: Type.Optional(Type.String()),
    quantity: Type.Optional(Type.String()),
    total: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    unit: Type.Optional(Type.String()),
  },
  {
    ref: 'ProjectUsage',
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
  },
)

export type ProjectUsage = Static<typeof ProjectUsageSchema>

export const ProjectUsageListSchema = Type.Object(
  { usages: Type.Optional(Type.Array(ProjectUsageSchema)) },
  {
    ref: 'ProjectUsageList',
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
  },
)

export type ProjectUsageList = Static<typeof ProjectUsageListSchema>

export const RecoveryCodeListSchema = Type.Object(
  { recovery_codes: Type.Optional(Type.Array(Type.String())) },
  { ref: 'RecoveryCodeList', examples: [{ recovery_codes: ['recovery_codes', 'recovery_codes'] }] },
)

export type RecoveryCodeList = Static<typeof RecoveryCodeListSchema>

export const SSHKeySchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    entity: Type.Optional(HrefSchema),
    fingerprint: Type.Optional(Type.String()),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    key: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'SSHKey',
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
  },
)

export type SSHKey = Static<typeof SSHKeySchema>

export const SSHKeyCreateInputSchema = Type.Object(
  {
    instances_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'List of instance UUIDs to associate SSH key with, when empty array is sent all instances belonging\n      to entity will be included',
      }),
    ),
    key: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'SSHKeyCreateInput',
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
  },
)

export type SSHKeyCreateInput = Static<typeof SSHKeyCreateInputSchema>

export const SSHKeyListSchema = Type.Object(
  { ssh_keys: Type.Optional(Type.Array(SSHKeySchema)) },
  {
    ref: 'SSHKeyList',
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
  },
)

export type SSHKeyList = Static<typeof SSHKeyListSchema>

export const SelfServiceReservationItemResponseSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number()),
    id: Type.Optional(Type.String()),
    metro_code: Type.Optional(Type.String()),
    metro_id: Type.Optional(Type.String({ format: 'uuid' })),
    metro_name: Type.Optional(Type.String()),
    plan_id: Type.Optional(Type.String({ format: 'uuid' })),
    plan_name: Type.Optional(Type.String()),
    plan_slug: Type.Optional(Type.String()),
    plan_categories: Type.Optional(Type.Array(Type.String())),
    quantity: Type.Optional(Type.Integer()),
    term: Type.Optional(Type.String()),
  },
  {
    ref: 'SelfServiceReservationItemResponse',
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
  },
)

export type SelfServiceReservationItemResponse = Static<
  typeof SelfServiceReservationItemResponseSchema
>

export const SelfServiceReservationResponseSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    item: Type.Optional(Type.Array(SelfServiceReservationItemResponseSchema)),
    notes: Type.Optional(Type.String()),
    organization: Type.Optional(Type.String()),
    organization_id: Type.Optional(Type.String({ format: 'uuid' })),
    period: Type.Optional(CreateSelfServiceReservationRequestPeriodSchema),
    project: Type.Optional(Type.String()),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    start_date: Type.Optional(Type.String({ format: 'date-time' })),
    status: Type.Optional(Type.String()),
    total_cost: Type.Optional(Type.Integer()),
  },
  {
    ref: 'SelfServiceReservationResponse',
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
  },
)

export type SelfServiceReservationResponse = Static<typeof SelfServiceReservationResponseSchema>

export const SelfServiceReservationListSchema = Type.Object(
  { reservations: Type.Optional(Type.Array(SelfServiceReservationResponseSchema)) },
  {
    ref: 'SelfServiceReservationList',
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
  },
)

export type SelfServiceReservationList = Static<typeof SelfServiceReservationListSchema>

export const SpotPricesPerBaremetalSchema = Type.Object(
  { price: Type.Optional(Type.Number()) },
  { ref: 'SpotPricesPerBaremetal', examples: [{ price: 0.8008282 }] },
)

export type SpotPricesPerBaremetal = Static<typeof SpotPricesPerBaremetalSchema>

export const SpotPricesPerFacilitySchema = Type.Object(
  {
    baremetal_0: Type.Optional(SpotPricesPerBaremetalSchema),
    baremetal_1: Type.Optional(SpotPricesPerBaremetalSchema),
    baremetal_2: Type.Optional(SpotPricesPerBaremetalSchema),
    baremetal_2a: Type.Optional(SpotPricesPerBaremetalSchema),
    baremetal_2a2: Type.Optional(SpotPricesPerBaremetalSchema),
    baremetal_3: Type.Optional(SpotPricesPerBaremetalSchema),
    baremetal_s: Type.Optional(SpotPricesPerBaremetalSchema),
    'c2.medium.x86': Type.Optional(SpotPricesPerBaremetalSchema),
    'm2.xlarge.x86': Type.Optional(SpotPricesPerBaremetalSchema),
  },
  {
    ref: 'SpotPricesPerFacility',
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
  },
)

export type SpotPricesPerFacility = Static<typeof SpotPricesPerFacilitySchema>

export const SpotPricesPerNewFacilitySchema = Type.Object(
  { baremetal_1e: Type.Optional(SpotPricesPerBaremetalSchema) },
  { ref: 'SpotPricesPerNewFacility', examples: [{ baremetal_1e: { price: 0.8008282 } }] },
)

export type SpotPricesPerNewFacility = Static<typeof SpotPricesPerNewFacilitySchema>

export const SpotPricesReportSchema = Type.Object(
  {
    ams1: Type.Optional(SpotPricesPerFacilitySchema),
    atl1: Type.Optional(SpotPricesPerNewFacilitySchema),
    dfw1: Type.Optional(SpotPricesPerNewFacilitySchema),
    ewr1: Type.Optional(SpotPricesPerFacilitySchema),
    fra1: Type.Optional(SpotPricesPerNewFacilitySchema),
    iad1: Type.Optional(SpotPricesPerNewFacilitySchema),
    lax1: Type.Optional(SpotPricesPerNewFacilitySchema),
    nrt1: Type.Optional(SpotPricesPerFacilitySchema),
    ord1: Type.Optional(SpotPricesPerNewFacilitySchema),
    sea1: Type.Optional(SpotPricesPerNewFacilitySchema),
    sin1: Type.Optional(SpotPricesPerNewFacilitySchema),
    sjc1: Type.Optional(SpotPricesPerFacilitySchema),
    syd1: Type.Optional(SpotPricesPerNewFacilitySchema),
    yyz1: Type.Optional(SpotPricesPerNewFacilitySchema),
  },
  {
    ref: 'SpotPricesReport',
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
  },
)

export type SpotPricesReport = Static<typeof SpotPricesReportSchema>

export const SpotMarketPricesListSchema = Type.Object(
  { spot_market_prices: Type.Optional(SpotPricesReportSchema) },
  {
    ref: 'SpotMarketPricesList',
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
  },
)

export type SpotMarketPricesList = Static<typeof SpotMarketPricesListSchema>

export const SpotMarketPricesPerMetroReportSchema = Type.Object(
  {
    am: Type.Optional(SpotPricesPerFacilitySchema),
    ch: Type.Optional(SpotPricesPerFacilitySchema),
    da: Type.Optional(SpotPricesPerFacilitySchema),
    la: Type.Optional(SpotPricesPerFacilitySchema),
    ny: Type.Optional(SpotPricesPerFacilitySchema),
    sg: Type.Optional(SpotPricesPerFacilitySchema),
    sv: Type.Optional(SpotPricesPerFacilitySchema),
  },
  {
    ref: 'SpotMarketPricesPerMetroReport',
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
  },
)

export type SpotMarketPricesPerMetroReport = Static<typeof SpotMarketPricesPerMetroReportSchema>

export const SpotMarketPricesPerMetroListSchema = Type.Object(
  { spot_market_prices: Type.Optional(SpotMarketPricesPerMetroReportSchema) },
  {
    ref: 'SpotMarketPricesPerMetroList',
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
  },
)

export type SpotMarketPricesPerMetroList = Static<typeof SpotMarketPricesPerMetroListSchema>

export const SpotMarketRequestMetroSchema = Type.Intersect(
  [
    MetroSchema,
    Type.Object({}, { description: 'The metro the spot market request was created in' }),
  ],
  { ref: 'SpotMarketRequest_metro' },
)

export type SpotMarketRequestMetro = Static<typeof SpotMarketRequestMetroSchema>

export const SpotMarketRequestSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    devices_max: Type.Optional(Type.Integer()),
    devices_min: Type.Optional(Type.Integer()),
    end_at: Type.Optional(Type.String({ format: 'date-time' })),
    facilities: Type.Optional(HrefSchema),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    instances: Type.Optional(HrefSchema),
    max_bid_price: Type.Optional(Type.Number()),
    metro: Type.Optional(SpotMarketRequestMetroSchema),
    project: Type.Optional(HrefSchema),
  },
  {
    ref: 'SpotMarketRequest',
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
  },
)

export type SpotMarketRequest = Static<typeof SpotMarketRequestSchema>

export const SpotMarketRequestCreateInputInstanceParametersSchema = Type.Object(
  {
    always_pxe: Type.Optional(Type.Boolean()),
    billing_cycle: Type.Optional(Type.String()),
    customdata: Type.Optional(Type.Object({})),
    description: Type.Optional(Type.String()),
    features: Type.Optional(Type.Array(Type.String())),
    hostname: Type.Optional(Type.String()),
    hostnames: Type.Optional(Type.Array(Type.String())),
    locked: Type.Optional(
      Type.Boolean({
        description: 'Whether the device should be locked, preventing accidental deletion.',
      }),
    ),
    no_ssh_keys: Type.Optional(Type.Boolean()),
    operating_system: Type.Optional(Type.String()),
    plan: Type.Optional(Type.String()),
    private_ipv4_subnet_size: Type.Optional(Type.Integer()),
    project_ssh_keys: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    public_ipv4_subnet_size: Type.Optional(Type.Integer()),
    tags: Type.Optional(Type.Array(Type.String())),
    termination_time: Type.Optional(Type.String({ format: 'date-time' })),
    user_ssh_keys: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'The UUIDs of users whose SSH keys should be included on the provisioned device.',
      }),
    ),
    userdata: Type.Optional(Type.String()),
  },
  {
    ref: 'SpotMarketRequestCreateInput_instance_parameters',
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
  },
)

export type SpotMarketRequestCreateInputInstanceParameters = Static<
  typeof SpotMarketRequestCreateInputInstanceParametersSchema
>

export const SpotMarketRequestCreateInputSchema = Type.Object(
  {
    devices_max: Type.Optional(Type.Integer()),
    devices_min: Type.Optional(Type.Integer()),
    end_at: Type.Optional(Type.String({ format: 'date-time' })),
    facilities: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { deprecated: true })),
    instance_parameters: Type.Optional(SpotMarketRequestCreateInputInstanceParametersSchema),
    max_bid_price: Type.Optional(Type.Number()),
    metro: Type.Optional(
      Type.String({
        description: 'The metro ID or code the spot market request will be created in.',
      }),
    ),
  },
  {
    ref: 'SpotMarketRequestCreateInput',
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
  },
)

export type SpotMarketRequestCreateInput = Static<typeof SpotMarketRequestCreateInputSchema>

export const SpotMarketRequestListSchema = Type.Object(
  { spot_market_requests: Type.Optional(Type.Array(SpotMarketRequestSchema)) },
  {
    ref: 'SpotMarketRequestList',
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
  },
)

export type SpotMarketRequestList = Static<typeof SpotMarketRequestListSchema>

export const SpotPricesDatapointsListSchema = Type.Array(Type.Number(), {
  ref: 'SpotPricesDatapointsList',
})

export type SpotPricesDatapointsList = Static<typeof SpotPricesDatapointsListSchema>

export const SpotPricesDatapointsSchema = Type.Object(
  { datapoints: Type.Optional(Type.Array(SpotPricesDatapointsListSchema)) },
  { ref: 'SpotPricesDatapoints', examples: [{ datapoints: [null, null] }] },
)

export type SpotPricesDatapoints = Static<typeof SpotPricesDatapointsSchema>

export const SpotPricesHistoryReportSchema = Type.Object(
  { prices_history: Type.Optional(SpotPricesDatapointsSchema) },
  { ref: 'SpotPricesHistoryReport', examples: [{ prices_history: { datapoints: [null, null] } }] },
)

export type SpotPricesHistoryReport = Static<typeof SpotPricesHistoryReportSchema>

export const SupportRequestInputPrioritySchema = Type.Union(
  [Type.Literal('urgent'), Type.Literal('high'), Type.Literal('medium'), Type.Literal('low')],
  { ref: 'SupportRequestInput_priority' },
)

export type SupportRequestInputPriority = Static<typeof SupportRequestInputPrioritySchema>

export const SupportRequestInputSchema = Type.Object(
  {
    device_id: Type.Optional(Type.String()),
    message: Type.String(),
    priority: Type.Optional(SupportRequestInputPrioritySchema),
    project_id: Type.Optional(Type.String()),
    subject: Type.String(),
  },
  {
    ref: 'SupportRequestInput',
    examples: [
      {
        device_id: 'device_id',
        project_id: 'project_id',
        subject: 'subject',
        message: 'message',
        priority: null,
      },
    ],
  },
)

export type SupportRequestInput = Static<typeof SupportRequestInputSchema>

export const TransferRequestSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    project: Type.Optional(HrefSchema),
    target_organization: Type.Optional(HrefSchema),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'TransferRequest',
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
  },
)

export type TransferRequest = Static<typeof TransferRequestSchema>

export const TransferRequestInputSchema = Type.Object(
  { target_organization_id: Type.Optional(Type.String({ format: 'uuid' })) },
  {
    ref: 'TransferRequestInput',
    examples: [{ target_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }],
  },
)

export type TransferRequestInput = Static<typeof TransferRequestInputSchema>

export const TransferRequestListSchema = Type.Object(
  { transfers: Type.Optional(Type.Array(TransferRequestSchema)) },
  {
    ref: 'TransferRequestList',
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
  },
)

export type TransferRequestList = Static<typeof TransferRequestListSchema>

export const UpdateEmailInputSchema = Type.Object(
  { default: Type.Optional(Type.Boolean()) },
  { ref: 'UpdateEmailInput', examples: [{ default: true }] },
)

export type UpdateEmailInput = Static<typeof UpdateEmailInputSchema>

export const UserCreateInputSchema = Type.Object(
  {
    avatar: Type.Optional(Type.String()),
    company_name: Type.Optional(Type.String()),
    company_url: Type.Optional(Type.String()),
    customdata: Type.Optional(Type.Object({})),
    emails: Type.Array(EmailInputSchema),
    first_name: Type.String(),
    last_name: Type.String(),
    level: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    phone_number: Type.Optional(Type.String()),
    social_accounts: Type.Optional(Type.Object({})),
    timezone: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    two_factor_auth: Type.Optional(Type.String()),
    verified_at: Type.Optional(Type.String({ format: 'date-time' })),
    invitation_id: Type.Optional(Type.String({ format: 'uuid' })),
    nonce: Type.Optional(Type.String()),
  },
  {
    ref: 'UserCreateInput',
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
  },
)

export type UserCreateInput = Static<typeof UserCreateInputSchema>

export const UserdataSchema = Type.Object(
  { userdata: Type.Optional(Type.String()) },
  { ref: 'Userdata', examples: [{ userdata: 'userdata' }] },
)

export type Userdata = Static<typeof UserdataSchema>

export const UserListSchema = Type.Object(
  { meta: Type.Optional(MetaSchema), users: Type.Optional(Type.Array(UserSchema)) },
  {
    ref: 'UserList',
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
  },
)

export type UserList = Static<typeof UserListSchema>

export const UserUpdateInputSchema = Type.Object(
  {
    customdata: Type.Optional(Type.Object({})),
    first_name: Type.Optional(Type.String()),
    last_name: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    phone_number: Type.Optional(Type.String()),
    timezone: Type.Optional(Type.String()),
  },
  {
    ref: 'UserUpdateInput',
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
  },
)

export type UserUpdateInput = Static<typeof UserUpdateInputSchema>

export const VerifyEmailSchema = Type.Object(
  { user_token: Type.String({ description: 'User verification token', writeOnly: true }) },
  { ref: 'VerifyEmail', examples: [{ user_token: 'user_token' }] },
)

export type VerifyEmail = Static<typeof VerifyEmailSchema>

export const VlanVirtualCircuitCreateInputSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    nni_vlan: Type.Optional(Type.Integer({ minimum: 2, maximum: 4094 })),
    project_id: Type.String({ format: 'uuid' }),
    speed: Type.Optional(
      Type.Integer({
        description:
          "speed can be passed as integer number representing bps speed or string (e.g. '52m' or '100g' or '4 gbps')",
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
    vnid: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'A Virtual Network record UUID or the VNID of a Metro Virtual Network in your project (sent as integer).',
      }),
    ),
  },
  { ref: 'VlanVirtualCircuitCreateInput' },
)

export type VlanVirtualCircuitCreateInput = Static<typeof VlanVirtualCircuitCreateInputSchema>

export const VrfVirtualCircuitCreateInputSchema = Type.Object(
  {
    customer_ip: Type.Optional(
      Type.String({
        description:
          'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
        examples: ['12.0.0.2'],
      }),
    ),
    description: Type.Optional(Type.String()),
    md5: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d]{10,20}$',
          description:
            'The plaintext BGP peering password shared by neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
        }),
        Type.Null(),
      ]),
    ),
    metal_ip: Type.Optional(
      Type.String({
        description:
          'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
        examples: ['12.0.0.1'],
      }),
    ),
    name: Type.Optional(Type.String()),
    nni_vlan: Type.Integer({ minimum: 2, maximum: 4094 }),
    peer_asn: Type.Integer({
      description: 'The peer ASN that will be used with the VRF on the Virtual Circuit.',
    }),
    project_id: Type.String({ format: 'uuid' }),
    speed: Type.Optional(
      Type.Integer({
        description:
          "speed can be passed as integer number representing bps speed or string (e.g. '52m' or '100g' or '4 gbps')",
      }),
    ),
    subnet: Type.String({
      description:
        'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP. The subnet specified must be contained within an already-defined IP Range for the VRF.',
      examples: ['12.0.0.0/30'],
    }),
    tags: Type.Optional(Type.Array(Type.String())),
    vrf: Type.String({
      format: 'uuid',
      description: 'The UUID of the VRF that will be associated with the Virtual Circuit.',
    }),
  },
  { ref: 'VrfVirtualCircuitCreateInput' },
)

export type VrfVirtualCircuitCreateInput = Static<typeof VrfVirtualCircuitCreateInputSchema>

export const VirtualCircuitCreateInputSchema = Type.Union(
  [VlanVirtualCircuitCreateInputSchema, VrfVirtualCircuitCreateInputSchema],
  { ref: 'VirtualCircuitCreateInput' },
)

export type VirtualCircuitCreateInput = Static<typeof VirtualCircuitCreateInputSchema>

export const VirtualCircuitListSchema = Type.Object(
  { virtual_circuits: Type.Optional(Type.Array(VirtualCircuitSchema)) },
  { ref: 'VirtualCircuitList', examples: [{ virtual_circuits: [null, null] }] },
)

export type VirtualCircuitList = Static<typeof VirtualCircuitListSchema>

export const VlanVirtualCircuitUpdateInputSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    speed: Type.Optional(
      Type.String({
        description: 'Speed can be changed only if it is an interconnection on a Dedicated Port',
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
    vnid: Type.Optional(
      Type.String({
        description:
          'A Virtual Network record UUID or the VNID of a Metro Virtual Network in your project.',
      }),
    ),
  },
  { ref: 'VlanVirtualCircuitUpdateInput' },
)

export type VlanVirtualCircuitUpdateInput = Static<typeof VlanVirtualCircuitUpdateInputSchema>

export const VrfVirtualCircuitUpdateInputSchema = Type.Object(
  {
    customer_ip: Type.Optional(
      Type.String({
        description:
          'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
        examples: ['12.0.0.2'],
      }),
    ),
    description: Type.Optional(Type.String()),
    md5: Type.Optional(
      Type.String({
        pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d]{10,20}$',
        description:
          'The plaintext BGP peering password shared by neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
      }),
    ),
    metal_ip: Type.Optional(
      Type.String({
        description:
          'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
        examples: ['12.0.0.1'],
      }),
    ),
    name: Type.Optional(Type.String()),
    peer_asn: Type.Optional(
      Type.Integer({
        description: 'The peer ASN that will be used with the VRF on the Virtual Circuit.',
      }),
    ),
    speed: Type.Optional(
      Type.String({
        description: 'Speed can be changed only if it is an interconnection on a Dedicated Port',
      }),
    ),
    subnet: Type.Optional(
      Type.String({
        description:
          'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP.',
        examples: ['12.0.0.0/30'],
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'VrfVirtualCircuitUpdateInput' },
)

export type VrfVirtualCircuitUpdateInput = Static<typeof VrfVirtualCircuitUpdateInputSchema>

export const VirtualCircuitUpdateInputSchema = Type.Union(
  [VlanVirtualCircuitUpdateInputSchema, VrfVirtualCircuitUpdateInputSchema],
  { ref: 'VirtualCircuitUpdateInput' },
)

export type VirtualCircuitUpdateInput = Static<typeof VirtualCircuitUpdateInputSchema>

export const VirtualNetworkCreateInputSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    facility: Type.Optional(
      Type.String({
        description:
          'The UUID (or facility code) for the Facility in which to create this Virtual network.',
        deprecated: true,
      }),
    ),
    metro: Type.Optional(
      Type.String({
        description:
          'The UUID (or metro code) for the Metro in which to create this Virtual Network.',
      }),
    ),
    vxlan: Type.Optional(
      Type.Integer({
        description:
          'VLAN ID between 2-3999. Must be unique for the project within the Metro in which this Virtual Network is being created. If no value is specified, the next-available VLAN ID in the range 1000-1999 will be automatically selected.',
        examples: [1099],
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'VirtualNetworkCreateInput',
    examples: [
      {
        vxlan: 1099,
        metro: 'metro',
        description: 'description',
        facility: 'facility',
        tags: ['tags', 'tags'],
      },
    ],
  },
)

export type VirtualNetworkCreateInput = Static<typeof VirtualNetworkCreateInputSchema>

export const VirtualNetworkListSchema = Type.Object(
  { virtual_networks: Type.Optional(Type.Array(VirtualNetworkSchema)) },
  {
    ref: 'VirtualNetworkList',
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
  },
)

export type VirtualNetworkList = Static<typeof VirtualNetworkListSchema>

export const VlanFabricVcCreateInputServiceTokenTypeSchema = Type.Union(
  [Type.Literal('a_side'), Type.Literal('z_side')],
  {
    ref: 'VlanFabricVcCreateInput_service_token_type',
    description:
      "Either 'a_side' or 'z_side'. Setting this field to 'a_side' will create an interconnection with Fabric VCs (Metal Billed). Setting this field to 'z_side' will create an interconnection with Fabric VCs (Fabric Billed). This is required when the 'type' is 'shared', but this is not applicable when the 'type' is 'dedicated'. This parameter is included in the specification as a developer preview and is generally unavailable. Please contact our Support team for more details.",
    examples: ['a_side'],
  },
)

export type VlanFabricVcCreateInputServiceTokenType = Static<
  typeof VlanFabricVcCreateInputServiceTokenTypeSchema
>

export const VlanFabricVcCreateInputTypeSchema = Type.Literal('shared', {
  ref: 'VlanFabricVcCreateInput_type',
  description: "When requesting for a Fabric VC, the value of this field should be 'shared'.",
})

export type VlanFabricVcCreateInputType = Static<typeof VlanFabricVcCreateInputTypeSchema>

export const VlanFabricVcCreateInputSchema = Type.Object(
  {
    contact_email: Type.Optional(
      Type.String({
        format: 'email',
        description:
          'The preferred email used for communication and notifications about the Equinix Fabric interconnection. Required when using a Project API key. Optional and defaults to the primary user email address when using a User API key.',
      }),
    ),
    description: Type.Optional(Type.String()),
    metro: Type.String({
      description:
        'A Metro ID or code. When creating Fabric VCs (Metal Billed), this is where interconnection will be originating from, as we pre-authorize the use of one of our shared ports as the origin of the interconnection using A-Side service tokens. We only allow local connections for Fabric VCs (Metal Billed), so the destination location must be the same as the origin. For Fabric VCs (Fabric Billed), or shared connections, this will be the destination of the interconnection. We allow remote connections for Fabric VCs (Fabric Billed), so the origin of the interconnection can be a different metro set here.',
    }),
    name: Type.String(),
    project: Type.Optional(Type.String()),
    redundancy: Type.String({ description: "Either 'primary' or 'redundant'." }),
    service_token_type: VlanFabricVcCreateInputServiceTokenTypeSchema,
    speed: Type.Optional(
      Type.Integer({
        description:
          "A interconnection speed, in bps, mbps, or gbps. For Fabric VCs, this represents the maximum speed of the interconnection. For Fabric VCs (Metal Billed), this can only be one of the following: \n''50mbps'', ''200mbps'', ''500mbps'', ''1gbps'', ''2gbps'', ''5gbps'' or ''10gbps'', and is required for creation. For Fabric VCs (Fabric Billed), this field will always default to ''10gbps'' even if it is not provided.\nFor example, ''500000000'', ''50m'', or' ''500mbps'' will all work as valid inputs.",
        examples: [10000000000],
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
    type: VlanFabricVcCreateInputTypeSchema,
    vlans: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'A list of one or two metro-based VLANs that will be set on the virtual circuits of primary and/or secondary (if redundant) interconnections respectively when creating Fabric VCs. VLANs can also be set after the interconnection is created, but are required to fully activate the virtual circuits.',
        examples: [[1000, 1001]],
      }),
    ),
  },
  { ref: 'VlanFabricVcCreateInput' },
)

export type VlanFabricVcCreateInput = Static<typeof VlanFabricVcCreateInputSchema>

export const VrfCreateInputSchema = Type.Object(
  {
    bgp_dynamic_neighbors_enabled: Type.Optional(
      Type.Boolean({
        description: 'Toggle to enable the dynamic bgp neighbors feature on the VRF',
      }),
    ),
    bgp_dynamic_neighbors_export_route_map: Type.Optional(
      Type.Boolean({
        description: 'Toggle to export the VRF route-map to the dynamic bgp neighbors',
      }),
    ),
    bgp_dynamic_neighbors_bfd_enabled: Type.Optional(
      Type.Boolean({ description: 'Toggle BFD on dynamic bgp neighbors sessions' }),
    ),
    description: Type.Optional(Type.String()),
    ip_ranges: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits.',
      }),
    ),
    local_asn: Type.Optional(Type.Integer()),
    metro: Type.String({
      description: 'The UUID (or metro code) for the Metro in which to create this VRF.',
    }),
    name: Type.String(),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'VrfCreateInput',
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
  },
)

export type VrfCreateInput = Static<typeof VrfCreateInputSchema>

export const VrfFabricVcCreateInputSchema = Type.Object(
  {
    contact_email: Type.Optional(
      Type.String({
        format: 'email',
        description:
          'The preferred email used for communication and notifications about the Equinix Fabric interconnection. Required when using a Project API key. Optional and defaults to the primary user email address when using a User API key.',
      }),
    ),
    description: Type.Optional(Type.String()),
    metro: Type.String({
      description:
        'A Metro ID or code. When creating Fabric VCs (Metal Billed), this is where interconnection will be originating from, as we pre-authorize the use of one of our shared ports as the origin of the interconnection using A-Side service tokens. We only allow local connections for Fabric VCs (Metal Billed), so the destination location must be the same as the origin. For Fabric VCs (Fabric Billed), or shared connections, this will be the destination of the interconnection. We allow remote connections for Fabric VCs (Fabric Billed), so the origin of the interconnection can be a different metro set here.',
    }),
    name: Type.String(),
    project: Type.Optional(Type.String()),
    redundancy: Type.String({ description: "Either 'primary' or 'redundant'." }),
    service_token_type: VlanFabricVcCreateInputServiceTokenTypeSchema,
    speed: Type.Optional(
      Type.Integer({
        description:
          "A interconnection speed, in bps, mbps, or gbps. For Fabric VCs, this represents the maximum speed of the interconnection. For Fabric VCs (Metal Billed), this can only be one of the following: \n''50mbps'', ''200mbps'', ''500mbps'', ''1gbps'', ''2gbps'', ''5gbps'' or ''10gbps'', and is required for creation. For Fabric VCs (Fabric Billed), this field will always default to ''10gbps'' even if it is not provided.\nFor example, ''500000000'', ''50m'', or' ''500mbps'' will all work as valid inputs.",
        examples: [10000000000],
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
    type: VlanFabricVcCreateInputTypeSchema,
    vrfs: Type.Array(Type.String({ format: 'uuid' }), {
      description:
        'This field holds a list of VRF UUIDs that will be set automatically on the virtual circuits of Fabric VCs on creation, and can hold up to two UUIDs. Two UUIDs are required when requesting redundant Fabric VCs. The first UUID will be set on the primary virtual circuit, while the second UUID will be set on the secondary. The two UUIDs can be the same if both the primary and secondary virtual circuits will be in the same VRF. This parameter is included in the specification as a developer preview and is generally unavailable. Please contact our Support team for more details.',
    }),
  },
  { ref: 'VrfFabricVcCreateInput' },
)

export type VrfFabricVcCreateInput = Static<typeof VrfFabricVcCreateInputSchema>

export const VrfIpRangeCreateInputSchema = Type.Array(Type.String(), {
  ref: 'VrfIpRangeCreateInput',
  description:
    'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits.',
})

export type VrfIpRangeCreateInput = Static<typeof VrfIpRangeCreateInputSchema>

export const VrfIpRangeListSchema = Type.Array(Type.String(), {
  ref: 'VrfIpRangeList',
  description: 'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"].',
})

export type VrfIpRangeList = Static<typeof VrfIpRangeListSchema>

export const VrfIpRangeUpdateInputSchema = Type.Array(Type.String(), {
  ref: 'VrfIpRangeUpdateInput',
  description:
    'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits. Adding a new CIDR address to the list will result in the creation of a new IP Range for this VRF. Removal of an existing CIDR address from the list will result in the deletion of an existing IP Range for this VRF. Deleting an IP Range will result in the deletion of any VRF IP Reservations contained within the IP Range, as well as the VRF IP Reservation\\\'s associated Metal Gateways or Virtual Circuits. If you do not wish to add or remove IP Ranges, either include the full existing list of IP Ranges in the update request, or do not specify the `ip_ranges` field in the update request. Specifying a value of `[]` will remove all existing IP Ranges from the VRF.',
})

export type VrfIpRangeUpdateInput = Static<typeof VrfIpRangeUpdateInputSchema>

export const VrfIpReservationCreateInputSchema = Type.Object(
  {
    cidr: Type.Integer({
      description: "The size of the VRF IP Reservation's subnet",
      examples: [16],
    }),
    customdata: Type.Optional(Type.Object({})),
    details: Type.Optional(Type.String()),
    network: Type.String({
      description: "The starting address for this VRF IP Reservation's subnet",
      examples: ['10.1.2.0'],
    }),
    tags: Type.Optional(Type.Array(Type.String())),
    type: Type.String({ description: "Must be set to 'vrf'", examples: ['vrf'] }),
    vrf_id: Type.String({
      format: 'uuid',
      description:
        "The ID of the VRF in which this VRF IP Reservation is created. The VRF must have an existing IP Range that contains the requested subnet. This field may be aliased as just 'vrf'.",
    }),
  },
  { ref: 'VrfIpReservationCreateInput' },
)

export type VrfIpReservationCreateInput = Static<typeof VrfIpReservationCreateInputSchema>

export const VrfIpReservationListSchema = Type.Object(
  { ip_addresses: Type.Optional(Type.Array(VrfIpReservationSchema)) },
  {
    ref: 'VrfIpReservationList',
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
  },
)

export type VrfIpReservationList = Static<typeof VrfIpReservationListSchema>

export const VrfListSchema = Type.Object(
  { vrfs: Type.Optional(Type.Array(VrfSchema)) },
  {
    ref: 'VrfList',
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
  },
)

export type VrfList = Static<typeof VrfListSchema>

export const VrfMetalGatewayCreateInputSchema = Type.Object(
  {
    ip_reservation_id: Type.String({
      format: 'uuid',
      description:
        'The UUID an a VRF IP Reservation that belongs to the same project as the one in which the Metal Gateway is to be created. Additionally, the VRF IP Reservation and the Virtual Network must reside in the same Metro.',
    }),
    virtual_network_id: Type.String({
      format: 'uuid',
      description:
        'THe UUID of a Metro Virtual Network that belongs to the same project as the one in which the Metal Gateway is to be created. Additionally, the Virtual Network and the VRF IP Reservation must reside in the same metro.',
    }),
  },
  { ref: 'VrfMetalGatewayCreateInput' },
)

export type VrfMetalGatewayCreateInput = Static<typeof VrfMetalGatewayCreateInputSchema>

export const VrfRouteStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('active'),
    Type.Literal('deleting'),
    Type.Literal('error'),
  ],
  {
    ref: 'VrfRoute_status',
    description:
      'The status of the route. Potential values are "pending", "active", "deleting", and "error", representing various lifecycle states of the route and whether or not it has been successfully configured on the network',
    examples: ['active'],
    readOnly: true,
  },
)

export type VrfRouteStatus = Static<typeof VrfRouteStatusSchema>

export const VrfRouteTypeSchema = Type.Literal('static', {
  ref: 'VrfRoute_type',
  description:
    "VRF route type, like 'bgp', 'connected', and 'static'. Currently, only static routes are supported",
  examples: ['static'],
  readOnly: true,
})

export type VrfRouteType = Static<typeof VrfRouteTypeSchema>

export const VrfRouteSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The unique identifier for the newly-created resource',
        examples: ['e1ff9c2b-051a-4688-965f-153e274f77e0'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(VrfRouteStatusSchema),
    prefix: Type.Optional(
      Type.String({
        description: 'The IPv4 prefix for the route, in CIDR-style notation',
        examples: ['0.0.0.0/0'],
      }),
    ),
    next_hop: Type.Optional(
      Type.String({
        format: 'ipv4',
        description: 'The next-hop IPv4 address for the route',
        examples: ['192.168.1.254'],
      }),
    ),
    type: Type.Optional(VrfRouteTypeSchema),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    metal_gateway: Type.Optional(VrfMetalGatewaySchema),
    virtual_network: Type.Optional(VirtualNetworkSchema),
    vrf: Type.Optional(VrfSchema),
    href: Type.Optional(
      Type.String({ examples: ['/routes/e1ff9c2b-051a-4688-965f-153e274f77e0'], readOnly: true }),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'VrfRoute',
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
  },
)

export type VrfRoute = Static<typeof VrfRouteSchema>

export const VrfRouteCreateInputSchema = Type.Object(
  {
    prefix: Type.String({
      description:
        'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
      examples: ['0.0.0.0/0'],
    }),
    next_hop: Type.String({
      format: 'ipv4',
      description: 'The IPv4 address within the VRF of the host that will handle this route',
      examples: ['192.168.1.254'],
    }),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'VrfRouteCreateInput',
    examples: [{ prefix: '0.0.0.0/0', next_hop: '192.168.1.254', tags: ['tags', 'tags'] }],
  },
)

export type VrfRouteCreateInput = Static<typeof VrfRouteCreateInputSchema>

export const VrfRouteUpdateInputSchema = Type.Object(
  {
    prefix: Type.Optional(
      Type.String({
        description:
          'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
        examples: ['0.0.0.0/0'],
      }),
    ),
    next_hop: Type.Optional(
      Type.String({
        format: 'ipv4',
        description: 'The IPv4 address within the VRF of the host that will handle this route',
        examples: ['192.168.1.254'],
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'VrfRouteUpdateInput',
    examples: [{ prefix: '0.0.0.0/0', next_hop: '192.168.1.254', tags: ['tags', 'tags'] }],
  },
)

export type VrfRouteUpdateInput = Static<typeof VrfRouteUpdateInputSchema>

export const VrfRouteListSchema = Type.Object(
  { routes: Type.Optional(Type.Array(VrfRouteSchema)), meta: Type.Optional(MetaSchema) },
  {
    ref: 'VrfRouteList',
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
  },
)

export type VrfRouteList = Static<typeof VrfRouteListSchema>

export const VrfUpdateInputSchema = Type.Object(
  {
    bgp_dynamic_neighbors_enabled: Type.Optional(
      Type.Boolean({
        description: 'Toggle to enable the dynamic bgp neighbors feature on the VRF',
      }),
    ),
    bgp_dynamic_neighbors_export_route_map: Type.Optional(
      Type.Boolean({
        description: 'Toggle to export the VRF route-map to the dynamic bgp neighbors',
      }),
    ),
    bgp_dynamic_neighbors_bfd_enabled: Type.Optional(
      Type.Boolean({ description: 'Toggle BFD on dynamic bgp neighbors sessions' }),
    ),
    description: Type.Optional(Type.String()),
    ip_ranges: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits. Adding a new CIDR address to the list will result in the creation of a new IP Range for this VRF. Removal of an existing CIDR address from the list will result in the deletion of an existing IP Range for this VRF. Deleting an IP Range will result in the deletion of any VRF IP Reservations contained within the IP Range, as well as the VRF IP Reservation\\\'s associated Metal Gateways or Virtual Circuits. If you do not wish to add or remove IP Ranges, either include the full existing list of IP Ranges in the update request, or do not specify the `ip_ranges` field in the update request. Specifying a value of `[]` will remove all existing IP Ranges from the VRF.',
      }),
    ),
    local_asn: Type.Optional(
      Type.Integer({
        description:
          "The new `local_asn` value for the VRF. This field cannot be updated when there are active Interconnection Virtual Circuits associated to the VRF, or if any of the VLANs of the VRF's metal gateway has been assigned on an instance.",
      }),
    ),
    name: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'VrfUpdateInput',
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
  },
)

export type VrfUpdateInput = Static<typeof VrfUpdateInputSchema>

export const DeviceActionInputTypeSchema = Type.Union(
  [
    Type.Literal('power_on'),
    Type.Literal('power_off'),
    Type.Literal('reboot'),
    Type.Literal('rescue'),
    Type.Literal('reinstall'),
  ],
  {
    ref: 'DeviceActionInput_type',
    description: 'Action to perform. See Device.actions for possible actions.',
  },
)

export type DeviceActionInputType = Static<typeof DeviceActionInputTypeSchema>

export const DeviceActionInputSchema = Type.Object(
  {
    type: DeviceActionInputTypeSchema,
    force_delete: Type.Optional(
      Type.Boolean({ description: 'May be required to perform actions under certain conditions' }),
    ),
    deprovision_fast: Type.Optional(
      Type.Boolean({
        description:
          'When type is `reinstall`, enabling fast deprovisioning will bypass full disk wiping.',
      }),
    ),
    preserve_data: Type.Optional(
      Type.Boolean({
        description:
          'When type is `reinstall`, preserve the existing data on all disks except the operating-system disk.',
      }),
    ),
    operating_system: Type.Optional(
      Type.String({
        description:
          'When type is `reinstall`, use this `operating_system` (defaults to the current `operating system`)',
        examples: ['ubuntu_22_04'],
      }),
    ),
    ipxe_script_url: Type.Optional(
      Type.String({
        description:
          'When type is `reinstall`, use this `ipxe_script_url` (`operating_system` must be `custom_ipxe`, defaults to the current `ipxe_script_url`)',
      }),
    ),
  },
  {
    ref: 'DeviceActionInput',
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
  },
)

export type DeviceActionInput = Static<typeof DeviceActionInputSchema>

export const IPAssignmentUpdateInputSchema = Type.Object(
  {
    details: Type.Optional(Type.String()),
    customdata: Type.Optional(Type.Object({})),
    tags: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'IPAssignmentUpdateInput',
    examples: [{ details: 'details', customdata: '{}', tags: ['tags', 'tags'] }],
  },
)

export type IPAssignmentUpdateInput = Static<typeof IPAssignmentUpdateInputSchema>

export const FindTrafficDirectionParameterSchema = Type.Union(
  [Type.Literal('inbound'), Type.Literal('outbound')],
  { ref: 'findTraffic_direction_parameter' },
)

export type FindTrafficDirectionParameter = Static<typeof FindTrafficDirectionParameterSchema>

export const FindTrafficIntervalParameterSchema = Type.Union(
  [
    Type.Literal('minute'),
    Type.Literal('hour'),
    Type.Literal('day'),
    Type.Literal('week'),
    Type.Literal('month'),
    Type.Literal('year'),
    Type.Literal('hour_of_day'),
    Type.Literal('day_of_week'),
    Type.Literal('day_of_month'),
    Type.Literal('month_of_year'),
  ],
  { ref: 'findTraffic_interval_parameter' },
)

export type FindTrafficIntervalParameter = Static<typeof FindTrafficIntervalParameterSchema>

export const FindTrafficBucketParameterSchema = Type.Union(
  [Type.Literal('internal'), Type.Literal('external')],
  { ref: 'findTraffic_bucket_parameter' },
)

export type FindTrafficBucketParameter = Static<typeof FindTrafficBucketParameterSchema>

export const FindTrafficTimeframeParameterSchema = Type.Object(
  {
    ended_at: Type.String({ format: 'date-time' }),
    started_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'findTraffic_timeframe_parameter' },
)

export type FindTrafficTimeframeParameter = Static<typeof FindTrafficTimeframeParameterSchema>

export const FindFacilitiesIncludeParameterInnerSchema = Type.Union(
  [Type.Literal('address'), Type.Literal('labels')],
  { ref: 'findFacilities_include_parameter_inner' },
)

export type FindFacilitiesIncludeParameterInner = Static<
  typeof FindFacilitiesIncludeParameterInnerSchema
>

export const ActivateHardwareReservationRequestSchema = Type.Object(
  { description: Type.Optional(Type.String()) },
  { ref: 'activateHardwareReservation_request' },
)

export type ActivateHardwareReservationRequest = Static<
  typeof ActivateHardwareReservationRequestSchema
>

export const MoveHardwareReservationRequestSchema = Type.Object(
  { project_id: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'moveHardwareReservation_request' },
)

export type MoveHardwareReservationRequest = Static<typeof MoveHardwareReservationRequestSchema>

export const FindIPAddressById200ResponseSchema = Type.Union(
  [IPAssignmentSchema, IPReservationSchema, VrfIpReservationSchema],
  { ref: 'findIPAddressById_200_response' },
)

export type FindIPAddressById200Response = Static<typeof FindIPAddressById200ResponseSchema>

export const FindIPAvailabilitiesCidrParameterSchema = Type.Union(
  [
    Type.Literal('20'),
    Type.Literal('21'),
    Type.Literal('22'),
    Type.Literal('23'),
    Type.Literal('24'),
    Type.Literal('25'),
    Type.Literal('26'),
    Type.Literal('27'),
    Type.Literal('28'),
    Type.Literal('29'),
    Type.Literal('30'),
    Type.Literal('31'),
    Type.Literal('32'),
    Type.Literal('33'),
    Type.Literal('34'),
    Type.Literal('35'),
    Type.Literal('36'),
    Type.Literal('37'),
    Type.Literal('38'),
    Type.Literal('39'),
    Type.Literal('40'),
    Type.Literal('41'),
    Type.Literal('42'),
    Type.Literal('43'),
    Type.Literal('44'),
    Type.Literal('45'),
    Type.Literal('46'),
    Type.Literal('47'),
    Type.Literal('48'),
    Type.Literal('49'),
    Type.Literal('50'),
    Type.Literal('51'),
    Type.Literal('52'),
    Type.Literal('53'),
    Type.Literal('54'),
    Type.Literal('55'),
    Type.Literal('56'),
    Type.Literal('57'),
    Type.Literal('58'),
    Type.Literal('59'),
    Type.Literal('60'),
    Type.Literal('61'),
    Type.Literal('62'),
    Type.Literal('63'),
    Type.Literal('64'),
    Type.Literal('65'),
    Type.Literal('66'),
    Type.Literal('67'),
    Type.Literal('68'),
    Type.Literal('69'),
    Type.Literal('70'),
    Type.Literal('71'),
    Type.Literal('72'),
    Type.Literal('73'),
    Type.Literal('74'),
    Type.Literal('75'),
    Type.Literal('76'),
    Type.Literal('77'),
    Type.Literal('78'),
    Type.Literal('79'),
    Type.Literal('80'),
    Type.Literal('81'),
    Type.Literal('82'),
    Type.Literal('83'),
    Type.Literal('84'),
    Type.Literal('85'),
    Type.Literal('86'),
    Type.Literal('87'),
    Type.Literal('88'),
    Type.Literal('89'),
    Type.Literal('90'),
    Type.Literal('91'),
    Type.Literal('92'),
    Type.Literal('93'),
    Type.Literal('94'),
    Type.Literal('95'),
    Type.Literal('96'),
    Type.Literal('97'),
    Type.Literal('98'),
    Type.Literal('99'),
    Type.Literal('100'),
    Type.Literal('101'),
    Type.Literal('102'),
    Type.Literal('103'),
    Type.Literal('104'),
    Type.Literal('105'),
    Type.Literal('106'),
    Type.Literal('107'),
    Type.Literal('108'),
    Type.Literal('109'),
    Type.Literal('110'),
    Type.Literal('111'),
    Type.Literal('112'),
    Type.Literal('113'),
    Type.Literal('114'),
    Type.Literal('115'),
    Type.Literal('116'),
    Type.Literal('117'),
    Type.Literal('118'),
    Type.Literal('119'),
    Type.Literal('120'),
    Type.Literal('121'),
    Type.Literal('122'),
    Type.Literal('123'),
    Type.Literal('124'),
    Type.Literal('125'),
    Type.Literal('126'),
    Type.Literal('127'),
    Type.Literal('128'),
  ],
  { ref: 'findIPAvailabilities_cidr_parameter' },
)

export type FindIPAvailabilitiesCidrParameter = Static<
  typeof FindIPAvailabilitiesCidrParameterSchema
>

export const FindMetalGatewayById200ResponseSchema = Type.Union(
  [MetalGatewaySchema, VrfMetalGatewaySchema],
  { ref: 'findMetalGatewayById_200_response' },
)

export type FindMetalGatewayById200Response = Static<typeof FindMetalGatewayById200ResponseSchema>

export const FindOrganizationsPersonalParameterSchema = Type.Union(
  [Type.Literal('include'), Type.Literal('exclude'), Type.Literal('only')],
  { ref: 'findOrganizations_personal_parameter' },
)

export type FindOrganizationsPersonalParameter = Static<
  typeof FindOrganizationsPersonalParameterSchema
>

export const FindOrganizationDevicesCategoriesParameterInnerSchema = Type.Union(
  [
    Type.Literal('compute'),
    Type.Literal('storage'),
    Type.Literal('vmce'),
    Type.Literal('legacy_gen'),
    Type.Literal('current_gen'),
  ],
  { ref: 'findOrganizationDevices_categories_parameter_inner', examples: ['compute'] },
)

export type FindOrganizationDevicesCategoriesParameterInner = Static<
  typeof FindOrganizationDevicesCategoriesParameterInnerSchema
>

export const CreateOrganizationInterconnectionRequestSchema = Type.Union(
  [DedicatedPortCreateInputSchema, VlanFabricVcCreateInputSchema, VrfFabricVcCreateInputSchema],
  { ref: 'createOrganizationInterconnection_request' },
)

export type CreateOrganizationInterconnectionRequest = Static<
  typeof CreateOrganizationInterconnectionRequestSchema
>

export const FindPlansTypeParameterSchema = Type.Union(
  [Type.Literal('standard'), Type.Literal('workload_optimized'), Type.Literal('custom')],
  { ref: 'findPlans_type_parameter', examples: ['standard'] },
)

export type FindPlansTypeParameter = Static<typeof FindPlansTypeParameterSchema>

export const CreateDeviceRequestSchema = Type.Union(
  [DeviceCreateInMetroInputSchema, DeviceCreateInFacilityInputSchema],
  { ref: 'createDevice_request' },
)

export type CreateDeviceRequest = Static<typeof CreateDeviceRequestSchema>

export const FindProjectHardwareReservationsStateParameterSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('spare'), Type.Literal('need_of_service')],
  { ref: 'findProjectHardwareReservations_state_parameter' },
)

export type FindProjectHardwareReservationsStateParameter = Static<
  typeof FindProjectHardwareReservationsStateParameterSchema
>

export const FindProjectHardwareReservationsProvisionableParameterSchema = Type.Literal('only', {
  ref: 'findProjectHardwareReservations_provisionable_parameter',
})

export type FindProjectHardwareReservationsProvisionableParameter = Static<
  typeof FindProjectHardwareReservationsProvisionableParameterSchema
>

export const FindIPReservationsTypesParameterInnerSchema = Type.Union(
  [
    Type.Literal('global_ipv4'),
    Type.Literal('private_ipv4'),
    Type.Literal('public_ipv4'),
    Type.Literal('public_ipv6'),
    Type.Literal('vrf'),
  ],
  { ref: 'findIPReservations_types_parameter_inner' },
)

export type FindIPReservationsTypesParameterInner = Static<
  typeof FindIPReservationsTypesParameterInnerSchema
>

export const RequestIPReservationRequestSchema = Type.Union(
  [IPReservationRequestInputSchema, VrfIpReservationCreateInputSchema],
  { ref: 'requestIPReservation_request' },
)

export type RequestIPReservationRequest = Static<typeof RequestIPReservationRequestSchema>

export const RequestIPReservation201ResponseSchema = Type.Union(
  [IPReservationSchema, VrfIpReservationSchema],
  { ref: 'requestIPReservation_201_response' },
)

export type RequestIPReservation201Response = Static<typeof RequestIPReservation201ResponseSchema>

export const CreateMetalGatewayRequestSchema = Type.Union(
  [MetalGatewayCreateInputSchema, VrfMetalGatewayCreateInputSchema],
  { ref: 'createMetalGateway_request' },
)

export type CreateMetalGatewayRequest = Static<typeof CreateMetalGatewayRequestSchema>

export const DeviceSearchParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProjectNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100000,
          () => 'must be <= 100000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PerPageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 1000,
          () => 'must be <= 1000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const IncludeParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const ExcludeParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))

export const XAuthTokenSecurityScheme = {
  description:
    'HTTP header containing the User or Project API key that will be used to authenticate the request.\n',
  in: 'header',
  name: 'X-Auth-Token',
  type: 'apiKey',
  'x-displayName': 'X-Auth-Token',
}

export const InterconnectionCreateInputRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(CreateOrganizationInterconnectionRequestSchema)),
    },
  },
  description:
    'Dedicated port or shared interconnection (also known as Fabric VC) creation request',
  required: true,
}
export const InvitationInputRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvitationInputSchema)) } },
  description: 'Invitation to create',
  required: true,
}
export const PortAssignInputRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PortAssignInputSchema)) } },
  description:
    "Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself (ex: '1001').",
  required: true,
}
export const SSHKeyCreateInputRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SSHKeyCreateInputSchema)) },
  },
  description: 'ssh key to create',
  required: true,
}

export const ErrorResponse = {
  description:
    'Error responses are included with 4xx and 5xx HTTP responses from the API service. Either "error" or "errors" will be set.',
}
