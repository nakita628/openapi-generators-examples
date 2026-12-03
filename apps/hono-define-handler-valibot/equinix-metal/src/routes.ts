import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CoordinatesSchema = v.pipe(
  v.partial(v.object({ latitude: v.string(), longitude: v.string() })),
  v.metadata({ examples: [{ latitude: 'latitude', longitude: 'longitude' }] }),
)

export type Coordinates = v.InferOutput<typeof CoordinatesSchema>

export const AddressSchema = v.pipe(
  v.object({
    address: v.string(),
    address2: v.optional(v.string()),
    city: v.optional(v.string()),
    coordinates: v.optional(CoordinatesSchema),
    country: v.string(),
    state: v.optional(v.string()),
    zip_code: v.string(),
  }),
  v.metadata({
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
  }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AttributeDataSchema = v.pipe(
  v.partial(
    v.object({
      latest: v.pipe(
        v.boolean(),
        v.description(
          'Boolean flag to know if the firmware set is the latest for the model and vendor',
        ),
        v.metadata({ readOnly: true }),
      ),
      model: v.pipe(
        v.string(),
        v.description('Model on which this firmware set can be applied'),
        v.metadata({ readOnly: true }),
      ),
      vendor: v.pipe(
        v.string(),
        v.description('Vendor on which this firmware set can be applied'),
        v.metadata({ readOnly: true }),
      ),
      plan: v.pipe(
        v.string(),
        v.description('Plan where the firmware set can be applied'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ examples: [{ vendor: 'vendor', model: 'model', plan: 'plan', latest: true }] }),
)

export type AttributeData = v.InferOutput<typeof AttributeDataSchema>

export const AttributeSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.pipe(
        v.string(),
        v.description('Attribute namespace'),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Datetime when the block was created.'),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Datetime when the block was updated.'),
        v.metadata({ readOnly: true }),
      ),
      data: AttributeDataSchema,
    }),
  ),
  v.metadata({
    examples: [
      {
        updated_at: '2000-01-23T04:56:07.000+00:00',
        data: { vendor: 'vendor', model: 'model', plan: 'plan', latest: true },
        namespace: 'namespace',
        created_at: '2000-01-23T04:56:07.000+00:00',
      },
    ],
  }),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const HrefSchema = v.pipe(
  v.object({ href: v.string() }),
  v.metadata({ examples: [{ href: 'href' }] }),
)

export type Href = v.InferOutput<typeof HrefSchema>

export const OrganizationSchema = v.pipe(
  v.partial(
    v.object({
      address: AddressSchema,
      billing_address: AddressSchema,
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      credit_amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      customdata: v.object({}),
      description: v.string(),
      enforce_2fa_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      logo: v.string(),
      members: v.array(HrefSchema),
      memberships: v.array(HrefSchema),
      name: v.string(),
      projects: v.array(HrefSchema),
      terms: v.pipe(v.number(), v.integer()),
      twitter: v.string(),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      website: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const ProjectTypeSchema = v.pipe(
  v.picklist(['default', 'vmce']),
  v.description(
    'The type of the project. Projects of type `vmce` are part of an in development feature and not available to all customers.',
  ),
)

export type ProjectType = v.InferOutput<typeof ProjectTypeSchema>

export const ProjectSchema = v.pipe(
  v.partial(
    v.object({
      bgp_config: HrefSchema,
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      customdata: v.object({}),
      devices: v.array(HrefSchema),
      href: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      invitations: v.array(HrefSchema),
      max_devices: v.object({}),
      members: v.array(HrefSchema),
      memberships: v.array(HrefSchema),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
        v.description(
          'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
        ),
      ),
      network_status: v.object({}),
      organization: OrganizationSchema,
      payment_method: HrefSchema,
      ssh_keys: v.array(HrefSchema),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      volumes: v.array(HrefSchema),
      type: ProjectTypeSchema,
      tags: v.array(v.string()),
    }),
  ),
  v.metadata({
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
  }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const AuthTokenProjectSchema = v.intersect([
  ProjectSchema,
  v.pipe(v.object({}), v.description('Available only for project tokens')),
])

export type AuthTokenProject = v.InferOutput<typeof AuthTokenProjectSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      avatar_thumb_url: v.string(),
      avatar_url: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      customdata: v.object({}),
      default_organization_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      default_project_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      email: v.string(),
      emails: v.array(HrefSchema),
      first_name: v.string(),
      fraud_score: v.string(),
      full_name: v.string(),
      href: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      last_login_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      last_name: v.string(),
      max_organizations: v.pipe(v.number(), v.integer()),
      max_projects: v.pipe(v.number(), v.integer()),
      phone_number: v.string(),
      short_id: v.string(),
      timezone: v.string(),
      two_factor_auth: v.string(),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const AuthTokenUserSchema = v.intersect([
  UserSchema,
  v.pipe(v.object({}), v.description('Available only for user tokens')),
])

export type AuthTokenUser = v.InferOutput<typeof AuthTokenUserSchema>

export const AuthTokenSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      description: v.pipe(v.string(), v.description('Available only for API keys')),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      project: AuthTokenProjectSchema,
      read_only: v.boolean(),
      token: v.string(),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      user: AuthTokenUserSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type AuthToken = v.InferOutput<typeof AuthTokenSchema>

export const AuthTokenInputSchema = v.pipe(
  v.partial(v.object({ description: v.string(), read_only: v.boolean() })),
  v.metadata({ examples: [{ read_only: true, description: 'description' }] }),
)

export type AuthTokenInput = v.InferOutput<typeof AuthTokenInputSchema>

export const AuthTokenListSchema = v.pipe(
  v.partial(v.object({ api_keys: v.array(AuthTokenSchema) })),
  v.metadata({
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
  }),
)

export type AuthTokenList = v.InferOutput<typeof AuthTokenListSchema>

export const BGPSessionInputAddressFamilySchema = v.pipe(
  v.picklist(['ipv4', 'ipv6']),
  v.description('Address family for BGP session.'),
  v.metadata({ examples: ['ipv4'] }),
)

export type BGPSessionInputAddressFamily = v.InferOutput<typeof BGPSessionInputAddressFamilySchema>

export const BGPSessionInputSchema = v.pipe(
  v.object({
    address_family: v.optional(BGPSessionInputAddressFamilySchema),
    default_route: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Set the default route policy.'),
    ),
  }),
  v.metadata({ examples: [{ address_family: 'ipv4', default_route: false }] }),
)

export type BGPSessionInput = v.InferOutput<typeof BGPSessionInputSchema>

export const BatchSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      devices: v.array(HrefSchema),
      error_messages: v.array(v.string()),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      project: HrefSchema,
      quantity: v.pipe(v.number(), v.integer()),
      state: v.string(),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type Batch = v.InferOutput<typeof BatchSchema>

export const BatchesListSchema = v.pipe(
  v.partial(v.object({ batches: v.array(BatchSchema) })),
  v.metadata({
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
  }),
)

export type BatchesList = v.InferOutput<typeof BatchesListSchema>

export const BgpConfigDeploymentTypeSchema = v.pipe(
  v.picklist(['global', 'local']),
  v.description(
    'In a Local BGP deployment, a customer uses an internal ASN to control routes within a single Equinix Metal datacenter. This means that the routes are never advertised to the global Internet. Global BGP, on the other hand, requires a customer to have a registered ASN and IP space.\n',
  ),
  v.metadata({ examples: ['local'] }),
)

export type BgpConfigDeploymentType = v.InferOutput<typeof BgpConfigDeploymentTypeSchema>

export const GlobalBgpRangeSchema = v.pipe(
  v.partial(
    v.object({
      address_family: v.pipe(v.number(), v.integer()),
      href: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      project: HrefSchema,
      range: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        address_family: 6,
        project: { href: 'href' },
        range: 'range',
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  }),
)

export type GlobalBgpRange = v.InferOutput<typeof GlobalBgpRangeSchema>

export const BgpSessionAddressFamilySchema = v.picklist(['ipv4', 'ipv6'])

export type BgpSessionAddressFamily = v.InferOutput<typeof BgpSessionAddressFamilySchema>

export const BgpSessionSchema = v.pipe(
  v.object({
    address_family: BgpSessionAddressFamilySchema,
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    default_route: v.optional(v.boolean()),
    device: v.optional(HrefSchema),
    href: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    learned_routes: v.optional(
      v.array(
        v.pipe(
          v.string(),
          v.description('IPv4 or IPv6 range'),
          v.metadata({ examples: ['10.32.16.0/31'] }),
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          ' The status of the BGP Session. Multiple status values may be reported when the device is connected to multiple switches, one value per switch. Each status will start with "unknown" and progress to "up" or "down" depending on the connected device. Subsequent "unknown" values indicate a problem acquiring status from the switch. ',
        ),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type BgpSession = v.InferOutput<typeof BgpSessionSchema>

export const BgpConfigStatusSchema = v.pipe(
  v.picklist(['requested', 'enabled', 'disabled']),
  v.description(
    'Status of the BGP Config. Status "requested" is valid only with the "global" deployment_type.',
  ),
)

export type BgpConfigStatus = v.InferOutput<typeof BgpConfigStatusSchema>

export const BgpConfigSchema = v.pipe(
  v.object({
    asn: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Autonomous System Number. ASN is required with Global BGP. With Local BGP the private ASN, 65000, is assigned.',
        ),
        v.metadata({ examples: [65000] }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    deployment_type: v.optional(BgpConfigDeploymentTypeSchema),
    href: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    max_prefix: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 10),
      v.description('The maximum number of route filters allowed per server'),
    ),
    md5: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('(Optional) Password for BGP session in plaintext (not a checksum)'),
      ),
    ),
    project: v.optional(HrefSchema),
    ranges: v.optional(
      v.pipe(
        v.array(GlobalBgpRangeSchema),
        v.description('The IP block ranges associated to the ASN (Populated in Global BGP only)'),
      ),
    ),
    requested_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    route_object: v.optional(
      v.pipe(
        v.string(),
        v.description('Specifies AS-MACRO (aka AS-SET) to use when building client route filters'),
      ),
    ),
    sessions: v.optional(
      v.pipe(
        v.array(BgpSessionSchema),
        v.description(
          'The direct connections between neighboring routers that want to exchange routing information.',
        ),
      ),
    ),
    status: v.optional(BgpConfigStatusSchema),
  }),
  v.metadata({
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
  }),
)

export type BgpConfig = v.InferOutput<typeof BgpConfigSchema>

export const BgpConfigRequestInputDeploymentTypeSchema = v.pipe(
  v.picklist(['local', 'global']),
  v.description(
    'Wether the BGP deployment is local or global. Local deployments are configured immediately. Global deployments will need to be reviewed by Equinix Metal engineers.',
  ),
  v.metadata({ examples: ['local'] }),
)

export type BgpConfigRequestInputDeploymentType = v.InferOutput<
  typeof BgpConfigRequestInputDeploymentTypeSchema
>

export const BgpConfigRequestInputSchema = v.pipe(
  v.object({
    asn: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Autonomous System Number for local BGP deployment.'),
      v.metadata({ examples: [65000] }),
    ),
    deployment_type: BgpConfigRequestInputDeploymentTypeSchema,
    md5: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{10,20}$/)),
        v.description(
          'The plaintext password to share between BGP neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
        ),
      ),
    ),
    use_case: v.optional(
      v.pipe(
        v.string(),
        v.description('A use case explanation (necessary for global BGP request review).'),
      ),
    ),
  }),
  v.metadata({
    examples: [{ use_case: 'use_case', deployment_type: 'local', asn: 65000, md5: 'md5' }],
  }),
)

export type BgpConfigRequestInput = v.InferOutput<typeof BgpConfigRequestInputSchema>

export const MetalGatewayStateSchema = v.pipe(
  v.picklist(['ready', 'active', 'deleting']),
  v.description(
    "The current state of the Metal Gateway. 'Ready' indicates the gateway record has been configured, but is currently not active on the network. 'Active' indicates the gateway has been configured on the network. 'Deleting' is a temporary state used to indicate that the gateway is in the process of being un-configured from the network, after which the gateway record will be deleted.",
  ),
)

export type MetalGatewayState = v.InferOutput<typeof MetalGatewayStateSchema>

export const MetalGatewayLiteSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      gateway_address: v.pipe(
        v.string(),
        v.description(
          'The gateway address with subnet CIDR value for this Metal Gateway. For example, a Metal Gateway using an IP reservation with block 10.1.2.0/27 would have a gateway address of 10.1.2.1/27.',
        ),
        v.metadata({ examples: ['10.1.2.1/27'] }),
      ),
      href: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      state: MetalGatewayStateSchema,
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      vlan: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The VLAN id of the Virtual Network record associated to this Metal Gateway.',
        ),
        v.metadata({ examples: [1001] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type MetalGatewayLite = v.InferOutput<typeof MetalGatewayLiteSchema>

export const VrfIpReservationTypeSchema = v.literal('vrf')

export type VrfIpReservationType = v.InferOutput<typeof VrfIpReservationTypeSchema>

export const VrfVirtualCircuitStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "The status changes of a VRF virtual circuit are generally the same as Virtual Circuits that aren't in a VRF. However, for VRF Virtual Circuits on Fabric VCs, the status will change to 'waiting_on_peering_details' once the Fabric service token associated with the virtual circuit has been redeemed on Fabric, and Metal has found the associated Fabric connection. At this point, users can update the subnet, MD5 password, customer IP and/or metal IP accordingly. For VRF Virtual Circuits on Dedicated Ports, we require all peering details to be set on creation of a VRF Virtual Circuit. The status will change to `changing_peering_details` whenever an active VRF Virtual Circuit has any of its peering details updated.",
  ),
)

export type VrfVirtualCircuitStatus = v.InferOutput<typeof VrfVirtualCircuitStatusSchema>

export const MetroSchema = v.pipe(
  v.partial(
    v.object({
      code: v.string(),
      country: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        country: 'country',
        code: 'code',
        name: 'name',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  }),
)

export type Metro = v.InferOutput<typeof MetroSchema>

type VrfType = {
  id?: string | undefined
  name?: string | undefined
  description?: string | undefined
  bill?: boolean | undefined
  bgp_dynamic_neighbors_enabled?: boolean | undefined
  bgp_dynamic_neighbors_export_route_map?: boolean | undefined
  bgp_dynamic_neighbors_bfd_enabled?: boolean | undefined
  local_asn?: number | undefined
  virtual_circuits?: v.InferOutput<typeof VrfVirtualCircuitSchema>[] | undefined
  ip_ranges?: string[] | undefined
  project?: v.InferOutput<typeof ProjectSchema> | undefined
  metro?: v.InferOutput<typeof MetroSchema> | undefined
  created_by?: v.InferOutput<typeof UserSchema> | undefined
  href?: string | undefined
  created_at?: string | undefined
  updated_at?: string | undefined
  tags?: string[] | undefined
}

export const VrfSchema: v.GenericSchema<VrfType> = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    name: v.optional(v.string()),
    description: v.optional(
      v.pipe(v.string(), v.description('Optional field that can be set to describe the VRF')),
    ),
    bill: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'True if the VRF is being billed. Usage will start when the first VRF Virtual Circuit is active, and will only stop when the VRF has been deleted.',
      ),
    ),
    bgp_dynamic_neighbors_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Toggle to enable the dynamic bgp neighbors feature on the VRF'),
      ),
    ),
    bgp_dynamic_neighbors_export_route_map: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Toggle to export the VRF route-map to the dynamic bgp neighbors'),
      ),
    ),
    bgp_dynamic_neighbors_bfd_enabled: v.optional(
      v.pipe(v.boolean(), v.description('Toggle BFD on dynamic bgp neighbors sessions')),
    ),
    local_asn: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('A 4-byte ASN associated with the VRF.'),
      ),
    ),
    virtual_circuits: v.optional(
      v.pipe(
        v.array(v.lazy(() => VrfVirtualCircuitSchema)),
        v.description('Virtual circuits that are in the VRF'),
      ),
    ),
    ip_ranges: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"].'),
      ),
    ),
    project: v.optional(ProjectSchema),
    metro: v.optional(MetroSchema),
    created_by: v.optional(UserSchema),
    href: v.optional(v.string()),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    tags: v.optional(v.array(v.string())),
  }),
  v.metadata({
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
  }),
)

export type Vrf = v.InferOutput<typeof VrfSchema>

type VrfVirtualCircuitType = {
  customer_ip?: string | undefined
  description?: string | undefined
  id?: string | undefined
  md5?: string | undefined
  metal_ip?: string | undefined
  name?: string | undefined
  port?: v.InferOutput<typeof HrefSchema> | undefined
  nni_vlan?: number | undefined
  peer_asn?: number | undefined
  project?: v.InferOutput<typeof HrefSchema> | undefined
  speed?: number | undefined
  status?: v.InferOutput<typeof VrfVirtualCircuitStatusSchema> | undefined
  subnet?: string | undefined
  tags?: string[] | undefined
  type?: v.InferOutput<typeof VrfIpReservationTypeSchema> | undefined
  vrf: v.InferOutput<typeof VrfSchema>
  created_at?: string | undefined
  updated_at?: string | undefined
}

export const VrfVirtualCircuitSchema: v.GenericSchema<VrfVirtualCircuitType> = v.pipe(
  v.object({
    customer_ip: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
        ),
        v.metadata({ examples: ['12.0.0.2'] }),
      ),
    ),
    description: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    md5: v.optional(
      v.pipe(
        v.string(),
        v.description('The MD5 password for the BGP peering in plaintext (not a checksum).'),
      ),
    ),
    metal_ip: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
        ),
        v.metadata({ examples: ['12.0.0.1'] }),
      ),
    ),
    name: v.optional(v.string()),
    port: v.optional(HrefSchema),
    nni_vlan: v.optional(v.pipe(v.number(), v.integer())),
    peer_asn: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The peer ASN that will be used with the VRF on the Virtual Circuit.'),
      ),
    ),
    project: v.optional(HrefSchema),
    speed: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('integer representing bps speed')),
    ),
    status: v.optional(VrfVirtualCircuitStatusSchema),
    subnet: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP.',
        ),
        v.metadata({ examples: ['12.0.0.0/30'] }),
      ),
    ),
    tags: v.optional(v.array(v.string())),
    type: v.optional(VrfIpReservationTypeSchema),
    vrf: v.lazy(() => VrfSchema),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type VrfVirtualCircuit = v.InferOutput<typeof VrfVirtualCircuitSchema>

export const VrfIpReservationSchema = v.pipe(
  v.object({
    address_family: v.optional(v.pipe(v.number(), v.integer())),
    cidr: v.optional(v.pipe(v.number(), v.integer())),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_by: v.optional(HrefSchema),
    details: v.optional(v.string()),
    href: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    metal_gateway: v.optional(MetalGatewayLiteSchema),
    netmask: v.optional(v.string()),
    network: v.optional(v.string()),
    project: v.optional(ProjectSchema),
    state: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
    type: VrfIpReservationTypeSchema,
    vrf: VrfSchema,
    public: v.optional(v.boolean()),
    management: v.optional(v.boolean()),
    manageable: v.optional(v.boolean()),
    customdata: v.optional(v.object({})),
    bill: v.optional(v.boolean()),
    project_lite: v.optional(ProjectSchema),
    address: v.optional(v.string()),
    gateway: v.optional(v.string()),
    metro: v.optional(MetroSchema),
  }),
  v.metadata({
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
  }),
)

export type VrfIpReservation = v.InferOutput<typeof VrfIpReservationSchema>

export const VirtualNetworkSchema = v.pipe(
  v.partial(
    v.object({
      assigned_to: HrefSchema,
      assigned_to_virtual_circuit: v.pipe(
        v.boolean(),
        v.description(
          'True if the virtual network is attached to a virtual circuit. False if not.',
        ),
      ),
      description: v.string(),
      facility: HrefSchema,
      href: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      instances: v.pipe(
        v.array(HrefSchema),
        v.description(
          'A list of instances with ports currently associated to this Virtual Network.',
        ),
      ),
      metal_gateways: v.pipe(
        v.array(MetalGatewayLiteSchema),
        v.description('A list of metal gateways currently associated to this Virtual Network.'),
      ),
      metro: HrefSchema,
      metro_code: v.pipe(
        v.string(),
        v.description('The Metro code of the metro in which this Virtual Network is defined.'),
      ),
      vxlan: v.pipe(v.number(), v.integer()),
      tags: v.array(v.string()),
    }),
  ),
  v.metadata({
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
  }),
)

export type VirtualNetwork = v.InferOutput<typeof VirtualNetworkSchema>

export const VrfMetalGatewaySchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_by: HrefSchema,
      href: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ip_reservation: VrfIpReservationSchema,
      project: ProjectSchema,
      state: MetalGatewayStateSchema,
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      virtual_network: VirtualNetworkSchema,
      vrf: VrfSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type VrfMetalGateway = v.InferOutput<typeof VrfMetalGatewaySchema>

export const BgpDynamicNeighborStateSchema = v.pipe(
  v.picklist(['active', 'deleting', 'pending', 'ready']),
  v.metadata({ readOnly: true }),
)

export type BgpDynamicNeighborState = v.InferOutput<typeof BgpDynamicNeighborStateSchema>

export const UserLimitedSchema = v.pipe(
  v.object({
    avatar_thumb_url: v.optional(
      v.pipe(v.string(), v.description('Avatar thumbnail URL of the User')),
    ),
    avatar_url: v.optional(v.pipe(v.string(), v.description('Avatar URL of the User'))),
    full_name: v.optional(v.pipe(v.string(), v.description('Full name of the User'))),
    href: v.optional(v.pipe(v.string(), v.description('API URL uniquely representing the User'))),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the User'),
    ),
  }),
  v.metadata({
    examples: [
      {
        avatar_thumb_url: 'avatar_thumb_url',
        full_name: 'full_name',
        avatar_url: 'avatar_url',
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  }),
)

export type UserLimited = v.InferOutput<typeof UserLimitedSchema>

export const BgpDynamicNeighborSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique identifier for the resource'),
        v.metadata({ examples: ['aea82f16-57ec-412c-9523-b7f2b27635b2'], readOnly: true }),
      ),
      bgp_neighbor_asn: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ASN of the dynamic BGP neighbor'),
        v.metadata({ examples: [12345] }),
      ),
      bgp_neighbor_range: v.pipe(
        v.string(),
        v.description('Network range of the dynamic BGP neighbor in CIDR format'),
        v.metadata({ examples: ['192.168.1.0/25'] }),
      ),
      metal_gateway: VrfMetalGatewaySchema,
      state: BgpDynamicNeighborStateSchema,
      href: v.pipe(
        v.string(),
        v.metadata({
          examples: ['/bgp-dynamic-neighbors/aea82f16-57ec-412c-9523-b7f2b27635b2'],
          readOnly: true,
        }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      created_by: UserLimitedSchema,
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      tags: v.array(v.string()),
    }),
  ),
  v.metadata({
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
  }),
)

export type BgpDynamicNeighbor = v.InferOutput<typeof BgpDynamicNeighborSchema>

export const BgpDynamicNeighborCreateInputSchema = v.pipe(
  v.object({
    bgp_neighbor_range: v.pipe(
      v.string(),
      v.description('Network range of the dynamic BGP neighbor in CIDR format'),
      v.metadata({ examples: ['192.168.1.0/25'] }),
    ),
    bgp_neighbor_asn: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ASN of the dynamic BGP neighbor'),
      v.metadata({ examples: [12345] }),
    ),
    tags: v.optional(v.array(v.string())),
  }),
  v.metadata({
    examples: [
      { bgp_neighbor_asn: 12345, bgp_neighbor_range: '192.168.1.0/25', tags: ['tags', 'tags'] },
    ],
  }),
)

export type BgpDynamicNeighborCreateInput = v.InferOutput<
  typeof BgpDynamicNeighborCreateInputSchema
>

export const MetaSchema = v.pipe(
  v.partial(
    v.object({
      first: HrefSchema,
      last: HrefSchema,
      next: HrefSchema,
      previous: HrefSchema,
      self: HrefSchema,
      total: v.pipe(v.number(), v.integer()),
      current_page: v.pipe(v.number(), v.integer()),
      last_page: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({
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
  }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const BgpDynamicNeighborListSchema = v.pipe(
  v.partial(
    v.object({ bgp_dynamic_neighbors: v.array(BgpDynamicNeighborSchema), meta: MetaSchema }),
  ),
  v.metadata({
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
  }),
)

export type BgpDynamicNeighborList = v.InferOutput<typeof BgpDynamicNeighborListSchema>

export const BgpRouteSchema = v.partial(
  v.object({
    exact: v.boolean(),
    route: v.pipe(v.string(), v.metadata({ examples: ['10.32.16.0/31'] })),
  }),
)

export type BgpRoute = v.InferOutput<typeof BgpRouteSchema>

export const BgpNeighborDataSchema = v.pipe(
  v.partial(
    v.object({
      address_family: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Address Family for IP Address. Accepted values are 4 or 6'),
        v.metadata({ examples: [4] }),
      ),
      customer_as: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The customer's ASN. In a local BGP deployment, this will be an internal ASN used to route within the data center. For a global BGP deployment, this will be the your own ASN, configured when you set up BGP for your project.",
        ),
        v.metadata({ examples: [65000] }),
      ),
      customer_ip: v.pipe(
        v.string(),
        v.description(
          "The device's IP address. For an IPv4 BGP session, this is typically the private bond0 address for the device.",
        ),
        v.metadata({ examples: ['10.32.16.1 (IPv4) or 2604:1380:4111:2700::1 (IPv6)'] }),
      ),
      md5_enabled: v.pipe(
        v.boolean(),
        v.description('True if an MD5 password is configured for the project.'),
      ),
      md5_password: v.pipe(
        v.string(),
        v.description('The MD5 password configured for the project, if set.'),
      ),
      multihop: v.pipe(
        v.boolean(),
        v.description('True when the BGP session should be configured as multihop.'),
      ),
      peer_as: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Peer ASN to use when configuring BGP on your device.'),
        v.metadata({ examples: [65530] }),
      ),
      peer_ips: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of one or more IP addresses to use for the Peer IP section of your BGP configuration. For non-multihop sessions, this will typically be a single gateway address for the device. For multihop sessions, it will be a list of IPs.',
        ),
        v.metadata({ examples: [['169.254.255.1', '169.254.255.2']] }),
      ),
      routes_in: v.pipe(
        v.array(BgpRouteSchema),
        v.description('A list of project subnets'),
        v.metadata({ examples: [[{ exact: true, route: '10.32.16.0/31' }]] }),
      ),
      routes_out: v.pipe(
        v.array(BgpRouteSchema),
        v.description(
          'A list of outgoing routes. Only populated if the BGP session has default route enabled.',
        ),
        v.metadata({ examples: [[{ exact: true, route: '0.0.0.0/0' }]] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type BgpNeighborData = v.InferOutput<typeof BgpNeighborDataSchema>

export const BgpSessionListSchema = v.pipe(
  v.partial(v.object({ bgp_sessions: v.array(BgpSessionSchema) })),
  v.metadata({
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
  }),
)

export type BgpSessionList = v.InferOutput<typeof BgpSessionListSchema>

export const BgpSessionNeighborsSchema = v.pipe(
  v.partial(
    v.object({
      bgp_neighbors: v.pipe(
        v.array(BgpNeighborDataSchema),
        v.description('A list of BGP session neighbor data'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type BgpSessionNeighbors = v.InferOutput<typeof BgpSessionNeighborsSchema>

export const CapacityCheckPerFacilityInfoSchema = v.pipe(
  v.partial(
    v.object({
      available: v.boolean(),
      facility: v.string(),
      plan: v.string(),
      quantity: v.string(),
    }),
  ),
  v.metadata({
    examples: [{ quantity: 'quantity', available: true, facility: 'facility', plan: 'plan' }],
  }),
)

export type CapacityCheckPerFacilityInfo = v.InferOutput<typeof CapacityCheckPerFacilityInfoSchema>

export const CapacityCheckPerFacilityListSchema = v.pipe(
  v.partial(v.object({ servers: v.array(CapacityCheckPerFacilityInfoSchema) })),
  v.metadata({
    examples: [
      {
        servers: [
          { quantity: 'quantity', available: true, facility: 'facility', plan: 'plan' },
          { quantity: 'quantity', available: true, facility: 'facility', plan: 'plan' },
        ],
      },
    ],
  }),
)

export type CapacityCheckPerFacilityList = v.InferOutput<typeof CapacityCheckPerFacilityListSchema>

export const CapacityCheckPerMetroInfoSchema = v.pipe(
  v.partial(
    v.object({
      available: v.pipe(
        v.boolean(),
        v.description(
          'Returns true if there is enough capacity in the metro to fulfill the quantity set. Returns false if there is not enough.',
        ),
      ),
      metro: v.pipe(v.string(), v.description('The metro ID or code sent to check capacity.')),
      plan: v.pipe(v.string(), v.description('The plan ID or slug sent to check capacity.')),
      quantity: v.pipe(v.string(), v.description('The number of servers sent to check capacity.')),
    }),
  ),
  v.metadata({
    examples: [{ quantity: 'quantity', metro: 'metro', available: true, plan: 'plan' }],
  }),
)

export type CapacityCheckPerMetroInfo = v.InferOutput<typeof CapacityCheckPerMetroInfoSchema>

export const CapacityCheckPerMetroListSchema = v.pipe(
  v.partial(v.object({ servers: v.array(CapacityCheckPerMetroInfoSchema) })),
  v.metadata({
    examples: [
      {
        servers: [
          { quantity: 'quantity', metro: 'metro', available: true, plan: 'plan' },
          { quantity: 'quantity', metro: 'metro', available: true, plan: 'plan' },
        ],
      },
    ],
  }),
)

export type CapacityCheckPerMetroList = v.InferOutput<typeof CapacityCheckPerMetroListSchema>

export const ServerInfoSchema = v.pipe(
  v.partial(
    v.object({
      facility: v.pipe(v.string(), v.metadata({ deprecated: true })),
      metro: v.pipe(v.string(), v.description('The metro ID or code to check the capacity in.')),
      plan: v.pipe(v.string(), v.description('The plan ID or slug to check the capacity of.')),
      quantity: v.pipe(
        v.string(),
        v.description('The number of servers to check the capacity of.'),
      ),
    }),
  ),
  v.metadata({
    examples: [{ quantity: 'quantity', metro: 'metro', facility: 'facility', plan: 'plan' }],
  }),
)

export type ServerInfo = v.InferOutput<typeof ServerInfoSchema>

export const CapacityInputSchema = v.pipe(
  v.partial(v.object({ servers: v.array(ServerInfoSchema) })),
  v.metadata({
    examples: [
      {
        servers: [
          { quantity: 'quantity', metro: 'metro', facility: 'facility', plan: 'plan' },
          { quantity: 'quantity', metro: 'metro', facility: 'facility', plan: 'plan' },
        ],
      },
    ],
  }),
)

export type CapacityInput = v.InferOutput<typeof CapacityInputSchema>

export const CapacityLevelPerBaremetalSchema = v.pipe(
  v.partial(v.object({ level: v.string() })),
  v.metadata({ examples: [{ level: 'level' }] }),
)

export type CapacityLevelPerBaremetal = v.InferOutput<typeof CapacityLevelPerBaremetalSchema>

export const CapacityListSchema = v.pipe(
  v.partial(
    v.object({
      capacity: v.record(v.string(), v.record(v.string(), CapacityLevelPerBaremetalSchema)),
    }),
  ),
  v.metadata({ examples: [{ capacity: { key: { key: { level: 'level' } } } }] }),
)

export type CapacityList = v.InferOutput<typeof CapacityListSchema>

export const CapacityReportSchema = v.record(
  v.string(),
  v.record(v.string(), CapacityLevelPerBaremetalSchema),
)

export type CapacityReport = v.InferOutput<typeof CapacityReportSchema>

export const ComponentSchema = v.pipe(
  v.partial(
    v.object({
      uuid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Component UUID'),
        v.metadata({ examples: ['0516463a-47ee-4809-9a66-ece8c740eed9'], readOnly: true }),
      ),
      vendor: v.pipe(
        v.string(),
        v.description('Component vendor'),
        v.metadata({ examples: ['equinix'], readOnly: true }),
      ),
      model: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['romed8hm3'] }))),
        v.description('List of models where this component version can be applied'),
        v.metadata({ readOnly: true }),
      ),
      filename: v.pipe(
        v.string(),
        v.description('name of the file'),
        v.metadata({ readOnly: true }),
      ),
      version: v.pipe(
        v.string(),
        v.description('Version of the component'),
        v.metadata({ examples: ['1.5.0'], readOnly: true }),
      ),
      component: v.pipe(
        v.string(),
        v.description('Component type'),
        v.metadata({ examples: ['bmc'], readOnly: true }),
      ),
      checksum: v.pipe(v.string(), v.description('File checksum'), v.metadata({ readOnly: true })),
      upstream_url: v.pipe(
        v.string(),
        v.description('Location of the file'),
        v.metadata({ readOnly: true }),
      ),
      repository_url: v.pipe(
        v.string(),
        v.description('Location of the file in the repository'),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Datetime when the block was created.'),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Datetime when the block was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type Component = v.InferOutput<typeof ComponentSchema>

export const CreateEmailInputSchema = v.pipe(
  v.object({ address: v.string() }),
  v.metadata({ examples: [{ address: 'address' }] }),
)

export type CreateEmailInput = v.InferOutput<typeof CreateEmailInputSchema>

export const SelfServiceReservationItemRequestSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      metro_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      plan_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      quantity: v.pipe(v.number(), v.integer()),
      term: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        amount: 0.8008282,
        metro_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        quantity: 6,
        term: 'term',
        plan_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  }),
)

export type SelfServiceReservationItemRequest = v.InferOutput<
  typeof SelfServiceReservationItemRequestSchema
>

export const CreateSelfServiceReservationRequestPeriodCountSchema = v.union([
  v.literal(12),
  v.literal(36),
])

export type CreateSelfServiceReservationRequestPeriodCount = v.InferOutput<
  typeof CreateSelfServiceReservationRequestPeriodCountSchema
>

export const CreateSelfServiceReservationRequestPeriodUnitSchema = v.literal('monthly')

export type CreateSelfServiceReservationRequestPeriodUnit = v.InferOutput<
  typeof CreateSelfServiceReservationRequestPeriodUnitSchema
>

export const CreateSelfServiceReservationRequestPeriodSchema = v.pipe(
  v.partial(
    v.object({
      count: CreateSelfServiceReservationRequestPeriodCountSchema,
      unit: CreateSelfServiceReservationRequestPeriodUnitSchema,
    }),
  ),
  v.metadata({ examples: [{ unit: null, count: null }] }),
)

export type CreateSelfServiceReservationRequestPeriod = v.InferOutput<
  typeof CreateSelfServiceReservationRequestPeriodSchema
>

export const CreateSelfServiceReservationRequestSchema = v.pipe(
  v.partial(
    v.object({
      item: v.array(SelfServiceReservationItemRequestSchema),
      notes: v.string(),
      period: CreateSelfServiceReservationRequestPeriodSchema,
      start_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CreateSelfServiceReservationRequest = v.InferOutput<
  typeof CreateSelfServiceReservationRequestSchema
>

export const DedicatedPortCreateInputModeSchema = v.pipe(
  v.picklist(['standard', 'tunnel']),
  v.description(
    "The mode of the interconnection (only relevant to Dedicated Ports). Fabric VCs won't have this field. Can be either 'standard' or 'tunnel'.\n  The default mode of an interconnection on a Dedicated Port is 'standard'. The mode can only be changed when there are no associated virtual circuits on the interconnection.\n  In tunnel mode, an 802.1q tunnel is added to a port to send/receive double tagged packets from server instances.",
  ),
  v.metadata({ examples: ['standard'] }),
)

export type DedicatedPortCreateInputMode = v.InferOutput<typeof DedicatedPortCreateInputModeSchema>

export const DedicatedPortCreateInputTypeSchema = v.pipe(
  v.literal('dedicated'),
  v.description(
    "When requesting for a dedicated port, the value of this field should be 'dedicated'.",
  ),
)

export type DedicatedPortCreateInputType = v.InferOutput<typeof DedicatedPortCreateInputTypeSchema>

export const DedicatedPortCreateInputSchema = v.object({
  billing_account_name: v.optional(
    v.pipe(v.string(), v.description('The billing account name of the Equinix Fabric account.')),
  ),
  contact_email: v.optional(
    v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        'The preferred email used for communication and notifications about the Equinix Fabric interconnection. Required when using a Project API key. Optional and defaults to the primary user email address when using a User API key.',
      ),
    ),
  ),
  description: v.optional(v.string()),
  metro: v.pipe(
    v.string(),
    v.description(
      'A Metro ID or code. For interconnections with Dedicated Ports, this will be the location of the issued Dedicated Ports.',
    ),
  ),
  mode: v.optional(DedicatedPortCreateInputModeSchema),
  name: v.string(),
  project: v.optional(v.string()),
  redundancy: v.pipe(v.string(), v.description("Either 'primary' or 'redundant'.")),
  speed: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'A interconnection speed, in bps, mbps, or gbps. For Dedicated Ports, this can be 10Gbps or 100Gbps.',
      ),
      v.metadata({ examples: [10000000000] }),
    ),
  ),
  tags: v.optional(v.array(v.string())),
  type: DedicatedPortCreateInputTypeSchema,
  use_case: v.optional(
    v.pipe(v.string(), v.description('The intended use case of the dedicated port.')),
  ),
})

export type DedicatedPortCreateInput = v.InferOutput<typeof DedicatedPortCreateInputSchema>

export const UserLiteSchema = v.object({
  avatar_thumb_url: v.optional(
    v.pipe(v.string(), v.description('Avatar thumbnail URL of the User')),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the user was created'),
    ),
  ),
  email: v.optional(v.pipe(v.string(), v.description('Primary email address of the User'))),
  first_name: v.optional(v.pipe(v.string(), v.description('First name of the User'))),
  full_name: v.optional(v.pipe(v.string(), v.description('Full name of the User'))),
  href: v.optional(v.pipe(v.string(), v.description('API URL uniquely representing the User'))),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('ID of the User'),
  ),
  last_name: v.optional(v.pipe(v.string(), v.description('Last name of the User'))),
  short_id: v.pipe(v.string(), v.description('Short ID of the User')),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the user details were last updated'),
    ),
  ),
})

export type UserLite = v.InferOutput<typeof UserLiteSchema>

export const DeviceCreatedBySchema = v.intersect([
  UserLiteSchema,
  v.pipe(v.object({}), v.description('The user that created the device.')),
])

export type DeviceCreatedBy = v.InferOutput<typeof DeviceCreatedBySchema>

export const FacilityFeaturesInnerSchema = v.picklist([
  'baremetal',
  'backend_transfer',
  'layer_2',
  'global_ipv4',
  'ibx',
])

export type FacilityFeaturesInner = v.InferOutput<typeof FacilityFeaturesInnerSchema>

export const DeviceMetroSchema = v.intersect([
  MetroSchema,
  v.pipe(v.object({}), v.description('The metro the facility is in')),
])

export type DeviceMetro = v.InferOutput<typeof DeviceMetroSchema>

export const FacilitySchema = v.pipe(
  v.partial(
    v.object({
      address: AddressSchema,
      code: v.string(),
      features: v.pipe(
        v.array(FacilityFeaturesInnerSchema),
        v.metadata({ examples: [['baremetal', 'backend_transfer', 'global_ipv4']] }),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ip_ranges: v.pipe(
        v.array(v.string()),
        v.description('IP ranges registered in facility. Can be used for GeoIP location'),
        v.metadata({ examples: [['2604:1380::/36', '147.75.192.0/21']] }),
      ),
      metro: DeviceMetroSchema,
      name: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type Facility = v.InferOutput<typeof FacilitySchema>

export const PlanAvailableInInnerPriceSchema = v.pipe(
  v.partial(v.object({ hour: v.pipe(v.number(), v.metadata({ examples: [1.23] })) })),
  v.metadata({ examples: [{ hour: 1.23 }] }),
)

export type PlanAvailableInInnerPrice = v.InferOutput<typeof PlanAvailableInInnerPriceSchema>

export const PlanAvailableInInnerSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(v.string(), v.description('href to the Facility')),
      price: PlanAvailableInInnerPriceSchema,
    }),
  ),
  v.metadata({ examples: [{ price: { hour: 1.23 }, href: 'href' }] }),
)

export type PlanAvailableInInner = v.InferOutput<typeof PlanAvailableInInnerSchema>

export const PlanAvailableInMetrosInnerSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(v.string(), v.description('href to the Metro')),
      price: PlanAvailableInInnerPriceSchema,
    }),
  ),
  v.metadata({ examples: [{ price: { hour: 1.23 }, href: 'href' }] }),
)

export type PlanAvailableInMetrosInner = v.InferOutput<typeof PlanAvailableInMetrosInnerSchema>

export const PlanDeploymentTypesInnerSchema = v.picklist(['on_demand', 'spot_market'])

export type PlanDeploymentTypesInner = v.InferOutput<typeof PlanDeploymentTypesInnerSchema>

export const PlanSpecsCpusInnerSchema = v.pipe(
  v.partial(v.object({ count: v.pipe(v.number(), v.integer()), type: v.string() })),
  v.metadata({ examples: [{ count: 6, type: 'type' }] }),
)

export type PlanSpecsCpusInner = v.InferOutput<typeof PlanSpecsCpusInnerSchema>

export const PlanSpecsMemorySchema = v.pipe(
  v.partial(v.object({ total: v.string() })),
  v.metadata({ examples: [{ total: 'total' }] }),
)

export type PlanSpecsMemory = v.InferOutput<typeof PlanSpecsMemorySchema>

export const PlanSpecsDrivesInnerCategorySchema = v.picklist(['boot', 'cache', 'storage'])

export type PlanSpecsDrivesInnerCategory = v.InferOutput<typeof PlanSpecsDrivesInnerCategorySchema>

export const PlanSpecsDrivesInnerSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      type: v.string(),
      size: v.pipe(v.string(), v.metadata({ examples: ['3.84TB'] })),
      category: PlanSpecsDrivesInnerCategorySchema,
    }),
  ),
  v.metadata({ examples: [{ size: '3.84TB', count: 1, type: 'type', category: null }] }),
)

export type PlanSpecsDrivesInner = v.InferOutput<typeof PlanSpecsDrivesInnerSchema>

export const PlanSpecsNicsInnerSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
      type: v.string(),
    }),
  ),
  v.metadata({ examples: [{ count: 2, type: 'type' }] }),
)

export type PlanSpecsNicsInner = v.InferOutput<typeof PlanSpecsNicsInnerSchema>

export const PlanSpecsFeaturesSchema = v.pipe(
  v.partial(v.object({ raid: v.boolean(), txt: v.boolean(), uefi: v.boolean() })),
  v.metadata({ examples: [{ txt: true, uefi: true, raid: true }] }),
)

export type PlanSpecsFeatures = v.InferOutput<typeof PlanSpecsFeaturesSchema>

export const PlanSpecsSchema = v.pipe(
  v.partial(
    v.object({
      cpus: v.array(PlanSpecsCpusInnerSchema),
      memory: PlanSpecsMemorySchema,
      drives: v.array(PlanSpecsDrivesInnerSchema),
      nics: v.array(PlanSpecsNicsInnerSchema),
      features: PlanSpecsFeaturesSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type PlanSpecs = v.InferOutput<typeof PlanSpecsSchema>

export const PlanTypeSchema = v.pipe(
  v.picklist(['standard', 'workload_optimized', 'custom']),
  v.description('The plan type'),
)

export type PlanType = v.InferOutput<typeof PlanTypeSchema>

export const PlanSchema = v.pipe(
  v.partial(
    v.object({
      available_in: v.pipe(
        v.array(PlanAvailableInInnerSchema),
        v.description(
          'Shows which facilities the plan is available in, and the facility-based price if it is different from the default price.',
        ),
      ),
      available_in_metros: v.pipe(
        v.array(PlanAvailableInMetrosInnerSchema),
        v.description(
          'Shows which metros the plan is available in, and the metro-based price if it is different from the default price.',
        ),
      ),
      categories: v.pipe(
        v.array(v.string()),
        v.description(
          'Categories of the plan, like compute or storage. A Plan can belong to multiple categories.',
        ),
      ),
      class: v.pipe(v.string(), v.metadata({ examples: ['m3.large.x86'] })),
      description: v.string(),
      deployment_types: v.pipe(
        v.array(PlanDeploymentTypesInnerSchema),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      legacy: v.pipe(v.boolean(), v.description('Deprecated. Always return false')),
      line: v.string(),
      name: v.string(),
      pricing: v.object({}),
      slug: v.pipe(v.string(), v.metadata({ examples: ['m3.large.x86'] })),
      specs: PlanSpecsSchema,
      type: PlanTypeSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type Plan = v.InferOutput<typeof PlanSchema>

export const IPAssignmentMetroSchema = v.intersect([
  MetroSchema,
  v.pipe(v.object({}), v.description('The metro the IP address is in')),
])

export type IPAssignmentMetro = v.InferOutput<typeof IPAssignmentMetroSchema>

export const ParentBlockSchema = v.pipe(
  v.partial(
    v.object({
      cidr: v.pipe(v.number(), v.integer()),
      href: v.string(),
      netmask: v.string(),
      network: v.string(),
    }),
  ),
  v.metadata({ examples: [{ netmask: 'netmask', cidr: 2, href: 'href', network: 'network' }] }),
)

export type ParentBlock = v.InferOutput<typeof ParentBlockSchema>

export const IPAssignmentStateSchema = v.pipe(
  v.picklist(['pending', 'active', 'deleting']),
  v.description(
    'Only set when this is a Metal Gateway Elastic IP Assignment.\n\nDescribes the current configuration state of this IP on the network.\n',
  ),
)

export type IPAssignmentState = v.InferOutput<typeof IPAssignmentStateSchema>

export const IPAssignmentTypeSchema = v.literal('IPAssignment')

export type IPAssignmentType = v.InferOutput<typeof IPAssignmentTypeSchema>

export const IPAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      address: v.string(),
      address_family: v.pipe(v.number(), v.integer()),
      assigned_to: HrefSchema,
      cidr: v.pipe(v.number(), v.integer()),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      enabled: v.boolean(),
      gateway: v.string(),
      global_ip: v.boolean(),
      href: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      manageable: v.boolean(),
      management: v.boolean(),
      metro: IPAssignmentMetroSchema,
      netmask: v.string(),
      network: v.string(),
      parent_block: ParentBlockSchema,
      public: v.boolean(),
      state: IPAssignmentStateSchema,
      next_hop: v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description(
          'Only set when this is a Metal Gateway Elastic IP Assignment.\n\nThe IP address within the Metal Gateway to which requests to the Elastic IP are forwarded.\n',
        ),
      ),
      type: IPAssignmentTypeSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type IPAssignment = v.InferOutput<typeof IPAssignmentSchema>

export const BondPortDataSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('ID of the bonding port'),
      ),
      name: v.pipe(v.string(), v.description('Name of the port interface for the bond ("bond0")')),
    }),
  ),
  v.metadata({ examples: [{ name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }] }),
)

export type BondPortData = v.InferOutput<typeof BondPortDataSchema>

export const PortDataSchema = v.pipe(
  v.partial(
    v.object({
      mac: v.pipe(v.string(), v.description('MAC address is set for NetworkPort ports')),
      bonded: v.pipe(
        v.boolean(),
        v.description(
          'Bonded is true for NetworkPort ports in a bond and NetworkBondPort ports that are active',
        ),
      ),
    }),
  ),
  v.metadata({ examples: [{ bonded: true, mac: 'mac' }] }),
)

export type PortData = v.InferOutput<typeof PortDataSchema>

export const PortTypeSchema = v.pipe(
  v.picklist(['NetworkPort', 'NetworkBondPort']),
  v.description(
    'Type is either "NetworkBondPort" for bond ports or "NetworkPort" for bondable ethernet ports',
  ),
)

export type PortType = v.InferOutput<typeof PortTypeSchema>

export const PortNetworkTypeSchema = v.pipe(
  v.picklist(['layer2-bonded', 'layer2-individual', 'layer3', 'hybrid', 'hybrid-bonded']),
  v.description('Composite network type of the bond'),
)

export type PortNetworkType = v.InferOutput<typeof PortNetworkTypeSchema>

export const PortSchema = v.pipe(
  v.partial(
    v.object({
      bond: BondPortDataSchema,
      data: PortDataSchema,
      disbond_operation_supported: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether or not the bond can be broken on the port (when applicable).',
        ),
      ),
      href: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['bond0'] })),
      type: PortTypeSchema,
      network_type: PortNetworkTypeSchema,
      native_virtual_network: VirtualNetworkSchema,
      virtual_networks: v.array(HrefSchema),
    }),
  ),
  v.description(
    'Port is a hardware port associated with a reserved or instantiated hardware device.',
  ),
  v.metadata({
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
  }),
)

export type Port = v.InferOutput<typeof PortSchema>

export const OperatingSystemSchema = v.pipe(
  v.partial(
    v.object({
      distro: v.string(),
      distro_label: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      licensed: v.pipe(
        v.boolean(),
        v.description('Licenced OS is priced according to pricing property'),
      ),
      name: v.string(),
      preinstallable: v.pipe(
        v.boolean(),
        v.description(
          'Servers can be already preinstalled with OS in order to shorten provision time.',
        ),
      ),
      pricing: v.pipe(
        v.object({}),
        v.description(
          'This object contains price per time unit and optional multiplier value if licence price depends on hardware plan or components (e.g. number of cores)',
        ),
      ),
      provisionable_on: v.array(v.string()),
      slug: v.string(),
      version: v.string(),
      default_operating_system: v.pipe(
        v.boolean(),
        v.description('Default operating system for the distro.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type OperatingSystem = v.InferOutput<typeof OperatingSystemSchema>

export const DeviceActionsInnerSchema = v.pipe(
  v.partial(v.object({ type: v.string(), name: v.string() })),
  v.metadata({ examples: [{ name: 'name', type: 'type' }] }),
)

export type DeviceActionsInner = v.InferOutput<typeof DeviceActionsInnerSchema>

export const DeviceProjectLiteSchema = v.intersect([
  HrefSchema,
  v.pipe(v.object({}), v.description('Lite version of project object when included')),
])

export type DeviceProjectLite = v.InferOutput<typeof DeviceProjectLiteSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      body: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      href: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      interpolated: v.string(),
      relationships: v.array(HrefSchema),
      state: v.string(),
      type: v.string(),
      modified_by: v.object({}),
      ip: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const DeviceStateSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "The current state the instance is in.\n\n* When an instance is initially created it will be in the `queued` state until it is picked up by the provisioner.\n* Once provisioning has begun on the instance it's state will move to `provisioning`.\n* When an instance is deleted, it will move to `deprovisioning` state until the deprovision is completed and the instance state moves to `deleted`.\n* If an instance fails to provision or deprovision it will move to `failed` state.\n* Once an instance has completed provisioning it will move to `active` state.\n* If an instance is currently powering off or powering on it will move to `powering_off` or `powering_on` states respectively. \n* When the instance is powered off completely it will move to the `inactive` state.\n* When an instance is powered on completely it will move to the `active` state.\n* Using the reinstall action to install a new OS on the instance will cause the instance state to change to `reinstalling`.\n* When the reinstall action is complete the instance will move to `active` state.",
  ),
)

export type DeviceState = v.InferOutput<typeof DeviceStateSchema>

export const PartitionSchema = v.pipe(
  v.partial(
    v.object({
      label: v.string(),
      number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      size: v.string(),
    }),
  ),
  v.metadata({ examples: [{ number: 3, size: 'size', label: 'label' }] }),
)

export type Partition = v.InferOutput<typeof PartitionSchema>

export const DiskSchema = v.pipe(
  v.partial(
    v.object({ device: v.string(), wipeTable: v.boolean(), partitions: v.array(PartitionSchema) }),
  ),
  v.metadata({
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
  }),
)

export type Disk = v.InferOutput<typeof DiskSchema>

export const RaidSchema = v.pipe(
  v.partial(v.object({ devices: v.array(v.string()), level: v.string(), name: v.string() })),
  v.metadata({ examples: [{ devices: ['devices', 'devices'], level: 'level', name: 'name' }] }),
)

export type Raid = v.InferOutput<typeof RaidSchema>

export const MountSchema = v.pipe(
  v.partial(
    v.object({
      device: v.string(),
      format: v.string(),
      point: v.string(),
      options: v.array(v.string()),
    }),
  ),
  v.metadata({
    examples: [
      { format: 'format', options: ['options', 'options'], device: 'device', point: 'point' },
    ],
  }),
)

export type Mount = v.InferOutput<typeof MountSchema>

export const FilesystemSchema = v.pipe(
  v.partial(v.object({ mount: MountSchema })),
  v.metadata({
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
  }),
)

export type Filesystem = v.InferOutput<typeof FilesystemSchema>

export const StorageSchema = v.pipe(
  v.partial(
    v.object({
      disks: v.array(DiskSchema),
      raid: v.array(RaidSchema),
      filesystems: v.array(FilesystemSchema),
    }),
  ),
  v.metadata({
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
  }),
)

export type Storage = v.InferOutput<typeof StorageSchema>

type DeviceType = {
  always_pxe?: boolean | undefined
  billing_cycle?: string | undefined
  bonding_mode?: number | undefined
  created_at?: string | undefined
  created_by?: v.InferOutput<typeof DeviceCreatedBySchema> | undefined
  customdata?: { [key: string]: unknown } | undefined
  description?: string | undefined
  facility?: v.InferOutput<typeof FacilitySchema> | undefined
  firmware_set_id?: string | undefined
  hardware_reservation?: v.InferOutput<typeof HardwareReservationSchema> | undefined
  hostname?: string | undefined
  href?: string | undefined
  id?: string | undefined
  image_url?: string | undefined
  ip_addresses?: v.InferOutput<typeof IPAssignmentSchema>[] | undefined
  ipxe_script_url?: string | undefined
  iqn?: string | undefined
  locked?: boolean | undefined
  metro?: v.InferOutput<typeof DeviceMetroSchema> | undefined
  network_frozen?: boolean | undefined
  network_ports?: v.InferOutput<typeof PortSchema>[] | undefined
  operating_system?: v.InferOutput<typeof OperatingSystemSchema> | undefined
  actions?: v.InferOutput<typeof DeviceActionsInnerSchema>[] | undefined
  plan?: v.InferOutput<typeof PlanSchema> | undefined
  project?: v.InferOutput<typeof ProjectSchema> | undefined
  project_lite?: v.InferOutput<typeof DeviceProjectLiteSchema> | undefined
  provisioning_events?: v.InferOutput<typeof EventSchema>[] | undefined
  provisioning_percentage?: number | undefined
  root_password?: string | undefined
  short_id?: string | undefined
  spot_instance?: boolean | undefined
  spot_price_max?: number | undefined
  ssh_keys?: v.InferOutput<typeof HrefSchema>[] | undefined
  state?: v.InferOutput<typeof DeviceStateSchema> | undefined
  storage?: v.InferOutput<typeof StorageSchema> | undefined
  switch_uuid?: string | undefined
  tags?: string[] | undefined
  termination_time?: string | undefined
  updated_at?: string | undefined
  user?: string | undefined
  userdata?: string | undefined
  volumes?: v.InferOutput<typeof HrefSchema>[] | undefined
  sos?: string | undefined
}

export const DeviceSchema: v.GenericSchema<DeviceType> = v.pipe(
  v.object({
    always_pxe: v.optional(v.boolean()),
    billing_cycle: v.optional(v.string()),
    bonding_mode: v.optional(v.pipe(v.number(), v.integer())),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_by: v.optional(DeviceCreatedBySchema),
    customdata: v.optional(v.any(), {}),
    description: v.optional(v.string()),
    facility: v.optional(FacilitySchema),
    firmware_set_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The UUID of the firmware set to associate with the device.'),
      ),
    ),
    hardware_reservation: v.optional(v.lazy(() => HardwareReservationSchema)),
    hostname: v.optional(v.string()),
    href: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    image_url: v.optional(v.string()),
    ip_addresses: v.optional(v.array(IPAssignmentSchema)),
    ipxe_script_url: v.optional(v.string()),
    iqn: v.optional(v.string()),
    locked: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Prevents accidental deletion of this resource when set to true.'),
      ),
    ),
    metro: v.optional(DeviceMetroSchema),
    network_frozen: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether network mode changes such as converting to/from Layer2 or Layer3 networking, bonding or disbonding network interfaces are permitted for the device.',
        ),
      ),
    ),
    network_ports: v.optional(
      v.pipe(
        v.array(PortSchema),
        v.description(
          'By default, servers at Equinix Metal are configured in a “bonded” mode using LACP (Link Aggregation Control Protocol). Each 2-NIC server is configured with a single bond (namely bond0) with both interfaces eth0 and eth1 as members of the bond in a default Layer 3 mode. Some device plans may have a different number of ports and bonds available.',
        ),
      ),
    ),
    operating_system: v.optional(OperatingSystemSchema),
    actions: v.optional(
      v.pipe(
        v.array(DeviceActionsInnerSchema),
        v.description('Actions supported by the device instance.'),
      ),
    ),
    plan: v.optional(PlanSchema),
    project: v.optional(ProjectSchema),
    project_lite: v.optional(DeviceProjectLiteSchema),
    provisioning_events: v.optional(v.array(EventSchema)),
    provisioning_percentage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Only visible while device provisioning'),
      ),
    ),
    root_password: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Root password is automatically generated when server is provisioned and it is removed after 24 hours',
        ),
      ),
    ),
    short_id: v.optional(v.string()),
    spot_instance: v.optional(
      v.pipe(v.boolean(), v.description('Whether or not the device is a spot instance.')),
    ),
    spot_price_max: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The maximum price per hour you are willing to pay to keep this spot\ninstance.  If you are outbid, the termination will be set allowing two\nminutes before shutdown.',
        ),
      ),
    ),
    ssh_keys: v.optional(v.array(HrefSchema)),
    state: v.optional(DeviceStateSchema),
    storage: v.optional(StorageSchema),
    switch_uuid: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Switch short id. This can be used to determine if two devices are\nconnected to the same switch, for example.',
        ),
      ),
    ),
    tags: v.optional(v.array(v.string())),
    termination_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "When the device will be terminated. If you don't supply timezone info, the timestamp is assumed to be in UTC.\n\nThis is commonly set in advance for\nephemeral spot market instances but this field may also be set with\non-demand and reservation instances to automatically delete the resource\nat a given time. The termination time can also be used to release a\nhardware reservation instance at a given time, keeping the reservation\nopen for other uses.  On a spot market device, the termination time will\nbe set automatically when outbid.",
        ),
        v.metadata({ examples: ['2021-09-03T16:32:00+03:00'] }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    user: v.optional(v.string()),
    userdata: v.optional(v.string()),
    volumes: v.optional(v.array(HrefSchema)),
    sos: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Hostname used to connect to the instance via the SOS (Serial over SSH) out-of-band console.',
        ),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

type HardwareReservationType = {
  created_at?: string | undefined
  custom_rate?: number | undefined
  device?: v.InferOutput<typeof DeviceSchema> | undefined
  facility?: v.InferOutput<typeof FacilitySchema> | undefined
  href?: string | undefined
  id?: string | undefined
  need_of_service?: boolean | undefined
  plan?: v.InferOutput<typeof PlanSchema> | undefined
  project?: v.InferOutput<typeof ProjectSchema> | undefined
  provisionable?: boolean | undefined
  short_id?: string | undefined
  spare?: boolean | undefined
  switch_uuid?: string | undefined
  termination_time?: string | undefined
}

export const HardwareReservationSchema: v.GenericSchema<HardwareReservationType> = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      custom_rate: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Amount that will be charged for every billing_cycle.'),
        v.metadata({ examples: [1050.5] }),
      ),
      device: v.lazy(() => DeviceSchema),
      facility: FacilitySchema,
      href: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      need_of_service: v.pipe(
        v.boolean(),
        v.description('Whether this Device requires assistance from Equinix Metal.'),
      ),
      plan: PlanSchema,
      project: ProjectSchema,
      provisionable: v.pipe(
        v.boolean(),
        v.description(
          "Whether the reserved server is provisionable or not. Spare devices can't be provisioned unless they are activated first.",
        ),
      ),
      short_id: v.pipe(v.string(), v.description('Short version of the ID.')),
      spare: v.pipe(
        v.boolean(),
        v.description(
          'Whether the Hardware Reservation is a spare. Spare Hardware Reservations are used when a Hardware Reservations requires service from Equinix Metal',
        ),
      ),
      switch_uuid: v.pipe(
        v.string(),
        v.description(
          'Switch short id. This can be used to determine if two devices are connected to the same switch, for example.',
        ),
      ),
      termination_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date for the reservation.'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type HardwareReservation = v.InferOutput<typeof HardwareReservationSchema>

export const DeviceCreateInputBillingCycleSchema = v.pipe(
  v.picklist(['hourly', 'daily', 'monthly', 'yearly']),
  v.description('The billing cycle of the device.'),
)

export type DeviceCreateInputBillingCycle = v.InferOutput<
  typeof DeviceCreateInputBillingCycleSchema
>

export const IPAddressAddressFamilySchema = v.pipe(
  v.union([v.literal(4), v.literal(6)]),
  v.description('Address Family for IP Address'),
  v.metadata({ examples: [4] }),
)

export type IPAddressAddressFamily = v.InferOutput<typeof IPAddressAddressFamilySchema>

export const IPAddressSchema = v.object({
  address_family: v.optional(IPAddressAddressFamilySchema),
  cidr: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Cidr Size for the IP Block created. Valid values depends on the operating system being provisioned. (28..32 for IPv4 addresses, 124..127 for IPv6 addresses)',
      ),
      v.metadata({ examples: [28] }),
    ),
  ),
  ip_reservations: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('UUIDs of any IP reservations to use when assigning IPs'),
    ),
  ),
  public: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Address Type for IP Address'),
    v.metadata({ examples: [false] }),
  ),
})

export type IPAddress = v.InferOutput<typeof IPAddressSchema>

export const SSHKeyInputSchema = v.pipe(
  v.partial(v.object({ key: v.string(), label: v.string(), tags: v.array(v.string()) })),
  v.metadata({ examples: [{ label: 'label', key: 'key', tags: ['tags', 'tags'] }] }),
)

export type SSHKeyInput = v.InferOutput<typeof SSHKeyInputSchema>

export const DeviceCreateInputSchema = v.object({
  always_pxe: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'When true, devices with a `custom_ipxe` OS will always boot to iPXE. The\ndefault setting of false ensures that iPXE will be used on only the\nfirst boot.',
    ),
  ),
  billing_cycle: v.optional(DeviceCreateInputBillingCycleSchema),
  customdata: v.pipe(
    v.optional(v.any(), {}),
    v.description(
      'Customdata is an arbitrary JSON value that can be accessed via the\nmetadata service.',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Any description of the device or how it will be used. This may be used\nto inform other API consumers with project access.',
      ),
    ),
  ),
  features: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The features attribute allows you to optionally specify what features your server should have.\n\nIn the API shorthand syntax, all features listed are `required`:\n\n```\n{ "features": ["tpm"] }\n```\n\nAlternatively, if you do not require a certain feature, but would prefer to be assigned a server with that feature if there are any available, you may specify that feature with a `preferred` value. The request will not fail if we have no servers with that feature in our inventory. The API offers an alternative syntax for mixing preferred and required features:\n\n```\n{ "features": { "tpm": "required", "raid": "preferred" } }\n```\n\nThe request will only fail if there are no available servers matching the required `tpm` criteria.',
      ),
    ),
  ),
  hardware_reservation_id: v.pipe(
    v.optional(v.string(), ''),
    v.description(
      'The Hardware Reservation UUID to provision. Alternatively, `next-available` can be specified to select from any of the available hardware reservations. An error will be returned if the requested reservation option is not available.\n\nSee [Reserved Hardware](https://metal.equinix.com/developers/docs/deploy/reserved/) for more details.',
    ),
    v.metadata({ examples: ['next-available'] }),
  ),
  hostname: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The hostname to use within the operating system. The same hostname may be used on multiple devices within a project.',
      ),
    ),
  ),
  ip_addresses: v.pipe(
    v.optional(v.array(IPAddressSchema), [
      { address_family: 4, public: true },
      { address_family: 4, public: false },
      { address_family: 6, public: true },
    ]),
    v.description(
      'The `ip_addresses attribute will allow you to specify the addresses you want created with your device.\n\nThe default value configures public IPv4, public IPv6, and private IPv4.\n\nPrivate IPv4 address is required. When specifying `ip_addresses`, one of the array items must enable private IPv4.\n\nSome operating systems require public IPv4 address. In those cases you will receive an error message if public IPv4 is not enabled.\n\nFor example, to only configure your server with a private IPv4 address, you can send `{ "ip_addresses": [{ "address_family": 4, "public": false }] }`.\n\nIt is possible to request a subnet size larger than a `/30` by assigning addresses using the UUID(s) of ip_reservations in your project.\n\nFor example, `{ "ip_addresses": [..., {"address_family": 4, "public": true, "ip_reservations": ["uuid1", "uuid2"]}] }`\n\nTo access a server without public IPs, you can use our Out-of-Band console access (SOS) or proxy through another server in the project with public IPs enabled.',
    ),
  ),
  ipxe_script_url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'When set, the device will chainload an iPXE Script at boot fetched from the supplied URL.\n\nSee [Custom iPXE](https://metal.equinix.com/developers/docs/operating-systems/custom-ipxe/) for more details.',
      ),
      v.metadata({
        externalDocs: {
          url: 'https://metal.equinix.com/developers/docs/operating-systems/custom-ipxe/',
        },
      }),
    ),
  ),
  locked: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the device should be locked, preventing accidental deletion.'),
  ),
  network_frozen: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If true, this instance can not be converted to a different network type.'),
    ),
  ),
  no_ssh_keys: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Overrides default behaviour of attaching all of the organization members ssh keys and project ssh keys to device if no specific keys specified',
    ),
  ),
  operating_system: v.pipe(
    v.string(),
    v.description(
      'The slug of the operating system to provision. Check the Equinix Metal operating system documentation for rules that may be imposed per operating system, including restrictions on IP address options and device plans.',
    ),
  ),
  plan: v.pipe(
    v.string(),
    v.description('The slug of the device plan to provision.'),
    v.metadata({ examples: ['c3.large.x86'] }),
  ),
  private_ipv4_subnet_size: v.pipe(
    v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      28,
    ),
    v.description(
      'Deprecated. Use ip_addresses. Subnet range for addresses allocated to this device.',
    ),
  ),
  project_ssh_keys: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        "A list of UUIDs identifying the device parent project\nthat should be authorized to access this device (typically\nvia /root/.ssh/authorized_keys). These keys will also appear in the device metadata.\n\nIf no SSH keys are specified (`user_ssh_keys`, `project_ssh_keys`, and `ssh_keys` are all empty lists or omitted),\nall parent project keys, parent project members keys and organization members keys will be included. This behaviour can\nbe changed with 'no_ssh_keys' option to omit any SSH key being added.\n",
      ),
    ),
  ),
  public_ipv4_subnet_size: v.pipe(
    v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      31,
    ),
    v.description(
      'Deprecated. Use ip_addresses. Subnet range for addresses allocated to this device. Your project must have addresses available for a non-default request.',
    ),
  ),
  spot_instance: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Create a spot instance. Spot instances are created with a maximum bid price. If the bid price is not met, the spot instance will be terminated as indicated by the `termination_time` field.',
      ),
    ),
  ),
  spot_price_max: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The maximum amount to bid for a spot instance.'),
      v.metadata({ examples: [1.23] }),
    ),
  ),
  ssh_keys: v.optional(
    v.pipe(
      v.array(SSHKeyInputSchema),
      v.description(
        'A list of new or existing project ssh_keys\nthat should be authorized to access this device (typically\nvia /root/.ssh/authorized_keys). These keys will also\nappear in the device metadata.\n\nThese keys are added in addition to any keys defined by\n  `project_ssh_keys` and `user_ssh_keys`.\n',
      ),
    ),
  ),
  storage: v.optional(StorageSchema),
  tags: v.optional(v.array(v.string())),
  termination_time: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "When the device will be terminated. If you don't supply timezone info, the timestamp is assumed to be in UTC.\n\nThis is commonly set in advance for\nephemeral spot market instances but this field may also be set with\non-demand and reservation instances to automatically delete the resource\nat a given time. The termination time can also be used to release a\nhardware reservation instance at a given time, keeping the reservation\nopen for other uses.  On a spot market device, the termination time will\nbe set automatically when outbid.\n",
      ),
      v.metadata({ examples: ['2021-09-03T16:32:00+03:00'] }),
    ),
  ),
  user_ssh_keys: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        "A list of UUIDs identifying the users\nthat should be authorized to access this device (typically\nvia /root/.ssh/authorized_keys).  These keys will also\nappear in the device metadata.\n\nThe users must be members of the project or organization.\n\nIf no SSH keys are specified (`user_ssh_keys`, `project_ssh_keys`, and `ssh_keys` are all empty lists or omitted),\nall parent project keys, parent project members keys and organization members keys will be included. This behaviour can\nbe changed with 'no_ssh_keys' option to omit any SSH key being added.\n",
      ),
    ),
  ),
  userdata: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The userdata presented in the metadata service for this device.  Userdata is fetched and interpreted by the operating system installed on the device. Acceptable formats are determined by the operating system, with the exception of a special iPXE enabling syntax which is handled before the operating system starts.\n\nSee [Server User Data](https://metal.equinix.com/developers/docs/servers/user-data/) and [Provisioning with Custom iPXE](https://metal.equinix.com/developers/docs/operating-systems/custom-ipxe/#provisioning-with-custom-ipxe) for more details.',
      ),
      v.metadata({
        externalDocs: { url: 'https://metal.equinix.com/developers/docs/servers/user-data/' },
      }),
    ),
  ),
})

export type DeviceCreateInput = v.InferOutput<typeof DeviceCreateInputSchema>

export const DeviceHealthRollupHealthRollupSchema = v.pipe(
  v.picklist(['ok', 'warning', 'critical']),
  v.description('Health Status'),
  v.metadata({ readOnly: true }),
)

export type DeviceHealthRollupHealthRollup = v.InferOutput<
  typeof DeviceHealthRollupHealthRollupSchema
>

export const DeviceHealthRollupSchema = v.pipe(
  v.partial(
    v.object({
      health_rollup: DeviceHealthRollupHealthRollupSchema,
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last update of health status.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents a Device Health Status'),
  v.metadata({ examples: [{ health_rollup: null, updated_at: '2000-01-23T04:56:07.000+00:00' }] }),
)

export type DeviceHealthRollup = v.InferOutput<typeof DeviceHealthRollupSchema>

export const FacilityInputSchema = v.object({
  facility: v.pipe(
    v.array(v.string()),
    v.description(
      'The datacenter where the device should be created.\n\nEither metro or facility must be provided.\n\nThe API will accept either a single facility `{ "facility": "f1" }`, or it can be instructed to create the device in the best available datacenter `{ "facility": "any" }`.\n\nAdditionally it is possible to set a prioritized location selection. For example `{ "facility": ["f3", "f2", "any"] }` can be used to prioritize `f3` and then `f2` before accepting `any` facility. If none of the facilities provided have availability for the requested device the request will fail.',
    ),
    v.metadata({ examples: [['sv15']], deprecated: true }),
  ),
})

export type FacilityInput = v.InferOutput<typeof FacilityInputSchema>

export const DeviceCreateInFacilityInputSchema = v.intersect([
  FacilityInputSchema,
  DeviceCreateInputSchema,
])

export type DeviceCreateInFacilityInput = v.InferOutput<typeof DeviceCreateInFacilityInputSchema>

export const MetroInputSchema = v.object({
  metro: v.pipe(
    v.string(),
    v.description(
      'Metro code or ID of where the instance should be provisioned in.\nEither metro or facility must be provided.',
    ),
    v.metadata({ examples: ['sv'] }),
  ),
})

export type MetroInput = v.InferOutput<typeof MetroInputSchema>

export const DeviceCreateInMetroInputSchema = v.intersect([
  MetroInputSchema,
  DeviceCreateInputSchema,
])

export type DeviceCreateInMetroInput = v.InferOutput<typeof DeviceCreateInMetroInputSchema>

export const DeviceListSchema = v.pipe(
  v.partial(v.object({ devices: v.array(DeviceSchema), meta: MetaSchema })),
  v.metadata({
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
  }),
)

export type DeviceList = v.InferOutput<typeof DeviceListSchema>

export const DeviceUpdateInputSchema = v.pipe(
  v.object({
    always_pxe: v.optional(v.boolean()),
    billing_cycle: v.optional(v.string()),
    customdata: v.optional(v.any(), {}),
    description: v.optional(v.string()),
    hostname: v.optional(v.string()),
    firmware_set_id: v.optional(v.string()),
    ipxe_script_url: v.optional(v.string()),
    locked: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the device should be locked, preventing accidental deletion.'),
      ),
    ),
    network_frozen: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, this instance can not be converted to a different network type.'),
      ),
    ),
    spot_instance: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Can be set to false to convert a spot-market instance to on-demand.'),
        v.metadata({
          externalDocs: {
            url: 'https://metal.equinix.com/developers/docs/deploy/spot-market/#converting-a-spot-market-server-to-on-demand',
          },
        }),
      ),
    ),
    tags: v.optional(v.array(v.string())),
    userdata: v.optional(v.string()),
  }),
  v.metadata({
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
  }),
)

export type DeviceUpdateInput = v.InferOutput<typeof DeviceUpdateInputSchema>

export const DeviceUsageSchema = v.pipe(
  v.partial(v.object({ quantity: v.string(), total: v.string(), unit: v.string() })),
  v.metadata({ examples: [{ total: 'total', unit: 'unit', quantity: 'quantity' }] }),
)

export type DeviceUsage = v.InferOutput<typeof DeviceUsageSchema>

export const DeviceUsageListSchema = v.pipe(
  v.partial(v.object({ usages: v.array(DeviceUsageSchema) })),
  v.metadata({
    examples: [
      {
        usages: [
          { total: 'total', unit: 'unit', quantity: 'quantity' },
          { total: 'total', unit: 'unit', quantity: 'quantity' },
        ],
      },
    ],
  }),
)

export type DeviceUsageList = v.InferOutput<typeof DeviceUsageListSchema>

export const EmailSchema = v.pipe(
  v.partial(
    v.object({
      address: v.string(),
      default: v.boolean(),
      href: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      verified: v.boolean(),
    }),
  ),
  v.metadata({
    examples: [
      {
        default: true,
        address: 'address',
        verified: true,
        href: 'href',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const EmailInputSchema = v.pipe(
  v.object({ address: v.string(), default: v.optional(v.boolean()) }),
  v.metadata({ examples: [{ default: true, address: 'address' }] }),
)

export type EmailInput = v.InferOutput<typeof EmailInputSchema>

export const EntitlementSchema = v.object({
  description: v.optional(v.string()),
  feature_access: v.optional(v.object({})),
  href: v.optional(v.string()),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  instance_quota: v.optional(v.object({})),
  ip_quota: v.optional(v.object({})),
  name: v.optional(v.string()),
  project_quota: v.optional(v.pipe(v.number(), v.integer()), 0),
  slug: v.string(),
  volume_limits: v.optional(v.object({})),
  volume_quota: v.optional(v.object({})),
  weight: v.pipe(v.number(), v.integer()),
})

export type Entitlement = v.InferOutput<typeof EntitlementSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.description('A description of the error that caused the request to fail.'),
      ),
      errors: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('An error message that contributed to the request failing.'),
          ),
        ),
        v.description('A list of errors that contributed to the request failing.'),
      ),
    }),
  ),
  v.description(
    'Error responses are included with 4xx and 5xx HTTP responses from the API service. Either "error" or "errors" will be set.',
  ),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const EventListSchema = v.pipe(
  v.partial(v.object({ events: v.array(EventSchema), meta: MetaSchema })),
  v.metadata({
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
  }),
)

export type EventList = v.InferOutput<typeof EventListSchema>

export const FabricServiceTokenRoleSchema = v.pipe(
  v.picklist(['primary', 'secondary']),
  v.description(
    'Either primary or secondary, depending on which interconnection the service token is associated to.',
  ),
)

export type FabricServiceTokenRole = v.InferOutput<typeof FabricServiceTokenRoleSchema>

export const FabricServiceTokenServiceTokenTypeSchema = v.pipe(
  v.picklist(['a_side', 'z_side']),
  v.description("Either 'a_side' or 'z_side', depending on which type of Fabric VC was requested."),
)

export type FabricServiceTokenServiceTokenType = v.InferOutput<
  typeof FabricServiceTokenServiceTokenTypeSchema
>

export const FabricServiceTokenStateSchema = v.pipe(
  v.picklist(['inactive', 'active', 'expired']),
  v.description(
    "The state of the service token that corresponds with the service\ntoken state on Fabric. An 'inactive' state refers to a token that has not been\nredeemed yet on the Fabric side, an 'active' state refers to a token that has\nalready been redeemed, and an 'expired' state refers to a token that has reached\nits expiry time.",
  ),
)

export type FabricServiceTokenState = v.InferOutput<typeof FabricServiceTokenStateSchema>

export const FabricServiceTokenSchema = v.pipe(
  v.partial(
    v.object({
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The expiration date and time of the Fabric service token. Once a service token is expired, it is no longer redeemable.',
        ),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The UUID that can be used on the Fabric Portal to redeem either an A-Side or Z-Side Service Token.\nFor Fabric VCs (Metal Billed), this UUID will represent an A-Side Service Token, which will allow interconnections\nto be made from Equinix Metal to other Service Providers on Fabric. For Fabric VCs (Fabric Billed), this UUID will\nrepresent a Z-Side Service Token, which will allow interconnections to be made to connect an owned Fabric Port or \nVirtual Device to Equinix Metal.',
        ),
      ),
      max_allowed_speed: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The maximum speed that can be selected on the Fabric Portal when configuring a interconnection with either \nan A-Side or Z-Side Service Token. For Fabric VCs (Metal Billed), this is what the billing is based off of, and can be one\nof the following options, '50mbps', '200mbps', '500mbps', '1gbps', '2gbps', '5gbps' or '10gbps'. For Fabric VCs\n(Fabric Billed), this will default to 10Gbps.",
        ),
        v.metadata({ examples: [10000000000] }),
      ),
      role: FabricServiceTokenRoleSchema,
      service_token_type: FabricServiceTokenServiceTokenTypeSchema,
      state: FabricServiceTokenStateSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type FabricServiceToken = v.InferOutput<typeof FabricServiceTokenSchema>

export const FacilityListSchema = v.pipe(
  v.partial(v.object({ facilities: v.array(FacilitySchema) })),
  v.metadata({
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
  }),
)

export type FacilityList = v.InferOutput<typeof FacilityListSchema>

export const FirmwareSetSchema = v.pipe(
  v.object({
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Firmware Set UUID'),
      v.metadata({ examples: ['0516463a-47ee-4809-9a66-ece8c740eed9'], readOnly: true }),
    ),
    name: v.pipe(v.string(), v.description('Firmware Set Name'), v.metadata({ readOnly: true })),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Datetime when the block was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Datetime when the block was updated.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    attributes: v.optional(
      v.pipe(v.array(AttributeSchema), v.description('Represents a list of attributes')),
    ),
    component_firmware: v.optional(
      v.pipe(v.array(ComponentSchema), v.description('List of components versions')),
    ),
  }),
  v.description('Represents a Firmware Set'),
  v.metadata({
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
  }),
)

export type FirmwareSet = v.InferOutput<typeof FirmwareSetSchema>

export const FirmwareSetListSchema = v.pipe(
  v.array(FirmwareSetSchema),
  v.description('Represents a list of FirmwareSets'),
)

export type FirmwareSetList = v.InferOutput<typeof FirmwareSetListSchema>

export const FirmwareSetListResponseSchema = v.pipe(
  v.partial(
    v.object({
      page_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Max number of items returned in a page'),
      ),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Page returned')),
      page_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Items returned in current page'),
      ),
      total_pages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total count of pages')),
      total_record_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of items'),
      ),
      records: v.pipe(
        v.array(FirmwareSetSchema),
        v.description('Represents a list of FirmwareSets'),
      ),
    }),
  ),
  v.description('Represents collection of Firmware Sets'),
  v.metadata({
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
  }),
)

export type FirmwareSetListResponse = v.InferOutput<typeof FirmwareSetListResponseSchema>

export const FirmwareSetResponseSchema = v.pipe(
  v.partial(v.object({ record: FirmwareSetSchema })),
  v.description('Represents single Firmware set response'),
  v.metadata({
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
  }),
)

export type FirmwareSetResponse = v.InferOutput<typeof FirmwareSetResponseSchema>

export const GlobalBgpRangeListSchema = v.pipe(
  v.partial(v.object({ global_bgp_ranges: v.array(GlobalBgpRangeSchema) })),
  v.metadata({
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
  }),
)

export type GlobalBgpRangeList = v.InferOutput<typeof GlobalBgpRangeListSchema>

export const HardwareReservationListSchema = v.pipe(
  v.partial(
    v.object({ hardware_reservations: v.array(HardwareReservationSchema), meta: MetaSchema }),
  ),
  v.metadata({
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
  }),
)

export type HardwareReservationList = v.InferOutput<typeof HardwareReservationListSchema>

export const IPAssignmentInputSchema = v.pipe(
  v.object({ address: v.string(), customdata: v.optional(v.object({})) }),
  v.metadata({ examples: [{ address: 'address', customdata: '{}' }] }),
)

export type IPAssignmentInput = v.InferOutput<typeof IPAssignmentInputSchema>

export const IPAssignmentListSchema = v.pipe(
  v.partial(v.object({ ip_addresses: v.array(IPAssignmentSchema) })),
  v.metadata({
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
  }),
)

export type IPAssignmentList = v.InferOutput<typeof IPAssignmentListSchema>

export const IPAvailabilitiesListSchema = v.pipe(
  v.partial(v.object({ available: v.array(v.string()) })),
  v.metadata({ examples: [{ available: ['available', 'available'] }] }),
)

export type IPAvailabilitiesList = v.InferOutput<typeof IPAvailabilitiesListSchema>

export const IPReservationFacilitySchema = v.intersect([
  FacilitySchema,
  v.pipe(
    v.object({}),
    v.description(
      'The facility the IP reservation is in. If the facility the IP reservation was requested in is in a metro, a metro value will also be set, and the subsequent IP reservation can be used on a metro level. Can be null if requesting an IP reservation in a metro.',
    ),
  ),
])

export type IPReservationFacility = v.InferOutput<typeof IPReservationFacilitySchema>

export const IPReservationMetroSchema = v.intersect([
  MetroSchema,
  v.pipe(
    v.object({}),
    v.description(
      'The metro the IP reservation is in. As long as the IP reservation has a metro, it can be used on a metro level. Can be null if requesting an IP reservation in a facility that is not in a metro.',
    ),
  ),
])

export type IPReservationMetro = v.InferOutput<typeof IPReservationMetroSchema>

export const IPReservationTypeSchema = v.picklist([
  'global_ipv4',
  'public_ipv4',
  'private_ipv4',
  'public_ipv6',
])

export type IPReservationType = v.InferOutput<typeof IPReservationTypeSchema>

export const IPReservationSchema = v.strictObject({
  addon: v.optional(v.boolean()),
  address: v.optional(v.string()),
  address_family: v.optional(v.pipe(v.number(), v.integer())),
  assignments: v.optional(v.array(IPAssignmentSchema)),
  available: v.optional(v.string()),
  bill: v.optional(v.boolean()),
  cidr: v.optional(v.pipe(v.number(), v.integer())),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  customdata: v.optional(v.object({})),
  enabled: v.optional(v.boolean()),
  details: v.optional(v.string()),
  facility: v.optional(IPReservationFacilitySchema),
  gateway: v.optional(v.string()),
  global_ip: v.optional(v.boolean()),
  href: v.optional(v.string()),
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  manageable: v.optional(v.boolean()),
  management: v.optional(v.boolean()),
  metal_gateway: v.optional(MetalGatewayLiteSchema),
  metro: v.optional(IPReservationMetroSchema),
  netmask: v.optional(v.string()),
  network: v.optional(v.string()),
  project: v.optional(ProjectSchema),
  project_lite: v.optional(HrefSchema),
  requested_by: v.optional(HrefSchema),
  public: v.optional(v.boolean()),
  state: v.optional(v.string()),
  tags: v.optional(v.array(v.string())),
  type: IPReservationTypeSchema,
})

export type IPReservation = v.InferOutput<typeof IPReservationSchema>

export const IPReservationListIpAddressesInnerSchema = v.union([
  IPReservationSchema,
  VrfIpReservationSchema,
])

export type IPReservationListIpAddressesInner = v.InferOutput<
  typeof IPReservationListIpAddressesInnerSchema
>

export const IPReservationListSchema = v.pipe(
  v.partial(
    v.object({ ip_addresses: v.array(IPReservationListIpAddressesInnerSchema), meta: MetaSchema }),
  ),
  v.metadata({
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
  }),
)

export type IPReservationList = v.InferOutput<typeof IPReservationListSchema>

export const IPReservationRequestInputSchema = v.object({
  comments: v.optional(v.string()),
  customdata: v.optional(v.object({})),
  details: v.optional(v.string()),
  facility: v.optional(v.string()),
  fail_on_approval_required: v.optional(v.boolean()),
  metro: v.optional(
    v.pipe(
      v.string(),
      v.description('The code of the metro you are requesting the IP reservation in.'),
      v.metadata({ examples: ['SV'] }),
    ),
  ),
  quantity: v.pipe(v.number(), v.integer()),
  tags: v.optional(v.array(v.string())),
  type: v.string(),
})

export type IPReservationRequestInput = v.InferOutput<typeof IPReservationRequestInputSchema>

export const InstancesBatchCreateInputBatchesInnerSchema = v.intersect([
  v.partial(
    v.object({
      hostnames: v.array(v.string()),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of devices to create in this batch. The hostname may contain an `{{index}}` placeholder, which will be replaced with the index of the device in the batch. For example, if the hostname is `device-{{index}}`, the first device in the batch will have the hostname `device-01`, the second device will have the hostname `device-02`, and so on.',
        ),
      ),
    }),
  ),
  v.union([DeviceCreateInMetroInputSchema, DeviceCreateInFacilityInputSchema]),
])

export type InstancesBatchCreateInputBatchesInner = v.InferOutput<
  typeof InstancesBatchCreateInputBatchesInnerSchema
>

export const InstancesBatchCreateInputSchema = v.pipe(
  v.partial(v.object({ batches: v.array(InstancesBatchCreateInputBatchesInnerSchema) })),
  v.metadata({ examples: [{ batches: [null, null] }] }),
)

export type InstancesBatchCreateInput = v.InferOutput<typeof InstancesBatchCreateInputSchema>

export const InterconnectionModeSchema = v.pipe(
  v.picklist(['standard', 'tunnel']),
  v.description(
    "The mode of the interconnection (only relevant to Dedicated Ports). Shared connections won't have this field. Can be either 'standard' or 'tunnel'.\n  The default mode of an interconnection on a Dedicated Port is 'standard'. The mode can only be changed when there are no associated virtual circuits on the interconnection.\n  In tunnel mode, an 802.1q tunnel is added to a port to send/receive double tagged packets from server instances.",
  ),
  v.metadata({ examples: ['standard'] }),
)

export type InterconnectionMode = v.InferOutput<typeof InterconnectionModeSchema>

export const InterconnectionPortRoleSchema = v.pipe(
  v.picklist(['primary', 'secondary']),
  v.description("Either 'primary' or 'secondary'."),
)

export type InterconnectionPortRole = v.InferOutput<typeof InterconnectionPortRoleSchema>

export const InterconnectionPortStatusSchema = v.pipe(
  v.picklist(['requested', 'active', 'deleting', 'expired', 'delete_failed']),
  v.description(
    "For both Fabric VCs and Dedicated Ports, this will be 'requested' on creation and 'deleting' on deletion. Once the Fabric VC has found its corresponding Fabric connection, this will turn to 'active'. For Dedicated Ports, once the dedicated port is associated, this will also turn to 'active'. For Fabric VCs, this can turn into an 'expired' state if the service token associated is expired.",
  ),
)

export type InterconnectionPortStatus = v.InferOutput<typeof InterconnectionPortStatusSchema>

export const VlanVirtualCircuitStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "The status of a Virtual Circuit is always 'pending' on creation. The status can turn to 'Waiting on Customer VLAN' if a Metro VLAN was not set yet on the Virtual Circuit and is the last step needed for full activation. For Dedicated interconnections, as long as the Dedicated Port has been associated to the Virtual Circuit and a NNI VNID has been set, it will turn to 'waiting_on_customer_vlan'. For Fabric VCs, it will only change to 'waiting_on_customer_vlan' once the corresponding Fabric connection has been found on the Fabric side. If the Fabric service token associated with the Virtual Circuit hasn't been redeemed on Fabric within the expiry time, it will change to an `expired` status. Once a Metro VLAN is set on the Virtual Circuit (which for Fabric VCs, can be set on creation of a Fabric VC) and the necessary set up is done, it will turn into 'Activating' status as it tries to activate the Virtual Circuit. Once the Virtual Circuit fully activates and is configured on the switch, it will turn to staus 'active'. For Fabric VCs (Metal Billed), we will start billing the moment the status of the Virtual Circuit turns to 'active'. If there are any changes to the VLAN after the Virtual Circuit is in an 'active' status, the status will show 'changing_vlan' if a new VLAN has been provided, or 'deactivating' if we are removing the VLAN. When a deletion request is issued for the Virtual Circuit, it will move to a 'deleting' status, and we will immediately unconfigure the switch for the Virtual Circuit and issue a deletion on any associated Fabric connections. Any associated Metro VLANs on the virtual circuit will also be unassociated after the switch has been successfully unconfigured. If there are any associated Fabric connections, we will only fully delete the Virtual Circuit once we have checked that the Fabric connection was fully deprovisioned on Fabric.",
  ),
)

export type VlanVirtualCircuitStatus = v.InferOutput<typeof VlanVirtualCircuitStatusSchema>

export const VlanVirtualCircuitTypeSchema = v.literal('vlan')

export type VlanVirtualCircuitType = v.InferOutput<typeof VlanVirtualCircuitTypeSchema>

export const VlanVirtualCircuitSchema = v.object({
  bill: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'True if the Virtual Circuit is being billed. Currently, only Virtual Circuits of Fabric VCs (Metal Billed) will be billed. Usage will start the first time the Virtual Circuit becomes active, and will not stop until it is deleted from Metal.',
    ),
  ),
  description: v.optional(v.string()),
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.string()),
  nni_vlan: v.optional(v.pipe(v.number(), v.integer())),
  port: v.optional(HrefSchema),
  project: v.optional(HrefSchema),
  speed: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'For Virtual Circuits on shared and dedicated connections, this speed should match the one set on their Interconnection Ports. For Virtual Circuits on Fabric VCs (both Metal and Fabric Billed) that have found their corresponding Fabric connection, this is the actual speed of the interconnection that was configured when setting up the interconnection on the Fabric Portal. Details on Fabric VCs are included in the specification as a developer preview and is generally unavailable. Please contact our Support team for more details.',
      ),
    ),
  ),
  status: v.optional(VlanVirtualCircuitStatusSchema),
  tags: v.optional(v.array(v.string())),
  type: v.optional(VlanVirtualCircuitTypeSchema),
  virtual_network: v.optional(HrefSchema),
  vnid: v.optional(v.pipe(v.number(), v.integer())),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type VlanVirtualCircuit = v.InferOutput<typeof VlanVirtualCircuitSchema>

export const VirtualCircuitSchema = v.union([VlanVirtualCircuitSchema, VrfVirtualCircuitSchema])

export type VirtualCircuit = v.InferOutput<typeof VirtualCircuitSchema>

export const InterconnectionPortSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      organization: HrefSchema,
      role: InterconnectionPortRoleSchema,
      status: InterconnectionPortStatusSchema,
      switch_id: v.pipe(v.string(), v.description("A switch 'short ID'")),
      virtual_circuits: v.array(VirtualCircuitSchema),
      name: v.string(),
      speed: v.pipe(v.number(), v.integer()),
      link_status: v.string(),
      href: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type InterconnectionPort = v.InferOutput<typeof InterconnectionPortSchema>

export const InterconnectionRedundancySchema = v.pipe(
  v.picklist(['primary', 'redundant']),
  v.description(
    "Either 'primary', meaning a single interconnection, or 'redundant', meaning a redundant interconnection.",
  ),
)

export type InterconnectionRedundancy = v.InferOutput<typeof InterconnectionRedundancySchema>

export const InterconnectionTypeSchema = v.pipe(
  v.picklist(['shared', 'dedicated']),
  v.description(
    "The 'shared' type of interconnection refers to shared connections, or later also known as Fabric Virtual Connections (or Fabric VCs). The 'dedicated' type of interconnection refers to interconnections created with Dedicated Ports.",
  ),
)

export type InterconnectionType = v.InferOutput<typeof InterconnectionTypeSchema>

export const InterconnectionSchema = v.pipe(
  v.partial(
    v.object({
      contact_email: v.string(),
      description: v.string(),
      facility: HrefSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      metro: v.pipe(
        MetroSchema,
        v.description(
          'The location of where the shared or Dedicated Port is located. For interconnections with Dedicated Ports,\n  this will be the location of the Dedicated Ports. For Fabric VCs (Metal Billed), this is where interconnection will be originating from, as we pre-authorize the use of one of our shared ports\n  as the origin of the interconnection using A-Side service tokens. We only allow local connections for Fabric VCs (Metal Billed), so the destination location must be the same as the origin. For Fabric VCs (Fabric Billed), \n  this will be the destination of the interconnection. We allow remote connections for Fabric VCs (Fabric Billed), so the origin of the interconnection can be a different metro set here.',
        ),
      ),
      mode: InterconnectionModeSchema,
      name: v.string(),
      organization: HrefSchema,
      ports: v.pipe(
        v.array(InterconnectionPortSchema),
        v.description(
          'For Fabric VCs, these represent Virtual Port(s) created for the interconnection. For dedicated interconnections, these represent the Dedicated Port(s).',
        ),
      ),
      redundancy: InterconnectionRedundancySchema,
      service_tokens: v.pipe(
        v.array(FabricServiceTokenSchema),
        v.description(
          'For Fabric VCs (Metal Billed), this will show details of the A-Side service tokens issued for the interconnection. For Fabric VCs (Fabric Billed), this will show the details of the Z-Side service tokens issued for the interconnection. Dedicated interconnections will not have any service tokens issued. There will be one per interconnection, so for redundant interconnections, there should be two service tokens issued.',
        ),
      ),
      speed: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "For interconnections on Dedicated Ports and shared connections, this represents the interconnection's speed in bps. For Fabric VCs, this field refers to the maximum speed of the interconnection in bps. This value will default to 10Gbps for Fabric VCs (Fabric Billed).",
        ),
        v.metadata({ examples: [10000000000] }),
      ),
      status: v.string(),
      tags: v.array(v.string()),
      token: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'This token is used for shared interconnections to be used as the Fabric Token. This field is entirely deprecated.',
        ),
      ),
      type: InterconnectionTypeSchema,
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      requested_by: HrefSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type Interconnection = v.InferOutput<typeof InterconnectionSchema>

export const InterconnectionListSchema = v.pipe(
  v.partial(v.object({ interconnections: v.array(InterconnectionSchema), meta: MetaSchema })),
  v.metadata({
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
  }),
)

export type InterconnectionList = v.InferOutput<typeof InterconnectionListSchema>

export const InterconnectionPortListSchema = v.pipe(
  v.partial(v.object({ ports: v.array(InterconnectionPortSchema) })),
  v.metadata({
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
  }),
)

export type InterconnectionPortList = v.InferOutput<typeof InterconnectionPortListSchema>

export const InterconnectionUpdateInputSchema = v.pipe(
  v.partial(
    v.object({
      contact_email: v.string(),
      description: v.string(),
      mode: InterconnectionModeSchema,
      name: v.string(),
      redundancy: v.pipe(
        v.string(),
        v.description(
          "Updating from 'redundant' to 'primary' will remove a secondary port, while updating from 'primary' to 'redundant' will add one.",
        ),
      ),
      tags: v.array(v.string()),
    }),
  ),
  v.metadata({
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
  }),
)

export type InterconnectionUpdateInput = v.InferOutput<typeof InterconnectionUpdateInputSchema>

export const InvitationRolesInnerSchema = v.picklist([
  'admin',
  'billing',
  'collaborator',
  'limited_collaborator',
])

export type InvitationRolesInner = v.InferOutput<typeof InvitationRolesInnerSchema>

export const InvitationSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      href: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      invitation: HrefSchema,
      invited_by: HrefSchema,
      invitee: v.pipe(v.string(), v.email()),
      nonce: v.string(),
      organization: HrefSchema,
      projects: v.array(HrefSchema),
      roles: v.array(InvitationRolesInnerSchema),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type Invitation = v.InferOutput<typeof InvitationSchema>

export const InvitationInputSchema = v.pipe(
  v.object({
    invitee: v.pipe(v.string(), v.email()),
    message: v.optional(v.string()),
    organization_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    projects_ids: v.optional(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    roles: v.optional(v.array(InvitationRolesInnerSchema)),
  }),
  v.metadata({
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
  }),
)

export type InvitationInput = v.InferOutput<typeof InvitationInputSchema>

export const MembershipSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      href: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      project: HrefSchema,
      roles: v.array(v.string()),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      user: HrefSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type Membership = v.InferOutput<typeof MembershipSchema>

export const InvitationListSchema = v.pipe(
  v.partial(v.object({ invitations: v.array(MembershipSchema) })),
  v.metadata({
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
  }),
)

export type InvitationList = v.InferOutput<typeof InvitationListSchema>

export const LineItemSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      currency: v.string(),
      description: v.string(),
      details: v.string(),
      plan: PlanSchema,
      unit: v.string(),
      unit_price: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type LineItem = v.InferOutput<typeof LineItemSchema>

export const ProjectIdNameSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.string(),
    }),
  ),
  v.metadata({ examples: [{ name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }] }),
)

export type ProjectIdName = v.InferOutput<typeof ProjectIdNameSchema>

export const InvoiceSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      balance: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      created_on: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      credit_amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      credits_applied: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      currency: v.pipe(v.string(), v.metadata({ examples: ['USD'] })),
      due_on: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      items: v.array(LineItemSchema),
      number: v.string(),
      project: ProjectIdNameSchema,
      reference_number: v.string(),
      status: v.string(),
      target_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const InvoiceListSchema = v.pipe(
  v.partial(v.object({ invoices: v.array(InvoiceSchema) })),
  v.metadata({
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
  }),
)

export type InvoiceList = v.InferOutput<typeof InvoiceListSchema>

export const LicenseSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      license_key: v.string(),
      licensee_product: HrefSchema,
      project: HrefSchema,
      size: v.number(),
    }),
  ),
  v.metadata({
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
  }),
)

export type License = v.InferOutput<typeof LicenseSchema>

export const LicenseCreateInputSchema = v.pipe(
  v.partial(
    v.object({ description: v.string(), licensee_product_id: v.string(), size: v.number() }),
  ),
  v.metadata({
    examples: [
      {
        size: 0.8008281904610115,
        licensee_product_id: 'licensee_product_id',
        description: 'description',
      },
    ],
  }),
)

export type LicenseCreateInput = v.InferOutput<typeof LicenseCreateInputSchema>

export const LicenseListSchema = v.pipe(
  v.partial(v.object({ licenses: v.array(LicenseSchema) })),
  v.metadata({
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
  }),
)

export type LicenseList = v.InferOutput<typeof LicenseListSchema>

export const LicenseUpdateInputSchema = v.pipe(
  v.partial(v.object({ description: v.string(), size: v.number() })),
  v.metadata({ examples: [{ size: 0.8008281904610115, description: 'description' }] }),
)

export type LicenseUpdateInput = v.InferOutput<typeof LicenseUpdateInputSchema>

export const MembershipInputSchema = v.pipe(
  v.partial(v.object({ role: v.array(v.string()) })),
  v.metadata({ examples: [{ role: ['role', 'role'] }] }),
)

export type MembershipInput = v.InferOutput<typeof MembershipInputSchema>

export const MembershipListSchema = v.pipe(
  v.partial(v.object({ memberships: v.array(MembershipSchema) })),
  v.metadata({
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
  }),
)

export type MembershipList = v.InferOutput<typeof MembershipListSchema>

export const MetadataNetworkNetworkBondingSchema = v.pipe(
  v.partial(
    v.object({
      link_aggregation: v.string(),
      mac: v.string(),
      mode: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ examples: [{ link_aggregation: 'link_aggregation', mode: 0, mac: 'mac' }] }),
)

export type MetadataNetworkNetworkBonding = v.InferOutput<
  typeof MetadataNetworkNetworkBondingSchema
>

export const MetadataNetworkNetworkSchema = v.pipe(
  v.partial(v.object({ bonding: MetadataNetworkNetworkBondingSchema })),
  v.metadata({
    examples: [{ bonding: { link_aggregation: 'link_aggregation', mode: 0, mac: 'mac' } }],
  }),
)

export type MetadataNetworkNetwork = v.InferOutput<typeof MetadataNetworkNetworkSchema>

export const MetadataNetworkSchema = v.pipe(
  v.partial(
    v.object({
      addresses: v.array(v.string()),
      interfaces: v.array(v.object({})),
      network: MetadataNetworkNetworkSchema,
    }),
  ),
  v.metadata({
    examples: [
      {
        addresses: ['addresses', 'addresses'],
        interfaces: ['{}', '{}'],
        network: { bonding: { link_aggregation: 'link_aggregation', mode: 0, mac: 'mac' } },
      },
    ],
  }),
)

export type MetadataNetwork = v.InferOutput<typeof MetadataNetworkSchema>

export const MetadataSchema = v.pipe(
  v.object({
    class: v.optional(v.string()),
    customdata: v.optional(v.any(), {}),
    facility: v.optional(v.pipe(v.string(), v.description('The facility code of the instance'))),
    hostname: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    iqn: v.optional(v.string()),
    metro: v.optional(v.pipe(v.string(), v.description('The metro code of the instance'))),
    network: v.optional(MetadataNetworkSchema),
    operating_system: v.optional(v.object({})),
    plan: v.optional(v.pipe(v.string(), v.description('The plan slug of the instance'))),
    private_subnets: v.optional(
      v.pipe(v.array(v.string()), v.description('An array of the private subnets')),
    ),
    reserved: v.optional(v.boolean()),
    specs: v.optional(
      v.pipe(v.object({}), v.description('The specs of the plan version of the instance')),
    ),
    ssh_keys: v.optional(v.array(v.string())),
    switch_short_id: v.optional(v.string()),
    state: v.optional(DeviceStateSchema),
    tags: v.optional(v.array(v.string())),
    volumes: v.optional(v.array(v.string())),
  }),
  v.metadata({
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
  }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const MetalGatewaySchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_by: HrefSchema,
    href: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ip_reservation: IPReservationSchema,
    project: ProjectSchema,
    state: MetalGatewayStateSchema,
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    virtual_network: VirtualNetworkSchema,
  }),
)

export type MetalGateway = v.InferOutput<typeof MetalGatewaySchema>

export const MetalGatewayCreateInputSchema = v.object({
  ip_reservation_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The UUID of an IP reservation that belongs to the same project as where the metal gateway will be created in. This field is required unless the private IPv4 subnet size is specified.',
      ),
    ),
  ),
  private_ipv4_subnet_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The subnet size (8, 16, 32, 64, or 128) of the private IPv4 reservation that will be created for the metal gateway. This field is required unless a project IP reservation was specified.\n          Please keep in mind that the number of private metal gateway ranges are limited per project. If you would like to increase the limit per project, please contact support for assistance.',
      ),
    ),
  ),
  virtual_network_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'The UUID of a metro virtual network that belongs to the same project as where the metal gateway will be created in.',
    ),
  ),
})

export type MetalGatewayCreateInput = v.InferOutput<typeof MetalGatewayCreateInputSchema>

export const MetalGatewayElasticIpCreateInputSchema = v.pipe(
  v.object({
    address: v.pipe(
      v.string(),
      v.description(
        "An IP address (or IP Address range) contained within one of the project's IP Reservations",
      ),
      v.metadata({ examples: ['147.75.234.8/31'] }),
    ),
    next_hop: v.pipe(
      v.pipe(v.string(), v.ipv4()),
      v.description("An IP address contained within the Metal Gateways' IP Reservation range."),
      v.metadata({ examples: ['192.168.12.13'] }),
    ),
    customdata: v.optional(
      v.pipe(v.any(), v.description('Optional User-defined JSON object value.')),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Optional list of User-defined tags. Can be used by users to provide additional details or context regarding the purpose or usage of this resource.',
        ),
        v.metadata({ examples: [['NY', 'prod', 'public']] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        address: '147.75.234.8/31',
        next_hop: '192.168.12.13',
        customdata: { key: '' },
        tags: ['NY', 'prod', 'public'],
      },
    ],
  }),
)

export type MetalGatewayElasticIpCreateInput = v.InferOutput<
  typeof MetalGatewayElasticIpCreateInputSchema
>

export const MetalGatewayListMetalGatewaysInnerSchema = v.union([
  MetalGatewaySchema,
  VrfMetalGatewaySchema,
])

export type MetalGatewayListMetalGatewaysInner = v.InferOutput<
  typeof MetalGatewayListMetalGatewaysInnerSchema
>

export const MetalGatewayListSchema = v.pipe(
  v.partial(
    v.object({
      metal_gateways: v.array(MetalGatewayListMetalGatewaysInnerSchema),
      meta: MetaSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type MetalGatewayList = v.InferOutput<typeof MetalGatewayListSchema>

export const MetroListSchema = v.pipe(
  v.partial(v.object({ metros: v.array(MetroSchema) })),
  v.metadata({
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
  }),
)

export type MetroList = v.InferOutput<typeof MetroListSchema>

export const NewPasswordSchema = v.pipe(
  v.partial(v.object({ new_password: v.string() })),
  v.metadata({ examples: [{ new_password: 'new_password' }] }),
)

export type NewPassword = v.InferOutput<typeof NewPasswordSchema>

export const OperatingSystemListSchema = v.pipe(
  v.partial(v.object({ operating_systems: v.array(OperatingSystemSchema) })),
  v.metadata({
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
  }),
)

export type OperatingSystemList = v.InferOutput<typeof OperatingSystemListSchema>

export const OrganizationInputSchema = v.pipe(
  v.partial(
    v.object({
      address: AddressSchema,
      billing_address: AddressSchema,
      customdata: v.object({}),
      description: v.string(),
      enforce_2fa_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
        ),
      ),
      logo: v.pipe(
        v.string(),
        v.description('The logo for the organization; must be base64-encoded image data'),
      ),
      name: v.string(),
      twitter: v.string(),
      website: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type OrganizationInput = v.InferOutput<typeof OrganizationInputSchema>

export const OrganizationListSchema = v.pipe(
  v.partial(v.object({ meta: MetaSchema, organizations: v.array(OrganizationSchema) })),
  v.metadata({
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
  }),
)

export type OrganizationList = v.InferOutput<typeof OrganizationListSchema>

export const PaymentMethodBillingAddressSchema = v.pipe(
  v.partial(
    v.object({
      country_code_alpha2: v.string(),
      postal_code: v.string(),
      street_address: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        street_address: 'street_address',
        country_code_alpha2: 'country_code_alpha2',
        postal_code: 'postal_code',
      },
    ],
  }),
)

export type PaymentMethodBillingAddress = v.InferOutput<typeof PaymentMethodBillingAddressSchema>

export const PaymentMethodSchema = v.pipe(
  v.partial(
    v.object({
      billing_address: PaymentMethodBillingAddressSchema,
      card_type: v.string(),
      cardholder_name: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_by_user: HrefSchema,
      default: v.boolean(),
      email: v.string(),
      expiration_month: v.string(),
      expiration_year: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.string(),
      organization: HrefSchema,
      projects: v.array(HrefSchema),
      type: v.string(),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const PaymentMethodCreateInputSchema = v.pipe(
  v.object({ default: v.optional(v.boolean()), name: v.string(), nonce: v.string() }),
  v.metadata({ examples: [{ default: true, name: 'name', nonce: 'nonce' }] }),
)

export type PaymentMethodCreateInput = v.InferOutput<typeof PaymentMethodCreateInputSchema>

export const PaymentMethodListSchema = v.pipe(
  v.partial(v.object({ payment_methods: v.array(PaymentMethodSchema) })),
  v.metadata({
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
  }),
)

export type PaymentMethodList = v.InferOutput<typeof PaymentMethodListSchema>

export const PaymentMethodUpdateInputSchema = v.pipe(
  v.partial(
    v.object({
      billing_address: v.object({}),
      cardholder_name: v.string(),
      default: v.boolean(),
      expiration_month: v.string(),
      expiration_year: v.pipe(v.number(), v.integer()),
      name: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type PaymentMethodUpdateInput = v.InferOutput<typeof PaymentMethodUpdateInputSchema>

export const PlanListSchema = v.pipe(
  v.partial(v.object({ plans: v.array(PlanSchema) })),
  v.metadata({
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
  }),
)

export type PlanList = v.InferOutput<typeof PlanListSchema>

export const PortAssignInputSchema = v.pipe(
  v.partial(
    v.object({
      vnid: v.pipe(
        v.string(),
        v.description(
          'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
        ),
        v.metadata({ examples: ['1001'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ vnid: '1001' }] }),
)

export type PortAssignInput = v.InferOutput<typeof PortAssignInputSchema>

export const PortConvertLayer3InputRequestIpsInnerSchema = v.pipe(
  v.partial(v.object({ address_family: v.pipe(v.number(), v.integer()), public: v.boolean() })),
  v.metadata({ examples: [{ address_family: 0, public: true }] }),
)

export type PortConvertLayer3InputRequestIpsInner = v.InferOutput<
  typeof PortConvertLayer3InputRequestIpsInnerSchema
>

export const PortConvertLayer3InputSchema = v.pipe(
  v.partial(v.object({ request_ips: v.array(PortConvertLayer3InputRequestIpsInnerSchema) })),
  v.metadata({
    examples: [
      {
        request_ips: [
          { address_family: 0, public: true },
          { address_family: 0, public: true },
        ],
      },
    ],
  }),
)

export type PortConvertLayer3Input = v.InferOutput<typeof PortConvertLayer3InputSchema>

export const PortVlanAssignmentStateSchema = v.picklist(['assigned', 'unassigning'])

export type PortVlanAssignmentState = v.InferOutput<typeof PortVlanAssignmentStateSchema>

export const PortVlanAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      native: v.boolean(),
      port: HrefSchema,
      state: PortVlanAssignmentStateSchema,
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      virtual_network: HrefSchema,
      vlan: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({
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
  }),
)

export type PortVlanAssignment = v.InferOutput<typeof PortVlanAssignmentSchema>

export const PortVlanAssignmentBatchStateSchema = v.picklist([
  'queued',
  'in_progress',
  'completed',
  'failed',
])

export type PortVlanAssignmentBatchState = v.InferOutput<typeof PortVlanAssignmentBatchStateSchema>

export const PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema = v.picklist([
  'assigned',
  'unassigned',
])

export type PortVlanAssignmentBatchVlanAssignmentsInnerState = v.InferOutput<
  typeof PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema
>

export const PortVlanAssignmentBatchVlanAssignmentsInnerSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      native: v.boolean(),
      state: PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema,
      vlan: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({
    examples: [{ vlan: 6, native: true, id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91', state: null }],
  }),
)

export type PortVlanAssignmentBatchVlanAssignmentsInner = v.InferOutput<
  typeof PortVlanAssignmentBatchVlanAssignmentsInnerSchema
>

export const PortVlanAssignmentBatchSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      error_messages: v.array(v.string()),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      port: PortSchema,
      quantity: v.pipe(v.number(), v.integer()),
      state: PortVlanAssignmentBatchStateSchema,
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      vlan_assignments: v.array(PortVlanAssignmentBatchVlanAssignmentsInnerSchema),
      project: HrefSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type PortVlanAssignmentBatch = v.InferOutput<typeof PortVlanAssignmentBatchSchema>

export const PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema = v.pipe(
  v.partial(
    v.object({
      native: v.boolean(),
      state: PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema,
      vlan: v.string(),
    }),
  ),
  v.metadata({ examples: [{ vlan: 'vlan', native: true, state: null }] }),
)

export type PortVlanAssignmentBatchCreateInputVlanAssignmentsInner = v.InferOutput<
  typeof PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema
>

export const PortVlanAssignmentBatchCreateInputSchema = v.pipe(
  v.partial(
    v.object({
      vlan_assignments: v.array(PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema),
    }),
  ),
  v.metadata({
    examples: [
      {
        vlan_assignments: [
          { vlan: 'vlan', native: true, state: null },
          { vlan: 'vlan', native: true, state: null },
        ],
      },
    ],
  }),
)

export type PortVlanAssignmentBatchCreateInput = v.InferOutput<
  typeof PortVlanAssignmentBatchCreateInputSchema
>

export const PortVlanAssignmentBatchListSchema = v.pipe(
  v.partial(v.object({ batches: v.array(PortVlanAssignmentBatchSchema) })),
  v.metadata({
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
  }),
)

export type PortVlanAssignmentBatchList = v.InferOutput<typeof PortVlanAssignmentBatchListSchema>

export const PortVlanAssignmentListSchema = v.pipe(
  v.partial(v.object({ vlan_assignments: v.array(PortVlanAssignmentSchema) })),
  v.metadata({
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
  }),
)

export type PortVlanAssignmentList = v.InferOutput<typeof PortVlanAssignmentListSchema>

export const ProjectCreateFromRootInputTypeSchema = v.pipe(
  v.picklist(['default', 'vmce']),
  v.description(
    "The type of the project. If no type is specified the project type will automatically be `default` Projects of type 'vmce' are part of an in development feature and not available to all customers.",
  ),
)

export type ProjectCreateFromRootInputType = v.InferOutput<
  typeof ProjectCreateFromRootInputTypeSchema
>

export const ProjectCreateFromRootInputSchema = v.pipe(
  v.object({
    customdata: v.optional(v.object({})),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
      v.description(
        'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
      ),
    ),
    organization_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    payment_method_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    type: v.optional(ProjectCreateFromRootInputTypeSchema),
    tags: v.optional(v.array(v.string())),
  }),
  v.metadata({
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
  }),
)

export type ProjectCreateFromRootInput = v.InferOutput<typeof ProjectCreateFromRootInputSchema>

export const ProjectCreateInputSchema = v.pipe(
  v.object({
    customdata: v.optional(v.object({})),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
      v.description(
        'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
      ),
    ),
    payment_method_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    type: v.optional(ProjectCreateFromRootInputTypeSchema),
    tags: v.optional(v.array(v.string())),
  }),
  v.metadata({
    examples: [
      {
        payment_method_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        name: 'name',
        customdata: '{}',
        type: null,
        tags: ['tags', 'tags'],
      },
    ],
  }),
)

export type ProjectCreateInput = v.InferOutput<typeof ProjectCreateInputSchema>

export const ProjectListSchema = v.pipe(
  v.partial(v.object({ meta: MetaSchema, projects: v.array(ProjectSchema) })),
  v.metadata({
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
  }),
)

export type ProjectList = v.InferOutput<typeof ProjectListSchema>

export const ProjectUpdateInputSchema = v.pipe(
  v.partial(
    v.object({
      backend_transfer_enabled: v.boolean(),
      customdata: v.object({}),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
        v.description(
          'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
        ),
      ),
      payment_method_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tags: v.array(v.string()),
    }),
  ),
  v.metadata({
    examples: [
      {
        payment_method_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        name: 'name',
        backend_transfer_enabled: true,
        customdata: '{}',
        tags: ['tags', 'tags'],
      },
    ],
  }),
)

export type ProjectUpdateInput = v.InferOutput<typeof ProjectUpdateInputSchema>

export const ProjectUsageSchema = v.pipe(
  v.partial(
    v.object({
      facility: v.string(),
      name: v.string(),
      plan: v.string(),
      plan_version: v.string(),
      price: v.string(),
      quantity: v.string(),
      total: v.string(),
      type: v.string(),
      unit: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type ProjectUsage = v.InferOutput<typeof ProjectUsageSchema>

export const ProjectUsageListSchema = v.pipe(
  v.partial(v.object({ usages: v.array(ProjectUsageSchema) })),
  v.metadata({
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
  }),
)

export type ProjectUsageList = v.InferOutput<typeof ProjectUsageListSchema>

export const RecoveryCodeListSchema = v.pipe(
  v.partial(v.object({ recovery_codes: v.array(v.string()) })),
  v.metadata({ examples: [{ recovery_codes: ['recovery_codes', 'recovery_codes'] }] }),
)

export type RecoveryCodeList = v.InferOutput<typeof RecoveryCodeListSchema>

export const SSHKeySchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      entity: HrefSchema,
      fingerprint: v.string(),
      href: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      key: v.string(),
      label: v.string(),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      tags: v.array(v.string()),
    }),
  ),
  v.metadata({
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
  }),
)

export type SSHKey = v.InferOutput<typeof SSHKeySchema>

export const SSHKeyCreateInputSchema = v.pipe(
  v.partial(
    v.object({
      instances_ids: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'List of instance UUIDs to associate SSH key with, when empty array is sent all instances belonging\n      to entity will be included',
        ),
      ),
      key: v.string(),
      label: v.string(),
      tags: v.array(v.string()),
    }),
  ),
  v.metadata({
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
  }),
)

export type SSHKeyCreateInput = v.InferOutput<typeof SSHKeyCreateInputSchema>

export const SSHKeyListSchema = v.pipe(
  v.partial(v.object({ ssh_keys: v.array(SSHKeySchema) })),
  v.metadata({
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
  }),
)

export type SSHKeyList = v.InferOutput<typeof SSHKeyListSchema>

export const SelfServiceReservationItemResponseSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      id: v.string(),
      metro_code: v.string(),
      metro_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      metro_name: v.string(),
      plan_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      plan_name: v.string(),
      plan_slug: v.string(),
      plan_categories: v.array(v.string()),
      quantity: v.pipe(v.number(), v.integer()),
      term: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type SelfServiceReservationItemResponse = v.InferOutput<
  typeof SelfServiceReservationItemResponseSchema
>

export const SelfServiceReservationResponseSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      item: v.array(SelfServiceReservationItemResponseSchema),
      notes: v.string(),
      organization: v.string(),
      organization_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      period: CreateSelfServiceReservationRequestPeriodSchema,
      project: v.string(),
      project_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      start_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: v.string(),
      total_cost: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({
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
  }),
)

export type SelfServiceReservationResponse = v.InferOutput<
  typeof SelfServiceReservationResponseSchema
>

export const SelfServiceReservationListSchema = v.pipe(
  v.partial(v.object({ reservations: v.array(SelfServiceReservationResponseSchema) })),
  v.metadata({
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
  }),
)

export type SelfServiceReservationList = v.InferOutput<typeof SelfServiceReservationListSchema>

export const SpotPricesPerBaremetalSchema = v.pipe(
  v.partial(
    v.object({
      price: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  v.metadata({ examples: [{ price: 0.8008282 }] }),
)

export type SpotPricesPerBaremetal = v.InferOutput<typeof SpotPricesPerBaremetalSchema>

export const SpotPricesPerFacilitySchema = v.pipe(
  v.partial(
    v.object({
      baremetal_0: SpotPricesPerBaremetalSchema,
      baremetal_1: SpotPricesPerBaremetalSchema,
      baremetal_2: SpotPricesPerBaremetalSchema,
      baremetal_2a: SpotPricesPerBaremetalSchema,
      baremetal_2a2: SpotPricesPerBaremetalSchema,
      baremetal_3: SpotPricesPerBaremetalSchema,
      baremetal_s: SpotPricesPerBaremetalSchema,
      'c2.medium.x86': SpotPricesPerBaremetalSchema,
      'm2.xlarge.x86': SpotPricesPerBaremetalSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type SpotPricesPerFacility = v.InferOutput<typeof SpotPricesPerFacilitySchema>

export const SpotPricesPerNewFacilitySchema = v.pipe(
  v.partial(v.object({ baremetal_1e: SpotPricesPerBaremetalSchema })),
  v.metadata({ examples: [{ baremetal_1e: { price: 0.8008282 } }] }),
)

export type SpotPricesPerNewFacility = v.InferOutput<typeof SpotPricesPerNewFacilitySchema>

export const SpotPricesReportSchema = v.pipe(
  v.partial(
    v.object({
      ams1: SpotPricesPerFacilitySchema,
      atl1: SpotPricesPerNewFacilitySchema,
      dfw1: SpotPricesPerNewFacilitySchema,
      ewr1: SpotPricesPerFacilitySchema,
      fra1: SpotPricesPerNewFacilitySchema,
      iad1: SpotPricesPerNewFacilitySchema,
      lax1: SpotPricesPerNewFacilitySchema,
      nrt1: SpotPricesPerFacilitySchema,
      ord1: SpotPricesPerNewFacilitySchema,
      sea1: SpotPricesPerNewFacilitySchema,
      sin1: SpotPricesPerNewFacilitySchema,
      sjc1: SpotPricesPerFacilitySchema,
      syd1: SpotPricesPerNewFacilitySchema,
      yyz1: SpotPricesPerNewFacilitySchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type SpotPricesReport = v.InferOutput<typeof SpotPricesReportSchema>

export const SpotMarketPricesListSchema = v.pipe(
  v.partial(v.object({ spot_market_prices: SpotPricesReportSchema })),
  v.metadata({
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
  }),
)

export type SpotMarketPricesList = v.InferOutput<typeof SpotMarketPricesListSchema>

export const SpotMarketPricesPerMetroReportSchema = v.pipe(
  v.partial(
    v.object({
      am: SpotPricesPerFacilitySchema,
      ch: SpotPricesPerFacilitySchema,
      da: SpotPricesPerFacilitySchema,
      la: SpotPricesPerFacilitySchema,
      ny: SpotPricesPerFacilitySchema,
      sg: SpotPricesPerFacilitySchema,
      sv: SpotPricesPerFacilitySchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type SpotMarketPricesPerMetroReport = v.InferOutput<
  typeof SpotMarketPricesPerMetroReportSchema
>

export const SpotMarketPricesPerMetroListSchema = v.pipe(
  v.partial(v.object({ spot_market_prices: SpotMarketPricesPerMetroReportSchema })),
  v.metadata({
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
  }),
)

export type SpotMarketPricesPerMetroList = v.InferOutput<typeof SpotMarketPricesPerMetroListSchema>

export const SpotMarketRequestMetroSchema = v.intersect([
  MetroSchema,
  v.pipe(v.object({}), v.description('The metro the spot market request was created in')),
])

export type SpotMarketRequestMetro = v.InferOutput<typeof SpotMarketRequestMetroSchema>

export const SpotMarketRequestSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      devices_max: v.pipe(v.number(), v.integer()),
      devices_min: v.pipe(v.number(), v.integer()),
      end_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      facilities: HrefSchema,
      href: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      instances: HrefSchema,
      max_bid_price: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      metro: SpotMarketRequestMetroSchema,
      project: HrefSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type SpotMarketRequest = v.InferOutput<typeof SpotMarketRequestSchema>

export const SpotMarketRequestCreateInputInstanceParametersSchema = v.pipe(
  v.partial(
    v.object({
      always_pxe: v.boolean(),
      billing_cycle: v.string(),
      customdata: v.object({}),
      description: v.string(),
      features: v.array(v.string()),
      hostname: v.string(),
      hostnames: v.array(v.string()),
      locked: v.pipe(
        v.boolean(),
        v.description('Whether the device should be locked, preventing accidental deletion.'),
      ),
      no_ssh_keys: v.boolean(),
      operating_system: v.string(),
      plan: v.string(),
      private_ipv4_subnet_size: v.pipe(v.number(), v.integer()),
      project_ssh_keys: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      public_ipv4_subnet_size: v.pipe(v.number(), v.integer()),
      tags: v.array(v.string()),
      termination_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      user_ssh_keys: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The UUIDs of users whose SSH keys should be included on the provisioned device.',
        ),
      ),
      userdata: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type SpotMarketRequestCreateInputInstanceParameters = v.InferOutput<
  typeof SpotMarketRequestCreateInputInstanceParametersSchema
>

export const SpotMarketRequestCreateInputSchema = v.pipe(
  v.partial(
    v.object({
      devices_max: v.pipe(v.number(), v.integer()),
      devices_min: v.pipe(v.number(), v.integer()),
      end_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      facilities: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.metadata({ deprecated: true }),
      ),
      instance_parameters: SpotMarketRequestCreateInputInstanceParametersSchema,
      max_bid_price: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      metro: v.pipe(
        v.string(),
        v.description('The metro ID or code the spot market request will be created in.'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type SpotMarketRequestCreateInput = v.InferOutput<typeof SpotMarketRequestCreateInputSchema>

export const SpotMarketRequestListSchema = v.pipe(
  v.partial(v.object({ spot_market_requests: v.array(SpotMarketRequestSchema) })),
  v.metadata({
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
  }),
)

export type SpotMarketRequestList = v.InferOutput<typeof SpotMarketRequestListSchema>

export const SpotPricesDatapointsListSchema = v.array(v.number())

export type SpotPricesDatapointsList = v.InferOutput<typeof SpotPricesDatapointsListSchema>

export const SpotPricesDatapointsSchema = v.pipe(
  v.partial(v.object({ datapoints: v.array(SpotPricesDatapointsListSchema) })),
  v.metadata({ examples: [{ datapoints: [null, null] }] }),
)

export type SpotPricesDatapoints = v.InferOutput<typeof SpotPricesDatapointsSchema>

export const SpotPricesHistoryReportSchema = v.pipe(
  v.partial(v.object({ prices_history: SpotPricesDatapointsSchema })),
  v.metadata({ examples: [{ prices_history: { datapoints: [null, null] } }] }),
)

export type SpotPricesHistoryReport = v.InferOutput<typeof SpotPricesHistoryReportSchema>

export const SupportRequestInputPrioritySchema = v.picklist(['urgent', 'high', 'medium', 'low'])

export type SupportRequestInputPriority = v.InferOutput<typeof SupportRequestInputPrioritySchema>

export const SupportRequestInputSchema = v.pipe(
  v.object({
    device_id: v.optional(v.string()),
    message: v.string(),
    priority: v.optional(SupportRequestInputPrioritySchema),
    project_id: v.optional(v.string()),
    subject: v.string(),
  }),
  v.metadata({
    examples: [
      {
        device_id: 'device_id',
        project_id: 'project_id',
        subject: 'subject',
        message: 'message',
        priority: null,
      },
    ],
  }),
)

export type SupportRequestInput = v.InferOutput<typeof SupportRequestInputSchema>

export const TransferRequestSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      href: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      project: HrefSchema,
      target_organization: HrefSchema,
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type TransferRequest = v.InferOutput<typeof TransferRequestSchema>

export const TransferRequestInputSchema = v.pipe(
  v.partial(
    v.object({
      target_organization_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.metadata({ examples: [{ target_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }] }),
)

export type TransferRequestInput = v.InferOutput<typeof TransferRequestInputSchema>

export const TransferRequestListSchema = v.pipe(
  v.partial(v.object({ transfers: v.array(TransferRequestSchema) })),
  v.metadata({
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
  }),
)

export type TransferRequestList = v.InferOutput<typeof TransferRequestListSchema>

export const UpdateEmailInputSchema = v.pipe(
  v.partial(v.object({ default: v.boolean() })),
  v.metadata({ examples: [{ default: true }] }),
)

export type UpdateEmailInput = v.InferOutput<typeof UpdateEmailInputSchema>

export const UserCreateInputSchema = v.pipe(
  v.object({
    avatar: v.optional(v.file()),
    company_name: v.optional(v.string()),
    company_url: v.optional(v.string()),
    customdata: v.optional(v.object({})),
    emails: v.array(EmailInputSchema),
    first_name: v.string(),
    last_name: v.string(),
    level: v.optional(v.string()),
    password: v.optional(v.string()),
    phone_number: v.optional(v.string()),
    social_accounts: v.optional(v.object({})),
    timezone: v.optional(v.string()),
    title: v.optional(v.string()),
    two_factor_auth: v.optional(v.string()),
    verified_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    invitation_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    nonce: v.optional(v.string()),
  }),
  v.metadata({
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
  }),
)

export type UserCreateInput = v.InferOutput<typeof UserCreateInputSchema>

export const UserdataSchema = v.pipe(
  v.partial(v.object({ userdata: v.string() })),
  v.metadata({ examples: [{ userdata: 'userdata' }] }),
)

export type Userdata = v.InferOutput<typeof UserdataSchema>

export const UserListSchema = v.pipe(
  v.partial(v.object({ meta: MetaSchema, users: v.array(UserSchema) })),
  v.metadata({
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
  }),
)

export type UserList = v.InferOutput<typeof UserListSchema>

export const UserUpdateInputSchema = v.pipe(
  v.partial(
    v.object({
      customdata: v.object({}),
      first_name: v.string(),
      last_name: v.string(),
      password: v.string(),
      phone_number: v.string(),
      timezone: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type UserUpdateInput = v.InferOutput<typeof UserUpdateInputSchema>

export const VerifyEmailSchema = v.pipe(
  v.object({
    user_token: v.pipe(
      v.string(),
      v.description('User verification token'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.metadata({ examples: [{ user_token: 'user_token' }] }),
)

export type VerifyEmail = v.InferOutput<typeof VerifyEmailSchema>

export const VlanVirtualCircuitCreateInputSchema = v.object({
  description: v.optional(v.string()),
  name: v.optional(v.string()),
  nni_vlan: v.optional(v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4094))),
  project_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  speed: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "speed can be passed as integer number representing bps speed or string (e.g. '52m' or '100g' or '4 gbps')",
      ),
    ),
  ),
  tags: v.optional(v.array(v.string())),
  vnid: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A Virtual Network record UUID or the VNID of a Metro Virtual Network in your project (sent as integer).',
      ),
    ),
  ),
})

export type VlanVirtualCircuitCreateInput = v.InferOutput<
  typeof VlanVirtualCircuitCreateInputSchema
>

export const VrfVirtualCircuitCreateInputSchema = v.object({
  customer_ip: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
      ),
      v.metadata({ examples: ['12.0.0.2'] }),
    ),
  ),
  description: v.optional(v.string()),
  md5: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{10,20}$/))),
      v.description(
        'The plaintext BGP peering password shared by neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
      ),
    ),
  ),
  metal_ip: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
      ),
      v.metadata({ examples: ['12.0.0.1'] }),
    ),
  ),
  name: v.optional(v.string()),
  nni_vlan: v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4094)),
  peer_asn: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The peer ASN that will be used with the VRF on the Virtual Circuit.'),
  ),
  project_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  speed: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "speed can be passed as integer number representing bps speed or string (e.g. '52m' or '100g' or '4 gbps')",
      ),
    ),
  ),
  subnet: v.pipe(
    v.string(),
    v.description(
      'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP. The subnet specified must be contained within an already-defined IP Range for the VRF.',
    ),
    v.metadata({ examples: ['12.0.0.0/30'] }),
  ),
  tags: v.optional(v.array(v.string())),
  vrf: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The UUID of the VRF that will be associated with the Virtual Circuit.'),
  ),
})

export type VrfVirtualCircuitCreateInput = v.InferOutput<typeof VrfVirtualCircuitCreateInputSchema>

export const VirtualCircuitCreateInputSchema = v.union([
  VlanVirtualCircuitCreateInputSchema,
  VrfVirtualCircuitCreateInputSchema,
])

export type VirtualCircuitCreateInput = v.InferOutput<typeof VirtualCircuitCreateInputSchema>

export const VirtualCircuitListSchema = v.pipe(
  v.partial(v.object({ virtual_circuits: v.array(VirtualCircuitSchema) })),
  v.metadata({ examples: [{ virtual_circuits: [null, null] }] }),
)

export type VirtualCircuitList = v.InferOutput<typeof VirtualCircuitListSchema>

export const VlanVirtualCircuitUpdateInputSchema = v.partial(
  v.object({
    description: v.string(),
    name: v.string(),
    speed: v.pipe(
      v.string(),
      v.description('Speed can be changed only if it is an interconnection on a Dedicated Port'),
    ),
    tags: v.array(v.string()),
    vnid: v.pipe(
      v.string(),
      v.description(
        'A Virtual Network record UUID or the VNID of a Metro Virtual Network in your project.',
      ),
    ),
  }),
)

export type VlanVirtualCircuitUpdateInput = v.InferOutput<
  typeof VlanVirtualCircuitUpdateInputSchema
>

export const VrfVirtualCircuitUpdateInputSchema = v.partial(
  v.object({
    customer_ip: v.pipe(
      v.string(),
      v.description(
        'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
      ),
      v.metadata({ examples: ['12.0.0.2'] }),
    ),
    description: v.string(),
    md5: v.pipe(
      v.pipe(v.string(), v.regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{10,20}$/)),
      v.description(
        'The plaintext BGP peering password shared by neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
      ),
    ),
    metal_ip: v.pipe(
      v.string(),
      v.description(
        'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
      ),
      v.metadata({ examples: ['12.0.0.1'] }),
    ),
    name: v.string(),
    peer_asn: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The peer ASN that will be used with the VRF on the Virtual Circuit.'),
    ),
    speed: v.pipe(
      v.string(),
      v.description('Speed can be changed only if it is an interconnection on a Dedicated Port'),
    ),
    subnet: v.pipe(
      v.string(),
      v.description(
        'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP.',
      ),
      v.metadata({ examples: ['12.0.0.0/30'] }),
    ),
    tags: v.array(v.string()),
  }),
)

export type VrfVirtualCircuitUpdateInput = v.InferOutput<typeof VrfVirtualCircuitUpdateInputSchema>

export const VirtualCircuitUpdateInputSchema = v.union([
  VlanVirtualCircuitUpdateInputSchema,
  VrfVirtualCircuitUpdateInputSchema,
])

export type VirtualCircuitUpdateInput = v.InferOutput<typeof VirtualCircuitUpdateInputSchema>

export const VirtualNetworkCreateInputSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      facility: v.pipe(
        v.string(),
        v.description(
          'The UUID (or facility code) for the Facility in which to create this Virtual network.',
        ),
        v.metadata({ deprecated: true }),
      ),
      metro: v.pipe(
        v.string(),
        v.description(
          'The UUID (or metro code) for the Metro in which to create this Virtual Network.',
        ),
      ),
      vxlan: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'VLAN ID between 2-3999. Must be unique for the project within the Metro in which this Virtual Network is being created. If no value is specified, the next-available VLAN ID in the range 1000-1999 will be automatically selected.',
        ),
        v.metadata({ examples: [1099] }),
      ),
      tags: v.array(v.string()),
    }),
  ),
  v.metadata({
    examples: [
      {
        vxlan: 1099,
        metro: 'metro',
        description: 'description',
        facility: 'facility',
        tags: ['tags', 'tags'],
      },
    ],
  }),
)

export type VirtualNetworkCreateInput = v.InferOutput<typeof VirtualNetworkCreateInputSchema>

export const VirtualNetworkListSchema = v.pipe(
  v.partial(v.object({ virtual_networks: v.array(VirtualNetworkSchema) })),
  v.metadata({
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
  }),
)

export type VirtualNetworkList = v.InferOutput<typeof VirtualNetworkListSchema>

export const VlanFabricVcCreateInputServiceTokenTypeSchema = v.pipe(
  v.picklist(['a_side', 'z_side']),
  v.description(
    "Either 'a_side' or 'z_side'. Setting this field to 'a_side' will create an interconnection with Fabric VCs (Metal Billed). Setting this field to 'z_side' will create an interconnection with Fabric VCs (Fabric Billed). This is required when the 'type' is 'shared', but this is not applicable when the 'type' is 'dedicated'. This parameter is included in the specification as a developer preview and is generally unavailable. Please contact our Support team for more details.",
  ),
  v.metadata({ examples: ['a_side'] }),
)

export type VlanFabricVcCreateInputServiceTokenType = v.InferOutput<
  typeof VlanFabricVcCreateInputServiceTokenTypeSchema
>

export const VlanFabricVcCreateInputTypeSchema = v.pipe(
  v.literal('shared'),
  v.description("When requesting for a Fabric VC, the value of this field should be 'shared'."),
)

export type VlanFabricVcCreateInputType = v.InferOutput<typeof VlanFabricVcCreateInputTypeSchema>

export const VlanFabricVcCreateInputSchema = v.object({
  contact_email: v.optional(
    v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        'The preferred email used for communication and notifications about the Equinix Fabric interconnection. Required when using a Project API key. Optional and defaults to the primary user email address when using a User API key.',
      ),
    ),
  ),
  description: v.optional(v.string()),
  metro: v.pipe(
    v.string(),
    v.description(
      'A Metro ID or code. When creating Fabric VCs (Metal Billed), this is where interconnection will be originating from, as we pre-authorize the use of one of our shared ports as the origin of the interconnection using A-Side service tokens. We only allow local connections for Fabric VCs (Metal Billed), so the destination location must be the same as the origin. For Fabric VCs (Fabric Billed), or shared connections, this will be the destination of the interconnection. We allow remote connections for Fabric VCs (Fabric Billed), so the origin of the interconnection can be a different metro set here.',
    ),
  ),
  name: v.string(),
  project: v.optional(v.string()),
  redundancy: v.pipe(v.string(), v.description("Either 'primary' or 'redundant'.")),
  service_token_type: VlanFabricVcCreateInputServiceTokenTypeSchema,
  speed: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "A interconnection speed, in bps, mbps, or gbps. For Fabric VCs, this represents the maximum speed of the interconnection. For Fabric VCs (Metal Billed), this can only be one of the following: \n''50mbps'', ''200mbps'', ''500mbps'', ''1gbps'', ''2gbps'', ''5gbps'' or ''10gbps'', and is required for creation. For Fabric VCs (Fabric Billed), this field will always default to ''10gbps'' even if it is not provided.\nFor example, ''500000000'', ''50m'', or' ''500mbps'' will all work as valid inputs.",
      ),
      v.metadata({ examples: [10000000000] }),
    ),
  ),
  tags: v.optional(v.array(v.string())),
  type: VlanFabricVcCreateInputTypeSchema,
  vlans: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description(
        'A list of one or two metro-based VLANs that will be set on the virtual circuits of primary and/or secondary (if redundant) interconnections respectively when creating Fabric VCs. VLANs can also be set after the interconnection is created, but are required to fully activate the virtual circuits.',
      ),
      v.metadata({ examples: [[1000, 1001]] }),
    ),
  ),
})

export type VlanFabricVcCreateInput = v.InferOutput<typeof VlanFabricVcCreateInputSchema>

export const VrfCreateInputSchema = v.pipe(
  v.object({
    bgp_dynamic_neighbors_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Toggle to enable the dynamic bgp neighbors feature on the VRF'),
      ),
    ),
    bgp_dynamic_neighbors_export_route_map: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Toggle to export the VRF route-map to the dynamic bgp neighbors'),
      ),
    ),
    bgp_dynamic_neighbors_bfd_enabled: v.optional(
      v.pipe(v.boolean(), v.description('Toggle BFD on dynamic bgp neighbors sessions')),
    ),
    description: v.optional(v.string()),
    ip_ranges: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits.',
        ),
      ),
    ),
    local_asn: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    metro: v.pipe(
      v.string(),
      v.description('The UUID (or metro code) for the Metro in which to create this VRF.'),
    ),
    name: v.string(),
    tags: v.optional(v.array(v.string())),
  }),
  v.metadata({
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
  }),
)

export type VrfCreateInput = v.InferOutput<typeof VrfCreateInputSchema>

export const VrfFabricVcCreateInputSchema = v.object({
  contact_email: v.optional(
    v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        'The preferred email used for communication and notifications about the Equinix Fabric interconnection. Required when using a Project API key. Optional and defaults to the primary user email address when using a User API key.',
      ),
    ),
  ),
  description: v.optional(v.string()),
  metro: v.pipe(
    v.string(),
    v.description(
      'A Metro ID or code. When creating Fabric VCs (Metal Billed), this is where interconnection will be originating from, as we pre-authorize the use of one of our shared ports as the origin of the interconnection using A-Side service tokens. We only allow local connections for Fabric VCs (Metal Billed), so the destination location must be the same as the origin. For Fabric VCs (Fabric Billed), or shared connections, this will be the destination of the interconnection. We allow remote connections for Fabric VCs (Fabric Billed), so the origin of the interconnection can be a different metro set here.',
    ),
  ),
  name: v.string(),
  project: v.optional(v.string()),
  redundancy: v.pipe(v.string(), v.description("Either 'primary' or 'redundant'.")),
  service_token_type: VlanFabricVcCreateInputServiceTokenTypeSchema,
  speed: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "A interconnection speed, in bps, mbps, or gbps. For Fabric VCs, this represents the maximum speed of the interconnection. For Fabric VCs (Metal Billed), this can only be one of the following: \n''50mbps'', ''200mbps'', ''500mbps'', ''1gbps'', ''2gbps'', ''5gbps'' or ''10gbps'', and is required for creation. For Fabric VCs (Fabric Billed), this field will always default to ''10gbps'' even if it is not provided.\nFor example, ''500000000'', ''50m'', or' ''500mbps'' will all work as valid inputs.",
      ),
      v.metadata({ examples: [10000000000] }),
    ),
  ),
  tags: v.optional(v.array(v.string())),
  type: VlanFabricVcCreateInputTypeSchema,
  vrfs: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'This field holds a list of VRF UUIDs that will be set automatically on the virtual circuits of Fabric VCs on creation, and can hold up to two UUIDs. Two UUIDs are required when requesting redundant Fabric VCs. The first UUID will be set on the primary virtual circuit, while the second UUID will be set on the secondary. The two UUIDs can be the same if both the primary and secondary virtual circuits will be in the same VRF. This parameter is included in the specification as a developer preview and is generally unavailable. Please contact our Support team for more details.',
    ),
  ),
})

export type VrfFabricVcCreateInput = v.InferOutput<typeof VrfFabricVcCreateInputSchema>

export const VrfIpRangeCreateInputSchema = v.pipe(
  v.array(v.string()),
  v.description(
    'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits.',
  ),
)

export type VrfIpRangeCreateInput = v.InferOutput<typeof VrfIpRangeCreateInputSchema>

export const VrfIpRangeListSchema = v.pipe(
  v.array(v.string()),
  v.description('A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"].'),
)

export type VrfIpRangeList = v.InferOutput<typeof VrfIpRangeListSchema>

export const VrfIpRangeUpdateInputSchema = v.pipe(
  v.array(v.string()),
  v.description(
    'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits. Adding a new CIDR address to the list will result in the creation of a new IP Range for this VRF. Removal of an existing CIDR address from the list will result in the deletion of an existing IP Range for this VRF. Deleting an IP Range will result in the deletion of any VRF IP Reservations contained within the IP Range, as well as the VRF IP Reservation\\\'s associated Metal Gateways or Virtual Circuits. If you do not wish to add or remove IP Ranges, either include the full existing list of IP Ranges in the update request, or do not specify the `ip_ranges` field in the update request. Specifying a value of `[]` will remove all existing IP Ranges from the VRF.',
  ),
)

export type VrfIpRangeUpdateInput = v.InferOutput<typeof VrfIpRangeUpdateInputSchema>

export const VrfIpReservationCreateInputSchema = v.object({
  cidr: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description("The size of the VRF IP Reservation's subnet"),
    v.metadata({ examples: [16] }),
  ),
  customdata: v.optional(v.object({})),
  details: v.optional(v.string()),
  network: v.pipe(
    v.string(),
    v.description("The starting address for this VRF IP Reservation's subnet"),
    v.metadata({ examples: ['10.1.2.0'] }),
  ),
  tags: v.optional(v.array(v.string())),
  type: v.pipe(
    v.string(),
    v.description("Must be set to 'vrf'"),
    v.metadata({ examples: ['vrf'] }),
  ),
  vrf_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "The ID of the VRF in which this VRF IP Reservation is created. The VRF must have an existing IP Range that contains the requested subnet. This field may be aliased as just 'vrf'.",
    ),
  ),
})

export type VrfIpReservationCreateInput = v.InferOutput<typeof VrfIpReservationCreateInputSchema>

export const VrfIpReservationListSchema = v.pipe(
  v.partial(v.object({ ip_addresses: v.array(VrfIpReservationSchema) })),
  v.metadata({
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
  }),
)

export type VrfIpReservationList = v.InferOutput<typeof VrfIpReservationListSchema>

export const VrfListSchema = v.pipe(
  v.partial(v.object({ vrfs: v.array(VrfSchema) })),
  v.metadata({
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
  }),
)

export type VrfList = v.InferOutput<typeof VrfListSchema>

export const VrfMetalGatewayCreateInputSchema = v.object({
  ip_reservation_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'The UUID an a VRF IP Reservation that belongs to the same project as the one in which the Metal Gateway is to be created. Additionally, the VRF IP Reservation and the Virtual Network must reside in the same Metro.',
    ),
  ),
  virtual_network_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'THe UUID of a Metro Virtual Network that belongs to the same project as the one in which the Metal Gateway is to be created. Additionally, the Virtual Network and the VRF IP Reservation must reside in the same metro.',
    ),
  ),
})

export type VrfMetalGatewayCreateInput = v.InferOutput<typeof VrfMetalGatewayCreateInputSchema>

export const VrfRouteStatusSchema = v.pipe(
  v.picklist(['pending', 'active', 'deleting', 'error']),
  v.description(
    'The status of the route. Potential values are "pending", "active", "deleting", and "error", representing various lifecycle states of the route and whether or not it has been successfully configured on the network',
  ),
  v.metadata({ examples: ['active'], readOnly: true }),
)

export type VrfRouteStatus = v.InferOutput<typeof VrfRouteStatusSchema>

export const VrfRouteTypeSchema = v.pipe(
  v.literal('static'),
  v.description(
    "VRF route type, like 'bgp', 'connected', and 'static'. Currently, only static routes are supported",
  ),
  v.metadata({ examples: ['static'], readOnly: true }),
)

export type VrfRouteType = v.InferOutput<typeof VrfRouteTypeSchema>

export const VrfRouteSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique identifier for the newly-created resource'),
        v.metadata({ examples: ['e1ff9c2b-051a-4688-965f-153e274f77e0'], readOnly: true }),
      ),
      status: VrfRouteStatusSchema,
      prefix: v.pipe(
        v.string(),
        v.description('The IPv4 prefix for the route, in CIDR-style notation'),
        v.metadata({ examples: ['0.0.0.0/0'] }),
      ),
      next_hop: v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('The next-hop IPv4 address for the route'),
        v.metadata({ examples: ['192.168.1.254'] }),
      ),
      type: VrfRouteTypeSchema,
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      metal_gateway: VrfMetalGatewaySchema,
      virtual_network: VirtualNetworkSchema,
      vrf: VrfSchema,
      href: v.pipe(
        v.string(),
        v.metadata({ examples: ['/routes/e1ff9c2b-051a-4688-965f-153e274f77e0'], readOnly: true }),
      ),
      tags: v.array(v.string()),
    }),
  ),
  v.metadata({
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
  }),
)

export type VrfRoute = v.InferOutput<typeof VrfRouteSchema>

export const VrfRouteCreateInputSchema = v.pipe(
  v.object({
    prefix: v.pipe(
      v.string(),
      v.description(
        'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
      ),
      v.metadata({ examples: ['0.0.0.0/0'] }),
    ),
    next_hop: v.pipe(
      v.pipe(v.string(), v.ipv4()),
      v.description('The IPv4 address within the VRF of the host that will handle this route'),
      v.metadata({ examples: ['192.168.1.254'] }),
    ),
    tags: v.optional(v.array(v.string())),
  }),
  v.metadata({
    examples: [{ prefix: '0.0.0.0/0', next_hop: '192.168.1.254', tags: ['tags', 'tags'] }],
  }),
)

export type VrfRouteCreateInput = v.InferOutput<typeof VrfRouteCreateInputSchema>

export const VrfRouteUpdateInputSchema = v.pipe(
  v.partial(
    v.object({
      prefix: v.pipe(
        v.string(),
        v.description(
          'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
        ),
        v.metadata({ examples: ['0.0.0.0/0'] }),
      ),
      next_hop: v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('The IPv4 address within the VRF of the host that will handle this route'),
        v.metadata({ examples: ['192.168.1.254'] }),
      ),
      tags: v.array(v.string()),
    }),
  ),
  v.metadata({
    examples: [{ prefix: '0.0.0.0/0', next_hop: '192.168.1.254', tags: ['tags', 'tags'] }],
  }),
)

export type VrfRouteUpdateInput = v.InferOutput<typeof VrfRouteUpdateInputSchema>

export const VrfRouteListSchema = v.pipe(
  v.partial(v.object({ routes: v.array(VrfRouteSchema), meta: MetaSchema })),
  v.metadata({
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
  }),
)

export type VrfRouteList = v.InferOutput<typeof VrfRouteListSchema>

export const VrfUpdateInputSchema = v.pipe(
  v.partial(
    v.object({
      bgp_dynamic_neighbors_enabled: v.pipe(
        v.boolean(),
        v.description('Toggle to enable the dynamic bgp neighbors feature on the VRF'),
      ),
      bgp_dynamic_neighbors_export_route_map: v.pipe(
        v.boolean(),
        v.description('Toggle to export the VRF route-map to the dynamic bgp neighbors'),
      ),
      bgp_dynamic_neighbors_bfd_enabled: v.pipe(
        v.boolean(),
        v.description('Toggle BFD on dynamic bgp neighbors sessions'),
      ),
      description: v.string(),
      ip_ranges: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits. Adding a new CIDR address to the list will result in the creation of a new IP Range for this VRF. Removal of an existing CIDR address from the list will result in the deletion of an existing IP Range for this VRF. Deleting an IP Range will result in the deletion of any VRF IP Reservations contained within the IP Range, as well as the VRF IP Reservation\\\'s associated Metal Gateways or Virtual Circuits. If you do not wish to add or remove IP Ranges, either include the full existing list of IP Ranges in the update request, or do not specify the `ip_ranges` field in the update request. Specifying a value of `[]` will remove all existing IP Ranges from the VRF.',
        ),
      ),
      local_asn: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The new `local_asn` value for the VRF. This field cannot be updated when there are active Interconnection Virtual Circuits associated to the VRF, or if any of the VLANs of the VRF's metal gateway has been assigned on an instance.",
        ),
      ),
      name: v.string(),
      tags: v.array(v.string()),
    }),
  ),
  v.metadata({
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
  }),
)

export type VrfUpdateInput = v.InferOutput<typeof VrfUpdateInputSchema>

export const DeviceActionInputTypeSchema = v.pipe(
  v.picklist(['power_on', 'power_off', 'reboot', 'rescue', 'reinstall']),
  v.description('Action to perform. See Device.actions for possible actions.'),
)

export type DeviceActionInputType = v.InferOutput<typeof DeviceActionInputTypeSchema>

export const DeviceActionInputSchema = v.pipe(
  v.object({
    type: DeviceActionInputTypeSchema,
    force_delete: v.optional(
      v.pipe(
        v.boolean(),
        v.description('May be required to perform actions under certain conditions'),
      ),
    ),
    deprovision_fast: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When type is `reinstall`, enabling fast deprovisioning will bypass full disk wiping.',
        ),
      ),
    ),
    preserve_data: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When type is `reinstall`, preserve the existing data on all disks except the operating-system disk.',
        ),
      ),
    ),
    operating_system: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'When type is `reinstall`, use this `operating_system` (defaults to the current `operating system`)',
        ),
        v.metadata({ examples: ['ubuntu_22_04'] }),
      ),
    ),
    ipxe_script_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'When type is `reinstall`, use this `ipxe_script_url` (`operating_system` must be `custom_ipxe`, defaults to the current `ipxe_script_url`)',
        ),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type DeviceActionInput = v.InferOutput<typeof DeviceActionInputSchema>

export const IPAssignmentUpdateInputSchema = v.pipe(
  v.partial(v.object({ details: v.string(), customdata: v.object({}), tags: v.array(v.string()) })),
  v.metadata({ examples: [{ details: 'details', customdata: '{}', tags: ['tags', 'tags'] }] }),
)

export type IPAssignmentUpdateInput = v.InferOutput<typeof IPAssignmentUpdateInputSchema>

export const FindTrafficDirectionParameterSchema = v.picklist(['inbound', 'outbound'])

export type FindTrafficDirectionParameter = v.InferOutput<
  typeof FindTrafficDirectionParameterSchema
>

export const FindTrafficIntervalParameterSchema = v.picklist([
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

export type FindTrafficIntervalParameter = v.InferOutput<typeof FindTrafficIntervalParameterSchema>

export const FindTrafficBucketParameterSchema = v.picklist(['internal', 'external'])

export type FindTrafficBucketParameter = v.InferOutput<typeof FindTrafficBucketParameterSchema>

export const FindTrafficTimeframeParameterSchema = v.object({
  ended_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  started_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type FindTrafficTimeframeParameter = v.InferOutput<
  typeof FindTrafficTimeframeParameterSchema
>

export const FindFacilitiesIncludeParameterInnerSchema = v.picklist(['address', 'labels'])

export type FindFacilitiesIncludeParameterInner = v.InferOutput<
  typeof FindFacilitiesIncludeParameterInnerSchema
>

export const ActivateHardwareReservationRequestSchema = v.partial(
  v.object({ description: v.string() }),
)

export type ActivateHardwareReservationRequest = v.InferOutput<
  typeof ActivateHardwareReservationRequestSchema
>

export const MoveHardwareReservationRequestSchema = v.partial(
  v.object({
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type MoveHardwareReservationRequest = v.InferOutput<
  typeof MoveHardwareReservationRequestSchema
>

export const FindIPAddressById200ResponseSchema = v.union([
  IPAssignmentSchema,
  IPReservationSchema,
  VrfIpReservationSchema,
])

export type FindIPAddressById200Response = v.InferOutput<typeof FindIPAddressById200ResponseSchema>

export const FindIPAvailabilitiesCidrParameterSchema = v.picklist([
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

export type FindIPAvailabilitiesCidrParameter = v.InferOutput<
  typeof FindIPAvailabilitiesCidrParameterSchema
>

export const FindMetalGatewayById200ResponseSchema = v.union([
  MetalGatewaySchema,
  VrfMetalGatewaySchema,
])

export type FindMetalGatewayById200Response = v.InferOutput<
  typeof FindMetalGatewayById200ResponseSchema
>

export const FindOrganizationsPersonalParameterSchema = v.picklist(['include', 'exclude', 'only'])

export type FindOrganizationsPersonalParameter = v.InferOutput<
  typeof FindOrganizationsPersonalParameterSchema
>

export const FindOrganizationDevicesCategoriesParameterInnerSchema = v.pipe(
  v.picklist(['compute', 'storage', 'vmce', 'legacy_gen', 'current_gen']),
  v.metadata({ examples: ['compute'] }),
)

export type FindOrganizationDevicesCategoriesParameterInner = v.InferOutput<
  typeof FindOrganizationDevicesCategoriesParameterInnerSchema
>

export const CreateOrganizationInterconnectionRequestSchema = v.union([
  DedicatedPortCreateInputSchema,
  VlanFabricVcCreateInputSchema,
  VrfFabricVcCreateInputSchema,
])

export type CreateOrganizationInterconnectionRequest = v.InferOutput<
  typeof CreateOrganizationInterconnectionRequestSchema
>

export const FindPlansTypeParameterSchema = v.pipe(
  v.picklist(['standard', 'workload_optimized', 'custom']),
  v.metadata({ examples: ['standard'] }),
)

export type FindPlansTypeParameter = v.InferOutput<typeof FindPlansTypeParameterSchema>

export const CreateDeviceRequestSchema = v.union([
  DeviceCreateInMetroInputSchema,
  DeviceCreateInFacilityInputSchema,
])

export type CreateDeviceRequest = v.InferOutput<typeof CreateDeviceRequestSchema>

export const FindProjectHardwareReservationsStateParameterSchema = v.picklist([
  'active',
  'spare',
  'need_of_service',
])

export type FindProjectHardwareReservationsStateParameter = v.InferOutput<
  typeof FindProjectHardwareReservationsStateParameterSchema
>

export const FindProjectHardwareReservationsProvisionableParameterSchema = v.literal('only')

export type FindProjectHardwareReservationsProvisionableParameter = v.InferOutput<
  typeof FindProjectHardwareReservationsProvisionableParameterSchema
>

export const FindIPReservationsTypesParameterInnerSchema = v.picklist([
  'global_ipv4',
  'private_ipv4',
  'public_ipv4',
  'public_ipv6',
  'vrf',
])

export type FindIPReservationsTypesParameterInner = v.InferOutput<
  typeof FindIPReservationsTypesParameterInnerSchema
>

export const RequestIPReservationRequestSchema = v.union([
  IPReservationRequestInputSchema,
  VrfIpReservationCreateInputSchema,
])

export type RequestIPReservationRequest = v.InferOutput<typeof RequestIPReservationRequestSchema>

export const RequestIPReservation201ResponseSchema = v.union([
  IPReservationSchema,
  VrfIpReservationSchema,
])

export type RequestIPReservation201Response = v.InferOutput<
  typeof RequestIPReservation201ResponseSchema
>

export const CreateMetalGatewayRequestSchema = v.union([
  MetalGatewayCreateInputSchema,
  VrfMetalGatewayCreateInputSchema,
])

export type CreateMetalGatewayRequest = v.InferOutput<typeof CreateMetalGatewayRequestSchema>

export const DeviceSearchParamsSchema = v.string()
export const ProjectNameParamsSchema = v.string()
export const PageParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(100000),
    ),
    '1',
  ),
  v.metadata({ default: 1 }),
)
export const PerPageParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(1000),
    ),
    '10',
  ),
  v.metadata({ default: 10 }),
)
export const IncludeParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const ExcludeParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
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
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getBatchesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: BatchSchema,
})

export const deleteBatchesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    remove_associated_instances: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getBgpSessionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: BgpSessionSchema,
})

export const putBgpSessionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.boolean(),
})

export const deleteBgpSessionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getBgpDynamicNeighborsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: BgpDynamicNeighborSchema,
})

export const deleteBgpDynamicNeighborsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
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
  param: v.object({
    connection_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: InterconnectionSchema,
})

export const putConnectionsConnectionIdHandler = defineHandler({
  param: v.object({
    connection_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: InterconnectionUpdateInputSchema,
  response: InterconnectionSchema,
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: v.object({
    connection_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: InterconnectionSchema,
})

export const getConnectionsConnectionIdEventsHandler = defineHandler({
  param: v.object({
    connection_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: EventListSchema,
})

export const getConnectionsConnectionIdPortsHandler = defineHandler({
  param: v.object({
    connection_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: InterconnectionPortListSchema,
})

export const getConnectionsConnectionIdVirtualCircuitsHandler = defineHandler({
  param: v.object({
    connection_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: VirtualCircuitListSchema,
})

export const getConnectionsConnectionIdPortsIdHandler = defineHandler({
  param: v.object({
    connection_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: InterconnectionPortSchema,
})

export const getConnectionsConnectionIdPortsIdEventsHandler = defineHandler({
  param: v.object({
    connection_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: EventSchema,
})

export const getConnectionsConnectionIdPortsPortIdVirtualCircuitsHandler = defineHandler({
  param: v.object({
    connection_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    port_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: VirtualCircuitListSchema,
})

export const postConnectionsConnectionIdPortsPortIdVirtualCircuitsHandler = defineHandler({
  param: v.object({
    connection_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    port_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: VirtualCircuitCreateInputSchema,
  response: VirtualCircuitSchema,
})

export const getDevicesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: DeviceSchema,
})

export const putDevicesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: DeviceUpdateInputSchema,
  response: DeviceSchema,
})

export const deleteDevicesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      force_delete: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const postDevicesIdActionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: DeviceActionInputSchema,
})

export const getDevicesIdBandwidthHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({ from: v.string(), until: v.string() }),
})

export const getDevicesIdBgpNeighborsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: BgpSessionNeighborsSchema,
})

export const getDevicesIdBgpSessionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: BgpSessionListSchema,
})

export const postDevicesIdBgpSessionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: BGPSessionInputSchema,
  response: BgpSessionSchema,
})

export const getDevicesIdCustomdataHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getDevicesIdDiagnosticsScreenshotHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getDevicesIdDiagnosticsHealthRollupHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DeviceHealthRollupSchema,
})

export const getDevicesIdEventsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: EventListSchema,
})

export const getDevicesIdFirmwareSetsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: FirmwareSetResponseSchema,
})

export const getDevicesIdIpsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: IPAssignmentListSchema,
})

export const postDevicesIdIpsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: IPAssignmentInputSchema,
  response: IPAssignmentSchema,
})

export const getDevicesIdMetadataHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: MetadataSchema,
})

export const getDevicesIdSshKeysHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      'Search string': v.string(),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: SSHKeyListSchema,
})

export const getDevicesIdTrafficHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    direction: FindTrafficDirectionParameterSchema,
    interval: v.optional(FindTrafficIntervalParameterSchema),
    bucket: v.optional(FindTrafficBucketParameterSchema),
    timeframe: v.optional(FindTrafficTimeframeParameterSchema),
  }),
})

export const getDevicesIdUsagesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ 'created[after]': v.string(), 'created[before]': v.string() })),
  response: DeviceUsageListSchema,
})

export const getDevicesIdUserdataHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: UserdataSchema,
})

export const getDevicesInstanceIdIpsIdCustomdataHandler = defineHandler({
  param: v.object({
    instance_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postEmailsHandler = defineHandler({
  json: CreateEmailInputSchema,
  response: EmailSchema,
})

export const getEmailsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: EmailSchema,
})

export const putEmailsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpdateEmailInputSchema,
  response: EmailSchema,
})

export const deleteEmailsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getEventsHandler = defineHandler({
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: EventListSchema,
})

export const getEventsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: EventSchema,
})

export const getFacilitiesHandler = defineHandler({
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(FindFacilitiesIncludeParameterInnerSchema),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(FindFacilitiesIncludeParameterInnerSchema),
      ),
      ['address'],
    ),
  }),
  response: FacilityListSchema,
})

export const getHardwareReservationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: HardwareReservationSchema,
})

export const postHardwareReservationsIdActivateHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: ActivateHardwareReservationRequestSchema,
  response: HardwareReservationSchema,
})

export const postHardwareReservationsIdMoveHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: MoveHardwareReservationRequestSchema,
  response: HardwareReservationSchema,
})

export const getIncidentsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
})

export const getInvitationsHandler = defineHandler({
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: InvitationListSchema,
})

export const getInvitationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: InvitationSchema,
})

export const putInvitationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: MembershipSchema,
})

export const deleteInvitationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getInvoicesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: InvoiceSchema,
})

export const getIpsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: FindIPAddressById200ResponseSchema,
})

export const deleteIpsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchIpsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: IPAssignmentUpdateInputSchema,
  response: FindIPAddressById200ResponseSchema,
})

export const getIpsIdAvailableHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({ cidr: FindIPAvailabilitiesCidrParameterSchema }),
  response: IPAvailabilitiesListSchema,
})

export const getIpsIdCustomdataHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getLicensesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: LicenseSchema,
})

export const putLicensesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: LicenseUpdateInputSchema,
  response: LicenseSchema,
})

export const deleteLicensesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getLocationsMetrosHandler = defineHandler({ response: MetroListSchema })

export const getLocationsMetrosIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: MetroSchema,
})

export const getMarketSpotPricesHandler = defineHandler({
  query: v.partial(v.object({ facility: v.string(), plan: v.string() })),
  response: SpotMarketPricesListSchema,
})

export const getMarketSpotPricesHistoryHandler = defineHandler({
  query: v.object({
    facility: v.string(),
    plan: v.string(),
    metro: v.optional(v.string()),
    from: v.string(),
    until: v.string(),
  }),
  response: SpotPricesHistoryReportSchema,
})

export const getMarketSpotPricesMetrosHandler = defineHandler({
  query: v.partial(v.object({ metro: v.string(), plan: v.string() })),
  response: SpotMarketPricesPerMetroListSchema,
})

export const getMembershipsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: MembershipSchema,
})

export const putMembershipsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: MembershipInputSchema,
  response: MembershipSchema,
})

export const deleteMembershipsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getMetalGatewaysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: FindMetalGatewayById200ResponseSchema,
})

export const deleteMetalGatewaysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: FindMetalGatewayById200ResponseSchema,
})

export const getMetalGatewaysIdBgpDynamicNeighborsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: BgpDynamicNeighborListSchema,
})

export const postMetalGatewaysIdBgpDynamicNeighborsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: BgpDynamicNeighborCreateInputSchema,
  response: BgpDynamicNeighborSchema,
})

export const getMetalGatewaysIdIpsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: IPAssignmentListSchema,
})

export const postMetalGatewaysIdIpsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: MetalGatewayElasticIpCreateInputSchema,
  response: IPAssignmentSchema,
})

export const getOperatingSystemVersionsHandler = defineHandler({
  response: OperatingSystemListSchema,
})

export const getOperatingSystemsHandler = defineHandler({ response: OperatingSystemListSchema })

export const getOrganizationsHandler = defineHandler({
  query: v.object({
    personal: v.optional(FindOrganizationsPersonalParameterSchema),
    without_projects: v.optional(FindOrganizationsPersonalParameterSchema),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: OrganizationListSchema,
})

export const postOrganizationsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: OrganizationInputSchema,
  response: OrganizationSchema,
})

export const getOrganizationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: OrganizationSchema,
})

export const putOrganizationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: OrganizationInputSchema,
  response: OrganizationSchema,
})

export const deleteOrganizationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getOrganizationsIdCapacityHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CapacityListSchema,
})

export const getOrganizationsIdCapacityMetrosHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CapacityListSchema,
})

export const getOrganizationsIdCustomdataHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getOrganizationsIdDevicesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    search: v.optional(v.string()),
    categories: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
      ),
    ),
    facility: v.optional(v.string()),
    hostname: v.optional(v.string()),
    reserved: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    tag: v.optional(v.string()),
    type: v.optional(v.string()),
    has_termination_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: DeviceListSchema,
})

export const getOrganizationsIdEventsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: EventListSchema,
})

export const getOrganizationsIdFacilitiesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: FacilityListSchema,
})

export const getOrganizationsIdFirmwareSetsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: FirmwareSetListResponseSchema,
})

export const getOrganizationsIdInvitationsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: InvitationListSchema,
})

export const postOrganizationsIdInvitationsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: InvitationInputSchema,
  response: InvitationSchema,
})

export const getOrganizationsIdInvoicesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.string(),
    }),
  ),
  response: InvoiceListSchema,
})

export const getOrganizationsIdOperatingSystemsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: OperatingSystemListSchema,
})

export const getOrganizationsIdPaymentMethodsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: PaymentMethodListSchema,
})

export const postOrganizationsIdPaymentMethodsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: PaymentMethodCreateInputSchema,
  response: PaymentMethodSchema,
})

export const getOrganizationsIdPlansHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PlanListSchema,
})

export const getOrganizationsIdProjectsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    name: v.optional(v.string()),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: ProjectListSchema,
})

export const postOrganizationsIdProjectsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: ProjectCreateInputSchema,
  response: ProjectSchema,
})

export const getOrganizationsIdTransfersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: TransferRequestListSchema,
})

export const getOrganizationsOrganizationIdConnectionsHandler = defineHandler({
  param: v.object({
    organization_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: InterconnectionListSchema,
})

export const postOrganizationsOrganizationIdConnectionsHandler = defineHandler({
  param: v.object({
    organization_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: CreateOrganizationInterconnectionRequestSchema,
  response: InterconnectionSchema,
})

export const getPaymentMethodsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PaymentMethodSchema,
})

export const putPaymentMethodsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: PaymentMethodUpdateInputSchema,
  response: PaymentMethodSchema,
})

export const deletePaymentMethodsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getPlansHandler = defineHandler({
  query: v.partial(
    v.object({
      categories: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
      ),
      type: FindPlansTypeParameterSchema,
      slug: v.pipe(v.string(), v.metadata({ examples: ['c3.small.x86'] })),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PlanListSchema,
})

export const getPortsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PortSchema,
})

export const postPortsIdAssignHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: PortAssignInputSchema,
  response: PortSchema,
})

export const postPortsIdBondHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      bulk_enable: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PortSchema,
})

export const postPortsIdConvertLayer2Handler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: PortAssignInputSchema,
  response: PortSchema,
})

export const postPortsIdConvertLayer3Handler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: PortConvertLayer3InputSchema,
  response: PortSchema,
})

export const postPortsIdDisbondHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      bulk_disable: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PortSchema,
})

export const postPortsIdNativeVlanHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    vnid: v.string(),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: PortSchema,
})

export const deletePortsIdNativeVlanHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PortSchema,
})

export const postPortsIdUnassignHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: PortAssignInputSchema,
  response: PortSchema,
})

export const getPortsIdVlanAssignmentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ['port', 'virtual_network'],
    ),
  }),
  response: PortVlanAssignmentListSchema,
})

export const getPortsIdVlanAssignmentsAssignmentIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    assignment_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ['port', 'virtual_network'],
    ),
  }),
  response: PortVlanAssignmentSchema,
})

export const getPortsIdVlanAssignmentsBatchesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PortVlanAssignmentBatchListSchema,
})

export const postPortsIdVlanAssignmentsBatchesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: PortVlanAssignmentBatchCreateInputSchema,
  response: PortVlanAssignmentBatchSchema,
})

export const getPortsIdVlanAssignmentsBatchesBatchIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    batch_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PortVlanAssignmentBatchSchema,
})

export const getProjectsHandler = defineHandler({
  query: v.object({
    name: v.optional(v.string()),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: ProjectListSchema,
})

export const postProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: ProjectCreateFromRootInputSchema,
  response: ProjectSchema,
})

export const getProjectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: ProjectSchema,
})

export const putProjectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: ProjectUpdateInputSchema,
  response: ProjectSchema,
})

export const deleteProjectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getProjectsIdApiKeysHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: AuthTokenListSchema,
})

export const postProjectsIdApiKeysHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: AuthTokenInputSchema,
  response: AuthTokenSchema,
})

export const getProjectsIdBatchesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: BatchesListSchema,
})

export const getProjectsIdBgpConfigHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: BgpConfigSchema,
})

export const postProjectsIdBgpConfigsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: BgpConfigRequestInputSchema,
})

export const getProjectsIdBgpSessionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: BgpSessionListSchema,
})

export const getProjectsIdCustomdataHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getProjectsIdDevicesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    search: v.optional(v.string()),
    categories: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
      ),
    ),
    facility: v.optional(v.string()),
    metro: v.optional(v.string()),
    hostname: v.optional(v.string()),
    reserved: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    tag: v.optional(v.string()),
    type: v.optional(v.string()),
    has_termination_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: DeviceListSchema,
})

export const postProjectsIdDevicesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: CreateDeviceRequestSchema,
  response: DeviceSchema,
})

export const postProjectsIdDevicesBatchHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: InstancesBatchCreateInputSchema,
  response: BatchesListSchema,
})

export const getProjectsIdEventsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: EventListSchema,
})

export const getProjectsIdFacilitiesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: FacilityListSchema,
})

export const getProjectsIdFirmwareSetsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: FirmwareSetListResponseSchema,
})

export const getProjectsIdGlobalBgpRangesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: GlobalBgpRangeListSchema,
})

export const getProjectsIdHardwareReservationsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    query: v.optional(v.string()),
    state: v.optional(FindProjectHardwareReservationsStateParameterSchema),
    provisionable: v.optional(FindProjectHardwareReservationsProvisionableParameterSchema),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: HardwareReservationListSchema,
})

export const getProjectsIdIpsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    types: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(FindIPReservationsTypesParameterInnerSchema),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '250',
      ),
      v.metadata({ default: 250 }),
    ),
  }),
  response: IPReservationListSchema,
})

export const postProjectsIdIpsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: RequestIPReservationRequestSchema,
  response: RequestIPReservation201ResponseSchema,
})

export const getProjectsIdLicensesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: LicenseListSchema,
})

export const postProjectsIdLicensesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: LicenseCreateInputSchema,
  response: LicenseSchema,
})

export const getProjectsIdPlansHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PlanListSchema,
})

export const getProjectsIdSpotMarketRequestsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SpotMarketRequestListSchema,
})

export const postProjectsIdSpotMarketRequestsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: SpotMarketRequestCreateInputSchema,
  response: SpotMarketRequestSchema,
})

export const getProjectsIdSshKeysHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      query: v.string(),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: SSHKeyListSchema,
})

export const postProjectsIdSshKeysHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: SSHKeyCreateInputSchema,
  response: SSHKeySchema,
})

export const postProjectsIdTransfersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: TransferRequestInputSchema,
  response: TransferRequestSchema,
})

export const getProjectsIdUsagesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ 'created[after]': v.string(), 'created[before]': v.string() })),
  response: ProjectUsageListSchema,
})

export const getProjectsIdVirtualNetworksHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      facility: v.string(),
      metro: v.string(),
    }),
  ),
  response: VirtualNetworkListSchema,
})

export const postProjectsIdVirtualNetworksHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: VirtualNetworkCreateInputSchema,
  response: VirtualNetworkSchema,
})

export const getProjectsIdVrfsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      metro: v.string(),
    }),
  ),
  response: VrfListSchema,
})

export const postProjectsIdVrfsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: VrfCreateInputSchema,
  response: VrfSchema,
})

export const getProjectsProjectIdConnectionsHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: InterconnectionListSchema,
})

export const postProjectsProjectIdConnectionsHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: CreateOrganizationInterconnectionRequestSchema,
  response: InterconnectionSchema,
})

export const getProjectsProjectIdInvitationsHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: InvitationListSchema,
})

export const postProjectsProjectIdInvitationsHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: InvitationInputSchema,
  response: InvitationSchema,
})

export const getProjectsProjectIdIpsIdCustomdataHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getProjectsProjectIdMembershipsHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    search: v.optional(v.string()),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: MembershipListSchema,
})

export const getProjectsProjectIdMetalGatewaysHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: MetalGatewayListSchema,
})

export const postProjectsProjectIdMetalGatewaysHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  json: CreateMetalGatewayRequestSchema,
  response: FindMetalGatewayById200ResponseSchema,
})

export const getProjectsProjectIdSelfServiceReservationsHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    categories: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
      ),
    ),
  }),
  response: SelfServiceReservationListSchema,
})

export const postProjectsProjectIdSelfServiceReservationsHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateSelfServiceReservationRequestSchema,
  response: SelfServiceReservationResponseSchema,
})

export const getProjectsProjectIdSelfServiceReservationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SelfServiceReservationResponseSchema,
})

export const postResetPasswordHandler = defineHandler({ query: v.object({ email: v.string() }) })

export const deleteResetPasswordHandler = defineHandler({ response: NewPasswordSchema })

export const getRoutesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: VrfRouteSchema,
})

export const putRoutesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: VrfRouteUpdateInputSchema,
  response: VrfRouteSchema,
})

export const deleteRoutesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: VrfRouteSchema,
})

export const getRoutesIdEventsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: EventSchema,
})

export const getSpotMarketRequestsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: SpotMarketRequestSchema,
})

export const deleteSpotMarketRequestsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      force_termination: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getSshKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: SSHKeyListSchema,
})

export const postSshKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: SSHKeyCreateInputSchema,
  response: SSHKeySchema,
})

export const getSshKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: SSHKeySchema,
})

export const putSshKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: SSHKeyInputSchema,
  response: SSHKeySchema,
})

export const deleteSshKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postSupportRequestsHandler = defineHandler({ json: SupportRequestInputSchema })

export const getTransfersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: TransferRequestSchema,
})

export const putTransfersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const deleteTransfersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getUserHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: UserSchema,
})

export const putUserHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: UserUpdateInputSchema,
  response: UserSchema,
})

export const getUserApiKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: AuthTokenListSchema,
})

export const postUserApiKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: AuthTokenInputSchema,
  response: AuthTokenSchema,
})

export const deleteUserApiKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postUserOtpAppHandler = defineHandler({})

export const deleteUserOtpAppHandler = defineHandler({})

export const getUserOtpRecoveryCodesHandler = defineHandler({ response: RecoveryCodeListSchema })

export const postUserOtpRecoveryCodesHandler = defineHandler({ response: RecoveryCodeListSchema })

export const postUserOtpSmsHandler = defineHandler({})

export const deleteUserOtpSmsHandler = defineHandler({})

export const postUserOtpSmsReceiveHandler = defineHandler({})

export const postUserOtpVerifyOtpHandler = defineHandler({ param: v.object({ otp: v.string() }) })

export const postUserdataValidateHandler = defineHandler({
  query: v.partial(v.object({ userdata: v.string() })),
})

export const getUsersHandler = defineHandler({
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: UserListSchema,
})

export const postUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: UserCreateInputSchema,
  response: UserSchema,
})

export const getUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: UserSchema,
})

export const getUsersIdCustomdataHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const putVerifyEmailHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: VerifyEmailSchema,
})

export const postVerifyEmailHandler = defineHandler({
  query: v.object({
    login: v.string(),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const getVirtualCircuitsIdEventsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100000),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: EventSchema,
})

export const getVirtualCircuitsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: VirtualCircuitSchema,
})

export const putVirtualCircuitsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: VirtualCircuitUpdateInputSchema,
  response: VirtualCircuitSchema,
})

export const deleteVirtualCircuitsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: VirtualCircuitSchema,
})

export const getVirtualNetworksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: VirtualNetworkSchema,
})

export const deleteVirtualNetworksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: VirtualNetworkSchema,
})

export const getVrfsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: VrfSchema,
})

export const putVrfsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: VrfUpdateInputSchema,
  response: VrfSchema,
})

export const deleteVrfsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getVrfsIdIpsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: VrfIpReservationListSchema,
})

export const getVrfsVrfIdIpsIdHandler = defineHandler({
  param: v.object({
    vrf_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: VrfIpReservationSchema,
})

export const getVrfsIdRoutesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: VrfRouteListSchema,
})

export const postVrfsIdRoutesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: VrfRouteCreateInputSchema,
  response: VrfRouteSchema,
})
