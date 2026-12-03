import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CoordinatesSchema = Schema.Struct({
  latitude: Schema.optionalKey(Schema.String),
  longitude: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ latitude: 'latitude', longitude: 'longitude' }] })

export type Coordinates = Schema.Schema.Type<typeof CoordinatesSchema>

export const AddressSchema = Schema.Struct({
  address: Schema.String,
  address2: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  coordinates: Schema.optionalKey(CoordinatesSchema),
  country: Schema.String,
  state: Schema.optionalKey(Schema.String),
  zip_code: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AttributeDataSchema = Schema.Struct({
  latest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean flag to know if the firmware set is the latest for the model and vendor',
      readOnly: true,
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Model on which this firmware set can be applied',
      readOnly: true,
    }),
  ),
  vendor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Vendor on which this firmware set can be applied',
      readOnly: true,
    }),
  ),
  plan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Plan where the firmware set can be applied',
      readOnly: true,
    }),
  ),
}).annotate({
  jsonSchemaExamples: [{ vendor: 'vendor', model: 'model', plan: 'plan', latest: true }],
})

export type AttributeData = Schema.Schema.Type<typeof AttributeDataSchema>

export const AttributeSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Attribute namespace', readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Datetime when the block was created.', readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Datetime when the block was updated.', readOnly: true }),
  ),
  data: Schema.optionalKey(AttributeDataSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      updated_at: '2000-01-23T04:56:07.000+00:00',
      data: { vendor: 'vendor', model: 'model', plan: 'plan', latest: true },
      namespace: 'namespace',
      created_at: '2000-01-23T04:56:07.000+00:00',
    },
  ],
})

export type Attribute = Schema.Schema.Type<typeof AttributeSchema>

export const HrefSchema = Schema.Struct({ href: Schema.String }).annotate({
  jsonSchemaExamples: [{ href: 'href' }],
})

export type Href = Schema.Schema.Type<typeof HrefSchema>

export const OrganizationSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  billing_address: Schema.optionalKey(AddressSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  credit_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  customdata: Schema.optionalKey(Schema.Struct({})),
  description: Schema.optionalKey(Schema.String),
  enforce_2fa_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  logo: Schema.optionalKey(Schema.String),
  members: Schema.optionalKey(Schema.Array(HrefSchema)),
  memberships: Schema.optionalKey(Schema.Array(HrefSchema)),
  name: Schema.optionalKey(Schema.String),
  projects: Schema.optionalKey(Schema.Array(HrefSchema)),
  terms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  twitter: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  website: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const ProjectTypeSchema = Schema.Literals(['default', 'vmce']).annotate({
  description:
    'The type of the project. Projects of type `vmce` are part of an in development feature and not available to all customers.',
})

export type ProjectType = Schema.Schema.Type<typeof ProjectTypeSchema>

export const ProjectSchema = Schema.Struct({
  bgp_config: Schema.optionalKey(HrefSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  customdata: Schema.optionalKey(Schema.Struct({})),
  devices: Schema.optionalKey(Schema.Array(HrefSchema)),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  invitations: Schema.optionalKey(Schema.Array(HrefSchema)),
  max_devices: Schema.optionalKey(Schema.Struct({})),
  members: Schema.optionalKey(Schema.Array(HrefSchema)),
  memberships: Schema.optionalKey(Schema.Array(HrefSchema)),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description:
        'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
    }),
  ),
  network_status: Schema.optionalKey(Schema.Struct({})),
  organization: Schema.optionalKey(OrganizationSchema),
  payment_method: Schema.optionalKey(HrefSchema),
  ssh_keys: Schema.optionalKey(Schema.Array(HrefSchema)),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  volumes: Schema.optionalKey(Schema.Array(HrefSchema)),
  type: Schema.optionalKey(ProjectTypeSchema),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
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

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const AuthTokenProjectSchema = (() => {
  const M0 = ProjectSchema
  const M1 = Schema.Struct({}).annotate({ description: 'Available only for project tokens' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AuthTokenProject = Schema.Schema.Type<typeof AuthTokenProjectSchema>

export const UserSchema = Schema.Struct({
  avatar_thumb_url: Schema.optionalKey(Schema.String),
  avatar_url: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  customdata: Schema.optionalKey(Schema.Struct({})),
  default_organization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  default_project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  email: Schema.optionalKey(Schema.String),
  emails: Schema.optionalKey(Schema.Array(HrefSchema)),
  first_name: Schema.optionalKey(Schema.String),
  fraud_score: Schema.optionalKey(Schema.String),
  full_name: Schema.optionalKey(Schema.String),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  last_login_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_name: Schema.optionalKey(Schema.String),
  max_organizations: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  max_projects: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  phone_number: Schema.optionalKey(Schema.String),
  short_id: Schema.optionalKey(Schema.String),
  timezone: Schema.optionalKey(Schema.String),
  two_factor_auth: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type User = Schema.Schema.Type<typeof UserSchema>

export const AuthTokenUserSchema = (() => {
  const M0 = UserSchema
  const M1 = Schema.Struct({}).annotate({ description: 'Available only for user tokens' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AuthTokenUser = Schema.Schema.Type<typeof AuthTokenUserSchema>

export const AuthTokenSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Available only for API keys' }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project: Schema.optionalKey(AuthTokenProjectSchema),
  read_only: Schema.optionalKey(Schema.Boolean),
  token: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user: Schema.optionalKey(AuthTokenUserSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type AuthToken = Schema.Schema.Type<typeof AuthTokenSchema>

export const AuthTokenInputSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  read_only: Schema.optionalKey(Schema.Boolean),
}).annotate({ jsonSchemaExamples: [{ read_only: true, description: 'description' }] })

export type AuthTokenInput = Schema.Schema.Type<typeof AuthTokenInputSchema>

export const AuthTokenListSchema = Schema.Struct({
  api_keys: Schema.optionalKey(Schema.Array(AuthTokenSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type AuthTokenList = Schema.Schema.Type<typeof AuthTokenListSchema>

export const BGPSessionInputAddressFamilySchema = Schema.Literals(['ipv4', 'ipv6']).annotate({
  description: 'Address family for BGP session.',
  jsonSchemaExamples: ['ipv4'],
})

export type BGPSessionInputAddressFamily = Schema.Schema.Type<
  typeof BGPSessionInputAddressFamilySchema
>

export const BGPSessionInputSchema = Schema.Struct({
  address_family: Schema.optionalKey(BGPSessionInputAddressFamilySchema),
  default_route: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Set the default route policy.',
  }),
}).annotate({ jsonSchemaExamples: [{ address_family: 'ipv4', default_route: false }] })

export type BGPSessionInput = Schema.Schema.Type<typeof BGPSessionInputSchema>

export const BatchSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  devices: Schema.optionalKey(Schema.Array(HrefSchema)),
  error_messages: Schema.optionalKey(Schema.Array(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project: Schema.optionalKey(HrefSchema),
  quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  state: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type Batch = Schema.Schema.Type<typeof BatchSchema>

export const BatchesListSchema = Schema.Struct({
  batches: Schema.optionalKey(Schema.Array(BatchSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type BatchesList = Schema.Schema.Type<typeof BatchesListSchema>

export const BgpConfigDeploymentTypeSchema = Schema.Literals(['global', 'local']).annotate({
  description:
    'In a Local BGP deployment, a customer uses an internal ASN to control routes within a single Equinix Metal datacenter. This means that the routes are never advertised to the global Internet. Global BGP, on the other hand, requires a customer to have a registered ASN and IP space.\n',
  jsonSchemaExamples: ['local'],
})

export type BgpConfigDeploymentType = Schema.Schema.Type<typeof BgpConfigDeploymentTypeSchema>

export const GlobalBgpRangeSchema = Schema.Struct({
  address_family: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project: Schema.optionalKey(HrefSchema),
  range: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      address_family: 6,
      project: { href: 'href' },
      range: 'range',
      href: 'href',
      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  ],
})

export type GlobalBgpRange = Schema.Schema.Type<typeof GlobalBgpRangeSchema>

export const BgpSessionAddressFamilySchema = Schema.Literals(['ipv4', 'ipv6'])

export type BgpSessionAddressFamily = Schema.Schema.Type<typeof BgpSessionAddressFamilySchema>

export const BgpSessionSchema = Schema.Struct({
  address_family: BgpSessionAddressFamilySchema,
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  default_route: Schema.optionalKey(Schema.Boolean),
  device: Schema.optionalKey(HrefSchema),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  learned_routes: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'IPv4 or IPv6 range',
        jsonSchemaExamples: ['10.32.16.0/31'],
      }),
    ),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        ' The status of the BGP Session. Multiple status values may be reported when the device is connected to multiple switches, one value per switch. Each status will start with "unknown" and progress to "up" or "down" depending on the connected device. Subsequent "unknown" values indicate a problem acquiring status from the switch. ',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type BgpSession = Schema.Schema.Type<typeof BgpSessionSchema>

export const BgpConfigStatusSchema = Schema.Literals(['requested', 'enabled', 'disabled']).annotate(
  {
    description:
      'Status of the BGP Config. Status "requested" is valid only with the "global" deployment_type.',
  },
)

export type BgpConfigStatus = Schema.Schema.Type<typeof BgpConfigStatusSchema>

export const BgpConfigSchema = Schema.Struct({
  asn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Autonomous System Number. ASN is required with Global BGP. With Local BGP the private ASN, 65000, is assigned.',
      jsonSchemaExamples: [65000],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  deployment_type: Schema.optionalKey(BgpConfigDeploymentTypeSchema),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  max_prefix: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
    .annotate({ description: 'The maximum number of route filters allowed per server' }),
  md5: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '(Optional) Password for BGP session in plaintext (not a checksum)',
    }),
  ),
  project: Schema.optionalKey(HrefSchema),
  ranges: Schema.optionalKey(
    Schema.Array(GlobalBgpRangeSchema).annotate({
      description: 'The IP block ranges associated to the ASN (Populated in Global BGP only)',
    }),
  ),
  requested_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  route_object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specifies AS-MACRO (aka AS-SET) to use when building client route filters',
    }),
  ),
  sessions: Schema.optionalKey(
    Schema.Array(BgpSessionSchema).annotate({
      description:
        'The direct connections between neighboring routers that want to exchange routing information.',
    }),
  ),
  status: Schema.optionalKey(BgpConfigStatusSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type BgpConfig = Schema.Schema.Type<typeof BgpConfigSchema>

export const BgpConfigRequestInputDeploymentTypeSchema = Schema.Literals([
  'local',
  'global',
]).annotate({
  description:
    'Wether the BGP deployment is local or global. Local deployments are configured immediately. Global deployments will need to be reviewed by Equinix Metal engineers.',
  jsonSchemaExamples: ['local'],
})

export type BgpConfigRequestInputDeploymentType = Schema.Schema.Type<
  typeof BgpConfigRequestInputDeploymentTypeSchema
>

export const BgpConfigRequestInputSchema = Schema.Struct({
  asn: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(4294967295),
  ).annotate({
    description: 'Autonomous System Number for local BGP deployment.',
    jsonSchemaExamples: [65000],
  }),
  deployment_type: BgpConfigRequestInputDeploymentTypeSchema,
  md5: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{10,20}$/),
    ).annotate({
      description:
        'The plaintext password to share between BGP neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
    }),
  ),
  use_case: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A use case explanation (necessary for global BGP request review).',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [{ use_case: 'use_case', deployment_type: 'local', asn: 65000, md5: 'md5' }],
})

export type BgpConfigRequestInput = Schema.Schema.Type<typeof BgpConfigRequestInputSchema>

export const MetalGatewayStateSchema = Schema.Literals(['ready', 'active', 'deleting']).annotate({
  description:
    "The current state of the Metal Gateway. 'Ready' indicates the gateway record has been configured, but is currently not active on the network. 'Active' indicates the gateway has been configured on the network. 'Deleting' is a temporary state used to indicate that the gateway is in the process of being un-configured from the network, after which the gateway record will be deleted.",
})

export type MetalGatewayState = Schema.Schema.Type<typeof MetalGatewayStateSchema>

export const MetalGatewayLiteSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  gateway_address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The gateway address with subnet CIDR value for this Metal Gateway. For example, a Metal Gateway using an IP reservation with block 10.1.2.0/27 would have a gateway address of 10.1.2.1/27.',
      jsonSchemaExamples: ['10.1.2.1/27'],
    }),
  ),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  state: Schema.optionalKey(MetalGatewayStateSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  vlan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The VLAN id of the Virtual Network record associated to this Metal Gateway.',
      jsonSchemaExamples: [1001],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type MetalGatewayLite = Schema.Schema.Type<typeof MetalGatewayLiteSchema>

export const VrfIpReservationTypeSchema = Schema.Literal('vrf')

export type VrfIpReservationType = Schema.Schema.Type<typeof VrfIpReservationTypeSchema>

export const VrfVirtualCircuitStatusSchema = Schema.Literals([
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
]).annotate({
  description:
    "The status changes of a VRF virtual circuit are generally the same as Virtual Circuits that aren't in a VRF. However, for VRF Virtual Circuits on Fabric VCs, the status will change to 'waiting_on_peering_details' once the Fabric service token associated with the virtual circuit has been redeemed on Fabric, and Metal has found the associated Fabric connection. At this point, users can update the subnet, MD5 password, customer IP and/or metal IP accordingly. For VRF Virtual Circuits on Dedicated Ports, we require all peering details to be set on creation of a VRF Virtual Circuit. The status will change to `changing_peering_details` whenever an active VRF Virtual Circuit has any of its peering details updated.",
})

export type VrfVirtualCircuitStatus = Schema.Schema.Type<typeof VrfVirtualCircuitStatusSchema>

export const MetroSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    { country: 'country', code: 'code', name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
  ],
})

export type Metro = Schema.Schema.Type<typeof MetroSchema>

type VrfType = {
  id?: string
  name?: string
  description?: string
  bill?: boolean
  bgp_dynamic_neighbors_enabled?: boolean
  bgp_dynamic_neighbors_export_route_map?: boolean
  bgp_dynamic_neighbors_bfd_enabled?: boolean
  local_asn?: number
  virtual_circuits?: readonly Schema.Schema.Type<typeof VrfVirtualCircuitSchema>[]
  ip_ranges?: readonly string[]
  project?: Schema.Schema.Type<typeof ProjectSchema>
  metro?: Schema.Schema.Type<typeof MetroSchema>
  created_by?: Schema.Schema.Type<typeof UserSchema>
  href?: string
  created_at?: string
  updated_at?: string
  tags?: readonly string[]
}

export const VrfSchema: Schema.Codec<VrfType, unknown> = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional field that can be set to describe the VRF' }),
  ),
  bill: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'True if the VRF is being billed. Usage will start when the first VRF Virtual Circuit is active, and will only stop when the VRF has been deleted.',
  }),
  bgp_dynamic_neighbors_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggle to enable the dynamic bgp neighbors feature on the VRF',
    }),
  ),
  bgp_dynamic_neighbors_export_route_map: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggle to export the VRF route-map to the dynamic bgp neighbors',
    }),
  ),
  bgp_dynamic_neighbors_bfd_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Toggle BFD on dynamic bgp neighbors sessions' }),
  ),
  local_asn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'A 4-byte ASN associated with the VRF.',
    }),
  ),
  virtual_circuits: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => VrfVirtualCircuitSchema)).annotate({
      description: 'Virtual circuits that are in the VRF',
    }),
  ),
  ip_ranges: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"].',
    }),
  ),
  project: Schema.optionalKey(ProjectSchema),
  metro: Schema.optionalKey(MetroSchema),
  created_by: Schema.optionalKey(UserSchema),
  href: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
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

export type Vrf = Schema.Schema.Type<typeof VrfSchema>

type VrfVirtualCircuitType = {
  customer_ip?: string
  description?: string
  id?: string
  md5?: string
  metal_ip?: string
  name?: string
  port?: Schema.Schema.Type<typeof HrefSchema>
  nni_vlan?: number
  peer_asn?: number
  project?: Schema.Schema.Type<typeof HrefSchema>
  speed?: number
  status?: Schema.Schema.Type<typeof VrfVirtualCircuitStatusSchema>
  subnet?: string
  tags?: readonly string[]
  type?: Schema.Schema.Type<typeof VrfIpReservationTypeSchema>
  vrf: Schema.Schema.Type<typeof VrfSchema>
  created_at?: string
  updated_at?: string
}

export const VrfVirtualCircuitSchema: Schema.Codec<VrfVirtualCircuitType, unknown> = Schema.Struct({
  customer_ip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
      jsonSchemaExamples: ['12.0.0.2'],
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  md5: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The MD5 password for the BGP peering in plaintext (not a checksum).',
    }),
  ),
  metal_ip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
      jsonSchemaExamples: ['12.0.0.1'],
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(HrefSchema),
  nni_vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  peer_asn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The peer ASN that will be used with the VRF on the Virtual Circuit.',
    }),
  ),
  project: Schema.optionalKey(HrefSchema),
  speed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'integer representing bps speed' }),
  ),
  status: Schema.optionalKey(VrfVirtualCircuitStatusSchema),
  subnet: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP.',
      jsonSchemaExamples: ['12.0.0.0/30'],
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.optionalKey(VrfIpReservationTypeSchema),
  vrf: Schema.suspend(() => VrfSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type VrfVirtualCircuit = Schema.Schema.Type<typeof VrfVirtualCircuitSchema>

export const VrfIpReservationSchema = Schema.Struct({
  address_family: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cidr: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(HrefSchema),
  details: Schema.optionalKey(Schema.String),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  metal_gateway: Schema.optionalKey(MetalGatewayLiteSchema),
  netmask: Schema.optionalKey(Schema.String),
  network: Schema.optionalKey(Schema.String),
  project: Schema.optionalKey(ProjectSchema),
  state: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  type: VrfIpReservationTypeSchema,
  vrf: VrfSchema,
  public: Schema.optionalKey(Schema.Boolean),
  management: Schema.optionalKey(Schema.Boolean),
  manageable: Schema.optionalKey(Schema.Boolean),
  customdata: Schema.optionalKey(Schema.Struct({})),
  bill: Schema.optionalKey(Schema.Boolean),
  project_lite: Schema.optionalKey(ProjectSchema),
  address: Schema.optionalKey(Schema.String),
  gateway: Schema.optionalKey(Schema.String),
  metro: Schema.optionalKey(MetroSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type VrfIpReservation = Schema.Schema.Type<typeof VrfIpReservationSchema>

export const VirtualNetworkSchema = Schema.Struct({
  assigned_to: Schema.optionalKey(HrefSchema),
  assigned_to_virtual_circuit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the virtual network is attached to a virtual circuit. False if not.',
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  facility: Schema.optionalKey(HrefSchema),
  href: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  instances: Schema.optionalKey(
    Schema.Array(HrefSchema).annotate({
      description: 'A list of instances with ports currently associated to this Virtual Network.',
    }),
  ),
  metal_gateways: Schema.optionalKey(
    Schema.Array(MetalGatewayLiteSchema).annotate({
      description: 'A list of metal gateways currently associated to this Virtual Network.',
    }),
  ),
  metro: Schema.optionalKey(HrefSchema),
  metro_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Metro code of the metro in which this Virtual Network is defined.',
    }),
  ),
  vxlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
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

export type VirtualNetwork = Schema.Schema.Type<typeof VirtualNetworkSchema>

export const VrfMetalGatewaySchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(HrefSchema),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  ip_reservation: Schema.optionalKey(VrfIpReservationSchema),
  project: Schema.optionalKey(ProjectSchema),
  state: Schema.optionalKey(MetalGatewayStateSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  virtual_network: Schema.optionalKey(VirtualNetworkSchema),
  vrf: Schema.optionalKey(VrfSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type VrfMetalGateway = Schema.Schema.Type<typeof VrfMetalGatewaySchema>

export const BgpDynamicNeighborStateSchema = Schema.Literals([
  'active',
  'deleting',
  'pending',
  'ready',
]).annotate({ readOnly: true })

export type BgpDynamicNeighborState = Schema.Schema.Type<typeof BgpDynamicNeighborStateSchema>

export const UserLimitedSchema = Schema.Struct({
  avatar_thumb_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Avatar thumbnail URL of the User' }),
  ),
  avatar_url: Schema.optionalKey(Schema.String.annotate({ description: 'Avatar URL of the User' })),
  full_name: Schema.optionalKey(Schema.String.annotate({ description: 'Full name of the User' })),
  href: Schema.optionalKey(
    Schema.String.annotate({ description: 'API URL uniquely representing the User' }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'ID of the User' }),
}).annotate({
  jsonSchemaExamples: [
    {
      avatar_thumb_url: 'avatar_thumb_url',
      full_name: 'full_name',
      avatar_url: 'avatar_url',
      href: 'href',
      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  ],
})

export type UserLimited = Schema.Schema.Type<typeof UserLimitedSchema>

export const BgpDynamicNeighborSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique identifier for the resource',
      jsonSchemaExamples: ['aea82f16-57ec-412c-9523-b7f2b27635b2'],
      readOnly: true,
    }),
  ),
  bgp_neighbor_asn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ASN of the dynamic BGP neighbor',
      jsonSchemaExamples: [12345],
    }),
  ),
  bgp_neighbor_range: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Network range of the dynamic BGP neighbor in CIDR format',
      jsonSchemaExamples: ['192.168.1.0/25'],
    }),
  ),
  metal_gateway: Schema.optionalKey(VrfMetalGatewaySchema),
  state: Schema.optionalKey(BgpDynamicNeighborStateSchema),
  href: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['/bgp-dynamic-neighbors/aea82f16-57ec-412c-9523-b7f2b27635b2'],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(UserLimitedSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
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

export type BgpDynamicNeighbor = Schema.Schema.Type<typeof BgpDynamicNeighborSchema>

export const BgpDynamicNeighborCreateInputSchema = Schema.Struct({
  bgp_neighbor_range: Schema.String.annotate({
    description: 'Network range of the dynamic BGP neighbor in CIDR format',
    jsonSchemaExamples: ['192.168.1.0/25'],
  }),
  bgp_neighbor_asn: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The ASN of the dynamic BGP neighbor',
    jsonSchemaExamples: [12345],
  }),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
    { bgp_neighbor_asn: 12345, bgp_neighbor_range: '192.168.1.0/25', tags: ['tags', 'tags'] },
  ],
})

export type BgpDynamicNeighborCreateInput = Schema.Schema.Type<
  typeof BgpDynamicNeighborCreateInputSchema
>

export const MetaSchema = Schema.Struct({
  first: Schema.optionalKey(HrefSchema),
  last: Schema.optionalKey(HrefSchema),
  next: Schema.optionalKey(HrefSchema),
  previous: Schema.optionalKey(HrefSchema),
  self: Schema.optionalKey(HrefSchema),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  current_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  jsonSchemaExamples: [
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

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const BgpDynamicNeighborListSchema = Schema.Struct({
  bgp_dynamic_neighbors: Schema.optionalKey(Schema.Array(BgpDynamicNeighborSchema)),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type BgpDynamicNeighborList = Schema.Schema.Type<typeof BgpDynamicNeighborListSchema>

export const BgpRouteSchema = Schema.Struct({
  exact: Schema.optionalKey(Schema.Boolean),
  route: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10.32.16.0/31'] })),
})

export type BgpRoute = Schema.Schema.Type<typeof BgpRouteSchema>

export const BgpNeighborDataSchema = Schema.Struct({
  address_family: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Address Family for IP Address. Accepted values are 4 or 6',
      jsonSchemaExamples: [4],
    }),
  ),
  customer_as: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The customer's ASN. In a local BGP deployment, this will be an internal ASN used to route within the data center. For a global BGP deployment, this will be the your own ASN, configured when you set up BGP for your project.",
      jsonSchemaExamples: [65000],
    }),
  ),
  customer_ip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The device's IP address. For an IPv4 BGP session, this is typically the private bond0 address for the device.",
      jsonSchemaExamples: ['10.32.16.1 (IPv4) or 2604:1380:4111:2700::1 (IPv6)'],
    }),
  ),
  md5_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if an MD5 password is configured for the project.',
    }),
  ),
  md5_password: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MD5 password configured for the project, if set.' }),
  ),
  multihop: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True when the BGP session should be configured as multihop.',
    }),
  ),
  peer_as: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Peer ASN to use when configuring BGP on your device.',
      jsonSchemaExamples: [65530],
    }),
  ),
  peer_ips: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of one or more IP addresses to use for the Peer IP section of your BGP configuration. For non-multihop sessions, this will typically be a single gateway address for the device. For multihop sessions, it will be a list of IPs.',
      jsonSchemaExamples: [['169.254.255.1', '169.254.255.2']],
    }),
  ),
  routes_in: Schema.optionalKey(
    Schema.Array(BgpRouteSchema).annotate({
      description: 'A list of project subnets',
      jsonSchemaExamples: [[{ exact: true, route: '10.32.16.0/31' }]],
    }),
  ),
  routes_out: Schema.optionalKey(
    Schema.Array(BgpRouteSchema).annotate({
      description:
        'A list of outgoing routes. Only populated if the BGP session has default route enabled.',
      jsonSchemaExamples: [[{ exact: true, route: '0.0.0.0/0' }]],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type BgpNeighborData = Schema.Schema.Type<typeof BgpNeighborDataSchema>

export const BgpSessionListSchema = Schema.Struct({
  bgp_sessions: Schema.optionalKey(Schema.Array(BgpSessionSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type BgpSessionList = Schema.Schema.Type<typeof BgpSessionListSchema>

export const BgpSessionNeighborsSchema = Schema.Struct({
  bgp_neighbors: Schema.optionalKey(
    Schema.Array(BgpNeighborDataSchema).annotate({
      description: 'A list of BGP session neighbor data',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type BgpSessionNeighbors = Schema.Schema.Type<typeof BgpSessionNeighborsSchema>

export const CapacityCheckPerFacilityInfoSchema = Schema.Struct({
  available: Schema.optionalKey(Schema.Boolean),
  facility: Schema.optionalKey(Schema.String),
  plan: Schema.optionalKey(Schema.String),
  quantity: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    { quantity: 'quantity', available: true, facility: 'facility', plan: 'plan' },
  ],
})

export type CapacityCheckPerFacilityInfo = Schema.Schema.Type<
  typeof CapacityCheckPerFacilityInfoSchema
>

export const CapacityCheckPerFacilityListSchema = Schema.Struct({
  servers: Schema.optionalKey(Schema.Array(CapacityCheckPerFacilityInfoSchema)),
}).annotate({
  jsonSchemaExamples: [
    {
      servers: [
        { quantity: 'quantity', available: true, facility: 'facility', plan: 'plan' },
        { quantity: 'quantity', available: true, facility: 'facility', plan: 'plan' },
      ],
    },
  ],
})

export type CapacityCheckPerFacilityList = Schema.Schema.Type<
  typeof CapacityCheckPerFacilityListSchema
>

export const CapacityCheckPerMetroInfoSchema = Schema.Struct({
  available: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Returns true if there is enough capacity in the metro to fulfill the quantity set. Returns false if there is not enough.',
    }),
  ),
  metro: Schema.optionalKey(
    Schema.String.annotate({ description: 'The metro ID or code sent to check capacity.' }),
  ),
  plan: Schema.optionalKey(
    Schema.String.annotate({ description: 'The plan ID or slug sent to check capacity.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of servers sent to check capacity.' }),
  ),
}).annotate({
  jsonSchemaExamples: [{ quantity: 'quantity', metro: 'metro', available: true, plan: 'plan' }],
})

export type CapacityCheckPerMetroInfo = Schema.Schema.Type<typeof CapacityCheckPerMetroInfoSchema>

export const CapacityCheckPerMetroListSchema = Schema.Struct({
  servers: Schema.optionalKey(Schema.Array(CapacityCheckPerMetroInfoSchema)),
}).annotate({
  jsonSchemaExamples: [
    {
      servers: [
        { quantity: 'quantity', metro: 'metro', available: true, plan: 'plan' },
        { quantity: 'quantity', metro: 'metro', available: true, plan: 'plan' },
      ],
    },
  ],
})

export type CapacityCheckPerMetroList = Schema.Schema.Type<typeof CapacityCheckPerMetroListSchema>

export const ServerInfoSchema = Schema.Struct({
  facility: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  metro: Schema.optionalKey(
    Schema.String.annotate({ description: 'The metro ID or code to check the capacity in.' }),
  ),
  plan: Schema.optionalKey(
    Schema.String.annotate({ description: 'The plan ID or slug to check the capacity of.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of servers to check the capacity of.' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { quantity: 'quantity', metro: 'metro', facility: 'facility', plan: 'plan' },
  ],
})

export type ServerInfo = Schema.Schema.Type<typeof ServerInfoSchema>

export const CapacityInputSchema = Schema.Struct({
  servers: Schema.optionalKey(Schema.Array(ServerInfoSchema)),
}).annotate({
  jsonSchemaExamples: [
    {
      servers: [
        { quantity: 'quantity', metro: 'metro', facility: 'facility', plan: 'plan' },
        { quantity: 'quantity', metro: 'metro', facility: 'facility', plan: 'plan' },
      ],
    },
  ],
})

export type CapacityInput = Schema.Schema.Type<typeof CapacityInputSchema>

export const CapacityLevelPerBaremetalSchema = Schema.Struct({
  level: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ level: 'level' }] })

export type CapacityLevelPerBaremetal = Schema.Schema.Type<typeof CapacityLevelPerBaremetalSchema>

export const CapacityListSchema = Schema.Struct({
  capacity: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Record(Schema.String, CapacityLevelPerBaremetalSchema)),
  ),
}).annotate({ jsonSchemaExamples: [{ capacity: { key: { key: { level: 'level' } } } }] })

export type CapacityList = Schema.Schema.Type<typeof CapacityListSchema>

export const CapacityReportSchema = Schema.Record(
  Schema.String,
  Schema.Record(Schema.String, CapacityLevelPerBaremetalSchema),
)

export type CapacityReport = Schema.Schema.Type<typeof CapacityReportSchema>

export const ComponentSchema = Schema.Struct({
  uuid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Component UUID',
      jsonSchemaExamples: ['0516463a-47ee-4809-9a66-ece8c740eed9'],
      readOnly: true,
    }),
  ),
  vendor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Component vendor',
      jsonSchemaExamples: ['equinix'],
      readOnly: true,
    }),
  ),
  model: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['romed8hm3'] })).annotate({
      description: 'List of models where this component version can be applied',
      readOnly: true,
    }),
  ),
  filename: Schema.optionalKey(
    Schema.String.annotate({ description: 'name of the file', readOnly: true }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Version of the component',
      jsonSchemaExamples: ['1.5.0'],
      readOnly: true,
    }),
  ),
  component: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Component type',
      jsonSchemaExamples: ['bmc'],
      readOnly: true,
    }),
  ),
  checksum: Schema.optionalKey(
    Schema.String.annotate({ description: 'File checksum', readOnly: true }),
  ),
  upstream_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Location of the file', readOnly: true }),
  ),
  repository_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Location of the file in the repository',
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Datetime when the block was created.', readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Datetime when the block was updated.', readOnly: true }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type Component = Schema.Schema.Type<typeof ComponentSchema>

export const CreateEmailInputSchema = Schema.Struct({ address: Schema.String }).annotate({
  jsonSchemaExamples: [{ address: 'address' }],
})

export type CreateEmailInput = Schema.Schema.Type<typeof CreateEmailInputSchema>

export const SelfServiceReservationItemRequestSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  metro_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  plan_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  term: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      amount: 0.8008282,
      metro_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      quantity: 6,
      term: 'term',
      plan_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  ],
})

export type SelfServiceReservationItemRequest = Schema.Schema.Type<
  typeof SelfServiceReservationItemRequestSchema
>

export const CreateSelfServiceReservationRequestPeriodCountSchema = Schema.Literals([12, 36])

export type CreateSelfServiceReservationRequestPeriodCount = Schema.Schema.Type<
  typeof CreateSelfServiceReservationRequestPeriodCountSchema
>

export const CreateSelfServiceReservationRequestPeriodUnitSchema = Schema.Literal('monthly')

export type CreateSelfServiceReservationRequestPeriodUnit = Schema.Schema.Type<
  typeof CreateSelfServiceReservationRequestPeriodUnitSchema
>

export const CreateSelfServiceReservationRequestPeriodSchema = Schema.Struct({
  count: Schema.optionalKey(CreateSelfServiceReservationRequestPeriodCountSchema),
  unit: Schema.optionalKey(CreateSelfServiceReservationRequestPeriodUnitSchema),
}).annotate({ jsonSchemaExamples: [{ unit: null, count: null }] })

export type CreateSelfServiceReservationRequestPeriod = Schema.Schema.Type<
  typeof CreateSelfServiceReservationRequestPeriodSchema
>

export const CreateSelfServiceReservationRequestSchema = Schema.Struct({
  item: Schema.optionalKey(Schema.Array(SelfServiceReservationItemRequestSchema)),
  notes: Schema.optionalKey(Schema.String),
  period: Schema.optionalKey(CreateSelfServiceReservationRequestPeriodSchema),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type CreateSelfServiceReservationRequest = Schema.Schema.Type<
  typeof CreateSelfServiceReservationRequestSchema
>

export const DedicatedPortCreateInputModeSchema = Schema.Literals(['standard', 'tunnel']).annotate({
  description:
    "The mode of the interconnection (only relevant to Dedicated Ports). Fabric VCs won't have this field. Can be either 'standard' or 'tunnel'.\n  The default mode of an interconnection on a Dedicated Port is 'standard'. The mode can only be changed when there are no associated virtual circuits on the interconnection.\n  In tunnel mode, an 802.1q tunnel is added to a port to send/receive double tagged packets from server instances.",
  jsonSchemaExamples: ['standard'],
})

export type DedicatedPortCreateInputMode = Schema.Schema.Type<
  typeof DedicatedPortCreateInputModeSchema
>

export const DedicatedPortCreateInputTypeSchema = Schema.Literal('dedicated').annotate({
  description:
    "When requesting for a dedicated port, the value of this field should be 'dedicated'.",
})

export type DedicatedPortCreateInputType = Schema.Schema.Type<
  typeof DedicatedPortCreateInputTypeSchema
>

export const DedicatedPortCreateInputSchema = Schema.Struct({
  billing_account_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The billing account name of the Equinix Fabric account.',
    }),
  ),
  contact_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description:
        'The preferred email used for communication and notifications about the Equinix Fabric interconnection. Required when using a Project API key. Optional and defaults to the primary user email address when using a User API key.',
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  metro: Schema.String.annotate({
    description:
      'A Metro ID or code. For interconnections with Dedicated Ports, this will be the location of the issued Dedicated Ports.',
  }),
  mode: Schema.optionalKey(DedicatedPortCreateInputModeSchema),
  name: Schema.String,
  project: Schema.optionalKey(Schema.String),
  redundancy: Schema.String.annotate({ description: "Either 'primary' or 'redundant'." }),
  speed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A interconnection speed, in bps, mbps, or gbps. For Dedicated Ports, this can be 10Gbps or 100Gbps.',
      jsonSchemaExamples: [10000000000],
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  type: DedicatedPortCreateInputTypeSchema,
  use_case: Schema.optionalKey(
    Schema.String.annotate({ description: 'The intended use case of the dedicated port.' }),
  ),
})

export type DedicatedPortCreateInput = Schema.Schema.Type<typeof DedicatedPortCreateInputSchema>

export const UserLiteSchema = Schema.Struct({
  avatar_thumb_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Avatar thumbnail URL of the User' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the user was created' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Primary email address of the User' }),
  ),
  first_name: Schema.optionalKey(Schema.String.annotate({ description: 'First name of the User' })),
  full_name: Schema.optionalKey(Schema.String.annotate({ description: 'Full name of the User' })),
  href: Schema.optionalKey(
    Schema.String.annotate({ description: 'API URL uniquely representing the User' }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'ID of the User' }),
  last_name: Schema.optionalKey(Schema.String.annotate({ description: 'Last name of the User' })),
  short_id: Schema.String.annotate({ description: 'Short ID of the User' }),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the user details were last updated' }),
  ),
})

export type UserLite = Schema.Schema.Type<typeof UserLiteSchema>

export const DeviceCreatedBySchema = (() => {
  const M0 = UserLiteSchema
  const M1 = Schema.Struct({}).annotate({ description: 'The user that created the device.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DeviceCreatedBy = Schema.Schema.Type<typeof DeviceCreatedBySchema>

export const FacilityFeaturesInnerSchema = Schema.Literals([
  'baremetal',
  'backend_transfer',
  'layer_2',
  'global_ipv4',
  'ibx',
])

export type FacilityFeaturesInner = Schema.Schema.Type<typeof FacilityFeaturesInnerSchema>

export const DeviceMetroSchema = (() => {
  const M0 = MetroSchema
  const M1 = Schema.Struct({}).annotate({ description: 'The metro the facility is in' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DeviceMetro = Schema.Schema.Type<typeof DeviceMetroSchema>

export const FacilitySchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  code: Schema.optionalKey(Schema.String),
  features: Schema.optionalKey(
    Schema.Array(FacilityFeaturesInnerSchema).annotate({
      jsonSchemaExamples: [['baremetal', 'backend_transfer', 'global_ipv4']],
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  ip_ranges: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IP ranges registered in facility. Can be used for GeoIP location',
      jsonSchemaExamples: [['2604:1380::/36', '147.75.192.0/21']],
    }),
  ),
  metro: Schema.optionalKey(DeviceMetroSchema),
  name: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type Facility = Schema.Schema.Type<typeof FacilitySchema>

export const PlanAvailableInInnerPriceSchema = Schema.Struct({
  hour: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1.23] })),
}).annotate({ jsonSchemaExamples: [{ hour: 1.23 }] })

export type PlanAvailableInInnerPrice = Schema.Schema.Type<typeof PlanAvailableInInnerPriceSchema>

export const PlanAvailableInInnerSchema = Schema.Struct({
  href: Schema.optionalKey(Schema.String.annotate({ description: 'href to the Facility' })),
  price: Schema.optionalKey(PlanAvailableInInnerPriceSchema),
}).annotate({ jsonSchemaExamples: [{ price: { hour: 1.23 }, href: 'href' }] })

export type PlanAvailableInInner = Schema.Schema.Type<typeof PlanAvailableInInnerSchema>

export const PlanAvailableInMetrosInnerSchema = Schema.Struct({
  href: Schema.optionalKey(Schema.String.annotate({ description: 'href to the Metro' })),
  price: Schema.optionalKey(PlanAvailableInInnerPriceSchema),
}).annotate({ jsonSchemaExamples: [{ price: { hour: 1.23 }, href: 'href' }] })

export type PlanAvailableInMetrosInner = Schema.Schema.Type<typeof PlanAvailableInMetrosInnerSchema>

export const PlanDeploymentTypesInnerSchema = Schema.Literals(['on_demand', 'spot_market'])

export type PlanDeploymentTypesInner = Schema.Schema.Type<typeof PlanDeploymentTypesInnerSchema>

export const PlanSpecsCpusInnerSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ count: 6, type: 'type' }] })

export type PlanSpecsCpusInner = Schema.Schema.Type<typeof PlanSpecsCpusInnerSchema>

export const PlanSpecsMemorySchema = Schema.Struct({
  total: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ total: 'total' }] })

export type PlanSpecsMemory = Schema.Schema.Type<typeof PlanSpecsMemorySchema>

export const PlanSpecsDrivesInnerCategorySchema = Schema.Literals(['boot', 'cache', 'storage'])

export type PlanSpecsDrivesInnerCategory = Schema.Schema.Type<
  typeof PlanSpecsDrivesInnerCategorySchema
>

export const PlanSpecsDrivesInnerSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3.84TB'] })),
  category: Schema.optionalKey(PlanSpecsDrivesInnerCategorySchema),
}).annotate({ jsonSchemaExamples: [{ size: '3.84TB', count: 1, type: 'type', category: null }] })

export type PlanSpecsDrivesInner = Schema.Schema.Type<typeof PlanSpecsDrivesInnerSchema>

export const PlanSpecsNicsInnerSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
  type: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ count: 2, type: 'type' }] })

export type PlanSpecsNicsInner = Schema.Schema.Type<typeof PlanSpecsNicsInnerSchema>

export const PlanSpecsFeaturesSchema = Schema.Struct({
  raid: Schema.optionalKey(Schema.Boolean),
  txt: Schema.optionalKey(Schema.Boolean),
  uefi: Schema.optionalKey(Schema.Boolean),
}).annotate({ jsonSchemaExamples: [{ txt: true, uefi: true, raid: true }] })

export type PlanSpecsFeatures = Schema.Schema.Type<typeof PlanSpecsFeaturesSchema>

export const PlanSpecsSchema = Schema.Struct({
  cpus: Schema.optionalKey(Schema.Array(PlanSpecsCpusInnerSchema)),
  memory: Schema.optionalKey(PlanSpecsMemorySchema),
  drives: Schema.optionalKey(Schema.Array(PlanSpecsDrivesInnerSchema)),
  nics: Schema.optionalKey(Schema.Array(PlanSpecsNicsInnerSchema)),
  features: Schema.optionalKey(PlanSpecsFeaturesSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type PlanSpecs = Schema.Schema.Type<typeof PlanSpecsSchema>

export const PlanTypeSchema = Schema.Literals([
  'standard',
  'workload_optimized',
  'custom',
]).annotate({ description: 'The plan type' })

export type PlanType = Schema.Schema.Type<typeof PlanTypeSchema>

export const PlanSchema = Schema.Struct({
  available_in: Schema.optionalKey(
    Schema.Array(PlanAvailableInInnerSchema).annotate({
      description:
        'Shows which facilities the plan is available in, and the facility-based price if it is different from the default price.',
    }),
  ),
  available_in_metros: Schema.optionalKey(
    Schema.Array(PlanAvailableInMetrosInnerSchema).annotate({
      description:
        'Shows which metros the plan is available in, and the metro-based price if it is different from the default price.',
    }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Categories of the plan, like compute or storage. A Plan can belong to multiple categories.',
    }),
  ),
  class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['m3.large.x86'] })),
  description: Schema.optionalKey(Schema.String),
  deployment_types: Schema.optionalKey(
    Schema.Array(PlanDeploymentTypesInnerSchema).check(Schema.isMinLength(0), Schema.isUnique()),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  legacy: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Deprecated. Always return false' }),
  ),
  line: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  pricing: Schema.optionalKey(Schema.Struct({})),
  slug: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['m3.large.x86'] })),
  specs: Schema.optionalKey(PlanSpecsSchema),
  type: Schema.optionalKey(PlanTypeSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type Plan = Schema.Schema.Type<typeof PlanSchema>

export const IPAssignmentMetroSchema = (() => {
  const M0 = MetroSchema
  const M1 = Schema.Struct({}).annotate({ description: 'The metro the IP address is in' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type IPAssignmentMetro = Schema.Schema.Type<typeof IPAssignmentMetroSchema>

export const ParentBlockSchema = Schema.Struct({
  cidr: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  href: Schema.optionalKey(Schema.String),
  netmask: Schema.optionalKey(Schema.String),
  network: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [{ netmask: 'netmask', cidr: 2, href: 'href', network: 'network' }],
})

export type ParentBlock = Schema.Schema.Type<typeof ParentBlockSchema>

export const IPAssignmentStateSchema = Schema.Literals(['pending', 'active', 'deleting']).annotate({
  description:
    'Only set when this is a Metal Gateway Elastic IP Assignment.\n\nDescribes the current configuration state of this IP on the network.\n',
})

export type IPAssignmentState = Schema.Schema.Type<typeof IPAssignmentStateSchema>

export const IPAssignmentTypeSchema = Schema.Literal('IPAssignment')

export type IPAssignmentType = Schema.Schema.Type<typeof IPAssignmentTypeSchema>

export const IPAssignmentSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  address_family: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  assigned_to: Schema.optionalKey(HrefSchema),
  cidr: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  gateway: Schema.optionalKey(Schema.String),
  global_ip: Schema.optionalKey(Schema.Boolean),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  manageable: Schema.optionalKey(Schema.Boolean),
  management: Schema.optionalKey(Schema.Boolean),
  metro: Schema.optionalKey(IPAssignmentMetroSchema),
  netmask: Schema.optionalKey(Schema.String),
  network: Schema.optionalKey(Schema.String),
  parent_block: Schema.optionalKey(ParentBlockSchema),
  public: Schema.optionalKey(Schema.Boolean),
  state: Schema.optionalKey(IPAssignmentStateSchema),
  next_hop: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({
      description:
        'Only set when this is a Metal Gateway Elastic IP Assignment.\n\nThe IP address within the Metal Gateway to which requests to the Elastic IP are forwarded.\n',
    }),
  ),
  type: Schema.optionalKey(IPAssignmentTypeSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type IPAssignment = Schema.Schema.Type<typeof IPAssignmentSchema>

export const BondPortDataSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'ID of the bonding port' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the port interface for the bond ("bond0")' }),
  ),
}).annotate({ jsonSchemaExamples: [{ name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }] })

export type BondPortData = Schema.Schema.Type<typeof BondPortDataSchema>

export const PortDataSchema = Schema.Struct({
  mac: Schema.optionalKey(
    Schema.String.annotate({ description: 'MAC address is set for NetworkPort ports' }),
  ),
  bonded: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Bonded is true for NetworkPort ports in a bond and NetworkBondPort ports that are active',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ bonded: true, mac: 'mac' }] })

export type PortData = Schema.Schema.Type<typeof PortDataSchema>

export const PortTypeSchema = Schema.Literals(['NetworkPort', 'NetworkBondPort']).annotate({
  description:
    'Type is either "NetworkBondPort" for bond ports or "NetworkPort" for bondable ethernet ports',
})

export type PortType = Schema.Schema.Type<typeof PortTypeSchema>

export const PortNetworkTypeSchema = Schema.Literals([
  'layer2-bonded',
  'layer2-individual',
  'layer3',
  'hybrid',
  'hybrid-bonded',
]).annotate({ description: 'Composite network type of the bond' })

export type PortNetworkType = Schema.Schema.Type<typeof PortNetworkTypeSchema>

export const PortSchema = Schema.Struct({
  bond: Schema.optionalKey(BondPortDataSchema),
  data: Schema.optionalKey(PortDataSchema),
  disbond_operation_supported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not the bond can be broken on the port (when applicable).',
    }),
  ),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bond0'] })),
  type: Schema.optionalKey(PortTypeSchema),
  network_type: Schema.optionalKey(PortNetworkTypeSchema),
  native_virtual_network: Schema.optionalKey(VirtualNetworkSchema),
  virtual_networks: Schema.optionalKey(Schema.Array(HrefSchema)),
}).annotate({
  description:
    'Port is a hardware port associated with a reserved or instantiated hardware device.',
  jsonSchemaExamples: [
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

export type Port = Schema.Schema.Type<typeof PortSchema>

export const OperatingSystemSchema = Schema.Struct({
  distro: Schema.optionalKey(Schema.String),
  distro_label: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  licensed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Licenced OS is priced according to pricing property' }),
  ),
  name: Schema.optionalKey(Schema.String),
  preinstallable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Servers can be already preinstalled with OS in order to shorten provision time.',
    }),
  ),
  pricing: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'This object contains price per time unit and optional multiplier value if licence price depends on hardware plan or components (e.g. number of cores)',
    }),
  ),
  provisionable_on: Schema.optionalKey(Schema.Array(Schema.String)),
  slug: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
  default_operating_system: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Default operating system for the distro.',
      readOnly: true,
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type OperatingSystem = Schema.Schema.Type<typeof OperatingSystemSchema>

export const DeviceActionsInnerSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ name: 'name', type: 'type' }] })

export type DeviceActionsInner = Schema.Schema.Type<typeof DeviceActionsInnerSchema>

export const DeviceProjectLiteSchema = (() => {
  const M0 = HrefSchema
  const M1 = Schema.Struct({}).annotate({
    description: 'Lite version of project object when included',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DeviceProjectLite = Schema.Schema.Type<typeof DeviceProjectLiteSchema>

export const EventSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  interpolated: Schema.optionalKey(Schema.String),
  relationships: Schema.optionalKey(Schema.Array(HrefSchema)),
  state: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  modified_by: Schema.optionalKey(Schema.Struct({})),
  ip: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type Event = Schema.Schema.Type<typeof EventSchema>

export const DeviceStateSchema = Schema.Literals([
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
]).annotate({
  description:
    "The current state the instance is in.\n\n* When an instance is initially created it will be in the `queued` state until it is picked up by the provisioner.\n* Once provisioning has begun on the instance it's state will move to `provisioning`.\n* When an instance is deleted, it will move to `deprovisioning` state until the deprovision is completed and the instance state moves to `deleted`.\n* If an instance fails to provision or deprovision it will move to `failed` state.\n* Once an instance has completed provisioning it will move to `active` state.\n* If an instance is currently powering off or powering on it will move to `powering_off` or `powering_on` states respectively. \n* When the instance is powered off completely it will move to the `inactive` state.\n* When an instance is powered on completely it will move to the `active` state.\n* Using the reinstall action to install a new OS on the instance will cause the instance state to change to `reinstalling`.\n* When the reinstall action is complete the instance will move to `active` state.",
})

export type DeviceState = Schema.Schema.Type<typeof DeviceStateSchema>

export const PartitionSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  size: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ number: 3, size: 'size', label: 'label' }] })

export type Partition = Schema.Schema.Type<typeof PartitionSchema>

export const DiskSchema = Schema.Struct({
  device: Schema.optionalKey(Schema.String),
  wipeTable: Schema.optionalKey(Schema.Boolean),
  partitions: Schema.optionalKey(Schema.Array(PartitionSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type Disk = Schema.Schema.Type<typeof DiskSchema>

export const RaidSchema = Schema.Struct({
  devices: Schema.optionalKey(Schema.Array(Schema.String)),
  level: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [{ devices: ['devices', 'devices'], level: 'level', name: 'name' }],
})

export type Raid = Schema.Schema.Type<typeof RaidSchema>

export const MountSchema = Schema.Struct({
  device: Schema.optionalKey(Schema.String),
  format: Schema.optionalKey(Schema.String),
  point: Schema.optionalKey(Schema.String),
  options: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
    { format: 'format', options: ['options', 'options'], device: 'device', point: 'point' },
  ],
})

export type Mount = Schema.Schema.Type<typeof MountSchema>

export const FilesystemSchema = Schema.Struct({ mount: Schema.optionalKey(MountSchema) }).annotate({
  jsonSchemaExamples: [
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

export type Filesystem = Schema.Schema.Type<typeof FilesystemSchema>

export const StorageSchema = Schema.Struct({
  disks: Schema.optionalKey(Schema.Array(DiskSchema)),
  raid: Schema.optionalKey(Schema.Array(RaidSchema)),
  filesystems: Schema.optionalKey(Schema.Array(FilesystemSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type Storage = Schema.Schema.Type<typeof StorageSchema>

type DeviceType = {
  always_pxe?: boolean
  billing_cycle?: string
  bonding_mode?: number
  created_at?: string
  created_by?: Schema.Schema.Type<typeof DeviceCreatedBySchema>
  customdata?: { [key: string]: unknown }
  description?: string
  facility?: Schema.Schema.Type<typeof FacilitySchema>
  firmware_set_id?: string
  hardware_reservation?: Schema.Schema.Type<typeof HardwareReservationSchema>
  hostname?: string
  href?: string
  id?: string
  image_url?: string
  ip_addresses?: readonly Schema.Schema.Type<typeof IPAssignmentSchema>[]
  ipxe_script_url?: string
  iqn?: string
  locked?: boolean
  metro?: Schema.Schema.Type<typeof DeviceMetroSchema>
  network_frozen?: boolean
  network_ports?: readonly Schema.Schema.Type<typeof PortSchema>[]
  operating_system?: Schema.Schema.Type<typeof OperatingSystemSchema>
  actions?: readonly Schema.Schema.Type<typeof DeviceActionsInnerSchema>[]
  plan?: Schema.Schema.Type<typeof PlanSchema>
  project?: Schema.Schema.Type<typeof ProjectSchema>
  project_lite?: Schema.Schema.Type<typeof DeviceProjectLiteSchema>
  provisioning_events?: readonly Schema.Schema.Type<typeof EventSchema>[]
  provisioning_percentage?: number
  root_password?: string
  short_id?: string
  spot_instance?: boolean
  spot_price_max?: number
  ssh_keys?: readonly Schema.Schema.Type<typeof HrefSchema>[]
  state?: Schema.Schema.Type<typeof DeviceStateSchema>
  storage?: Schema.Schema.Type<typeof StorageSchema>
  switch_uuid?: string
  tags?: readonly string[]
  termination_time?: string
  updated_at?: string
  user?: string
  userdata?: string
  volumes?: readonly Schema.Schema.Type<typeof HrefSchema>[]
  sos?: string
}

export const DeviceSchema: Schema.Codec<DeviceType, unknown> = Schema.Struct({
  always_pxe: Schema.optionalKey(Schema.Boolean),
  billing_cycle: Schema.optionalKey(Schema.String),
  bonding_mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(DeviceCreatedBySchema),
  customdata: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(Schema.String),
  facility: Schema.optionalKey(FacilitySchema),
  firmware_set_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The UUID of the firmware set to associate with the device.',
    }),
  ),
  hardware_reservation: Schema.optionalKey(Schema.suspend(() => HardwareReservationSchema)),
  hostname: Schema.optionalKey(Schema.String),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  image_url: Schema.optionalKey(Schema.String),
  ip_addresses: Schema.optionalKey(Schema.Array(IPAssignmentSchema)),
  ipxe_script_url: Schema.optionalKey(Schema.String),
  iqn: Schema.optionalKey(Schema.String),
  locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Prevents accidental deletion of this resource when set to true.',
    }),
  ),
  metro: Schema.optionalKey(DeviceMetroSchema),
  network_frozen: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether network mode changes such as converting to/from Layer2 or Layer3 networking, bonding or disbonding network interfaces are permitted for the device.',
    }),
  ),
  network_ports: Schema.optionalKey(
    Schema.Array(PortSchema).annotate({
      description:
        'By default, servers at Equinix Metal are configured in a “bonded” mode using LACP (Link Aggregation Control Protocol). Each 2-NIC server is configured with a single bond (namely bond0) with both interfaces eth0 and eth1 as members of the bond in a default Layer 3 mode. Some device plans may have a different number of ports and bonds available.',
    }),
  ),
  operating_system: Schema.optionalKey(OperatingSystemSchema),
  actions: Schema.optionalKey(
    Schema.Array(DeviceActionsInnerSchema).annotate({
      description: 'Actions supported by the device instance.',
    }),
  ),
  plan: Schema.optionalKey(PlanSchema),
  project: Schema.optionalKey(ProjectSchema),
  project_lite: Schema.optionalKey(DeviceProjectLiteSchema),
  provisioning_events: Schema.optionalKey(Schema.Array(EventSchema)),
  provisioning_percentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Only visible while device provisioning' }),
  ),
  root_password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Root password is automatically generated when server is provisioned and it is removed after 24 hours',
    }),
  ),
  short_id: Schema.optionalKey(Schema.String),
  spot_instance: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the device is a spot instance.' }),
  ),
  spot_price_max: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The maximum price per hour you are willing to pay to keep this spot\ninstance.  If you are outbid, the termination will be set allowing two\nminutes before shutdown.',
    }),
  ),
  ssh_keys: Schema.optionalKey(Schema.Array(HrefSchema)),
  state: Schema.optionalKey(DeviceStateSchema),
  storage: Schema.optionalKey(StorageSchema),
  switch_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Switch short id. This can be used to determine if two devices are\nconnected to the same switch, for example.',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  termination_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "When the device will be terminated. If you don't supply timezone info, the timestamp is assumed to be in UTC.\n\nThis is commonly set in advance for\nephemeral spot market instances but this field may also be set with\non-demand and reservation instances to automatically delete the resource\nat a given time. The termination time can also be used to release a\nhardware reservation instance at a given time, keeping the reservation\nopen for other uses.  On a spot market device, the termination time will\nbe set automatically when outbid.",
      jsonSchemaExamples: ['2021-09-03T16:32:00+03:00'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user: Schema.optionalKey(Schema.String),
  userdata: Schema.optionalKey(Schema.String),
  volumes: Schema.optionalKey(Schema.Array(HrefSchema)),
  sos: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Hostname used to connect to the instance via the SOS (Serial over SSH) out-of-band console.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type Device = Schema.Schema.Type<typeof DeviceSchema>

type HardwareReservationType = {
  created_at?: string
  custom_rate?: number
  device?: Schema.Schema.Type<typeof DeviceSchema>
  facility?: Schema.Schema.Type<typeof FacilitySchema>
  href?: string
  id?: string
  need_of_service?: boolean
  plan?: Schema.Schema.Type<typeof PlanSchema>
  project?: Schema.Schema.Type<typeof ProjectSchema>
  provisionable?: boolean
  short_id?: string
  spare?: boolean
  switch_uuid?: string
  termination_time?: string
}

export const HardwareReservationSchema: Schema.Codec<HardwareReservationType, unknown> =
  Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    custom_rate: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description: 'Amount that will be charged for every billing_cycle.',
        jsonSchemaExamples: [1050.5],
      }),
    ),
    device: Schema.optionalKey(Schema.suspend(() => DeviceSchema)),
    facility: Schema.optionalKey(FacilitySchema),
    href: Schema.optionalKey(Schema.String),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    need_of_service: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this Device requires assistance from Equinix Metal.',
      }),
    ),
    plan: Schema.optionalKey(PlanSchema),
    project: Schema.optionalKey(ProjectSchema),
    provisionable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the reserved server is provisionable or not. Spare devices can't be provisioned unless they are activated first.",
      }),
    ),
    short_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Short version of the ID.' }),
    ),
    spare: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the Hardware Reservation is a spare. Spare Hardware Reservations are used when a Hardware Reservations requires service from Equinix Metal',
      }),
    ),
    switch_uuid: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Switch short id. This can be used to determine if two devices are connected to the same switch, for example.',
      }),
    ),
    termination_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Expiration date for the reservation.' }),
    ),
  }).annotate({
    jsonSchemaExamples: [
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

export type HardwareReservation = Schema.Schema.Type<typeof HardwareReservationSchema>

export const DeviceCreateInputBillingCycleSchema = Schema.Literals([
  'hourly',
  'daily',
  'monthly',
  'yearly',
]).annotate({ description: 'The billing cycle of the device.' })

export type DeviceCreateInputBillingCycle = Schema.Schema.Type<
  typeof DeviceCreateInputBillingCycleSchema
>

export const IPAddressAddressFamilySchema = Schema.Literals([4, 6]).annotate({
  description: 'Address Family for IP Address',
  jsonSchemaExamples: [4],
})

export type IPAddressAddressFamily = Schema.Schema.Type<typeof IPAddressAddressFamilySchema>

export const IPAddressSchema = Schema.Struct({
  address_family: Schema.optionalKey(IPAddressAddressFamilySchema),
  cidr: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Cidr Size for the IP Block created. Valid values depends on the operating system being provisioned. (28..32 for IPv4 addresses, 124..127 for IPv6 addresses)',
      jsonSchemaExamples: [28],
    }),
  ),
  ip_reservations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'UUIDs of any IP reservations to use when assigning IPs',
    }),
  ),
  public: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Address Type for IP Address',
    jsonSchemaExamples: [false],
  }),
})

export type IPAddress = Schema.Schema.Type<typeof IPAddressSchema>

export const SSHKeyInputSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ jsonSchemaExamples: [{ label: 'label', key: 'key', tags: ['tags', 'tags'] }] })

export type SSHKeyInput = Schema.Schema.Type<typeof SSHKeyInputSchema>

export const DeviceCreateInputSchema = Schema.Struct({
  always_pxe: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'When true, devices with a `custom_ipxe` OS will always boot to iPXE. The\ndefault setting of false ensures that iPXE will be used on only the\nfirst boot.',
  }),
  billing_cycle: Schema.optionalKey(DeviceCreateInputBillingCycleSchema),
  customdata: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed({}))).annotate({
    description:
      'Customdata is an arbitrary JSON value that can be accessed via the\nmetadata service.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Any description of the device or how it will be used. This may be used\nto inform other API consumers with project access.',
    }),
  ),
  features: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The features attribute allows you to optionally specify what features your server should have.\n\nIn the API shorthand syntax, all features listed are `required`:\n\n```\n{ "features": ["tpm"] }\n```\n\nAlternatively, if you do not require a certain feature, but would prefer to be assigned a server with that feature if there are any available, you may specify that feature with a `preferred` value. The request will not fail if we have no servers with that feature in our inventory. The API offers an alternative syntax for mixing preferred and required features:\n\n```\n{ "features": { "tpm": "required", "raid": "preferred" } }\n```\n\nThe request will only fail if there are no available servers matching the required `tpm` criteria.',
    }),
  ),
  hardware_reservation_id: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('')),
  ).annotate({
    description:
      'The Hardware Reservation UUID to provision. Alternatively, `next-available` can be specified to select from any of the available hardware reservations. An error will be returned if the requested reservation option is not available.\n\nSee [Reserved Hardware](https://metal.equinix.com/developers/docs/deploy/reserved/) for more details.',
    jsonSchemaExamples: ['next-available'],
  }),
  hostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hostname to use within the operating system. The same hostname may be used on multiple devices within a project.',
    }),
  ),
  ip_addresses: Schema.Array(IPAddressSchema)
    .pipe(
      Schema.withDecodingDefault(
        Effect.succeed([
          { address_family: 4, public: true },
          { address_family: 4, public: false },
          { address_family: 6, public: true },
        ]),
      ),
    )
    .annotate({
      description:
        'The `ip_addresses attribute will allow you to specify the addresses you want created with your device.\n\nThe default value configures public IPv4, public IPv6, and private IPv4.\n\nPrivate IPv4 address is required. When specifying `ip_addresses`, one of the array items must enable private IPv4.\n\nSome operating systems require public IPv4 address. In those cases you will receive an error message if public IPv4 is not enabled.\n\nFor example, to only configure your server with a private IPv4 address, you can send `{ "ip_addresses": [{ "address_family": 4, "public": false }] }`.\n\nIt is possible to request a subnet size larger than a `/30` by assigning addresses using the UUID(s) of ip_reservations in your project.\n\nFor example, `{ "ip_addresses": [..., {"address_family": 4, "public": true, "ip_reservations": ["uuid1", "uuid2"]}] }`\n\nTo access a server without public IPs, you can use our Out-of-Band console access (SOS) or proxy through another server in the project with public IPs enabled.',
    }),
  ipxe_script_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When set, the device will chainload an iPXE Script at boot fetched from the supplied URL.\n\nSee [Custom iPXE](https://metal.equinix.com/developers/docs/operating-systems/custom-ipxe/) for more details.',
      jsonSchemaExternalDocs: {
        url: 'https://metal.equinix.com/developers/docs/operating-systems/custom-ipxe/',
      },
    }),
  ),
  locked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the device should be locked, preventing accidental deletion.',
  }),
  network_frozen: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, this instance can not be converted to a different network type.',
    }),
  ),
  no_ssh_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Overrides default behaviour of attaching all of the organization members ssh keys and project ssh keys to device if no specific keys specified',
  }),
  operating_system: Schema.String.annotate({
    description:
      'The slug of the operating system to provision. Check the Equinix Metal operating system documentation for rules that may be imposed per operating system, including restrictions on IP address options and device plans.',
  }),
  plan: Schema.String.annotate({
    description: 'The slug of the device plan to provision.',
    jsonSchemaExamples: ['c3.large.x86'],
  }),
  private_ipv4_subnet_size: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(28)))
    .annotate({
      description:
        'Deprecated. Use ip_addresses. Subnet range for addresses allocated to this device.',
    }),
  project_ssh_keys: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description:
        "A list of UUIDs identifying the device parent project\nthat should be authorized to access this device (typically\nvia /root/.ssh/authorized_keys). These keys will also appear in the device metadata.\n\nIf no SSH keys are specified (`user_ssh_keys`, `project_ssh_keys`, and `ssh_keys` are all empty lists or omitted),\nall parent project keys, parent project members keys and organization members keys will be included. This behaviour can\nbe changed with 'no_ssh_keys' option to omit any SSH key being added.\n",
    }),
  ),
  public_ipv4_subnet_size: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(31)))
    .annotate({
      description:
        'Deprecated. Use ip_addresses. Subnet range for addresses allocated to this device. Your project must have addresses available for a non-default request.',
    }),
  spot_instance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Create a spot instance. Spot instances are created with a maximum bid price. If the bid price is not met, the spot instance will be terminated as indicated by the `termination_time` field.',
    }),
  ),
  spot_price_max: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The maximum amount to bid for a spot instance.',
      jsonSchemaExamples: [1.23],
    }),
  ),
  ssh_keys: Schema.optionalKey(
    Schema.Array(SSHKeyInputSchema).annotate({
      description:
        'A list of new or existing project ssh_keys\nthat should be authorized to access this device (typically\nvia /root/.ssh/authorized_keys). These keys will also\nappear in the device metadata.\n\nThese keys are added in addition to any keys defined by\n  `project_ssh_keys` and `user_ssh_keys`.\n',
    }),
  ),
  storage: Schema.optionalKey(StorageSchema),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  termination_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "When the device will be terminated. If you don't supply timezone info, the timestamp is assumed to be in UTC.\n\nThis is commonly set in advance for\nephemeral spot market instances but this field may also be set with\non-demand and reservation instances to automatically delete the resource\nat a given time. The termination time can also be used to release a\nhardware reservation instance at a given time, keeping the reservation\nopen for other uses.  On a spot market device, the termination time will\nbe set automatically when outbid.\n",
      jsonSchemaExamples: ['2021-09-03T16:32:00+03:00'],
    }),
  ),
  user_ssh_keys: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description:
        "A list of UUIDs identifying the users\nthat should be authorized to access this device (typically\nvia /root/.ssh/authorized_keys).  These keys will also\nappear in the device metadata.\n\nThe users must be members of the project or organization.\n\nIf no SSH keys are specified (`user_ssh_keys`, `project_ssh_keys`, and `ssh_keys` are all empty lists or omitted),\nall parent project keys, parent project members keys and organization members keys will be included. This behaviour can\nbe changed with 'no_ssh_keys' option to omit any SSH key being added.\n",
    }),
  ),
  userdata: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The userdata presented in the metadata service for this device.  Userdata is fetched and interpreted by the operating system installed on the device. Acceptable formats are determined by the operating system, with the exception of a special iPXE enabling syntax which is handled before the operating system starts.\n\nSee [Server User Data](https://metal.equinix.com/developers/docs/servers/user-data/) and [Provisioning with Custom iPXE](https://metal.equinix.com/developers/docs/operating-systems/custom-ipxe/#provisioning-with-custom-ipxe) for more details.',
      jsonSchemaExternalDocs: {
        url: 'https://metal.equinix.com/developers/docs/servers/user-data/',
      },
    }),
  ),
})

export type DeviceCreateInput = Schema.Schema.Type<typeof DeviceCreateInputSchema>

export const DeviceHealthRollupHealthRollupSchema = Schema.Literals([
  'ok',
  'warning',
  'critical',
]).annotate({ description: 'Health Status', readOnly: true })

export type DeviceHealthRollupHealthRollup = Schema.Schema.Type<
  typeof DeviceHealthRollupHealthRollupSchema
>

export const DeviceHealthRollupSchema = Schema.Struct({
  health_rollup: Schema.optionalKey(DeviceHealthRollupHealthRollupSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last update of health status.', readOnly: true }),
  ),
}).annotate({
  description: 'Represents a Device Health Status',
  jsonSchemaExamples: [{ health_rollup: null, updated_at: '2000-01-23T04:56:07.000+00:00' }],
})

export type DeviceHealthRollup = Schema.Schema.Type<typeof DeviceHealthRollupSchema>

export const FacilityInputSchema = Schema.Struct({
  facility: Schema.Array(Schema.String).annotate({
    description:
      'The datacenter where the device should be created.\n\nEither metro or facility must be provided.\n\nThe API will accept either a single facility `{ "facility": "f1" }`, or it can be instructed to create the device in the best available datacenter `{ "facility": "any" }`.\n\nAdditionally it is possible to set a prioritized location selection. For example `{ "facility": ["f3", "f2", "any"] }` can be used to prioritize `f3` and then `f2` before accepting `any` facility. If none of the facilities provided have availability for the requested device the request will fail.',
    jsonSchemaExamples: [['sv15']],
    jsonSchemaDeprecated: true,
  }),
})

export type FacilityInput = Schema.Schema.Type<typeof FacilityInputSchema>

export const DeviceCreateInFacilityInputSchema = (() => {
  const M0 = FacilityInputSchema
  const M1 = DeviceCreateInputSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DeviceCreateInFacilityInput = Schema.Schema.Type<
  typeof DeviceCreateInFacilityInputSchema
>

export const MetroInputSchema = Schema.Struct({
  metro: Schema.String.annotate({
    description:
      'Metro code or ID of where the instance should be provisioned in.\nEither metro or facility must be provided.',
    jsonSchemaExamples: ['sv'],
  }),
})

export type MetroInput = Schema.Schema.Type<typeof MetroInputSchema>

export const DeviceCreateInMetroInputSchema = (() => {
  const M0 = MetroInputSchema
  const M1 = DeviceCreateInputSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DeviceCreateInMetroInput = Schema.Schema.Type<typeof DeviceCreateInMetroInputSchema>

export const DeviceListSchema = Schema.Struct({
  devices: Schema.optionalKey(Schema.Array(DeviceSchema)),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type DeviceList = Schema.Schema.Type<typeof DeviceListSchema>

export const DeviceUpdateInputSchema = Schema.Struct({
  always_pxe: Schema.optionalKey(Schema.Boolean),
  billing_cycle: Schema.optionalKey(Schema.String),
  customdata: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(Schema.String),
  hostname: Schema.optionalKey(Schema.String),
  firmware_set_id: Schema.optionalKey(Schema.String),
  ipxe_script_url: Schema.optionalKey(Schema.String),
  locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the device should be locked, preventing accidental deletion.',
    }),
  ),
  network_frozen: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, this instance can not be converted to a different network type.',
    }),
  ),
  spot_instance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Can be set to false to convert a spot-market instance to on-demand.',
      jsonSchemaExternalDocs: {
        url: 'https://metal.equinix.com/developers/docs/deploy/spot-market/#converting-a-spot-market-server-to-on-demand',
      },
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  userdata: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type DeviceUpdateInput = Schema.Schema.Type<typeof DeviceUpdateInputSchema>

export const DeviceUsageSchema = Schema.Struct({
  quantity: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.String),
  unit: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ total: 'total', unit: 'unit', quantity: 'quantity' }] })

export type DeviceUsage = Schema.Schema.Type<typeof DeviceUsageSchema>

export const DeviceUsageListSchema = Schema.Struct({
  usages: Schema.optionalKey(Schema.Array(DeviceUsageSchema)),
}).annotate({
  jsonSchemaExamples: [
    {
      usages: [
        { total: 'total', unit: 'unit', quantity: 'quantity' },
        { total: 'total', unit: 'unit', quantity: 'quantity' },
      ],
    },
  ],
})

export type DeviceUsageList = Schema.Schema.Type<typeof DeviceUsageListSchema>

export const EmailSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  default: Schema.optionalKey(Schema.Boolean),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  verified: Schema.optionalKey(Schema.Boolean),
}).annotate({
  jsonSchemaExamples: [
    {
      default: true,
      address: 'address',
      verified: true,
      href: 'href',
      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  ],
})

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const EmailInputSchema = Schema.Struct({
  address: Schema.String,
  default: Schema.optionalKey(Schema.Boolean),
}).annotate({ jsonSchemaExamples: [{ default: true, address: 'address' }] })

export type EmailInput = Schema.Schema.Type<typeof EmailInputSchema>

export const EntitlementSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  feature_access: Schema.optionalKey(Schema.Struct({})),
  href: Schema.optionalKey(Schema.String),
  id: Schema.String.check(Schema.isUUID()),
  instance_quota: Schema.optionalKey(Schema.Struct({})),
  ip_quota: Schema.optionalKey(Schema.Struct({})),
  name: Schema.optionalKey(Schema.String),
  project_quota: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  slug: Schema.String,
  volume_limits: Schema.optionalKey(Schema.Struct({})),
  volume_quota: Schema.optionalKey(Schema.Struct({})),
  weight: Schema.Number.check(Schema.isInt()),
})

export type Entitlement = Schema.Schema.Type<typeof EntitlementSchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the error that caused the request to fail.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'An error message that contributed to the request failing.',
      }),
    ).annotate({ description: 'A list of errors that contributed to the request failing.' }),
  ),
}).annotate({
  description:
    'Error responses are included with 4xx and 5xx HTTP responses from the API service. Either "error" or "errors" will be set.',
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const EventListSchema = Schema.Struct({
  events: Schema.optionalKey(Schema.Array(EventSchema)),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type EventList = Schema.Schema.Type<typeof EventListSchema>

export const FabricServiceTokenRoleSchema = Schema.Literals(['primary', 'secondary']).annotate({
  description:
    'Either primary or secondary, depending on which interconnection the service token is associated to.',
})

export type FabricServiceTokenRole = Schema.Schema.Type<typeof FabricServiceTokenRoleSchema>

export const FabricServiceTokenServiceTokenTypeSchema = Schema.Literals([
  'a_side',
  'z_side',
]).annotate({
  description: "Either 'a_side' or 'z_side', depending on which type of Fabric VC was requested.",
})

export type FabricServiceTokenServiceTokenType = Schema.Schema.Type<
  typeof FabricServiceTokenServiceTokenTypeSchema
>

export const FabricServiceTokenStateSchema = Schema.Literals([
  'inactive',
  'active',
  'expired',
]).annotate({
  description:
    "The state of the service token that corresponds with the service\ntoken state on Fabric. An 'inactive' state refers to a token that has not been\nredeemed yet on the Fabric side, an 'active' state refers to a token that has\nalready been redeemed, and an 'expired' state refers to a token that has reached\nits expiry time.",
})

export type FabricServiceTokenState = Schema.Schema.Type<typeof FabricServiceTokenStateSchema>

export const FabricServiceTokenSchema = Schema.Struct({
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The expiration date and time of the Fabric service token. Once a service token is expired, it is no longer redeemable.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The UUID that can be used on the Fabric Portal to redeem either an A-Side or Z-Side Service Token.\nFor Fabric VCs (Metal Billed), this UUID will represent an A-Side Service Token, which will allow interconnections\nto be made from Equinix Metal to other Service Providers on Fabric. For Fabric VCs (Fabric Billed), this UUID will\nrepresent a Z-Side Service Token, which will allow interconnections to be made to connect an owned Fabric Port or \nVirtual Device to Equinix Metal.',
    }),
  ),
  max_allowed_speed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The maximum speed that can be selected on the Fabric Portal when configuring a interconnection with either \nan A-Side or Z-Side Service Token. For Fabric VCs (Metal Billed), this is what the billing is based off of, and can be one\nof the following options, '50mbps', '200mbps', '500mbps', '1gbps', '2gbps', '5gbps' or '10gbps'. For Fabric VCs\n(Fabric Billed), this will default to 10Gbps.",
      jsonSchemaExamples: [10000000000],
    }),
  ),
  role: Schema.optionalKey(FabricServiceTokenRoleSchema),
  service_token_type: Schema.optionalKey(FabricServiceTokenServiceTokenTypeSchema),
  state: Schema.optionalKey(FabricServiceTokenStateSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type FabricServiceToken = Schema.Schema.Type<typeof FabricServiceTokenSchema>

export const FacilityListSchema = Schema.Struct({
  facilities: Schema.optionalKey(Schema.Array(FacilitySchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type FacilityList = Schema.Schema.Type<typeof FacilityListSchema>

export const FirmwareSetSchema = Schema.Struct({
  uuid: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Firmware Set UUID',
    jsonSchemaExamples: ['0516463a-47ee-4809-9a66-ece8c740eed9'],
    readOnly: true,
  }),
  name: Schema.String.annotate({ description: 'Firmware Set Name', readOnly: true }),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Datetime when the block was created.', readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Datetime when the block was updated.', readOnly: true }),
  ),
  attributes: Schema.optionalKey(
    Schema.Array(AttributeSchema).annotate({ description: 'Represents a list of attributes' }),
  ),
  component_firmware: Schema.optionalKey(
    Schema.Array(ComponentSchema).annotate({ description: 'List of components versions' }),
  ),
}).annotate({
  description: 'Represents a Firmware Set',
  jsonSchemaExamples: [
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

export type FirmwareSet = Schema.Schema.Type<typeof FirmwareSetSchema>

export const FirmwareSetListSchema = Schema.Array(FirmwareSetSchema).annotate({
  description: 'Represents a list of FirmwareSets',
})

export type FirmwareSetList = Schema.Schema.Type<typeof FirmwareSetListSchema>

export const FirmwareSetListResponseSchema = Schema.Struct({
  page_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Max number of items returned in a page',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Page returned' }),
  ),
  page_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Items returned in current page' }),
  ),
  total_pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count of pages' }),
  ),
  total_record_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count of items' }),
  ),
  records: Schema.optionalKey(
    Schema.Array(FirmwareSetSchema).annotate({ description: 'Represents a list of FirmwareSets' }),
  ),
}).annotate({
  description: 'Represents collection of Firmware Sets',
  jsonSchemaExamples: [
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

export type FirmwareSetListResponse = Schema.Schema.Type<typeof FirmwareSetListResponseSchema>

export const FirmwareSetResponseSchema = Schema.Struct({
  record: Schema.optionalKey(FirmwareSetSchema),
}).annotate({
  description: 'Represents single Firmware set response',
  jsonSchemaExamples: [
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

export type FirmwareSetResponse = Schema.Schema.Type<typeof FirmwareSetResponseSchema>

export const GlobalBgpRangeListSchema = Schema.Struct({
  global_bgp_ranges: Schema.optionalKey(Schema.Array(GlobalBgpRangeSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type GlobalBgpRangeList = Schema.Schema.Type<typeof GlobalBgpRangeListSchema>

export const HardwareReservationListSchema = Schema.Struct({
  hardware_reservations: Schema.optionalKey(Schema.Array(HardwareReservationSchema)),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type HardwareReservationList = Schema.Schema.Type<typeof HardwareReservationListSchema>

export const IPAssignmentInputSchema = Schema.Struct({
  address: Schema.String,
  customdata: Schema.optionalKey(Schema.Struct({})),
}).annotate({ jsonSchemaExamples: [{ address: 'address', customdata: '{}' }] })

export type IPAssignmentInput = Schema.Schema.Type<typeof IPAssignmentInputSchema>

export const IPAssignmentListSchema = Schema.Struct({
  ip_addresses: Schema.optionalKey(Schema.Array(IPAssignmentSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type IPAssignmentList = Schema.Schema.Type<typeof IPAssignmentListSchema>

export const IPAvailabilitiesListSchema = Schema.Struct({
  available: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ jsonSchemaExamples: [{ available: ['available', 'available'] }] })

export type IPAvailabilitiesList = Schema.Schema.Type<typeof IPAvailabilitiesListSchema>

export const IPReservationFacilitySchema = (() => {
  const M0 = FacilitySchema
  const M1 = Schema.Struct({}).annotate({
    description:
      'The facility the IP reservation is in. If the facility the IP reservation was requested in is in a metro, a metro value will also be set, and the subsequent IP reservation can be used on a metro level. Can be null if requesting an IP reservation in a metro.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type IPReservationFacility = Schema.Schema.Type<typeof IPReservationFacilitySchema>

export const IPReservationMetroSchema = (() => {
  const M0 = MetroSchema
  const M1 = Schema.Struct({}).annotate({
    description:
      'The metro the IP reservation is in. As long as the IP reservation has a metro, it can be used on a metro level. Can be null if requesting an IP reservation in a facility that is not in a metro.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type IPReservationMetro = Schema.Schema.Type<typeof IPReservationMetroSchema>

export const IPReservationTypeSchema = Schema.Literals([
  'global_ipv4',
  'public_ipv4',
  'private_ipv4',
  'public_ipv6',
])

export type IPReservationType = Schema.Schema.Type<typeof IPReservationTypeSchema>

export const IPReservationSchema = Schema.StructWithRest(
  Schema.Struct({
    addon: Schema.optionalKey(Schema.Boolean),
    address: Schema.optionalKey(Schema.String),
    address_family: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    assignments: Schema.optionalKey(Schema.Array(IPAssignmentSchema)),
    available: Schema.optionalKey(Schema.String),
    bill: Schema.optionalKey(Schema.Boolean),
    cidr: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    customdata: Schema.optionalKey(Schema.Struct({})),
    enabled: Schema.optionalKey(Schema.Boolean),
    details: Schema.optionalKey(Schema.String),
    facility: Schema.optionalKey(IPReservationFacilitySchema),
    gateway: Schema.optionalKey(Schema.String),
    global_ip: Schema.optionalKey(Schema.Boolean),
    href: Schema.optionalKey(Schema.String),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    manageable: Schema.optionalKey(Schema.Boolean),
    management: Schema.optionalKey(Schema.Boolean),
    metal_gateway: Schema.optionalKey(MetalGatewayLiteSchema),
    metro: Schema.optionalKey(IPReservationMetroSchema),
    netmask: Schema.optionalKey(Schema.String),
    network: Schema.optionalKey(Schema.String),
    project: Schema.optionalKey(ProjectSchema),
    project_lite: Schema.optionalKey(HrefSchema),
    requested_by: Schema.optionalKey(HrefSchema),
    public: Schema.optionalKey(Schema.Boolean),
    state: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(Schema.Array(Schema.String)),
    type: IPReservationTypeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'addon',
        'address',
        'address_family',
        'assignments',
        'available',
        'bill',
        'cidr',
        'created_at',
        'customdata',
        'enabled',
        'details',
        'facility',
        'gateway',
        'global_ip',
        'href',
        'id',
        'manageable',
        'management',
        'metal_gateway',
        'metro',
        'netmask',
        'network',
        'project',
        'project_lite',
        'requested_by',
        'public',
        'state',
        'tags',
        'type',
      ].includes(key),
    ),
  ),
)

export type IPReservation = Schema.Schema.Type<typeof IPReservationSchema>

export const IPReservationListIpAddressesInnerSchema = Schema.Union([
  IPReservationSchema,
  VrfIpReservationSchema,
])

export type IPReservationListIpAddressesInner = Schema.Schema.Type<
  typeof IPReservationListIpAddressesInnerSchema
>

export const IPReservationListSchema = Schema.Struct({
  ip_addresses: Schema.optionalKey(Schema.Array(IPReservationListIpAddressesInnerSchema)),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type IPReservationList = Schema.Schema.Type<typeof IPReservationListSchema>

export const IPReservationRequestInputSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  customdata: Schema.optionalKey(Schema.Struct({})),
  details: Schema.optionalKey(Schema.String),
  facility: Schema.optionalKey(Schema.String),
  fail_on_approval_required: Schema.optionalKey(Schema.Boolean),
  metro: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The code of the metro you are requesting the IP reservation in.',
      jsonSchemaExamples: ['SV'],
    }),
  ),
  quantity: Schema.Number.check(Schema.isInt()),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.String,
})

export type IPReservationRequestInput = Schema.Schema.Type<typeof IPReservationRequestInputSchema>

export const InstancesBatchCreateInputBatchesInnerSchema = Schema.Struct({
  hostnames: Schema.optionalKey(Schema.Array(Schema.String)),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of devices to create in this batch. The hostname may contain an `{{index}}` placeholder, which will be replaced with the index of the device in the batch. For example, if the hostname is `device-{{index}}`, the first device in the batch will have the hostname `device-01`, the second device will have the hostname `device-02`, and so on.',
    }),
  ),
}).check(
  Schema.makeFilter((input) =>
    Schema.is(Schema.Union([DeviceCreateInMetroInputSchema, DeviceCreateInFacilityInputSchema]))(
      input,
    ),
  ),
)

export type InstancesBatchCreateInputBatchesInner = Schema.Schema.Type<
  typeof InstancesBatchCreateInputBatchesInnerSchema
>

export const InstancesBatchCreateInputSchema = Schema.Struct({
  batches: Schema.optionalKey(Schema.Array(InstancesBatchCreateInputBatchesInnerSchema)),
}).annotate({ jsonSchemaExamples: [{ batches: [null, null] }] })

export type InstancesBatchCreateInput = Schema.Schema.Type<typeof InstancesBatchCreateInputSchema>

export const InterconnectionModeSchema = Schema.Literals(['standard', 'tunnel']).annotate({
  description:
    "The mode of the interconnection (only relevant to Dedicated Ports). Shared connections won't have this field. Can be either 'standard' or 'tunnel'.\n  The default mode of an interconnection on a Dedicated Port is 'standard'. The mode can only be changed when there are no associated virtual circuits on the interconnection.\n  In tunnel mode, an 802.1q tunnel is added to a port to send/receive double tagged packets from server instances.",
  jsonSchemaExamples: ['standard'],
})

export type InterconnectionMode = Schema.Schema.Type<typeof InterconnectionModeSchema>

export const InterconnectionPortRoleSchema = Schema.Literals(['primary', 'secondary']).annotate({
  description: "Either 'primary' or 'secondary'.",
})

export type InterconnectionPortRole = Schema.Schema.Type<typeof InterconnectionPortRoleSchema>

export const InterconnectionPortStatusSchema = Schema.Literals([
  'requested',
  'active',
  'deleting',
  'expired',
  'delete_failed',
]).annotate({
  description:
    "For both Fabric VCs and Dedicated Ports, this will be 'requested' on creation and 'deleting' on deletion. Once the Fabric VC has found its corresponding Fabric connection, this will turn to 'active'. For Dedicated Ports, once the dedicated port is associated, this will also turn to 'active'. For Fabric VCs, this can turn into an 'expired' state if the service token associated is expired.",
})

export type InterconnectionPortStatus = Schema.Schema.Type<typeof InterconnectionPortStatusSchema>

export const VlanVirtualCircuitStatusSchema = Schema.Literals([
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
]).annotate({
  description:
    "The status of a Virtual Circuit is always 'pending' on creation. The status can turn to 'Waiting on Customer VLAN' if a Metro VLAN was not set yet on the Virtual Circuit and is the last step needed for full activation. For Dedicated interconnections, as long as the Dedicated Port has been associated to the Virtual Circuit and a NNI VNID has been set, it will turn to 'waiting_on_customer_vlan'. For Fabric VCs, it will only change to 'waiting_on_customer_vlan' once the corresponding Fabric connection has been found on the Fabric side. If the Fabric service token associated with the Virtual Circuit hasn't been redeemed on Fabric within the expiry time, it will change to an `expired` status. Once a Metro VLAN is set on the Virtual Circuit (which for Fabric VCs, can be set on creation of a Fabric VC) and the necessary set up is done, it will turn into 'Activating' status as it tries to activate the Virtual Circuit. Once the Virtual Circuit fully activates and is configured on the switch, it will turn to staus 'active'. For Fabric VCs (Metal Billed), we will start billing the moment the status of the Virtual Circuit turns to 'active'. If there are any changes to the VLAN after the Virtual Circuit is in an 'active' status, the status will show 'changing_vlan' if a new VLAN has been provided, or 'deactivating' if we are removing the VLAN. When a deletion request is issued for the Virtual Circuit, it will move to a 'deleting' status, and we will immediately unconfigure the switch for the Virtual Circuit and issue a deletion on any associated Fabric connections. Any associated Metro VLANs on the virtual circuit will also be unassociated after the switch has been successfully unconfigured. If there are any associated Fabric connections, we will only fully delete the Virtual Circuit once we have checked that the Fabric connection was fully deprovisioned on Fabric.",
})

export type VlanVirtualCircuitStatus = Schema.Schema.Type<typeof VlanVirtualCircuitStatusSchema>

export const VlanVirtualCircuitTypeSchema = Schema.Literal('vlan')

export type VlanVirtualCircuitType = Schema.Schema.Type<typeof VlanVirtualCircuitTypeSchema>

export const VlanVirtualCircuitSchema = Schema.Struct({
  bill: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'True if the Virtual Circuit is being billed. Currently, only Virtual Circuits of Fabric VCs (Metal Billed) will be billed. Usage will start the first time the Virtual Circuit becomes active, and will not stop until it is deleted from Metal.',
  }),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  nni_vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  port: Schema.optionalKey(HrefSchema),
  project: Schema.optionalKey(HrefSchema),
  speed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'For Virtual Circuits on shared and dedicated connections, this speed should match the one set on their Interconnection Ports. For Virtual Circuits on Fabric VCs (both Metal and Fabric Billed) that have found their corresponding Fabric connection, this is the actual speed of the interconnection that was configured when setting up the interconnection on the Fabric Portal. Details on Fabric VCs are included in the specification as a developer preview and is generally unavailable. Please contact our Support team for more details.',
    }),
  ),
  status: Schema.optionalKey(VlanVirtualCircuitStatusSchema),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.optionalKey(VlanVirtualCircuitTypeSchema),
  virtual_network: Schema.optionalKey(HrefSchema),
  vnid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type VlanVirtualCircuit = Schema.Schema.Type<typeof VlanVirtualCircuitSchema>

export const VirtualCircuitSchema = Schema.Union([
  VlanVirtualCircuitSchema,
  VrfVirtualCircuitSchema,
])

export type VirtualCircuit = Schema.Schema.Type<typeof VirtualCircuitSchema>

export const InterconnectionPortSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  organization: Schema.optionalKey(HrefSchema),
  role: Schema.optionalKey(InterconnectionPortRoleSchema),
  status: Schema.optionalKey(InterconnectionPortStatusSchema),
  switch_id: Schema.optionalKey(Schema.String.annotate({ description: "A switch 'short ID'" })),
  virtual_circuits: Schema.optionalKey(Schema.Array(VirtualCircuitSchema)),
  name: Schema.optionalKey(Schema.String),
  speed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  link_status: Schema.optionalKey(Schema.String),
  href: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type InterconnectionPort = Schema.Schema.Type<typeof InterconnectionPortSchema>

export const InterconnectionRedundancySchema = Schema.Literals(['primary', 'redundant']).annotate({
  description:
    "Either 'primary', meaning a single interconnection, or 'redundant', meaning a redundant interconnection.",
})

export type InterconnectionRedundancy = Schema.Schema.Type<typeof InterconnectionRedundancySchema>

export const InterconnectionTypeSchema = Schema.Literals(['shared', 'dedicated']).annotate({
  description:
    "The 'shared' type of interconnection refers to shared connections, or later also known as Fabric Virtual Connections (or Fabric VCs). The 'dedicated' type of interconnection refers to interconnections created with Dedicated Ports.",
})

export type InterconnectionType = Schema.Schema.Type<typeof InterconnectionTypeSchema>

export const InterconnectionSchema = Schema.Struct({
  contact_email: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  facility: Schema.optionalKey(HrefSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  metro: Schema.optionalKey(
    MetroSchema.annotate({
      description:
        'The location of where the shared or Dedicated Port is located. For interconnections with Dedicated Ports,\n  this will be the location of the Dedicated Ports. For Fabric VCs (Metal Billed), this is where interconnection will be originating from, as we pre-authorize the use of one of our shared ports\n  as the origin of the interconnection using A-Side service tokens. We only allow local connections for Fabric VCs (Metal Billed), so the destination location must be the same as the origin. For Fabric VCs (Fabric Billed), \n  this will be the destination of the interconnection. We allow remote connections for Fabric VCs (Fabric Billed), so the origin of the interconnection can be a different metro set here.',
    }),
  ),
  mode: Schema.optionalKey(InterconnectionModeSchema),
  name: Schema.optionalKey(Schema.String),
  organization: Schema.optionalKey(HrefSchema),
  ports: Schema.optionalKey(
    Schema.Array(InterconnectionPortSchema).annotate({
      description:
        'For Fabric VCs, these represent Virtual Port(s) created for the interconnection. For dedicated interconnections, these represent the Dedicated Port(s).',
    }),
  ),
  redundancy: Schema.optionalKey(InterconnectionRedundancySchema),
  service_tokens: Schema.optionalKey(
    Schema.Array(FabricServiceTokenSchema).annotate({
      description:
        'For Fabric VCs (Metal Billed), this will show details of the A-Side service tokens issued for the interconnection. For Fabric VCs (Fabric Billed), this will show the details of the Z-Side service tokens issued for the interconnection. Dedicated interconnections will not have any service tokens issued. There will be one per interconnection, so for redundant interconnections, there should be two service tokens issued.',
    }),
  ),
  speed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "For interconnections on Dedicated Ports and shared connections, this represents the interconnection's speed in bps. For Fabric VCs, this field refers to the maximum speed of the interconnection in bps. This value will default to 10Gbps for Fabric VCs (Fabric Billed).",
      jsonSchemaExamples: [10000000000],
    }),
  ),
  status: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  token: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'This token is used for shared interconnections to be used as the Fabric Token. This field is entirely deprecated.',
    }),
  ),
  type: Schema.optionalKey(InterconnectionTypeSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  requested_by: Schema.optionalKey(HrefSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type Interconnection = Schema.Schema.Type<typeof InterconnectionSchema>

export const InterconnectionListSchema = Schema.Struct({
  interconnections: Schema.optionalKey(Schema.Array(InterconnectionSchema)),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type InterconnectionList = Schema.Schema.Type<typeof InterconnectionListSchema>

export const InterconnectionPortListSchema = Schema.Struct({
  ports: Schema.optionalKey(Schema.Array(InterconnectionPortSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type InterconnectionPortList = Schema.Schema.Type<typeof InterconnectionPortListSchema>

export const InterconnectionUpdateInputSchema = Schema.Struct({
  contact_email: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  mode: Schema.optionalKey(InterconnectionModeSchema),
  name: Schema.optionalKey(Schema.String),
  redundancy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Updating from 'redundant' to 'primary' will remove a secondary port, while updating from 'primary' to 'redundant' will add one.",
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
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

export type InterconnectionUpdateInput = Schema.Schema.Type<typeof InterconnectionUpdateInputSchema>

export const InvitationRolesInnerSchema = Schema.Literals([
  'admin',
  'billing',
  'collaborator',
  'limited_collaborator',
])

export type InvitationRolesInner = Schema.Schema.Type<typeof InvitationRolesInnerSchema>

export const InvitationSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  invitation: Schema.optionalKey(HrefSchema),
  invited_by: Schema.optionalKey(HrefSchema),
  invitee: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  nonce: Schema.optionalKey(Schema.String),
  organization: Schema.optionalKey(HrefSchema),
  projects: Schema.optionalKey(Schema.Array(HrefSchema)),
  roles: Schema.optionalKey(Schema.Array(InvitationRolesInnerSchema)),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type Invitation = Schema.Schema.Type<typeof InvitationSchema>

export const InvitationInputSchema = Schema.Struct({
  invitee: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ),
  message: Schema.optionalKey(Schema.String),
  organization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  projects_ids: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  roles: Schema.optionalKey(Schema.Array(InvitationRolesInnerSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type InvitationInput = Schema.Schema.Type<typeof InvitationInputSchema>

export const MembershipSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project: Schema.optionalKey(HrefSchema),
  roles: Schema.optionalKey(Schema.Array(Schema.String)),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user: Schema.optionalKey(HrefSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type Membership = Schema.Schema.Type<typeof MembershipSchema>

export const InvitationListSchema = Schema.Struct({
  invitations: Schema.optionalKey(Schema.Array(MembershipSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type InvitationList = Schema.Schema.Type<typeof InvitationListSchema>

export const LineItemSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  currency: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  details: Schema.optionalKey(Schema.String),
  plan: Schema.optionalKey(PlanSchema),
  unit: Schema.optionalKey(Schema.String),
  unit_price: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type LineItem = Schema.Schema.Type<typeof LineItemSchema>

export const ProjectIdNameSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ name: 'name', id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }] })

export type ProjectIdName = Schema.Schema.Type<typeof ProjectIdNameSchema>

export const InvoiceSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  balance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  created_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  credit_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  credits_applied: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['USD'] })),
  due_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  items: Schema.optionalKey(Schema.Array(LineItemSchema)),
  number: Schema.optionalKey(Schema.String),
  project: Schema.optionalKey(ProjectIdNameSchema),
  reference_number: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  target_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const InvoiceListSchema = Schema.Struct({
  invoices: Schema.optionalKey(Schema.Array(InvoiceSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type InvoiceList = Schema.Schema.Type<typeof InvoiceListSchema>

export const LicenseSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  license_key: Schema.optionalKey(Schema.String),
  licensee_product: Schema.optionalKey(HrefSchema),
  project: Schema.optionalKey(HrefSchema),
  size: Schema.optionalKey(Schema.Number),
}).annotate({
  jsonSchemaExamples: [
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

export type License = Schema.Schema.Type<typeof LicenseSchema>

export const LicenseCreateInputSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  licensee_product_id: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(Schema.Number),
}).annotate({
  jsonSchemaExamples: [
    {
      size: 0.8008281904610115,
      licensee_product_id: 'licensee_product_id',
      description: 'description',
    },
  ],
})

export type LicenseCreateInput = Schema.Schema.Type<typeof LicenseCreateInputSchema>

export const LicenseListSchema = Schema.Struct({
  licenses: Schema.optionalKey(Schema.Array(LicenseSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type LicenseList = Schema.Schema.Type<typeof LicenseListSchema>

export const LicenseUpdateInputSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(Schema.Number),
}).annotate({ jsonSchemaExamples: [{ size: 0.8008281904610115, description: 'description' }] })

export type LicenseUpdateInput = Schema.Schema.Type<typeof LicenseUpdateInputSchema>

export const MembershipInputSchema = Schema.Struct({
  role: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ jsonSchemaExamples: [{ role: ['role', 'role'] }] })

export type MembershipInput = Schema.Schema.Type<typeof MembershipInputSchema>

export const MembershipListSchema = Schema.Struct({
  memberships: Schema.optionalKey(Schema.Array(MembershipSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type MembershipList = Schema.Schema.Type<typeof MembershipListSchema>

export const MetadataNetworkNetworkBondingSchema = Schema.Struct({
  link_aggregation: Schema.optionalKey(Schema.String),
  mac: Schema.optionalKey(Schema.String),
  mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ jsonSchemaExamples: [{ link_aggregation: 'link_aggregation', mode: 0, mac: 'mac' }] })

export type MetadataNetworkNetworkBonding = Schema.Schema.Type<
  typeof MetadataNetworkNetworkBondingSchema
>

export const MetadataNetworkNetworkSchema = Schema.Struct({
  bonding: Schema.optionalKey(MetadataNetworkNetworkBondingSchema),
}).annotate({
  jsonSchemaExamples: [{ bonding: { link_aggregation: 'link_aggregation', mode: 0, mac: 'mac' } }],
})

export type MetadataNetworkNetwork = Schema.Schema.Type<typeof MetadataNetworkNetworkSchema>

export const MetadataNetworkSchema = Schema.Struct({
  addresses: Schema.optionalKey(Schema.Array(Schema.String)),
  interfaces: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  network: Schema.optionalKey(MetadataNetworkNetworkSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      addresses: ['addresses', 'addresses'],
      interfaces: ['{}', '{}'],
      network: { bonding: { link_aggregation: 'link_aggregation', mode: 0, mac: 'mac' } },
    },
  ],
})

export type MetadataNetwork = Schema.Schema.Type<typeof MetadataNetworkSchema>

export const MetadataSchema = Schema.Struct({
  class: Schema.optionalKey(Schema.String),
  customdata: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  facility: Schema.optionalKey(
    Schema.String.annotate({ description: 'The facility code of the instance' }),
  ),
  hostname: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  iqn: Schema.optionalKey(Schema.String),
  metro: Schema.optionalKey(
    Schema.String.annotate({ description: 'The metro code of the instance' }),
  ),
  network: Schema.optionalKey(MetadataNetworkSchema),
  operating_system: Schema.optionalKey(Schema.Struct({})),
  plan: Schema.optionalKey(
    Schema.String.annotate({ description: 'The plan slug of the instance' }),
  ),
  private_subnets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'An array of the private subnets' }),
  ),
  reserved: Schema.optionalKey(Schema.Boolean),
  specs: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The specs of the plan version of the instance' }),
  ),
  ssh_keys: Schema.optionalKey(Schema.Array(Schema.String)),
  switch_short_id: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(DeviceStateSchema),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  volumes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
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

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const MetalGatewaySchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(HrefSchema),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  ip_reservation: Schema.optionalKey(IPReservationSchema),
  project: Schema.optionalKey(ProjectSchema),
  state: Schema.optionalKey(MetalGatewayStateSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  virtual_network: Schema.optionalKey(VirtualNetworkSchema),
})

export type MetalGateway = Schema.Schema.Type<typeof MetalGatewaySchema>

export const MetalGatewayCreateInputSchema = Schema.Struct({
  ip_reservation_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The UUID of an IP reservation that belongs to the same project as where the metal gateway will be created in. This field is required unless the private IPv4 subnet size is specified.',
    }),
  ),
  private_ipv4_subnet_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The subnet size (8, 16, 32, 64, or 128) of the private IPv4 reservation that will be created for the metal gateway. This field is required unless a project IP reservation was specified.\n          Please keep in mind that the number of private metal gateway ranges are limited per project. If you would like to increase the limit per project, please contact support for assistance.',
    }),
  ),
  virtual_network_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The UUID of a metro virtual network that belongs to the same project as where the metal gateway will be created in.',
  }),
})

export type MetalGatewayCreateInput = Schema.Schema.Type<typeof MetalGatewayCreateInputSchema>

export const MetalGatewayElasticIpCreateInputSchema = Schema.Struct({
  address: Schema.String.annotate({
    description:
      "An IP address (or IP Address range) contained within one of the project's IP Reservations",
    jsonSchemaExamples: ['147.75.234.8/31'],
  }),
  next_hop: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
    ),
  ).annotate({
    description: "An IP address contained within the Metal Gateways' IP Reservation range.",
    jsonSchemaExamples: ['192.168.12.13'],
  }),
  customdata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Optional User-defined JSON object value.' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional list of User-defined tags. Can be used by users to provide additional details or context regarding the purpose or usage of this resource.',
      jsonSchemaExamples: [['NY', 'prod', 'public']],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      address: '147.75.234.8/31',
      next_hop: '192.168.12.13',
      customdata: { key: '' },
      tags: ['NY', 'prod', 'public'],
    },
  ],
})

export type MetalGatewayElasticIpCreateInput = Schema.Schema.Type<
  typeof MetalGatewayElasticIpCreateInputSchema
>

export const MetalGatewayListMetalGatewaysInnerSchema = Schema.Union([
  MetalGatewaySchema,
  VrfMetalGatewaySchema,
])

export type MetalGatewayListMetalGatewaysInner = Schema.Schema.Type<
  typeof MetalGatewayListMetalGatewaysInnerSchema
>

export const MetalGatewayListSchema = Schema.Struct({
  metal_gateways: Schema.optionalKey(Schema.Array(MetalGatewayListMetalGatewaysInnerSchema)),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type MetalGatewayList = Schema.Schema.Type<typeof MetalGatewayListSchema>

export const MetroListSchema = Schema.Struct({
  metros: Schema.optionalKey(Schema.Array(MetroSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type MetroList = Schema.Schema.Type<typeof MetroListSchema>

export const NewPasswordSchema = Schema.Struct({
  new_password: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ new_password: 'new_password' }] })

export type NewPassword = Schema.Schema.Type<typeof NewPasswordSchema>

export const OperatingSystemListSchema = Schema.Struct({
  operating_systems: Schema.optionalKey(Schema.Array(OperatingSystemSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type OperatingSystemList = Schema.Schema.Type<typeof OperatingSystemListSchema>

export const OrganizationInputSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  billing_address: Schema.optionalKey(AddressSchema),
  customdata: Schema.optionalKey(Schema.Struct({})),
  description: Schema.optionalKey(Schema.String),
  enforce_2fa_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
    }),
  ),
  logo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The logo for the organization; must be base64-encoded image data',
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  twitter: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type OrganizationInput = Schema.Schema.Type<typeof OrganizationInputSchema>

export const OrganizationListSchema = Schema.Struct({
  meta: Schema.optionalKey(MetaSchema),
  organizations: Schema.optionalKey(Schema.Array(OrganizationSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type OrganizationList = Schema.Schema.Type<typeof OrganizationListSchema>

export const PaymentMethodBillingAddressSchema = Schema.Struct({
  country_code_alpha2: Schema.optionalKey(Schema.String),
  postal_code: Schema.optionalKey(Schema.String),
  street_address: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      street_address: 'street_address',
      country_code_alpha2: 'country_code_alpha2',
      postal_code: 'postal_code',
    },
  ],
})

export type PaymentMethodBillingAddress = Schema.Schema.Type<
  typeof PaymentMethodBillingAddressSchema
>

export const PaymentMethodSchema = Schema.Struct({
  billing_address: Schema.optionalKey(PaymentMethodBillingAddressSchema),
  card_type: Schema.optionalKey(Schema.String),
  cardholder_name: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by_user: Schema.optionalKey(HrefSchema),
  default: Schema.optionalKey(Schema.Boolean),
  email: Schema.optionalKey(Schema.String),
  expiration_month: Schema.optionalKey(Schema.String),
  expiration_year: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  organization: Schema.optionalKey(HrefSchema),
  projects: Schema.optionalKey(Schema.Array(HrefSchema)),
  type: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const PaymentMethodCreateInputSchema = Schema.Struct({
  default: Schema.optionalKey(Schema.Boolean),
  name: Schema.String,
  nonce: Schema.String,
}).annotate({ jsonSchemaExamples: [{ default: true, name: 'name', nonce: 'nonce' }] })

export type PaymentMethodCreateInput = Schema.Schema.Type<typeof PaymentMethodCreateInputSchema>

export const PaymentMethodListSchema = Schema.Struct({
  payment_methods: Schema.optionalKey(Schema.Array(PaymentMethodSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type PaymentMethodList = Schema.Schema.Type<typeof PaymentMethodListSchema>

export const PaymentMethodUpdateInputSchema = Schema.Struct({
  billing_address: Schema.optionalKey(Schema.Struct({})),
  cardholder_name: Schema.optionalKey(Schema.String),
  default: Schema.optionalKey(Schema.Boolean),
  expiration_month: Schema.optionalKey(Schema.String),
  expiration_year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type PaymentMethodUpdateInput = Schema.Schema.Type<typeof PaymentMethodUpdateInputSchema>

export const PlanListSchema = Schema.Struct({
  plans: Schema.optionalKey(Schema.Array(PlanSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type PlanList = Schema.Schema.Type<typeof PlanListSchema>

export const PortAssignInputSchema = Schema.Struct({
  vnid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
      jsonSchemaExamples: ['1001'],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ vnid: '1001' }] })

export type PortAssignInput = Schema.Schema.Type<typeof PortAssignInputSchema>

export const PortConvertLayer3InputRequestIpsInnerSchema = Schema.Struct({
  address_family: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  public: Schema.optionalKey(Schema.Boolean),
}).annotate({ jsonSchemaExamples: [{ address_family: 0, public: true }] })

export type PortConvertLayer3InputRequestIpsInner = Schema.Schema.Type<
  typeof PortConvertLayer3InputRequestIpsInnerSchema
>

export const PortConvertLayer3InputSchema = Schema.Struct({
  request_ips: Schema.optionalKey(Schema.Array(PortConvertLayer3InputRequestIpsInnerSchema)),
}).annotate({
  jsonSchemaExamples: [
    {
      request_ips: [
        { address_family: 0, public: true },
        { address_family: 0, public: true },
      ],
    },
  ],
})

export type PortConvertLayer3Input = Schema.Schema.Type<typeof PortConvertLayer3InputSchema>

export const PortVlanAssignmentStateSchema = Schema.Literals(['assigned', 'unassigning'])

export type PortVlanAssignmentState = Schema.Schema.Type<typeof PortVlanAssignmentStateSchema>

export const PortVlanAssignmentSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  native: Schema.optionalKey(Schema.Boolean),
  port: Schema.optionalKey(HrefSchema),
  state: Schema.optionalKey(PortVlanAssignmentStateSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  virtual_network: Schema.optionalKey(HrefSchema),
  vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  jsonSchemaExamples: [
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

export type PortVlanAssignment = Schema.Schema.Type<typeof PortVlanAssignmentSchema>

export const PortVlanAssignmentBatchStateSchema = Schema.Literals([
  'queued',
  'in_progress',
  'completed',
  'failed',
])

export type PortVlanAssignmentBatchState = Schema.Schema.Type<
  typeof PortVlanAssignmentBatchStateSchema
>

export const PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema = Schema.Literals([
  'assigned',
  'unassigned',
])

export type PortVlanAssignmentBatchVlanAssignmentsInnerState = Schema.Schema.Type<
  typeof PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema
>

export const PortVlanAssignmentBatchVlanAssignmentsInnerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  native: Schema.optionalKey(Schema.Boolean),
  state: Schema.optionalKey(PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema),
  vlan: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  jsonSchemaExamples: [
    { vlan: 6, native: true, id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91', state: null },
  ],
})

export type PortVlanAssignmentBatchVlanAssignmentsInner = Schema.Schema.Type<
  typeof PortVlanAssignmentBatchVlanAssignmentsInnerSchema
>

export const PortVlanAssignmentBatchSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  error_messages: Schema.optionalKey(Schema.Array(Schema.String)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  port: Schema.optionalKey(PortSchema),
  quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  state: Schema.optionalKey(PortVlanAssignmentBatchStateSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  vlan_assignments: Schema.optionalKey(
    Schema.Array(PortVlanAssignmentBatchVlanAssignmentsInnerSchema),
  ),
  project: Schema.optionalKey(HrefSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type PortVlanAssignmentBatch = Schema.Schema.Type<typeof PortVlanAssignmentBatchSchema>

export const PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema = Schema.Struct({
  native: Schema.optionalKey(Schema.Boolean),
  state: Schema.optionalKey(PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema),
  vlan: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ vlan: 'vlan', native: true, state: null }] })

export type PortVlanAssignmentBatchCreateInputVlanAssignmentsInner = Schema.Schema.Type<
  typeof PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema
>

export const PortVlanAssignmentBatchCreateInputSchema = Schema.Struct({
  vlan_assignments: Schema.optionalKey(
    Schema.Array(PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      vlan_assignments: [
        { vlan: 'vlan', native: true, state: null },
        { vlan: 'vlan', native: true, state: null },
      ],
    },
  ],
})

export type PortVlanAssignmentBatchCreateInput = Schema.Schema.Type<
  typeof PortVlanAssignmentBatchCreateInputSchema
>

export const PortVlanAssignmentBatchListSchema = Schema.Struct({
  batches: Schema.optionalKey(Schema.Array(PortVlanAssignmentBatchSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type PortVlanAssignmentBatchList = Schema.Schema.Type<
  typeof PortVlanAssignmentBatchListSchema
>

export const PortVlanAssignmentListSchema = Schema.Struct({
  vlan_assignments: Schema.optionalKey(Schema.Array(PortVlanAssignmentSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type PortVlanAssignmentList = Schema.Schema.Type<typeof PortVlanAssignmentListSchema>

export const ProjectCreateFromRootInputTypeSchema = Schema.Literals(['default', 'vmce']).annotate({
  description:
    "The type of the project. If no type is specified the project type will automatically be `default` Projects of type 'vmce' are part of an in development feature and not available to all customers.",
})

export type ProjectCreateFromRootInputType = Schema.Schema.Type<
  typeof ProjectCreateFromRootInputTypeSchema
>

export const ProjectCreateFromRootInputSchema = Schema.Struct({
  customdata: Schema.optionalKey(Schema.Struct({})),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  ).annotate({
    description:
      'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
  }),
  organization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  payment_method_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(ProjectCreateFromRootInputTypeSchema),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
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

export type ProjectCreateFromRootInput = Schema.Schema.Type<typeof ProjectCreateFromRootInputSchema>

export const ProjectCreateInputSchema = Schema.Struct({
  customdata: Schema.optionalKey(Schema.Struct({})),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  ).annotate({
    description:
      'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
  }),
  payment_method_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(ProjectCreateFromRootInputTypeSchema),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
    {
      payment_method_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      name: 'name',
      customdata: '{}',
      type: null,
      tags: ['tags', 'tags'],
    },
  ],
})

export type ProjectCreateInput = Schema.Schema.Type<typeof ProjectCreateInputSchema>

export const ProjectListSchema = Schema.Struct({
  meta: Schema.optionalKey(MetaSchema),
  projects: Schema.optionalKey(Schema.Array(ProjectSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type ProjectList = Schema.Schema.Type<typeof ProjectListSchema>

export const ProjectUpdateInputSchema = Schema.Struct({
  backend_transfer_enabled: Schema.optionalKey(Schema.Boolean),
  customdata: Schema.optionalKey(Schema.Struct({})),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description:
        'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
    }),
  ),
  payment_method_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
    {
      payment_method_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      name: 'name',
      backend_transfer_enabled: true,
      customdata: '{}',
      tags: ['tags', 'tags'],
    },
  ],
})

export type ProjectUpdateInput = Schema.Schema.Type<typeof ProjectUpdateInputSchema>

export const ProjectUsageSchema = Schema.Struct({
  facility: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  plan: Schema.optionalKey(Schema.String),
  plan_version: Schema.optionalKey(Schema.String),
  price: Schema.optionalKey(Schema.String),
  quantity: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  unit: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type ProjectUsage = Schema.Schema.Type<typeof ProjectUsageSchema>

export const ProjectUsageListSchema = Schema.Struct({
  usages: Schema.optionalKey(Schema.Array(ProjectUsageSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type ProjectUsageList = Schema.Schema.Type<typeof ProjectUsageListSchema>

export const RecoveryCodeListSchema = Schema.Struct({
  recovery_codes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ jsonSchemaExamples: [{ recovery_codes: ['recovery_codes', 'recovery_codes'] }] })

export type RecoveryCodeList = Schema.Schema.Type<typeof RecoveryCodeListSchema>

export const SSHKeySchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  entity: Schema.optionalKey(HrefSchema),
  fingerprint: Schema.optionalKey(Schema.String),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  key: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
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

export type SSHKey = Schema.Schema.Type<typeof SSHKeySchema>

export const SSHKeyCreateInputSchema = Schema.Struct({
  instances_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'List of instance UUIDs to associate SSH key with, when empty array is sent all instances belonging\n      to entity will be included',
    }),
  ),
  key: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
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

export type SSHKeyCreateInput = Schema.Schema.Type<typeof SSHKeyCreateInputSchema>

export const SSHKeyListSchema = Schema.Struct({
  ssh_keys: Schema.optionalKey(Schema.Array(SSHKeySchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type SSHKeyList = Schema.Schema.Type<typeof SSHKeyListSchema>

export const SelfServiceReservationItemResponseSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  metro_code: Schema.optionalKey(Schema.String),
  metro_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  metro_name: Schema.optionalKey(Schema.String),
  plan_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  plan_name: Schema.optionalKey(Schema.String),
  plan_slug: Schema.optionalKey(Schema.String),
  plan_categories: Schema.optionalKey(Schema.Array(Schema.String)),
  quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  term: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type SelfServiceReservationItemResponse = Schema.Schema.Type<
  typeof SelfServiceReservationItemResponseSchema
>

export const SelfServiceReservationResponseSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  item: Schema.optionalKey(Schema.Array(SelfServiceReservationItemResponseSchema)),
  notes: Schema.optionalKey(Schema.String),
  organization: Schema.optionalKey(Schema.String),
  organization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  period: Schema.optionalKey(CreateSelfServiceReservationRequestPeriodSchema),
  project: Schema.optionalKey(Schema.String),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: Schema.optionalKey(Schema.String),
  total_cost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  jsonSchemaExamples: [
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

export type SelfServiceReservationResponse = Schema.Schema.Type<
  typeof SelfServiceReservationResponseSchema
>

export const SelfServiceReservationListSchema = Schema.Struct({
  reservations: Schema.optionalKey(Schema.Array(SelfServiceReservationResponseSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type SelfServiceReservationList = Schema.Schema.Type<typeof SelfServiceReservationListSchema>

export const SpotPricesPerBaremetalSchema = Schema.Struct({
  price: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
}).annotate({ jsonSchemaExamples: [{ price: 0.8008282 }] })

export type SpotPricesPerBaremetal = Schema.Schema.Type<typeof SpotPricesPerBaremetalSchema>

export const SpotPricesPerFacilitySchema = Schema.Struct({
  baremetal_0: Schema.optionalKey(SpotPricesPerBaremetalSchema),
  baremetal_1: Schema.optionalKey(SpotPricesPerBaremetalSchema),
  baremetal_2: Schema.optionalKey(SpotPricesPerBaremetalSchema),
  baremetal_2a: Schema.optionalKey(SpotPricesPerBaremetalSchema),
  baremetal_2a2: Schema.optionalKey(SpotPricesPerBaremetalSchema),
  baremetal_3: Schema.optionalKey(SpotPricesPerBaremetalSchema),
  baremetal_s: Schema.optionalKey(SpotPricesPerBaremetalSchema),
  'c2.medium.x86': Schema.optionalKey(SpotPricesPerBaremetalSchema),
  'm2.xlarge.x86': Schema.optionalKey(SpotPricesPerBaremetalSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type SpotPricesPerFacility = Schema.Schema.Type<typeof SpotPricesPerFacilitySchema>

export const SpotPricesPerNewFacilitySchema = Schema.Struct({
  baremetal_1e: Schema.optionalKey(SpotPricesPerBaremetalSchema),
}).annotate({ jsonSchemaExamples: [{ baremetal_1e: { price: 0.8008282 } }] })

export type SpotPricesPerNewFacility = Schema.Schema.Type<typeof SpotPricesPerNewFacilitySchema>

export const SpotPricesReportSchema = Schema.Struct({
  ams1: Schema.optionalKey(SpotPricesPerFacilitySchema),
  atl1: Schema.optionalKey(SpotPricesPerNewFacilitySchema),
  dfw1: Schema.optionalKey(SpotPricesPerNewFacilitySchema),
  ewr1: Schema.optionalKey(SpotPricesPerFacilitySchema),
  fra1: Schema.optionalKey(SpotPricesPerNewFacilitySchema),
  iad1: Schema.optionalKey(SpotPricesPerNewFacilitySchema),
  lax1: Schema.optionalKey(SpotPricesPerNewFacilitySchema),
  nrt1: Schema.optionalKey(SpotPricesPerFacilitySchema),
  ord1: Schema.optionalKey(SpotPricesPerNewFacilitySchema),
  sea1: Schema.optionalKey(SpotPricesPerNewFacilitySchema),
  sin1: Schema.optionalKey(SpotPricesPerNewFacilitySchema),
  sjc1: Schema.optionalKey(SpotPricesPerFacilitySchema),
  syd1: Schema.optionalKey(SpotPricesPerNewFacilitySchema),
  yyz1: Schema.optionalKey(SpotPricesPerNewFacilitySchema),
}).annotate({
  jsonSchemaExamples: [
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

export type SpotPricesReport = Schema.Schema.Type<typeof SpotPricesReportSchema>

export const SpotMarketPricesListSchema = Schema.Struct({
  spot_market_prices: Schema.optionalKey(SpotPricesReportSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type SpotMarketPricesList = Schema.Schema.Type<typeof SpotMarketPricesListSchema>

export const SpotMarketPricesPerMetroReportSchema = Schema.Struct({
  am: Schema.optionalKey(SpotPricesPerFacilitySchema),
  ch: Schema.optionalKey(SpotPricesPerFacilitySchema),
  da: Schema.optionalKey(SpotPricesPerFacilitySchema),
  la: Schema.optionalKey(SpotPricesPerFacilitySchema),
  ny: Schema.optionalKey(SpotPricesPerFacilitySchema),
  sg: Schema.optionalKey(SpotPricesPerFacilitySchema),
  sv: Schema.optionalKey(SpotPricesPerFacilitySchema),
}).annotate({
  jsonSchemaExamples: [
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

export type SpotMarketPricesPerMetroReport = Schema.Schema.Type<
  typeof SpotMarketPricesPerMetroReportSchema
>

export const SpotMarketPricesPerMetroListSchema = Schema.Struct({
  spot_market_prices: Schema.optionalKey(SpotMarketPricesPerMetroReportSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type SpotMarketPricesPerMetroList = Schema.Schema.Type<
  typeof SpotMarketPricesPerMetroListSchema
>

export const SpotMarketRequestMetroSchema = (() => {
  const M0 = MetroSchema
  const M1 = Schema.Struct({}).annotate({
    description: 'The metro the spot market request was created in',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SpotMarketRequestMetro = Schema.Schema.Type<typeof SpotMarketRequestMetroSchema>

export const SpotMarketRequestSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  devices_max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  devices_min: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  end_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  facilities: Schema.optionalKey(HrefSchema),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  instances: Schema.optionalKey(HrefSchema),
  max_bid_price: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  metro: Schema.optionalKey(SpotMarketRequestMetroSchema),
  project: Schema.optionalKey(HrefSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type SpotMarketRequest = Schema.Schema.Type<typeof SpotMarketRequestSchema>

export const SpotMarketRequestCreateInputInstanceParametersSchema = Schema.Struct({
  always_pxe: Schema.optionalKey(Schema.Boolean),
  billing_cycle: Schema.optionalKey(Schema.String),
  customdata: Schema.optionalKey(Schema.Struct({})),
  description: Schema.optionalKey(Schema.String),
  features: Schema.optionalKey(Schema.Array(Schema.String)),
  hostname: Schema.optionalKey(Schema.String),
  hostnames: Schema.optionalKey(Schema.Array(Schema.String)),
  locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the device should be locked, preventing accidental deletion.',
    }),
  ),
  no_ssh_keys: Schema.optionalKey(Schema.Boolean),
  operating_system: Schema.optionalKey(Schema.String),
  plan: Schema.optionalKey(Schema.String),
  private_ipv4_subnet_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  project_ssh_keys: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  public_ipv4_subnet_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  termination_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user_ssh_keys: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The UUIDs of users whose SSH keys should be included on the provisioned device.',
    }),
  ),
  userdata: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type SpotMarketRequestCreateInputInstanceParameters = Schema.Schema.Type<
  typeof SpotMarketRequestCreateInputInstanceParametersSchema
>

export const SpotMarketRequestCreateInputSchema = Schema.Struct({
  devices_max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  devices_min: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  end_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  facilities: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({ jsonSchemaDeprecated: true }),
  ),
  instance_parameters: Schema.optionalKey(SpotMarketRequestCreateInputInstanceParametersSchema),
  max_bid_price: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  metro: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The metro ID or code the spot market request will be created in.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
      facilities: ['046b6c7f-0b8a-43b9-b35d-6489e6daee91', '046b6c7f-0b8a-43b9-b35d-6489e6daee91'],
    },
  ],
})

export type SpotMarketRequestCreateInput = Schema.Schema.Type<
  typeof SpotMarketRequestCreateInputSchema
>

export const SpotMarketRequestListSchema = Schema.Struct({
  spot_market_requests: Schema.optionalKey(Schema.Array(SpotMarketRequestSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type SpotMarketRequestList = Schema.Schema.Type<typeof SpotMarketRequestListSchema>

export const SpotPricesDatapointsListSchema = Schema.Array(Schema.Number)

export type SpotPricesDatapointsList = Schema.Schema.Type<typeof SpotPricesDatapointsListSchema>

export const SpotPricesDatapointsSchema = Schema.Struct({
  datapoints: Schema.optionalKey(Schema.Array(SpotPricesDatapointsListSchema)),
}).annotate({ jsonSchemaExamples: [{ datapoints: [null, null] }] })

export type SpotPricesDatapoints = Schema.Schema.Type<typeof SpotPricesDatapointsSchema>

export const SpotPricesHistoryReportSchema = Schema.Struct({
  prices_history: Schema.optionalKey(SpotPricesDatapointsSchema),
}).annotate({ jsonSchemaExamples: [{ prices_history: { datapoints: [null, null] } }] })

export type SpotPricesHistoryReport = Schema.Schema.Type<typeof SpotPricesHistoryReportSchema>

export const SupportRequestInputPrioritySchema = Schema.Literals([
  'urgent',
  'high',
  'medium',
  'low',
])

export type SupportRequestInputPriority = Schema.Schema.Type<
  typeof SupportRequestInputPrioritySchema
>

export const SupportRequestInputSchema = Schema.Struct({
  device_id: Schema.optionalKey(Schema.String),
  message: Schema.String,
  priority: Schema.optionalKey(SupportRequestInputPrioritySchema),
  project_id: Schema.optionalKey(Schema.String),
  subject: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      device_id: 'device_id',
      project_id: 'project_id',
      subject: 'subject',
      message: 'message',
      priority: null,
    },
  ],
})

export type SupportRequestInput = Schema.Schema.Type<typeof SupportRequestInputSchema>

export const TransferRequestSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  project: Schema.optionalKey(HrefSchema),
  target_organization: Schema.optionalKey(HrefSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type TransferRequest = Schema.Schema.Type<typeof TransferRequestSchema>

export const TransferRequestInputSchema = Schema.Struct({
  target_organization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({
  jsonSchemaExamples: [{ target_organization_id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }],
})

export type TransferRequestInput = Schema.Schema.Type<typeof TransferRequestInputSchema>

export const TransferRequestListSchema = Schema.Struct({
  transfers: Schema.optionalKey(Schema.Array(TransferRequestSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type TransferRequestList = Schema.Schema.Type<typeof TransferRequestListSchema>

export const UpdateEmailInputSchema = Schema.Struct({
  default: Schema.optionalKey(Schema.Boolean),
}).annotate({ jsonSchemaExamples: [{ default: true }] })

export type UpdateEmailInput = Schema.Schema.Type<typeof UpdateEmailInputSchema>

export const UserCreateInputSchema = Schema.Struct({
  avatar: Schema.optionalKey(Schema.instanceOf(File)),
  company_name: Schema.optionalKey(Schema.String),
  company_url: Schema.optionalKey(Schema.String),
  customdata: Schema.optionalKey(Schema.Struct({})),
  emails: Schema.Array(EmailInputSchema),
  first_name: Schema.String,
  last_name: Schema.String,
  level: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  phone_number: Schema.optionalKey(Schema.String),
  social_accounts: Schema.optionalKey(Schema.Struct({})),
  timezone: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  two_factor_auth: Schema.optionalKey(Schema.String),
  verified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  invitation_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  nonce: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type UserCreateInput = Schema.Schema.Type<typeof UserCreateInputSchema>

export const UserdataSchema = Schema.Struct({
  userdata: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ userdata: 'userdata' }] })

export type Userdata = Schema.Schema.Type<typeof UserdataSchema>

export const UserListSchema = Schema.Struct({
  meta: Schema.optionalKey(MetaSchema),
  users: Schema.optionalKey(Schema.Array(UserSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type UserList = Schema.Schema.Type<typeof UserListSchema>

export const UserUpdateInputSchema = Schema.Struct({
  customdata: Schema.optionalKey(Schema.Struct({})),
  first_name: Schema.optionalKey(Schema.String),
  last_name: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  phone_number: Schema.optionalKey(Schema.String),
  timezone: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type UserUpdateInput = Schema.Schema.Type<typeof UserUpdateInputSchema>

export const VerifyEmailSchema = Schema.Struct({
  user_token: Schema.String.annotate({ description: 'User verification token', writeOnly: true }),
}).annotate({ jsonSchemaExamples: [{ user_token: 'user_token' }] })

export type VerifyEmail = Schema.Schema.Type<typeof VerifyEmailSchema>

export const VlanVirtualCircuitCreateInputSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  nni_vlan: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(4094),
    ),
  ),
  project_id: Schema.String.check(Schema.isUUID()),
  speed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "speed can be passed as integer number representing bps speed or string (e.g. '52m' or '100g' or '4 gbps')",
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  vnid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'A Virtual Network record UUID or the VNID of a Metro Virtual Network in your project (sent as integer).',
    }),
  ),
})

export type VlanVirtualCircuitCreateInput = Schema.Schema.Type<
  typeof VlanVirtualCircuitCreateInputSchema
>

export const VrfVirtualCircuitCreateInputSchema = Schema.Struct({
  customer_ip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
      jsonSchemaExamples: ['12.0.0.2'],
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  md5: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{10,20}$/)),
    ).annotate({
      description:
        'The plaintext BGP peering password shared by neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
    }),
  ),
  metal_ip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
      jsonSchemaExamples: ['12.0.0.1'],
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  nni_vlan: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(2),
    Schema.isLessThanOrEqualTo(4094),
  ),
  peer_asn: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The peer ASN that will be used with the VRF on the Virtual Circuit.',
  }),
  project_id: Schema.String.check(Schema.isUUID()),
  speed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "speed can be passed as integer number representing bps speed or string (e.g. '52m' or '100g' or '4 gbps')",
    }),
  ),
  subnet: Schema.String.annotate({
    description:
      'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP. The subnet specified must be contained within an already-defined IP Range for the VRF.',
    jsonSchemaExamples: ['12.0.0.0/30'],
  }),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  vrf: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The UUID of the VRF that will be associated with the Virtual Circuit.',
  }),
})

export type VrfVirtualCircuitCreateInput = Schema.Schema.Type<
  typeof VrfVirtualCircuitCreateInputSchema
>

export const VirtualCircuitCreateInputSchema = Schema.Union([
  VlanVirtualCircuitCreateInputSchema,
  VrfVirtualCircuitCreateInputSchema,
])

export type VirtualCircuitCreateInput = Schema.Schema.Type<typeof VirtualCircuitCreateInputSchema>

export const VirtualCircuitListSchema = Schema.Struct({
  virtual_circuits: Schema.optionalKey(Schema.Array(VirtualCircuitSchema)),
}).annotate({ jsonSchemaExamples: [{ virtual_circuits: [null, null] }] })

export type VirtualCircuitList = Schema.Schema.Type<typeof VirtualCircuitListSchema>

export const VlanVirtualCircuitUpdateInputSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  speed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Speed can be changed only if it is an interconnection on a Dedicated Port',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  vnid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A Virtual Network record UUID or the VNID of a Metro Virtual Network in your project.',
    }),
  ),
})

export type VlanVirtualCircuitUpdateInput = Schema.Schema.Type<
  typeof VlanVirtualCircuitUpdateInputSchema
>

export const VrfVirtualCircuitUpdateInputSchema = Schema.Struct({
  customer_ip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IP address from the subnet that will be used on the Customer side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Metal IP. By default, the last usable IP address in the subnet will be used.',
      jsonSchemaExamples: ['12.0.0.2'],
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  md5: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{10,20}$/),
    ).annotate({
      description:
        'The plaintext BGP peering password shared by neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
    }),
  ),
  metal_ip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IP address from the subnet that will be used on the Metal side. This parameter is optional, but if supplied, we will use the other usable IP address in the subnet as the Customer IP. By default, the first usable IP address in the subnet will be used.',
      jsonSchemaExamples: ['12.0.0.1'],
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  peer_asn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The peer ASN that will be used with the VRF on the Virtual Circuit.',
    }),
  ),
  speed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Speed can be changed only if it is an interconnection on a Dedicated Port',
    }),
  ),
  subnet: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The /30 or /31 subnet of one of the VRF IP Blocks that will be used with the VRF for the Virtual Circuit. This subnet does not have to be an existing VRF IP reservation, as we will create the VRF IP reservation on creation if it does not exist. The Metal IP and Customer IP must be IPs from this subnet. For /30 subnets, the network and broadcast IPs cannot be used as the Metal or Customer IP.',
      jsonSchemaExamples: ['12.0.0.0/30'],
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type VrfVirtualCircuitUpdateInput = Schema.Schema.Type<
  typeof VrfVirtualCircuitUpdateInputSchema
>

export const VirtualCircuitUpdateInputSchema = Schema.Union([
  VlanVirtualCircuitUpdateInputSchema,
  VrfVirtualCircuitUpdateInputSchema,
])

export type VirtualCircuitUpdateInput = Schema.Schema.Type<typeof VirtualCircuitUpdateInputSchema>

export const VirtualNetworkCreateInputSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  facility: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The UUID (or facility code) for the Facility in which to create this Virtual network.',
      jsonSchemaDeprecated: true,
    }),
  ),
  metro: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The UUID (or metro code) for the Metro in which to create this Virtual Network.',
    }),
  ),
  vxlan: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'VLAN ID between 2-3999. Must be unique for the project within the Metro in which this Virtual Network is being created. If no value is specified, the next-available VLAN ID in the range 1000-1999 will be automatically selected.',
      jsonSchemaExamples: [1099],
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
    {
      vxlan: 1099,
      metro: 'metro',
      description: 'description',
      facility: 'facility',
      tags: ['tags', 'tags'],
    },
  ],
})

export type VirtualNetworkCreateInput = Schema.Schema.Type<typeof VirtualNetworkCreateInputSchema>

export const VirtualNetworkListSchema = Schema.Struct({
  virtual_networks: Schema.optionalKey(Schema.Array(VirtualNetworkSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type VirtualNetworkList = Schema.Schema.Type<typeof VirtualNetworkListSchema>

export const VlanFabricVcCreateInputServiceTokenTypeSchema = Schema.Literals([
  'a_side',
  'z_side',
]).annotate({
  description:
    "Either 'a_side' or 'z_side'. Setting this field to 'a_side' will create an interconnection with Fabric VCs (Metal Billed). Setting this field to 'z_side' will create an interconnection with Fabric VCs (Fabric Billed). This is required when the 'type' is 'shared', but this is not applicable when the 'type' is 'dedicated'. This parameter is included in the specification as a developer preview and is generally unavailable. Please contact our Support team for more details.",
  jsonSchemaExamples: ['a_side'],
})

export type VlanFabricVcCreateInputServiceTokenType = Schema.Schema.Type<
  typeof VlanFabricVcCreateInputServiceTokenTypeSchema
>

export const VlanFabricVcCreateInputTypeSchema = Schema.Literal('shared').annotate({
  description: "When requesting for a Fabric VC, the value of this field should be 'shared'.",
})

export type VlanFabricVcCreateInputType = Schema.Schema.Type<
  typeof VlanFabricVcCreateInputTypeSchema
>

export const VlanFabricVcCreateInputSchema = Schema.Struct({
  contact_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description:
        'The preferred email used for communication and notifications about the Equinix Fabric interconnection. Required when using a Project API key. Optional and defaults to the primary user email address when using a User API key.',
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  metro: Schema.String.annotate({
    description:
      'A Metro ID or code. When creating Fabric VCs (Metal Billed), this is where interconnection will be originating from, as we pre-authorize the use of one of our shared ports as the origin of the interconnection using A-Side service tokens. We only allow local connections for Fabric VCs (Metal Billed), so the destination location must be the same as the origin. For Fabric VCs (Fabric Billed), or shared connections, this will be the destination of the interconnection. We allow remote connections for Fabric VCs (Fabric Billed), so the origin of the interconnection can be a different metro set here.',
  }),
  name: Schema.String,
  project: Schema.optionalKey(Schema.String),
  redundancy: Schema.String.annotate({ description: "Either 'primary' or 'redundant'." }),
  service_token_type: VlanFabricVcCreateInputServiceTokenTypeSchema,
  speed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "A interconnection speed, in bps, mbps, or gbps. For Fabric VCs, this represents the maximum speed of the interconnection. For Fabric VCs (Metal Billed), this can only be one of the following: \n''50mbps'', ''200mbps'', ''500mbps'', ''1gbps'', ''2gbps'', ''5gbps'' or ''10gbps'', and is required for creation. For Fabric VCs (Fabric Billed), this field will always default to ''10gbps'' even if it is not provided.\nFor example, ''500000000'', ''50m'', or' ''500mbps'' will all work as valid inputs.",
      jsonSchemaExamples: [10000000000],
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  type: VlanFabricVcCreateInputTypeSchema,
  vlans: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'A list of one or two metro-based VLANs that will be set on the virtual circuits of primary and/or secondary (if redundant) interconnections respectively when creating Fabric VCs. VLANs can also be set after the interconnection is created, but are required to fully activate the virtual circuits.',
      jsonSchemaExamples: [[1000, 1001]],
    }),
  ),
})

export type VlanFabricVcCreateInput = Schema.Schema.Type<typeof VlanFabricVcCreateInputSchema>

export const VrfCreateInputSchema = Schema.Struct({
  bgp_dynamic_neighbors_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggle to enable the dynamic bgp neighbors feature on the VRF',
    }),
  ),
  bgp_dynamic_neighbors_export_route_map: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggle to export the VRF route-map to the dynamic bgp neighbors',
    }),
  ),
  bgp_dynamic_neighbors_bfd_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Toggle BFD on dynamic bgp neighbors sessions' }),
  ),
  description: Schema.optionalKey(Schema.String),
  ip_ranges: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits.',
    }),
  ),
  local_asn: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  metro: Schema.String.annotate({
    description: 'The UUID (or metro code) for the Metro in which to create this VRF.',
  }),
  name: Schema.String,
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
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

export type VrfCreateInput = Schema.Schema.Type<typeof VrfCreateInputSchema>

export const VrfFabricVcCreateInputSchema = Schema.Struct({
  contact_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description:
        'The preferred email used for communication and notifications about the Equinix Fabric interconnection. Required when using a Project API key. Optional and defaults to the primary user email address when using a User API key.',
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  metro: Schema.String.annotate({
    description:
      'A Metro ID or code. When creating Fabric VCs (Metal Billed), this is where interconnection will be originating from, as we pre-authorize the use of one of our shared ports as the origin of the interconnection using A-Side service tokens. We only allow local connections for Fabric VCs (Metal Billed), so the destination location must be the same as the origin. For Fabric VCs (Fabric Billed), or shared connections, this will be the destination of the interconnection. We allow remote connections for Fabric VCs (Fabric Billed), so the origin of the interconnection can be a different metro set here.',
  }),
  name: Schema.String,
  project: Schema.optionalKey(Schema.String),
  redundancy: Schema.String.annotate({ description: "Either 'primary' or 'redundant'." }),
  service_token_type: VlanFabricVcCreateInputServiceTokenTypeSchema,
  speed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "A interconnection speed, in bps, mbps, or gbps. For Fabric VCs, this represents the maximum speed of the interconnection. For Fabric VCs (Metal Billed), this can only be one of the following: \n''50mbps'', ''200mbps'', ''500mbps'', ''1gbps'', ''2gbps'', ''5gbps'' or ''10gbps'', and is required for creation. For Fabric VCs (Fabric Billed), this field will always default to ''10gbps'' even if it is not provided.\nFor example, ''500000000'', ''50m'', or' ''500mbps'' will all work as valid inputs.",
      jsonSchemaExamples: [10000000000],
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  type: VlanFabricVcCreateInputTypeSchema,
  vrfs: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'This field holds a list of VRF UUIDs that will be set automatically on the virtual circuits of Fabric VCs on creation, and can hold up to two UUIDs. Two UUIDs are required when requesting redundant Fabric VCs. The first UUID will be set on the primary virtual circuit, while the second UUID will be set on the secondary. The two UUIDs can be the same if both the primary and secondary virtual circuits will be in the same VRF. This parameter is included in the specification as a developer preview and is generally unavailable. Please contact our Support team for more details.',
  }),
})

export type VrfFabricVcCreateInput = Schema.Schema.Type<typeof VrfFabricVcCreateInputSchema>

export const VrfIpRangeCreateInputSchema = Schema.Array(Schema.String).annotate({
  description:
    'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits.',
})

export type VrfIpRangeCreateInput = Schema.Schema.Type<typeof VrfIpRangeCreateInputSchema>

export const VrfIpRangeListSchema = Schema.Array(Schema.String).annotate({
  description: 'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"].',
})

export type VrfIpRangeList = Schema.Schema.Type<typeof VrfIpRangeListSchema>

export const VrfIpRangeUpdateInputSchema = Schema.Array(Schema.String).annotate({
  description:
    'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits. Adding a new CIDR address to the list will result in the creation of a new IP Range for this VRF. Removal of an existing CIDR address from the list will result in the deletion of an existing IP Range for this VRF. Deleting an IP Range will result in the deletion of any VRF IP Reservations contained within the IP Range, as well as the VRF IP Reservation\\\'s associated Metal Gateways or Virtual Circuits. If you do not wish to add or remove IP Ranges, either include the full existing list of IP Ranges in the update request, or do not specify the `ip_ranges` field in the update request. Specifying a value of `[]` will remove all existing IP Ranges from the VRF.',
})

export type VrfIpRangeUpdateInput = Schema.Schema.Type<typeof VrfIpRangeUpdateInputSchema>

export const VrfIpReservationCreateInputSchema = Schema.Struct({
  cidr: Schema.Number.check(Schema.isInt()).annotate({
    description: "The size of the VRF IP Reservation's subnet",
    jsonSchemaExamples: [16],
  }),
  customdata: Schema.optionalKey(Schema.Struct({})),
  details: Schema.optionalKey(Schema.String),
  network: Schema.String.annotate({
    description: "The starting address for this VRF IP Reservation's subnet",
    jsonSchemaExamples: ['10.1.2.0'],
  }),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.String.annotate({
    description: "Must be set to 'vrf'",
    jsonSchemaExamples: ['vrf'],
  }),
  vrf_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "The ID of the VRF in which this VRF IP Reservation is created. The VRF must have an existing IP Range that contains the requested subnet. This field may be aliased as just 'vrf'.",
  }),
})

export type VrfIpReservationCreateInput = Schema.Schema.Type<
  typeof VrfIpReservationCreateInputSchema
>

export const VrfIpReservationListSchema = Schema.Struct({
  ip_addresses: Schema.optionalKey(Schema.Array(VrfIpReservationSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type VrfIpReservationList = Schema.Schema.Type<typeof VrfIpReservationListSchema>

export const VrfListSchema = Schema.Struct({
  vrfs: Schema.optionalKey(Schema.Array(VrfSchema)),
}).annotate({
  jsonSchemaExamples: [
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

export type VrfList = Schema.Schema.Type<typeof VrfListSchema>

export const VrfMetalGatewayCreateInputSchema = Schema.Struct({
  ip_reservation_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The UUID an a VRF IP Reservation that belongs to the same project as the one in which the Metal Gateway is to be created. Additionally, the VRF IP Reservation and the Virtual Network must reside in the same Metro.',
  }),
  virtual_network_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'THe UUID of a Metro Virtual Network that belongs to the same project as the one in which the Metal Gateway is to be created. Additionally, the Virtual Network and the VRF IP Reservation must reside in the same metro.',
  }),
})

export type VrfMetalGatewayCreateInput = Schema.Schema.Type<typeof VrfMetalGatewayCreateInputSchema>

export const VrfRouteStatusSchema = Schema.Literals([
  'pending',
  'active',
  'deleting',
  'error',
]).annotate({
  description:
    'The status of the route. Potential values are "pending", "active", "deleting", and "error", representing various lifecycle states of the route and whether or not it has been successfully configured on the network',
  jsonSchemaExamples: ['active'],
  readOnly: true,
})

export type VrfRouteStatus = Schema.Schema.Type<typeof VrfRouteStatusSchema>

export const VrfRouteTypeSchema = Schema.Literal('static').annotate({
  description:
    "VRF route type, like 'bgp', 'connected', and 'static'. Currently, only static routes are supported",
  jsonSchemaExamples: ['static'],
  readOnly: true,
})

export type VrfRouteType = Schema.Schema.Type<typeof VrfRouteTypeSchema>

export const VrfRouteSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique identifier for the newly-created resource',
      jsonSchemaExamples: ['e1ff9c2b-051a-4688-965f-153e274f77e0'],
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(VrfRouteStatusSchema),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The IPv4 prefix for the route, in CIDR-style notation',
      jsonSchemaExamples: ['0.0.0.0/0'],
    }),
  ),
  next_hop: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({
      description: 'The next-hop IPv4 address for the route',
      jsonSchemaExamples: ['192.168.1.254'],
    }),
  ),
  type: Schema.optionalKey(VrfRouteTypeSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  metal_gateway: Schema.optionalKey(VrfMetalGatewaySchema),
  virtual_network: Schema.optionalKey(VirtualNetworkSchema),
  vrf: Schema.optionalKey(VrfSchema),
  href: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['/routes/e1ff9c2b-051a-4688-965f-153e274f77e0'],
      readOnly: true,
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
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

export type VrfRoute = Schema.Schema.Type<typeof VrfRouteSchema>

export const VrfRouteCreateInputSchema = Schema.Struct({
  prefix: Schema.String.annotate({
    description:
      'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
    jsonSchemaExamples: ['0.0.0.0/0'],
  }),
  next_hop: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
    ),
  ).annotate({
    description: 'The IPv4 address within the VRF of the host that will handle this route',
    jsonSchemaExamples: ['192.168.1.254'],
  }),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [{ prefix: '0.0.0.0/0', next_hop: '192.168.1.254', tags: ['tags', 'tags'] }],
})

export type VrfRouteCreateInput = Schema.Schema.Type<typeof VrfRouteCreateInputSchema>

export const VrfRouteUpdateInputSchema = Schema.Struct({
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
      jsonSchemaExamples: ['0.0.0.0/0'],
    }),
  ),
  next_hop: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({
      description: 'The IPv4 address within the VRF of the host that will handle this route',
      jsonSchemaExamples: ['192.168.1.254'],
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [{ prefix: '0.0.0.0/0', next_hop: '192.168.1.254', tags: ['tags', 'tags'] }],
})

export type VrfRouteUpdateInput = Schema.Schema.Type<typeof VrfRouteUpdateInputSchema>

export const VrfRouteListSchema = Schema.Struct({
  routes: Schema.optionalKey(Schema.Array(VrfRouteSchema)),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type VrfRouteList = Schema.Schema.Type<typeof VrfRouteListSchema>

export const VrfUpdateInputSchema = Schema.Struct({
  bgp_dynamic_neighbors_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggle to enable the dynamic bgp neighbors feature on the VRF',
    }),
  ),
  bgp_dynamic_neighbors_export_route_map: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggle to export the VRF route-map to the dynamic bgp neighbors',
    }),
  ),
  bgp_dynamic_neighbors_bfd_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Toggle BFD on dynamic bgp neighbors sessions' }),
  ),
  description: Schema.optionalKey(Schema.String),
  ip_ranges: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits. Adding a new CIDR address to the list will result in the creation of a new IP Range for this VRF. Removal of an existing CIDR address from the list will result in the deletion of an existing IP Range for this VRF. Deleting an IP Range will result in the deletion of any VRF IP Reservations contained within the IP Range, as well as the VRF IP Reservation\\\'s associated Metal Gateways or Virtual Circuits. If you do not wish to add or remove IP Ranges, either include the full existing list of IP Ranges in the update request, or do not specify the `ip_ranges` field in the update request. Specifying a value of `[]` will remove all existing IP Ranges from the VRF.',
    }),
  ),
  local_asn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The new `local_asn` value for the VRF. This field cannot be updated when there are active Interconnection Virtual Circuits associated to the VRF, or if any of the VLANs of the VRF's metal gateway has been assigned on an instance.",
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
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

export type VrfUpdateInput = Schema.Schema.Type<typeof VrfUpdateInputSchema>

export const DeviceActionInputTypeSchema = Schema.Literals([
  'power_on',
  'power_off',
  'reboot',
  'rescue',
  'reinstall',
]).annotate({ description: 'Action to perform. See Device.actions for possible actions.' })

export type DeviceActionInputType = Schema.Schema.Type<typeof DeviceActionInputTypeSchema>

export const DeviceActionInputSchema = Schema.Struct({
  type: DeviceActionInputTypeSchema,
  force_delete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'May be required to perform actions under certain conditions',
    }),
  ),
  deprovision_fast: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When type is `reinstall`, enabling fast deprovisioning will bypass full disk wiping.',
    }),
  ),
  preserve_data: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When type is `reinstall`, preserve the existing data on all disks except the operating-system disk.',
    }),
  ),
  operating_system: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When type is `reinstall`, use this `operating_system` (defaults to the current `operating system`)',
      jsonSchemaExamples: ['ubuntu_22_04'],
    }),
  ),
  ipxe_script_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When type is `reinstall`, use this `ipxe_script_url` (`operating_system` must be `custom_ipxe`, defaults to the current `ipxe_script_url`)',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type DeviceActionInput = Schema.Schema.Type<typeof DeviceActionInputSchema>

export const IPAssignmentUpdateInputSchema = Schema.Struct({
  details: Schema.optionalKey(Schema.String),
  customdata: Schema.optionalKey(Schema.Struct({})),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [{ details: 'details', customdata: '{}', tags: ['tags', 'tags'] }],
})

export type IPAssignmentUpdateInput = Schema.Schema.Type<typeof IPAssignmentUpdateInputSchema>

export const FindTrafficDirectionParameterSchema = Schema.Literals(['inbound', 'outbound'])

export type FindTrafficDirectionParameter = Schema.Schema.Type<
  typeof FindTrafficDirectionParameterSchema
>

export const FindTrafficIntervalParameterSchema = Schema.Literals([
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

export type FindTrafficIntervalParameter = Schema.Schema.Type<
  typeof FindTrafficIntervalParameterSchema
>

export const FindTrafficBucketParameterSchema = Schema.Literals(['internal', 'external'])

export type FindTrafficBucketParameter = Schema.Schema.Type<typeof FindTrafficBucketParameterSchema>

export const FindTrafficTimeframeParameterSchema = Schema.Struct({
  ended_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  started_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type FindTrafficTimeframeParameter = Schema.Schema.Type<
  typeof FindTrafficTimeframeParameterSchema
>

export const FindFacilitiesIncludeParameterInnerSchema = Schema.Literals(['address', 'labels'])

export type FindFacilitiesIncludeParameterInner = Schema.Schema.Type<
  typeof FindFacilitiesIncludeParameterInnerSchema
>

export const ActivateHardwareReservationRequestSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
})

export type ActivateHardwareReservationRequest = Schema.Schema.Type<
  typeof ActivateHardwareReservationRequestSchema
>

export const MoveHardwareReservationRequestSchema = Schema.Struct({
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type MoveHardwareReservationRequest = Schema.Schema.Type<
  typeof MoveHardwareReservationRequestSchema
>

export const FindIPAddressById200ResponseSchema = Schema.Union([
  IPAssignmentSchema,
  IPReservationSchema,
  VrfIpReservationSchema,
])

export type FindIPAddressById200Response = Schema.Schema.Type<
  typeof FindIPAddressById200ResponseSchema
>

export const FindIPAvailabilitiesCidrParameterSchema = Schema.Literals([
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

export type FindIPAvailabilitiesCidrParameter = Schema.Schema.Type<
  typeof FindIPAvailabilitiesCidrParameterSchema
>

export const FindMetalGatewayById200ResponseSchema = Schema.Union([
  MetalGatewaySchema,
  VrfMetalGatewaySchema,
])

export type FindMetalGatewayById200Response = Schema.Schema.Type<
  typeof FindMetalGatewayById200ResponseSchema
>

export const FindOrganizationsPersonalParameterSchema = Schema.Literals([
  'include',
  'exclude',
  'only',
])

export type FindOrganizationsPersonalParameter = Schema.Schema.Type<
  typeof FindOrganizationsPersonalParameterSchema
>

export const FindOrganizationDevicesCategoriesParameterInnerSchema = Schema.Literals([
  'compute',
  'storage',
  'vmce',
  'legacy_gen',
  'current_gen',
]).annotate({ jsonSchemaExamples: ['compute'] })

export type FindOrganizationDevicesCategoriesParameterInner = Schema.Schema.Type<
  typeof FindOrganizationDevicesCategoriesParameterInnerSchema
>

export const CreateOrganizationInterconnectionRequestSchema = Schema.Union([
  DedicatedPortCreateInputSchema,
  VlanFabricVcCreateInputSchema,
  VrfFabricVcCreateInputSchema,
])

export type CreateOrganizationInterconnectionRequest = Schema.Schema.Type<
  typeof CreateOrganizationInterconnectionRequestSchema
>

export const FindPlansTypeParameterSchema = Schema.Literals([
  'standard',
  'workload_optimized',
  'custom',
]).annotate({ jsonSchemaExamples: ['standard'] })

export type FindPlansTypeParameter = Schema.Schema.Type<typeof FindPlansTypeParameterSchema>

export const CreateDeviceRequestSchema = Schema.Union([
  DeviceCreateInMetroInputSchema,
  DeviceCreateInFacilityInputSchema,
])

export type CreateDeviceRequest = Schema.Schema.Type<typeof CreateDeviceRequestSchema>

export const FindProjectHardwareReservationsStateParameterSchema = Schema.Literals([
  'active',
  'spare',
  'need_of_service',
])

export type FindProjectHardwareReservationsStateParameter = Schema.Schema.Type<
  typeof FindProjectHardwareReservationsStateParameterSchema
>

export const FindProjectHardwareReservationsProvisionableParameterSchema = Schema.Literal('only')

export type FindProjectHardwareReservationsProvisionableParameter = Schema.Schema.Type<
  typeof FindProjectHardwareReservationsProvisionableParameterSchema
>

export const FindIPReservationsTypesParameterInnerSchema = Schema.Literals([
  'global_ipv4',
  'private_ipv4',
  'public_ipv4',
  'public_ipv6',
  'vrf',
])

export type FindIPReservationsTypesParameterInner = Schema.Schema.Type<
  typeof FindIPReservationsTypesParameterInnerSchema
>

export const RequestIPReservationRequestSchema = Schema.Union([
  IPReservationRequestInputSchema,
  VrfIpReservationCreateInputSchema,
])

export type RequestIPReservationRequest = Schema.Schema.Type<
  typeof RequestIPReservationRequestSchema
>

export const RequestIPReservation201ResponseSchema = Schema.Union([
  IPReservationSchema,
  VrfIpReservationSchema,
])

export type RequestIPReservation201Response = Schema.Schema.Type<
  typeof RequestIPReservation201ResponseSchema
>

export const CreateMetalGatewayRequestSchema = Schema.Union([
  MetalGatewayCreateInputSchema,
  VrfMetalGatewayCreateInputSchema,
])

export type CreateMetalGatewayRequest = Schema.Schema.Type<typeof CreateMetalGatewayRequestSchema>

export const DeviceSearchParamsSchema = Schema.String
export const ProjectNameParamsSchema = Schema.String
export const PageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100000))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
export const PerPageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
export const IncludeParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ExcludeParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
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

export const deleteApiKeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getBatchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchSchema),
})

export const deleteBatchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      remove_associated_instances: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getBgpSessionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BgpSessionSchema),
})

export const putBgpSessionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const deleteBgpSessionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getBgpDynamicNeighborsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BgpDynamicNeighborSchema),
})

export const deleteBgpDynamicNeighborsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BgpDynamicNeighborSchema),
})

export const getCapacityHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CapacityListSchema),
})

export const postCapacityHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CapacityInputSchema),
  response: Schema.toStandardSchemaV1(CapacityCheckPerFacilityListSchema),
})

export const getCapacityMetrosHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CapacityListSchema),
})

export const postCapacityMetrosHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CapacityInputSchema),
  response: Schema.toStandardSchemaV1(CapacityCheckPerMetroListSchema),
})

export const getConnectionsConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ connection_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InterconnectionSchema),
})

export const putConnectionsConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ connection_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(InterconnectionUpdateInputSchema),
  response: Schema.toStandardSchemaV1(InterconnectionSchema),
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ connection_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InterconnectionSchema),
})

export const getConnectionsConnectionIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ connection_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventListSchema),
})

export const getConnectionsConnectionIdPortsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ connection_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(InterconnectionPortListSchema),
})

export const getConnectionsConnectionIdVirtualCircuitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ connection_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(VirtualCircuitListSchema),
})

export const getConnectionsConnectionIdPortsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_id: Schema.String.check(Schema.isUUID()),
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InterconnectionPortSchema),
})

export const getConnectionsConnectionIdPortsIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_id: Schema.String.check(Schema.isUUID()),
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const getConnectionsConnectionIdPortsPortIdVirtualCircuitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_id: Schema.String.check(Schema.isUUID()),
      port_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VirtualCircuitListSchema),
})

export const postConnectionsConnectionIdPortsPortIdVirtualCircuitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_id: Schema.String.check(Schema.isUUID()),
      port_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(VirtualCircuitCreateInputSchema),
  response: Schema.toStandardSchemaV1(VirtualCircuitSchema),
})

export const getDevicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceSchema),
})

export const putDevicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeviceUpdateInputSchema),
  response: Schema.toStandardSchemaV1(DeviceSchema),
})

export const deleteDevicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force_delete: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postDevicesIdActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(DeviceActionInputSchema),
})

export const getDevicesIdBandwidthHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ from: Schema.String, until: Schema.String })),
})

export const getDevicesIdBgpNeighborsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BgpSessionNeighborsSchema),
})

export const getDevicesIdBgpSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BgpSessionListSchema),
})

export const postDevicesIdBgpSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BGPSessionInputSchema),
  response: Schema.toStandardSchemaV1(BgpSessionSchema),
})

export const getDevicesIdCustomdataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getDevicesIdDiagnosticsScreenshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getDevicesIdDiagnosticsHealthRollupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(DeviceHealthRollupSchema),
})

export const getDevicesIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventListSchema),
})

export const getDevicesIdFirmwareSetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(FirmwareSetResponseSchema),
})

export const getDevicesIdIpsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IPAssignmentListSchema),
})

export const postDevicesIdIpsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(IPAssignmentInputSchema),
  response: Schema.toStandardSchemaV1(IPAssignmentSchema),
})

export const getDevicesIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(MetadataSchema),
})

export const getDevicesIdSshKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'Search string': Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SSHKeyListSchema),
})

export const getDevicesIdTrafficHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: FindTrafficDirectionParameterSchema,
      interval: Schema.optionalKey(FindTrafficIntervalParameterSchema),
      bucket: Schema.optionalKey(FindTrafficBucketParameterSchema),
      timeframe: Schema.optionalKey(FindTrafficTimeframeParameterSchema),
    }),
  ),
})

export const getDevicesIdUsagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'created[after]': Schema.optionalKey(Schema.String),
      'created[before]': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceUsageListSchema),
})

export const getDevicesIdUserdataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(UserdataSchema),
})

export const getDevicesInstanceIdIpsIdCustomdataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      instance_id: Schema.String.check(Schema.isUUID()),
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const postEmailsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateEmailInputSchema),
  response: Schema.toStandardSchemaV1(EmailSchema),
})

export const getEmailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(EmailSchema),
})

export const putEmailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(UpdateEmailInputSchema),
  response: Schema.toStandardSchemaV1(EmailSchema),
})

export const deleteEmailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventListSchema),
})

export const getEventsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const getFacilitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(FindFacilitiesIncludeParameterInnerSchema)),
        ),
      ),
      exclude: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(FindFacilitiesIncludeParameterInnerSchema)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['address']))),
    }),
  ),
  response: Schema.toStandardSchemaV1(FacilityListSchema),
})

export const getHardwareReservationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HardwareReservationSchema),
})

export const postHardwareReservationsIdActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ActivateHardwareReservationRequestSchema),
  response: Schema.toStandardSchemaV1(HardwareReservationSchema),
})

export const postHardwareReservationsIdMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(MoveHardwareReservationRequestSchema),
  response: Schema.toStandardSchemaV1(HardwareReservationSchema),
})

export const getIncidentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const getInvitationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvitationListSchema),
})

export const getInvitationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvitationSchema),
})

export const putInvitationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembershipSchema),
})

export const deleteInvitationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const getIpsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FindIPAddressById200ResponseSchema),
})

export const deleteIpsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const patchIpsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(IPAssignmentUpdateInputSchema),
  response: Schema.toStandardSchemaV1(FindIPAddressById200ResponseSchema),
})

export const getIpsIdAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ cidr: FindIPAvailabilitiesCidrParameterSchema }),
  ),
  response: Schema.toStandardSchemaV1(IPAvailabilitiesListSchema),
})

export const getIpsIdCustomdataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getLicensesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LicenseSchema),
})

export const putLicensesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(LicenseUpdateInputSchema),
  response: Schema.toStandardSchemaV1(LicenseSchema),
})

export const deleteLicensesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getLocationsMetrosHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MetroListSchema),
})

export const getLocationsMetrosIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(MetroSchema),
})

export const getMarketSpotPricesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      facility: Schema.optionalKey(Schema.String),
      plan: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpotMarketPricesListSchema),
})

export const getMarketSpotPricesHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      facility: Schema.String,
      plan: Schema.String,
      metro: Schema.optionalKey(Schema.String),
      from: Schema.String,
      until: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(SpotPricesHistoryReportSchema),
})

export const getMarketSpotPricesMetrosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      metro: Schema.optionalKey(Schema.String),
      plan: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpotMarketPricesPerMetroListSchema),
})

export const getMembershipsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembershipSchema),
})

export const putMembershipsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(MembershipInputSchema),
  response: Schema.toStandardSchemaV1(MembershipSchema),
})

export const deleteMembershipsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getMetalGatewaysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FindMetalGatewayById200ResponseSchema),
})

export const deleteMetalGatewaysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FindMetalGatewayById200ResponseSchema),
})

export const getMetalGatewaysIdBgpDynamicNeighborsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BgpDynamicNeighborListSchema),
})

export const postMetalGatewaysIdBgpDynamicNeighborsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BgpDynamicNeighborCreateInputSchema),
  response: Schema.toStandardSchemaV1(BgpDynamicNeighborSchema),
})

export const getMetalGatewaysIdIpsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IPAssignmentListSchema),
})

export const postMetalGatewaysIdIpsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(MetalGatewayElasticIpCreateInputSchema),
  response: Schema.toStandardSchemaV1(IPAssignmentSchema),
})

export const getOperatingSystemVersionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OperatingSystemListSchema),
})

export const getOperatingSystemsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OperatingSystemListSchema),
})

export const getOrganizationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      personal: Schema.optionalKey(FindOrganizationsPersonalParameterSchema),
      without_projects: Schema.optionalKey(FindOrganizationsPersonalParameterSchema),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationListSchema),
})

export const postOrganizationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrganizationInputSchema),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getOrganizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const putOrganizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrganizationInputSchema),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const deleteOrganizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getOrganizationsIdCapacityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(CapacityListSchema),
})

export const getOrganizationsIdCapacityMetrosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(CapacityListSchema),
})

export const getOrganizationsIdCustomdataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getOrganizationsIdDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      categories: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(FindOrganizationDevicesCategoriesParameterInnerSchema)),
        ),
      ),
      facility: Schema.optionalKey(Schema.String),
      hostname: Schema.optionalKey(Schema.String),
      reserved: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      tag: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      has_termination_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceListSchema),
})

export const getOrganizationsIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventListSchema),
})

export const getOrganizationsIdFacilitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FacilityListSchema),
})

export const getOrganizationsIdFirmwareSetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FirmwareSetListResponseSchema),
})

export const getOrganizationsIdInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvitationListSchema),
})

export const postOrganizationsIdInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvitationInputSchema),
  response: Schema.toStandardSchemaV1(InvitationSchema),
})

export const getOrganizationsIdInvoicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceListSchema),
})

export const getOrganizationsIdOperatingSystemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperatingSystemListSchema),
})

export const getOrganizationsIdPaymentMethodsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentMethodListSchema),
})

export const postOrganizationsIdPaymentMethodsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentMethodCreateInputSchema),
  response: Schema.toStandardSchemaV1(PaymentMethodSchema),
})

export const getOrganizationsIdPlansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlanListSchema),
})

export const getOrganizationsIdProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectListSchema),
})

export const postOrganizationsIdProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectCreateInputSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getOrganizationsIdTransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransferRequestListSchema),
})

export const getOrganizationsOrganizationIdConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organization_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InterconnectionListSchema),
})

export const postOrganizationsOrganizationIdConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organization_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateOrganizationInterconnectionRequestSchema),
  response: Schema.toStandardSchemaV1(InterconnectionSchema),
})

export const getPaymentMethodsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentMethodSchema),
})

export const putPaymentMethodsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentMethodUpdateInputSchema),
  response: Schema.toStandardSchemaV1(PaymentMethodSchema),
})

export const deletePaymentMethodsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getPlansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      categories: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(FindOrganizationDevicesCategoriesParameterInnerSchema)),
        ),
      ),
      type: Schema.optionalKey(FindPlansTypeParameterSchema),
      slug: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['c3.small.x86'] })),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlanListSchema),
})

export const getPortsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortSchema),
})

export const postPortsIdAssignHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PortAssignInputSchema),
  response: Schema.toStandardSchemaV1(PortSchema),
})

export const postPortsIdBondHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bulk_enable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortSchema),
})

export const postPortsIdConvertLayer2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PortAssignInputSchema),
  response: Schema.toStandardSchemaV1(PortSchema),
})

export const postPortsIdConvertLayer3Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PortConvertLayer3InputSchema),
  response: Schema.toStandardSchemaV1(PortSchema),
})

export const postPortsIdDisbondHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bulk_disable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortSchema),
})

export const postPortsIdNativeVlanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      vnid: Schema.String,
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortSchema),
})

export const deletePortsIdNativeVlanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortSchema),
})

export const postPortsIdUnassignHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PortAssignInputSchema),
  response: Schema.toStandardSchemaV1(PortSchema),
})

export const getPortsIdVlanAssignmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['port', 'virtual_network']))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortVlanAssignmentListSchema),
})

export const getPortsIdVlanAssignmentsAssignmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      assignment_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['port', 'virtual_network']))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortVlanAssignmentSchema),
})

export const getPortsIdVlanAssignmentsBatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(PortVlanAssignmentBatchListSchema),
})

export const postPortsIdVlanAssignmentsBatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PortVlanAssignmentBatchCreateInputSchema),
  response: Schema.toStandardSchemaV1(PortVlanAssignmentBatchSchema),
})

export const getPortsIdVlanAssignmentsBatchesBatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      batch_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortVlanAssignmentBatchSchema),
})

export const getProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectListSchema),
})

export const postProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectCreateFromRootInputSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const putProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectUpdateInputSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const deleteProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getProjectsIdApiKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthTokenListSchema),
})

export const postProjectsIdApiKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuthTokenInputSchema),
  response: Schema.toStandardSchemaV1(AuthTokenSchema),
})

export const getProjectsIdBatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchesListSchema),
})

export const getProjectsIdBgpConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BgpConfigSchema),
})

export const postProjectsIdBgpConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BgpConfigRequestInputSchema),
})

export const getProjectsIdBgpSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(BgpSessionListSchema),
})

export const getProjectsIdCustomdataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getProjectsIdDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      categories: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(FindOrganizationDevicesCategoriesParameterInnerSchema)),
        ),
      ),
      facility: Schema.optionalKey(Schema.String),
      metro: Schema.optionalKey(Schema.String),
      hostname: Schema.optionalKey(Schema.String),
      reserved: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      tag: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      has_termination_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceListSchema),
})

export const postProjectsIdDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateDeviceRequestSchema),
  response: Schema.toStandardSchemaV1(DeviceSchema),
})

export const postProjectsIdDevicesBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(InstancesBatchCreateInputSchema),
  response: Schema.toStandardSchemaV1(BatchesListSchema),
})

export const getProjectsIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventListSchema),
})

export const getProjectsIdFacilitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FacilityListSchema),
})

export const getProjectsIdFirmwareSetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FirmwareSetListResponseSchema),
})

export const getProjectsIdGlobalBgpRangesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(GlobalBgpRangeListSchema),
})

export const getProjectsIdHardwareReservationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(FindProjectHardwareReservationsStateParameterSchema),
      provisionable: Schema.optionalKey(
        FindProjectHardwareReservationsProvisionableParameterSchema,
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HardwareReservationListSchema),
})

export const getProjectsIdIpsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(FindIPReservationsTypesParameterInnerSchema)),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(250))),
    }),
  ),
  response: Schema.toStandardSchemaV1(IPReservationListSchema),
})

export const postProjectsIdIpsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RequestIPReservationRequestSchema),
  response: Schema.toStandardSchemaV1(RequestIPReservation201ResponseSchema),
})

export const getProjectsIdLicensesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LicenseListSchema),
})

export const postProjectsIdLicensesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(LicenseCreateInputSchema),
  response: Schema.toStandardSchemaV1(LicenseSchema),
})

export const getProjectsIdPlansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlanListSchema),
})

export const getProjectsIdSpotMarketRequestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SpotMarketRequestListSchema),
})

export const postProjectsIdSpotMarketRequestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(SpotMarketRequestCreateInputSchema),
  response: Schema.toStandardSchemaV1(SpotMarketRequestSchema),
})

export const getProjectsIdSshKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SSHKeyListSchema),
})

export const postProjectsIdSshKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SSHKeyCreateInputSchema),
  response: Schema.toStandardSchemaV1(SSHKeySchema),
})

export const postProjectsIdTransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TransferRequestInputSchema),
  response: Schema.toStandardSchemaV1(TransferRequestSchema),
})

export const getProjectsIdUsagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'created[after]': Schema.optionalKey(Schema.String),
      'created[before]': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectUsageListSchema),
})

export const getProjectsIdVirtualNetworksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      facility: Schema.optionalKey(Schema.String),
      metro: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VirtualNetworkListSchema),
})

export const postProjectsIdVirtualNetworksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VirtualNetworkCreateInputSchema),
  response: Schema.toStandardSchemaV1(VirtualNetworkSchema),
})

export const getProjectsIdVrfsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metro: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VrfListSchema),
})

export const postProjectsIdVrfsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VrfCreateInputSchema),
  response: Schema.toStandardSchemaV1(VrfSchema),
})

export const getProjectsProjectIdConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(InterconnectionListSchema),
})

export const postProjectsProjectIdConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateOrganizationInterconnectionRequestSchema),
  response: Schema.toStandardSchemaV1(InterconnectionSchema),
})

export const getProjectsProjectIdInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvitationListSchema),
})

export const postProjectsProjectIdInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvitationInputSchema),
  response: Schema.toStandardSchemaV1(InvitationSchema),
})

export const getProjectsProjectIdIpsIdCustomdataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isUUID()),
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const getProjectsProjectIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembershipListSchema),
})

export const getProjectsProjectIdMetalGatewaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MetalGatewayListSchema),
})

export const postProjectsProjectIdMetalGatewaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateMetalGatewayRequestSchema),
  response: Schema.toStandardSchemaV1(FindMetalGatewayById200ResponseSchema),
})

export const getProjectsProjectIdSelfServiceReservationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      categories: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(FindOrganizationDevicesCategoriesParameterInnerSchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SelfServiceReservationListSchema),
})

export const postProjectsProjectIdSelfServiceReservationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreateSelfServiceReservationRequestSchema),
  response: Schema.toStandardSchemaV1(SelfServiceReservationResponseSchema),
})

export const getProjectsProjectIdSelfServiceReservationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      project_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SelfServiceReservationResponseSchema),
})

export const postResetPasswordHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })),
})

export const deleteResetPasswordHandler = defineHandler({
  response: Schema.toStandardSchemaV1(NewPasswordSchema),
})

export const getRoutesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VrfRouteSchema),
})

export const putRoutesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VrfRouteUpdateInputSchema),
  response: Schema.toStandardSchemaV1(VrfRouteSchema),
})

export const deleteRoutesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VrfRouteSchema),
})

export const getRoutesIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const getSpotMarketRequestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpotMarketRequestSchema),
})

export const deleteSpotMarketRequestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force_termination: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getSshKeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SSHKeyListSchema),
})

export const postSshKeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SSHKeyCreateInputSchema),
  response: Schema.toStandardSchemaV1(SSHKeySchema),
})

export const getSshKeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SSHKeySchema),
})

export const putSshKeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SSHKeyInputSchema),
  response: Schema.toStandardSchemaV1(SSHKeySchema),
})

export const deleteSshKeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const postSupportRequestsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SupportRequestInputSchema),
})

export const getTransfersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransferRequestSchema),
})

export const putTransfersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const deleteTransfersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserUpdateInputSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUserApiKeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthTokenListSchema),
})

export const postUserApiKeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuthTokenInputSchema),
  response: Schema.toStandardSchemaV1(AuthTokenSchema),
})

export const deleteUserApiKeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const postUserOtpAppHandler = defineHandler({})

export const deleteUserOtpAppHandler = defineHandler({})

export const getUserOtpRecoveryCodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(RecoveryCodeListSchema),
})

export const postUserOtpRecoveryCodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(RecoveryCodeListSchema),
})

export const postUserOtpSmsHandler = defineHandler({})

export const deleteUserOtpSmsHandler = defineHandler({})

export const postUserOtpSmsReceiveHandler = defineHandler({})

export const postUserOtpVerifyOtpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ otp: Schema.String })),
})

export const postUserdataValidateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ userdata: Schema.optionalKey(Schema.String) })),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserListSchema),
})

export const postUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserCreateInputSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersIdCustomdataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const putVerifyEmailHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VerifyEmailSchema),
})

export const postVerifyEmailHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      login: Schema.String,
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const getVirtualCircuitsIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const getVirtualCircuitsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VirtualCircuitSchema),
})

export const putVirtualCircuitsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VirtualCircuitUpdateInputSchema),
  response: Schema.toStandardSchemaV1(VirtualCircuitSchema),
})

export const deleteVirtualCircuitsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VirtualCircuitSchema),
})

export const getVirtualNetworksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VirtualNetworkSchema),
})

export const deleteVirtualNetworksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VirtualNetworkSchema),
})

export const getVrfsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VrfSchema),
})

export const putVrfsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VrfUpdateInputSchema),
  response: Schema.toStandardSchemaV1(VrfSchema),
})

export const deleteVrfsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getVrfsIdIpsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VrfIpReservationListSchema),
})

export const getVrfsVrfIdIpsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      vrf_id: Schema.String.check(Schema.isUUID()),
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VrfIpReservationSchema),
})

export const getVrfsIdRoutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VrfRouteListSchema),
})

export const postVrfsIdRoutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      exclude: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VrfRouteCreateInputSchema),
  response: Schema.toStandardSchemaV1(VrfRouteSchema),
})
