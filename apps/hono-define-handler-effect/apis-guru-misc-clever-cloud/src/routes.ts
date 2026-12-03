import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const FeatureSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the properties' }),
  type: Schema.String.annotate({ description: 'The type of the feature' }),
  value: Schema.String.annotate({ description: 'The value of the feature' }),
})

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const PlanSchema = Schema.Struct({
  features: Schema.Array(FeatureSchema).annotate({
    description: 'The list of the feature in the addon',
  }),
  id: Schema.String.annotate({ description: '`plan_${uuid}`' }),
  name: Schema.String.annotate({ description: 'Name of the pan' }),
  price: Schema.Number.check(Schema.isInt32()),
  slug: Schema.String,
})

export type Plan = Schema.Schema.Type<typeof PlanSchema>

export const ProviderSchema = Schema.Struct({
  analyticsId: Schema.String.annotate({
    description: 'The id of the analytics page link to this addon',
  }),
  canUpgrade: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Can the addon be upgraded',
  }),
  features: Schema.optionalKey(Schema.Array(FeatureSchema)),
  googlePlusName: Schema.String.annotate({
    description: 'The name of the google + page link to this addon (could be empty)',
  }),
  id: Schema.String.annotate({ description: 'The id of the provider' }),
  logoUrl: Schema.String.annotate({ description: "The url of the addon's logo" }),
  longDesc: Schema.String.annotate({ description: 'A less concise description of the addon' }),
  name: Schema.String,
  openInNewTab: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Does the addon panel need to be open in a new tab',
  }),
  plans: Schema.optionalKey(Schema.Array(PlanSchema)),
  regions: Schema.Array(Schema.String).annotate({
    description: 'The differents regions where the addon is available',
  }),
  shortDesc: Schema.String.annotate({ description: 'A short description of the addon' }),
  status: Schema.String.annotate({ description: 'The status of this addon (RELEASE, BETA, ...)' }),
  supportEmail: Schema.String.annotate({
    description: 'The mail to contact in case of issue with this addon',
  }),
  twitterName: Schema.String.annotate({
    description: 'The name of the user to contact on twitter for this addon (could be empty)',
  }),
  website: Schema.String.annotate({
    description:
      'The website of the provider. If the addon is developped by clever-cloud, the site is "http://www.clever-cloud.com/"',
  }),
}).annotate({ description: 'A provider' })

export type Provider = Schema.Schema.Type<typeof ProviderSchema>

export const AddonSchema = Schema.Struct({
  configKeys: Schema.Array(Schema.String).annotate({
    description: 'Environments variables link to the addon.',
  }),
  creationDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The creation timestamp of the addon' }),
  id: Schema.String.annotate({ description: '`addon_${uuid}`' }),
  name: Schema.String,
  plan: PlanSchema,
  provider: ProviderSchema,
  realId: Schema.String.annotate({ description: '`${provider}_${uuid2}`' }),
  region: Schema.String,
}).annotate({ description: 'An addon' })

export type Addon = Schema.Schema.Type<typeof AddonSchema>

export const AddonConfigProviderViewSchema = Schema.Unknown

export type AddonConfigProviderView = Schema.Schema.Type<typeof AddonConfigProviderViewSchema>

export const AddonMigrationSchema = Schema.Struct({
  addon_id: Schema.optionalKey(Schema.String),
  callback_url: Schema.optionalKey(Schema.String),
  database: Schema.optionalKey(Schema.String),
  database_user: Schema.optionalKey(Schema.String),
  dump_restore_finished_date: Schema.optionalKey(Schema.String),
  dump_restore_start_date: Schema.optionalKey(Schema.String),
  end_date: Schema.optionalKey(Schema.String),
  exit_message: Schema.optionalKey(Schema.String),
  hostname: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  kind: Schema.optionalKey(Schema.String),
  last_state_update_date: Schema.optionalKey(Schema.String),
  new_cluster_id: Schema.optionalKey(Schema.String),
  new_cluster_label: Schema.optionalKey(Schema.String),
  new_instance_id: Schema.optionalKey(Schema.String),
  new_plan: Schema.optionalKey(Schema.String),
  new_recipient_hostname: Schema.optionalKey(Schema.String),
  new_zone: Schema.optionalKey(Schema.String),
  old_cluster_id: Schema.optionalKey(Schema.String),
  old_cluster_label: Schema.optionalKey(Schema.String),
  old_instance_id: Schema.optionalKey(Schema.String),
  old_plan: Schema.optionalKey(Schema.String),
  old_recipient_hostname: Schema.optionalKey(Schema.String),
  old_zone: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number),
  request_date: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    '{\n   "id": "<UUID>",\n   "addon_id": "addon_<uuid>",\n   "kind": "SHARED_TO_SHARED|SHARED_TO_DEDICATED|DEDICATED_TO_DEDICATED|DEDICATED_TO_SHARED",\n   "state": "RUNNING|FAILED|RECOVERING|RECOVERED|OK",\n   "hostname": "db.hostname",\n   "database": "dbname",\n   "port": 5432,\n   "database_user": "username",\n   "callback_url": "https://api.clever-cloud.com/v2/…",\n   "old_cluster_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "old_cluster_label": "par2-01",\n   "old_instance_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "old_plan": "s",\n   "old_zone": "par2",\n   "old_recipient_hostname": "postgresql-sdc-par2-clevercloud.services.clever-cloud.com", \n   "new_cluster_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "new_cluster_label": "par2-02",\n   "new_instance_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "new_plan": "m",\n   "new_zone": "par3",\n   "new_recipient_hostname": "postgresql-sdc-par3-clevercloud.services.clever-cloud.com", \n   "request_date": "2018-10-31T10:00:23Z",\n   "last_state_update_date":  "2018-10-31T10:00:23Z",\n   "dump_restore_start_date":  "2018-10-31T10:00:23Z",\n   "dump_restore_finished_date":  "2018-10-31T10:00:23Z",\n   "end_date":  "2018-10-31T10:00:23Z",\n   "exit_message": "Success" \n}',
  ],
})

export type AddonMigration = Schema.Schema.Type<typeof AddonMigrationSchema>

export const AddonProviderSsoSchema = Schema.Struct({ macaroon: Schema.String, url: Schema.String })

export type AddonProviderSso = Schema.Schema.Type<typeof AddonProviderSsoSchema>

export const FlavorSchema = Schema.Struct({
  available: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  cpus: Schema.Number.check(Schema.isInt32()),
  disk: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  mem: Schema.Number.check(Schema.isInt32()),
  microservice: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  name: Schema.String,
  nice: Schema.optionalKey(Schema.Number),
  price: Schema.Number,
})

export type Flavor = Schema.Schema.Type<typeof FlavorSchema>

export const AppInstanceSchema = Schema.Struct({
  appId: Schema.optionalKey(Schema.String),
  appPort: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  commit: Schema.optionalKey(Schema.String),
  deployNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  flavor: Schema.optionalKey(FlavorSchema),
  id: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
})

export type AppInstance = Schema.Schema.Type<typeof AppInstanceSchema>

export const DeploymentSchema = Schema.Struct({
  httpUrl: Schema.optionalKey(Schema.String),
  repoState: Schema.String,
  shutdownable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  type: Schema.String,
  url: Schema.String,
})

export type Deployment = Schema.Schema.Type<typeof DeploymentSchema>

export const MapSchema = Schema.Struct({})

export type Map = Schema.Schema.Type<typeof MapSchema>

export const VariantSchema = Schema.Struct({
  deployType: Schema.String,
  id: Schema.String,
  logo: Schema.String,
  name: Schema.String,
  slug: Schema.String,
})

export type Variant = Schema.Schema.Type<typeof VariantSchema>

export const InstanceSchema = Schema.Struct({
  buildFlavor: Schema.optionalKey(FlavorSchema),
  comingSoon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  defaultEnv: MapSchema,
  defaultFlavor: Schema.optionalKey(FlavorSchema),
  deployments: Schema.optionalKey(Schema.Array(Schema.String)),
  description: Schema.optionalKey(Schema.String),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  flavors: Schema.Array(FlavorSchema),
  instanceAndVersion: Schema.String,
  maxAllowedInstances: Schema.Number.check(Schema.isInt32()),
  maxFlavor: FlavorSchema,
  maxInstances: Schema.Number.check(Schema.isInt32()),
  minFlavor: FlavorSchema,
  minInstances: Schema.Number.check(Schema.isInt32()),
  name: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.String,
  variant: VariantSchema,
  version: Schema.String,
})

export type Instance = Schema.Schema.Type<typeof InstanceSchema>

export const VhostSchema = Schema.Struct({ fqdn: Schema.String })

export type Vhost = Schema.Schema.Type<typeof VhostSchema>

export const ApplicationSchema = Schema.Struct({
  archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  branch: Schema.String,
  buildFlavor: FlavorSchema,
  cancelOnPush: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  commitId: Schema.String,
  creationDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  deployUrl: Schema.String,
  deployment: DeploymentSchema,
  description: Schema.String,
  favourite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  homogeneous: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  id: Schema.String,
  instance: InstanceSchema,
  last_deploy: Schema.Number.check(Schema.isInt32()),
  name: Schema.String,
  ownerId: Schema.String,
  separateBuild: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  state: Schema.String,
  stickySessions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  vhosts: Schema.Array(VhostSchema),
  webhookSecret: Schema.String,
  webhookUrl: Schema.String,
  zone: Schema.String.annotate({ description: '`par` ou `mtl`' }),
})

export type Application = Schema.Schema.Type<typeof ApplicationSchema>

export const URLSchema = Schema.Struct({ url: Schema.String }).annotate({
  description: 'Must be a valid HTTP URL',
})

export type URL = Schema.Schema.Type<typeof URLSchema>

export const AvatarSchema = Schema.Struct({
  source: Schema.Struct({
    source: Schema.String.annotate({ description: 'github or gravatar' }),
    value: URLSchema,
  }).annotate({ description: '' }),
}).annotate({
  description:
    'If you want to upload an image from your computer, send the image in the body of the request without anything else.',
})

export type Avatar = Schema.Schema.Type<typeof AvatarSchema>

export const BodySchema = Schema.Struct({ body: Schema.String })

export type Body = Schema.Schema.Type<typeof BodySchema>

export const ChangePasswordSchema = Schema.Struct({
  newPassword: Schema.String,
  oldPassword: Schema.String,
})

export type ChangePassword = Schema.Schema.Type<typeof ChangePasswordSchema>

export const ConsoSchema = Schema.Struct({
  appId: Schema.String,
  conso: Schema.Struct({
    conso: Schema.String.annotate({ description: 'One day consumption' }),
    date: Schema.String,
  }),
})

export type Conso = Schema.Schema.Type<typeof ConsoSchema>

export const ConsumerRightsSchema = Schema.Struct({
  access_bills: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  access_consumption_statistics: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  access_credit_count: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  access_organisations: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  access_organisations_bills: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  access_organisations_consumption_statistics: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  access_organisations_credit_count: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  access_personal_information: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  almighty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  manage_applications: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  manage_organisations: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  manage_organisations_applications: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  manage_organisations_members: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  manage_organisations_services: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  manage_personal_information: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  manage_services: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  manage_ssh_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type ConsumerRights = Schema.Schema.Type<typeof ConsumerRightsSchema>

export const ConsumerSchema = Schema.Struct({
  baseUrl: Schema.String,
  description: Schema.String,
  key: Schema.optionalKey(Schema.String),
  name: Schema.String,
  picture: Schema.optionalKey(Schema.String),
  rights: ConsumerRightsSchema,
  url: Schema.String,
})

export type Consumer = Schema.Schema.Type<typeof ConsumerSchema>

export const CountrySchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Code ISO 3166' }),
  name: Schema.String,
})

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const CreditsSchema = Schema.Struct({
  count: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  dropPrice: Schema.Struct({
    currency: Schema.String,
    value: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  }),
  ownerId: Schema.String,
})

export type Credits = Schema.Schema.Type<typeof CreditsSchema>

export const DeploymentViewSchema = Schema.Struct({
  action: Schema.String,
  author: Schema.optionalKey(Schema.Struct({ id: Schema.String, name: Schema.String })),
  cause: Schema.String,
  commit: Schema.String,
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  instances: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  state: Schema.String,
  uuid: Schema.String,
})

export type DeploymentView = Schema.Schema.Type<typeof DeploymentViewSchema>

export const DeploymentSummarySchema = Schema.Struct({
  '{app_id}': Schema.optionalKey(Schema.Array(DeploymentViewSchema)),
})

export type DeploymentSummary = Schema.Schema.Type<typeof DeploymentSummarySchema>

export const WannabeEnvSchema = Schema.Struct({ name: Schema.String, value: Schema.String })

export type WannabeEnv = Schema.Schema.Type<typeof WannabeEnvSchema>

export const EnvSchema = Schema.Struct({
  addon_id: Schema.String,
  addon_name: Schema.String,
  env: Schema.Array(WannabeEnvSchema),
  provider_id: Schema.String,
})

export type Env = Schema.Schema.Type<typeof EnvSchema>

export const EnvVarSchema = Schema.Unknown

export type EnvVar = Schema.Schema.Type<typeof EnvVarSchema>

export const ErrorSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Unique numeric id of this error type. Eg. id = 10 is "Serialization failed".',
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Description of the error.' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Value should be "error"' })),
}).annotate({
  jsonSchemaExamples: [
    '{"id":6200,"type":"error","message":"You do not belong to this organisation so you cannot access it"}',
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const Function1RequestContextFutureRouteResultSchema = Schema.Unknown

export type Function1RequestContextFutureRouteResult = Schema.Schema.Type<
  typeof Function1RequestContextFutureRouteResultSchema
>

export const KeySchema = Schema.Struct({
  fingerprint: Schema.String,
  key: Schema.String,
  name: Schema.String.annotate({ description: '' }),
})

export type Key = Schema.Schema.Type<typeof KeySchema>

export const LinkedAppEnvSchema = Schema.Struct({
  app_id: Schema.String,
  app_name: Schema.String,
  env: Schema.Array(WannabeEnvSchema),
})

export type LinkedAppEnv = Schema.Schema.Type<typeof LinkedAppEnvSchema>

export const ListEnvSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type ListEnv = Schema.Schema.Type<typeof ListEnvSchema>

export const Schema1Schema = Schema.Struct({
  job: Schema.String,
  member: Schema.Struct({
    avatar: Schema.optionalKey(Schema.String),
    email: Schema.String,
    id: Schema.String,
    name: Schema.optionalKey(Schema.String),
  }),
  role: Schema.String,
})

export type Schema1 = Schema.Schema.Type<typeof Schema1Schema>

export const MemberSchema = Schema1Schema

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const NetworkGroupSchema = Schema.Unknown

export type NetworkGroup = Schema.Schema.Type<typeof NetworkGroupSchema>

export const OVDHttpRequestContextSchema = Schema.Unknown

export type OVDHttpRequestContext = Schema.Schema.Type<typeof OVDHttpRequestContextSchema>

export const OrganisationSchema = Schema.Struct({
  VAT: Schema.String,
  address: Schema.String,
  avatar: Schema.String,
  city: Schema.String,
  company: Schema.String,
  country: Schema.String,
  description: Schema.String,
  id: Schema.String,
  name: Schema.String,
  vatState: Schema.String,
  zipcode: Schema.String,
})

export type Organisation = Schema.Schema.Type<typeof OrganisationSchema>

export const PaymentDataSchema = Schema.Struct({
  deviceData: Schema.optionalKey(Schema.String),
  token: Schema.String,
  type: Schema.Literals(['NEW_CARD', 'EXISTING_CARD']),
})

export type PaymentData = Schema.Schema.Type<typeof PaymentDataSchema>

export const PaymentProviderSchema = Schema.Struct({
  comingSoon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  imgUrl: Schema.String,
  name: Schema.String,
  title: Schema.String,
})

export type PaymentProvider = Schema.Schema.Type<typeof PaymentProviderSchema>

export const PeerSchema = Schema.Unknown

export type Peer = Schema.Schema.Type<typeof PeerSchema>

export const ProvisionRequestSchema = Schema.Unknown

export type ProvisionRequest = Schema.Schema.Type<typeof ProvisionRequestSchema>

export const RightsSchema = Schema.Struct({ description: Schema.String, name: Schema.String })

export type Rights = Schema.Schema.Type<typeof RightsSchema>

export const SecretSchema = Schema.Struct({ secret: Schema.String, value: Schema.String })

export type Secret = Schema.Schema.Type<typeof SecretSchema>

export const SsoSchema = Schema.Struct({
  email: Schema.String,
  id: Schema.String,
  'nav-data': Schema.String,
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  token: Schema.String,
  url: Schema.String,
})

export type Sso = Schema.Schema.Type<typeof SsoSchema>

export const SummarySchema = Schema.Struct({
  organisations: Schema.Array(
    Schema.Struct({
      addons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            logoUrl: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            providerId: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      applications: Schema.Array(
        Schema.Struct({
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          commit: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          instanceType: Schema.optionalKey(Schema.String),
          instanceVariant: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          variantSlug: Schema.optionalKey(Schema.String),
        }),
      ),
      avatar: Schema.optionalKey(Schema.String),
      consumers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            key: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            picture: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      providers: Schema.optionalKey(Schema.Array(Schema.String)),
      role: Schema.optionalKey(Schema.String),
    }),
  ),
  user: Schema.Struct({
    addons: Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        logoUrl: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        providerId: Schema.optionalKey(Schema.String),
      }),
    ),
    admin: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    applications: Schema.Array(
      Schema.Struct({
        archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        commit: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.String),
        instanceType: Schema.optionalKey(Schema.String),
        instanceVariant: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        state: Schema.optionalKey(Schema.String),
        variantSlug: Schema.optionalKey(Schema.String),
      }),
    ),
    avatar: Schema.String,
    consumers: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          picture: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    id: Schema.String,
    lang: Schema.String,
    name: Schema.String,
  }),
})

export type Summary = Schema.Schema.Type<typeof SummarySchema>

export const SupernovaInstanceViewSchema = Schema.Struct({
  appId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of running app/add-on' }),
  ),
  appPort: Schema.Number.annotate({
    description: "Port of the HV that's redirected to 8080 on VM",
  }),
  commitId: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(Schema.Number.annotate({ description: 'Integer unix timestamp' })),
  deployId: Schema.optionalKey(Schema.String),
  deployNumber: Schema.optionalKey(Schema.Number),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Generated PokéName. This name is generated from the uuid.',
    }),
  ),
  flavor: Schema.Struct({
    cpus: Schema.optionalKey(Schema.Number),
    mem: Schema.optionalKey(Schema.Number),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of flavor. For indication only.' }),
    ),
    price: Schema.optionalKey(Schema.Number),
  }).annotate({ description: 'The instance "flavor": memory, cpu, disk size…' }),
  hv: Schema.String.annotate({ description: 'String name of hv.' }),
  image: Schema.String.annotate({
    description: 'Base system image. E.g. java-20181030, node-20180912…',
  }),
  instanceNumber: Schema.optionalKey(Schema.Number),
  internalIP: Schema.optionalKey(Schema.String),
  ip: Schema.String.annotate({ description: 'Public IP of the HV' }),
  ownerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of the owner of the app/add-on running' }),
  ),
  source: Schema.String.annotate({
    description: 'Who/what started this instance? E.g. "app", "cli"',
  }),
  sshPort: Schema.optionalKey(
    Schema.Number.annotate({ description: "Port of the HV that's redirected to 22 on VM" }),
  ),
  state: Schema.optionalKey(Schema.String),
  uuid: Schema.String,
  zabbixPort: Schema.Number.annotate({
    description: "Port of the HV that's redirected to 10050 on VM",
  }),
  zone: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    '{\n  "uuid": "19d21edb-a343-49e7-8aa6-9d87c7e272b8",\n  "displayName": "Sizzling spewpa",\n  "appId": "app_2b5ad0bb-4bd7-4180-80b9-0459e98364f3",\n  "ownerId": "orga_0d221ceb-1b50-4994-a8d9-babb3cceef02",\n  "flavor": {\n    "name": "nano",\n    "mem": 512,\n    "cpus": 1,\n    "price": 0.1431844215\n  },\n  "ip": "65.10.142.94",\n  "appPort": 18605,\n  "zabbixPort": 28605,\n  "sshPort": 48605,\n  "hv": "hv-par2-049",\n  "image": "java-20181029",\n  "state": "UP",\n  "commitId": "43a4ba1726e26f039654dcd3916f61c612802947",\n  "deployNumber": 107,\n  "deployId": "deployment_cad0cf75-38e2-4dc8-b1be-ea869862bb69",\n  "source": "apps",\n  "zone": "par",\n  "internalIP": "10.6.123.92",\n  "createdAt": 1540921810532,\n  "instanceNumber": 0\n}',
  ],
})

export type SupernovaInstanceView = Schema.Schema.Type<typeof SupernovaInstanceViewSchema>

export const TokenSchema = Schema.Struct({
  consumer: ConsumerSchema,
  creationDate: Schema.Number.check(Schema.isInt32()),
  lastUtilisation: Schema.String,
  rights: RightsSchema,
  token: Schema.String,
})

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const TransactionIdSchema = Schema.Struct({
  transactionId: Schema.String.annotate({ description: 'The transaction Id' }),
}).annotate({ description: 'A simple transaction id' })

export type TransactionId = Schema.Schema.Type<typeof TransactionIdSchema>

export const UserSchema = Schema.Struct({
  address: Schema.String.annotate({ description: 'The address of the user' }),
  admin: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Is the user an administrator ?',
  }),
  avatar: Schema.String.annotate({ description: "The location of the user's avatar" }),
  canPay: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Does the user can pay ?',
  }),
  city: Schema.String.annotate({ description: 'The city of the user' }),
  country: Schema.String.annotate({ description: 'The country of the user' }),
  creationDate: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The creation timestamp of the user' }),
  email: Schema.String.annotate({ description: 'The email of the user' }),
  emailValidated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Does the user email is validate',
  }),
  hasPassword: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  id: Schema.String.annotate({ description: 'The id of the user : `user_${uuid}`' }),
  lang: Schema.String.annotate({ description: 'The lang of the user' }),
  name: Schema.String.annotate({ description: 'The name of the user' }),
  oauthApps: Schema.Array(Schema.String).annotate({ description: 'The list of token oauth' }),
  phone: Schema.String.annotate({ description: 'The phone of the user' }),
  preferredMFA: Schema.optionalKey(Schema.String),
  zipcode: Schema.String.annotate({ description: 'The zipcode of the user' }),
}).annotate({ description: 'A user representation' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const WannabeAddonSchema = Schema.Struct({
  name: Schema.String,
  payment: PaymentDataSchema,
  plan: Schema.String,
  providerId: Schema.String.annotate({ description: '' }),
  region: Schema.String,
})

export type WannabeAddon = Schema.Schema.Type<typeof WannabeAddonSchema>

export const WannabeAddonBillingSchema = Schema.Struct({ cost: Schema.Number })

export type WannabeAddonBilling = Schema.Schema.Type<typeof WannabeAddonBillingSchema>

export const WannabeAddonProviderAPIUrlSchema = Schema.Struct({
  base_url: Schema.String,
  sso_url: Schema.String,
})

export type WannabeAddonProviderAPIUrl = Schema.Schema.Type<typeof WannabeAddonProviderAPIUrlSchema>

export const WannabeAddonProviderAPISchema = Schema.Struct({
  config_vars: Schema.Array(Schema.String),
  password: Schema.String,
  production: Schema.optionalKey(WannabeAddonProviderAPIUrlSchema),
  regions: Schema.optionalKey(Schema.Array(Schema.String)),
  sso_salt: Schema.String,
  test: Schema.optionalKey(WannabeAddonProviderAPIUrlSchema),
})

export type WannabeAddonProviderAPI = Schema.Schema.Type<typeof WannabeAddonProviderAPISchema>

export const WannabeAddonProviderSchema = Schema.Struct({
  api: WannabeAddonProviderAPISchema,
  id: Schema.String,
  name: Schema.String,
})

export type WannabeAddonProvider = Schema.Schema.Type<typeof WannabeAddonProviderSchema>

export const WannabeOauthAppSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(Schema.String),
})

export type WannabeOauthApp = Schema.Schema.Type<typeof WannabeOauthAppSchema>

export const WannabeApplicationSchema = Schema.Struct({
  archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  cancelOnPush: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  deploy: Schema.String,
  description: Schema.optionalKey(Schema.String),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  favourite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  homogeneous: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  instanceType: Schema.optionalKey(Schema.String),
  instanceVariant: Schema.optionalKey(Schema.String),
  instanceVersion: Schema.optionalKey(Schema.String),
  maxFlavor: Schema.optionalKey(Schema.String),
  maxInstances: Schema.Number.check(Schema.isInt32()),
  minFlavor: Schema.optionalKey(Schema.String),
  minInstances: Schema.Number.check(Schema.isInt32()),
  name: Schema.String,
  oauthApp: Schema.optionalKey(WannabeOauthAppSchema),
  oauthAppId: Schema.optionalKey(Schema.String),
  oauthService: Schema.optionalKey(Schema.String),
  separateBuild: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  shutdownable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  stickySessions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  zone: Schema.String,
})

export type WannabeApplication = Schema.Schema.Type<typeof WannabeApplicationSchema>

export const WannabeConsumerSchema = Schema.Struct({
  baseUrl: URLSchema,
  description: Schema.optionalKey(Schema.String),
  name: Schema.String,
  picture: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  rights: Schema.Struct({
    activated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    right: Schema.String,
  }),
  url: URLSchema,
})

export type WannabeConsumer = Schema.Schema.Type<typeof WannabeConsumerSchema>

export const WannabeEnvVarSchema = Schema.Unknown

export type WannabeEnvVar = Schema.Schema.Type<typeof WannabeEnvVarSchema>

export const WannabeExternalPeerSchema = Schema.Unknown

export type WannabeExternalPeer = Schema.Schema.Type<typeof WannabeExternalPeerSchema>

export const WannabeFeatureSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.String.annotate({ description: 'BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE' }),
})

export type WannabeFeature = Schema.Schema.Type<typeof WannabeFeatureSchema>

export const Schema2Schema = Schema.Struct({
  email: Schema.String,
  job: Schema.optionalKey(Schema.String),
  role: Schema.String,
})

export type Schema2 = Schema.Schema.Type<typeof Schema2Schema>

export const WannabeMemberSchema = Schema2Schema

export type WannabeMember = Schema.Schema.Type<typeof WannabeMemberSchema>

export const WannabeNetworkGroupSchema = Schema.Unknown

export type WannabeNetworkGroup = Schema.Schema.Type<typeof WannabeNetworkGroupSchema>

export const WannabeOrganisationSchema = Schema.Struct({
  VAT: Schema.optionalKey(Schema.String),
  address: Schema.optionalKey(
    Schema.String.annotate({ description: 'The address of the organisation.' }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city of the organisation.' }),
  ),
  company: Schema.optionalKey(
    Schema.String.annotate({ description: "The company's name of the organisation." }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country of the organisation.' }),
  ),
  description: Schema.String.annotate({ description: 'The description of the organisation.' }),
  name: Schema.String.annotate({ description: 'The name of the organisation.' }),
  zipcode: Schema.optionalKey(
    Schema.String.annotate({ description: "The zipcode of the city's organisation." }),
  ),
})

export type WannabeOrganisation = Schema.Schema.Type<typeof WannabeOrganisationSchema>

export const WannabePlanFeatureSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.String,
  value: Schema.String,
})

export type WannabePlanFeature = Schema.Schema.Type<typeof WannabePlanFeatureSchema>

export const WannabePlanSchema = Schema.Struct({
  features: Schema.Array(WannabePlanFeatureSchema),
  name: Schema.String,
  price: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  slug: Schema.String,
})

export type WannabePlan = Schema.Schema.Type<typeof WannabePlanSchema>

export const WannabeUserSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  email: Schema.String.annotate({ description: '' }),
  lang: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  password: Schema.String,
  phone: Schema.optionalKey(Schema.String),
  terms: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  zipcode: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type WannabeUser = Schema.Schema.Type<typeof WannabeUserSchema>

export const WireGuardConfigurationSchema = Schema.Unknown

export type WireGuardConfiguration = Schema.Schema.Type<typeof WireGuardConfigurationSchema>

export const ZoneSchema = Schema.Struct({
  correspondingRegion: Schema.String,
  internal: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  name: Schema.String,
})

export type Zone = Schema.Schema.Type<typeof ZoneSchema>

export const BodyRequestBody = {
  content: { 'application/json': { schema: BodySchema } },
  required: true,
}
export const VhostRequestBody = {
  content: { 'application/json': { schema: VhostSchema } },
  required: true,
}
export const WannabeAddonRequestBody = {
  content: { 'application/json': { schema: WannabeAddonSchema } },
  required: true,
}
export const WannabeAddonProviderRequestBody = {
  content: { 'application/json': { schema: WannabeAddonProviderSchema } },
  required: true,
}
export const WannabeApplicationRequestBody = {
  content: { 'application/json': { schema: WannabeApplicationSchema } },
  required: true,
}
export const WannabeConsumerRequestBody = {
  content: { 'application/json': { schema: WannabeConsumerSchema } },
  required: true,
}
export const WannabeEnvRequestBody = {
  content: { 'application/json': { schema: WannabeEnvSchema } },
  required: true,
}
export const WannabeMemberRequestBody = {
  content: { 'application/json': { schema: Schema2Schema } },
  required: true,
}
export const WannabeOrganisationRequestBody = {
  content: { 'application/json': { schema: WannabeOrganisationSchema } },
  required: true,
}
export const WannabePlanRequestBody = {
  content: { 'application/json': { schema: WannabePlanSchema } },
  required: true,
}
export const WannabeUserRequestBody = {
  content: { 'application/json': { schema: WannabeUserSchema } },
  required: true,
}
export const DeleteMatomoRequestBody = { content: { '*/*': { schema: Schema.String } } }
export const ListNetworkGroupsRequestBody = {
  content: { '*/*': { schema: OVDHttpRequestContextSchema } },
}

export const AcceptedResponse = { description: '' }
export const BadRequestResponse = { description: '' }
export const MemberNotFoundResponse = { description: '' }
export const NetworkGroupNotFoundResponse = { description: '' }
export const PeerNotFoundResponse = { description: '' }
export const UnauthorizedResponse = { description: '' }

export const NetworkGroupLabelAlreadyTakenExample = {}

export const getOpenapiHandler = defineHandler({})

export const getApplicationAppIdEnvironmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
})

export const putApplicationAppIdEnvironmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
})

export const postAuthorizeHandler = defineHandler({})

export const getEventsEventSocketHandler = defineHandler({})

export const getGithubHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TransactionIdSchema),
})

export const getGithubApplicationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)),
})

export const getGithubCallbackHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(Schema.String),
      error_description: Schema.optionalKey(Schema.String),
      error_uri: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
})

export const getGithubEmailsHandler = defineHandler({})

export const getGithubKeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(KeySchema)),
})

export const getGithubLinkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      transactionId: Schema.optionalKey(Schema.String),
      redirectUrl: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteGithubLinkHandler = defineHandler({})

export const getGithubLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      redirectUrl: Schema.optionalKey(Schema.String),
      fromAuthorize: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postGithubRedeployHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'user-agent': Schema.optionalKey(Schema.String),
      'x-github-event': Schema.optionalKey(Schema.String),
      'x-hub-signature': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getGithubSignupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      redirectUrl: Schema.optionalKey(Schema.String),
      fromAuthorize: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postGithubSignupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      transactionId: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      otherId: Schema.optionalKey(Schema.String),
      otherEmail: Schema.optionalKey(Schema.String),
      password: Schema.optionalKey(Schema.String),
      autoLink: Schema.optionalKey(Schema.String),
      terms: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getGithubUsernameHandler = defineHandler({})

export const getLogsSocketAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const getLogsDrainsHandler = defineHandler({})

export const putLogsDrainsDrainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ drainId: Schema.String })),
})

export const getLogsLogsChunkedAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      download: Schema.optionalKey(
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

export const getLogsLogsSocketAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      filter: Schema.optionalKey(Schema.String),
      deployment_id: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getLogsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      filter: Schema.optionalKey(Schema.String),
      deployment_id: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getLogsAppIdDrainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const postLogsAppIdDrainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const getLogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const deleteLogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const getLogsAppIdSseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const getNewsfeedsBlogHandler = defineHandler({})

export const getNewsfeedsEngineeringHandler = defineHandler({})

export const getNotificationsEmailhooksOwnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
})

export const postNotificationsEmailhooksOwnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
})

export const putNotificationsEmailhooksOwnerIdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
})

export const deleteNotificationsEmailhooksOwnerIdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
})

export const getNotificationsInfoEventsHandler = defineHandler({})

export const getNotificationsInfoWebhookformatsHandler = defineHandler({})

export const getNotificationsWebhooksOwnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
})

export const postNotificationsWebhooksOwnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
})

export const putNotificationsWebhooksOwnerIdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
})

export const deleteNotificationsWebhooksOwnerIdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
})

export const postOauthAccessTokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      oauth_consumer_key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      oauth_signature_method: Schema.optionalKey(Schema.String),
      oauth_signature: Schema.optionalKey(Schema.String),
      oauth_timestamp: Schema.optionalKey(Schema.String),
      oauth_nonce: Schema.optionalKey(Schema.String),
      oauth_version: Schema.optionalKey(Schema.String),
      oauth_verifier: Schema.optionalKey(Schema.String),
      oauth_callback: Schema.optionalKey(Schema.String),
      oauth_token_secret: Schema.optionalKey(Schema.String),
      oauth_callback_confirmed: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postOauthAccessTokenQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      oauth_consumer_key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      oauth_signature_method: Schema.optionalKey(Schema.String),
      oauth_signature: Schema.optionalKey(Schema.String),
      oauth_timestamp: Schema.optionalKey(Schema.String),
      oauth_nonce: Schema.optionalKey(Schema.String),
      oauth_version: Schema.optionalKey(Schema.String),
      oauth_verifier: Schema.optionalKey(Schema.String),
      oauth_callback: Schema.optionalKey(Schema.String),
      oauth_token_secret: Schema.optionalKey(Schema.String),
      oauth_callback_confirmed: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOauthAuthorizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ oauth_token: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
})

export const postOauthAuthorizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      almighty: Schema.optionalKey(Schema.String),
      access_organisations: Schema.optionalKey(Schema.String),
      manage_organisations: Schema.optionalKey(Schema.String),
      manage_organisations_services: Schema.optionalKey(Schema.String),
      manage_organisations_applications: Schema.optionalKey(Schema.String),
      manage_organisations_members: Schema.optionalKey(Schema.String),
      access_organisations_bills: Schema.optionalKey(Schema.String),
      access_organisations_credit_count: Schema.optionalKey(Schema.String),
      access_organisations_consumption_statistics: Schema.optionalKey(Schema.String),
      access_personal_information: Schema.optionalKey(Schema.String),
      manage_personal_information: Schema.optionalKey(Schema.String),
      manage_ssh_keys: Schema.optionalKey(Schema.String),
      manage_services: Schema.optionalKey(Schema.String),
      manage_applications: Schema.optionalKey(Schema.String),
      access_bills: Schema.optionalKey(Schema.String),
      access_credit_count: Schema.optionalKey(Schema.String),
      access_consumption_statistics: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
})

export const postOauthRequestTokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      oauth_consumer_key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      oauth_signature_method: Schema.optionalKey(Schema.String),
      oauth_signature: Schema.optionalKey(Schema.String),
      oauth_timestamp: Schema.optionalKey(Schema.String),
      oauth_nonce: Schema.optionalKey(Schema.String),
      oauth_version: Schema.optionalKey(Schema.String),
      oauth_verifier: Schema.optionalKey(Schema.String),
      oauth_callback: Schema.optionalKey(Schema.String),
      oauth_token_secret: Schema.optionalKey(Schema.String),
      oauth_callback_confirmed: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postOauthRequestTokenQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      oauth_consumer_key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      oauth_signature_method: Schema.optionalKey(Schema.String),
      oauth_signature: Schema.optionalKey(Schema.String),
      oauth_timestamp: Schema.optionalKey(Schema.String),
      oauth_nonce: Schema.optionalKey(Schema.String),
      oauth_version: Schema.optionalKey(Schema.String),
      oauth_verifier: Schema.optionalKey(Schema.String),
      oauth_callback: Schema.optionalKey(Schema.String),
      oauth_token_secret: Schema.optionalKey(Schema.String),
      oauth_callback_confirmed: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOauthRightsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(RightsSchema),
})

export const getOpenapiTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })),
})

export const getOrganisationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganisationSchema)),
})

export const postOrganisationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WannabeOrganisationSchema),
})

export const getOrganisationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(OrganisationSchema),
})

export const putOrganisationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeOrganisationSchema),
})

export const deleteOrganisationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getOrganisationsIdAddonprovidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ProviderSchema)),
})

export const postOrganisationsIdAddonprovidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeAddonProviderSchema),
})

export const getOrganisationsIdAddonprovidersProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, providerId: Schema.String })),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const putOrganisationsIdAddonprovidersProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, providerId: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeAddonProviderSchema),
})

export const deleteOrganisationsIdAddonprovidersProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, providerId: Schema.String })),
})

export const getOrganisationsIdAddonprovidersProviderIdFeaturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, providerId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(FeatureSchema)),
})

export const postOrganisationsIdAddonprovidersProviderIdFeaturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, providerId: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeFeatureSchema),
})

export const deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, featureId: Schema.String, providerId: Schema.String }),
  ),
})

export const getOrganisationsIdAddonprovidersProviderIdPlansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, providerId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(PlanSchema)),
})

export const postOrganisationsIdAddonprovidersProviderIdPlansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, providerId: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabePlanSchema),
})

export const getOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, providerId: Schema.String, planId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PlanSchema),
})

export const putOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, providerId: Schema.String, planId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(WannabePlanSchema),
})

export const deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, providerId: Schema.String, planId: Schema.String }),
  ),
})

export const putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String,
        featureName: Schema.String,
        providerId: Schema.String,
        planId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(WannabePlanFeatureSchema),
  })

export const deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String,
        featureName: Schema.String,
        providerId: Schema.String,
        planId: Schema.String,
      }),
    ),
  })

export const getOrganisationsIdAddonprovidersProviderIdSsoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(AddonProviderSsoSchema),
})

export const getOrganisationsIdAddonprovidersProviderIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, providerId: Schema.String })),
})

export const postOrganisationsIdAddonprovidersProviderIdTestersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, providerId: Schema.String })),
})

export const getOrganisationsIdAddonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AddonSchema)),
})

export const postOrganisationsIdAddonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeAddonSchema),
})

export const postOrganisationsIdAddonsPreordersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeAddonSchema),
})

export const getOrganisationsIdAddonsAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })),
  response: Schema.toStandardSchemaV1(AddonSchema),
})

export const putOrganisationsIdAddonsAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeAddonSchema),
})

export const deleteOrganisationsIdAddonsAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })),
})

export const getOrganisationsIdAddonsAddonIdApplicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)),
})

export const getOrganisationsIdAddonsAddonIdEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ListEnvSchema)),
})

export const getOrganisationsIdAddonsAddonIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      deploymentId: Schema.optionalKey(Schema.String),
      withDeleted: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(SupernovaInstanceViewSchema).annotate({ description: 'List of instances.' }),
  ),
})

export const getOrganisationsIdAddonsAddonIdInstancesInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ instanceId: Schema.String, id: Schema.String, addonId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SupernovaInstanceViewSchema),
})

export const getOrganisationsIdAddonsAddonIdMigrationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AddonMigrationSchema)),
})

export const postOrganisationsIdAddonsAddonIdMigrationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      planId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"',
        }),
      ),
      region: Schema.optionalKey(
        Schema.String.annotate({ description: 'New region. E.g. "EU", "US", "Par2"' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'The output of the POST to the add-on API.' }),
  ),
})

export const getOrganisationsIdAddonsAddonIdMigrationsMigrationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ migrationId: Schema.String, id: Schema.String, addonId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AddonMigrationSchema),
})

export const getOrganisationsIdAddonsAddonIdSsoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })),
  response: Schema.toStandardSchemaV1(SsoSchema),
})

export const getOrganisationsIdAddonsAddonIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })),
})

export const putOrganisationsIdAddonsAddonIdTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, tag: Schema.String, addonId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(BodySchema),
})

export const deleteOrganisationsIdAddonsAddonIdTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, tag: Schema.String, addonId: Schema.String }),
  ),
})

export const getOrganisationsIdApplicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)),
})

export const postOrganisationsIdApplicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeApplicationSchema),
})

export const getOrganisationsIdApplicationsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
  response: Schema.toStandardSchemaV1(ApplicationSchema),
})

export const putOrganisationsIdApplicationsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeApplicationSchema),
})

export const deleteOrganisationsIdApplicationsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
})

export const getOrganisationsIdApplicationsAppIdAddonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AddonSchema)),
})

export const postOrganisationsIdApplicationsAppIdAddonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
  json: Schema.toStandardSchemaV1(BodySchema),
})

export const getOrganisationsIdApplicationsAppIdAddonsEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(EnvSchema)),
})

export const deleteOrganisationsIdApplicationsAppIdAddonsAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, appId: Schema.String, addonId: Schema.String }),
  ),
})

export const putOrganisationsIdApplicationsAppIdBranchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })),
})

export const getOrganisationsIdApplicationsAppIdBranchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })),
})

export const putOrganisationsIdApplicationsAppIdBuildflavorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })),
})

export const getOrganisationsIdApplicationsAppIdDependenciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)),
})

export const getOrganisationsIdApplicationsAppIdDependenciesEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })),
})

export const putOrganisationsIdApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dependencyId: Schema.String, appId: Schema.String, id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(BodySchema),
})

export const deleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dependencyId: Schema.String, appId: Schema.String, id: Schema.String }),
  ),
})

export const getOrganisationsIdApplicationsAppIdDependentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)),
})

export const getOrganisationsIdApplicationsAppIdDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
      action: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DeploymentSchema)),
})

export const getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ appId: Schema.String, deploymentId: Schema.String, id: Schema.String }),
  ),
})

export const deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ id: Schema.String, appId: Schema.String, deploymentId: Schema.String }),
    ),
  })

export const getOrganisationsIdApplicationsAppIdEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ListEnvSchema)),
})

export const putOrganisationsIdApplicationsAppIdEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeEnvSchema),
})

export const putOrganisationsIdApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, appId: Schema.String, envName: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(WannabeEnvSchema),
})

export const deleteOrganisationsIdApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, appId: Schema.String, envName: Schema.String }),
  ),
})

export const getOrganisationsIdApplicationsAppIdExposedEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })),
})

export const putOrganisationsIdApplicationsAppIdExposedEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })),
})

export const getOrganisationsIdApplicationsAppIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AppInstanceSchema)),
})

export const postOrganisationsIdApplicationsAppIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ commit: Schema.optionalKey(Schema.String) })),
})

export const deleteOrganisationsIdApplicationsAppIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
})

export const getOrganisationsIdApplicationsAppIdInstancesInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ instanceId: Schema.String, appId: Schema.String, id: Schema.String }),
  ),
})

export const getOrganisationsIdApplicationsAppIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
})

export const putOrganisationsIdApplicationsAppIdTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, appId: Schema.String, tag: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(BodySchema),
})

export const deleteOrganisationsIdApplicationsAppIdTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, appId: Schema.String, tag: Schema.String }),
  ),
})

export const getOrganisationsIdApplicationsAppIdVhostsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(VhostSchema)),
})

export const getOrganisationsIdApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
  response: Schema.toStandardSchemaV1(VhostSchema),
})

export const putOrganisationsIdApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
  json: Schema.toStandardSchemaV1(VhostSchema),
})

export const deleteOrganisationsIdApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })),
})

export const putOrganisationsIdApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, appId: Schema.String, domain: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(VhostSchema),
})

export const deleteOrganisationsIdApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, appId: Schema.String, domain: Schema.String }),
  ),
})

export const putOrganisationsIdAvatarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getOrganisationsIdConsumersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ConsumerSchema)),
})

export const postOrganisationsIdConsumersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeConsumerSchema),
})

export const getOrganisationsIdConsumersKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, key: Schema.String })),
  response: Schema.toStandardSchemaV1(ConsumerSchema),
})

export const putOrganisationsIdConsumersKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, key: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeConsumerSchema),
})

export const deleteOrganisationsIdConsumersKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, key: Schema.String })),
})

export const getOrganisationsIdConsumersKeySecretHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, key: Schema.String })),
  response: Schema.toStandardSchemaV1(SecretSchema),
})

export const getOrganisationsIdConsumptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConsoSchema),
})

export const getOrganisationsIdCreditsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(CreditsSchema),
})

export const getOrganisationsIdDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeploymentSummarySchema),
})

export const getOrganisationsIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOrganisationsIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema1Schema)),
})

export const postOrganisationsIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ invitationKey: Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(Schema2Schema),
})

export const putOrganisationsIdMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, userId: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema2Schema),
})

export const deleteOrganisationsIdMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, userId: Schema.String })),
})

export const getOrganisationsIdPaymentInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getOrganisationsIdPaymentsBillingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postOrganisationsIdPaymentsBillingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getOrganisationsIdPaymentsBillingsUnpaidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getOrganisationsIdPaymentsBillingsBidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, bid: Schema.String })),
})

export const putOrganisationsIdPaymentsBillingsBidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, bid: Schema.String })),
})

export const deleteOrganisationsIdPaymentsBillingsBidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, bid: Schema.String })),
})

export const getOrganisationsIdPaymentsBillingsBidPdfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, bid: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
})

export const getOrganisationsIdPaymentsFullpricePriceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, price: Schema.String })),
})

export const getOrganisationsIdPaymentsMethodsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postOrganisationsIdPaymentsMethodsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BodySchema),
})

export const getOrganisationsIdPaymentsMethodsDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const putOrganisationsIdPaymentsMethodsDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(PaymentDataSchema),
})

export const deleteOrganisationsIdPaymentsMethodsMIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mId: Schema.String, id: Schema.String })),
})

export const getOrganisationsIdPaymentsMonthlyinvoiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const putOrganisationsIdPaymentsMonthlyinvoiceMaxcreditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getOrganisationsIdPaymentsRecurringHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const deleteOrganisationsIdPaymentsRecurringHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getPasswordForgottenHandler = defineHandler({})

export const postPasswordForgottenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      login: Schema.optionalKey(Schema.String),
      drop_tokens: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ testerpass: Schema.optionalKey(Schema.String) }),
  ),
})

export const getPasswordForgottenKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
})

export const postPasswordForgottenKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pass: Schema.optionalKey(Schema.String),
      pass2: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPaymentsAssetsPayButtonTokenButtonPngHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
})

export const getPaymentsCouponsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const getPaymentsProvidersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PaymentProviderSchema)),
})

export const getPaymentsTokensStripeHandler = defineHandler({})

export const postPaymentsBidEndStripeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String })),
})

export const getProductsAddonprovidersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ProviderSchema)),
})

export const getProductsAddonprovidersProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ provider_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const getProductsAddonprovidersProviderIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ provider_id: Schema.String })),
})

export const getProductsCountriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CountrySchema),
})

export const getProductsCountrycodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CountrySchema),
})

export const getProductsInstancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ for: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(InstanceSchema)),
})

export const getProductsInstancesTypeVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, version: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      for: Schema.optionalKey(Schema.String),
      app: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InstanceSchema),
})

export const getProductsMfaKindsHandler = defineHandler({})

export const getProductsPackagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      coupon: Schema.optionalKey(Schema.String),
      orgaId: Schema.optionalKey(Schema.String),
      currency: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductsPricesHandler = defineHandler({})

export const getProductsZonesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ZoneSchema)),
})

export const getSelfHandler = defineHandler({ response: Schema.toStandardSchemaV1(UserSchema) })

export const putSelfHandler = defineHandler({ json: Schema.toStandardSchemaV1(WannabeUserSchema) })

export const deleteSelfHandler = defineHandler({})

export const getSelfAddonsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AddonSchema)),
})

export const postSelfAddonsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WannabeAddonSchema),
})

export const postSelfAddonsPreordersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WannabeAddonSchema),
})

export const getSelfAddonsAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })),
  response: Schema.toStandardSchemaV1(AddonSchema),
})

export const putSelfAddonsAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeAddonSchema),
})

export const deleteSelfAddonsAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })),
})

export const getSelfAddonsAddonIdApplicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)),
})

export const getSelfAddonsAddonIdEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ListEnvSchema)),
})

export const putSelfAddonsAddonIdPlanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabePlanSchema),
})

export const getSelfAddonsAddonIdSsoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })),
  response: Schema.toStandardSchemaV1(SsoSchema),
})

export const getSelfAddonsAddonIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })),
})

export const putSelfAddonsAddonIdTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tag: Schema.String, addonId: Schema.String })),
  json: Schema.toStandardSchemaV1(BodySchema),
})

export const deleteSelfAddonsAddonIdTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tag: Schema.String, addonId: Schema.String })),
})

export const getSelfApplicationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)),
})

export const postSelfApplicationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WannabeApplicationSchema),
})

export const getSelfApplicationsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  response: Schema.toStandardSchemaV1(ApplicationSchema),
})

export const putSelfApplicationsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeApplicationSchema),
})

export const deleteSelfApplicationsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const getSelfApplicationsAppIdAddonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AddonSchema)),
})

export const postSelfApplicationsAppIdAddonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  json: Schema.toStandardSchemaV1(BodySchema),
})

export const getSelfApplicationsAppIdAddonsEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(EnvSchema)),
})

export const deleteSelfApplicationsAppIdAddonsAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, addonId: Schema.String })),
})

export const putSelfApplicationsAppIdBranchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const getSelfApplicationsAppIdBranchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const putSelfApplicationsAppIdBuildflavorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const getSelfApplicationsAppIdDependenciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)),
})

export const getSelfApplicationsAppIdDependenciesEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const putSelfApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dependencyId: Schema.String, appId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(WannabeApplicationSchema),
})

export const deleteSelfApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dependencyId: Schema.String, appId: Schema.String }),
  ),
})

export const getSelfApplicationsAppIdDependentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)),
})

export const getSelfApplicationsAppIdDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
      action: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DeploymentSchema)),
})

export const getSelfApplicationsAppIdDeploymentsDeploymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ appId: Schema.String, deploymentId: Schema.String }),
  ),
})

export const deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ appId: Schema.String, deploymentId: Schema.String }),
  ),
})

export const getSelfApplicationsAppIdEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ListEnvSchema)),
})

export const putSelfApplicationsAppIdEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeEnvSchema),
})

export const putSelfApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, envName: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeEnvSchema),
})

export const deleteSelfApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, envName: Schema.String })),
})

export const getSelfApplicationsAppIdExposedEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const putSelfApplicationsAppIdExposedEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const getSelfApplicationsAppIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(InstanceSchema)),
})

export const postSelfApplicationsAppIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ commit: Schema.optionalKey(Schema.String) })),
})

export const deleteSelfApplicationsAppIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const getSelfApplicationsAppIdInstancesInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ instanceId: Schema.String, appId: Schema.String }),
  ),
})

export const getSelfApplicationsAppIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const putSelfApplicationsAppIdTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, tag: Schema.String })),
  json: Schema.toStandardSchemaV1(BodySchema),
})

export const deleteSelfApplicationsAppIdTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, tag: Schema.String })),
})

export const getSelfApplicationsAppIdVhostsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(VhostSchema)),
})

export const getSelfApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  response: Schema.toStandardSchemaV1(VhostSchema),
})

export const putSelfApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
  json: Schema.toStandardSchemaV1(VhostSchema),
})

export const deleteSelfApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const putSelfApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, domain: Schema.String })),
  json: Schema.toStandardSchemaV1(VhostSchema),
})

export const deleteSelfApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, domain: Schema.String })),
})

export const putSelfAvatarHandler = defineHandler({ json: Schema.toStandardSchemaV1(AvatarSchema) })

export const putSelfChangePasswordHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ChangePasswordSchema),
})

export const getSelfCliTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ cli_token: Schema.optionalKey(Schema.String) })),
})

export const getSelfConfirmationEmailHandler = defineHandler({})

export const getSelfConsumersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ConsumerSchema)),
})

export const postSelfConsumersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WannabeConsumerSchema),
})

export const getSelfConsumersKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  response: Schema.toStandardSchemaV1(ConsumerSchema),
})

export const putSelfConsumersKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeConsumerSchema),
})

export const deleteSelfConsumersKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
})

export const getSelfConsumersKeySecretHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  response: Schema.toStandardSchemaV1(SecretSchema),
})

export const getSelfConsumptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConsoSchema),
})

export const getSelfCreditsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CreditsSchema),
})

export const getSelfEmailsHandler = defineHandler({})

export const putSelfEmailsEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })),
  json: Schema.toStandardSchemaV1(BodySchema),
})

export const deleteSelfEmailsEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })),
})

export const getSelfIdHandler = defineHandler({})

export const getSelfInstancesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(InstanceSchema)),
})

export const getSelfKeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(KeySchema)),
})

export const putSelfKeysKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  json: Schema.toStandardSchemaV1(BodySchema),
})

export const deleteSelfKeysKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
})

export const putSelfMfaKindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.String })),
})

export const postSelfMfaKindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.String })),
})

export const deleteSelfMfaKindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.String })),
})

export const getSelfMfaKindBackupcodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.String })),
})

export const postSelfMfaKindConfirmationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.String })),
})

export const getSelfPaymentInfoHandler = defineHandler({})

export const getSelfPaymentsBillingsHandler = defineHandler({})

export const postSelfPaymentsBillingsHandler = defineHandler({})

export const getSelfPaymentsBillingsBidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String })),
})

export const putSelfPaymentsBillingsBidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String })),
})

export const deleteSelfPaymentsBillingsBidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String })),
})

export const getSelfPaymentsBillingsBidPdfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
})

export const getSelfPaymentsFullpricePriceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ price: Schema.String })),
})

export const getSelfPaymentsMethodsHandler = defineHandler({})

export const postSelfPaymentsMethodsHandler = defineHandler({})

export const getSelfPaymentsMethodsDefaultHandler = defineHandler({})

export const putSelfPaymentsMethodsDefaultHandler = defineHandler({})

export const deleteSelfPaymentsMethodsMIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mId: Schema.String })),
})

export const getSelfPaymentsMonthlyinvoiceHandler = defineHandler({})

export const putSelfPaymentsMonthlyinvoiceMaxcreditHandler = defineHandler({})

export const getSelfPaymentsRecurringHandler = defineHandler({})

export const deleteSelfPaymentsRecurringHandler = defineHandler({})

export const getSelfPaymentsTokensStripeHandler = defineHandler({})

export const getSelfTokensHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TokenSchema)),
})

export const deleteSelfTokensHandler = defineHandler({})

export const deleteSelfTokensTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
})

export const getSelfValidateEmailHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ validationKey: Schema.optionalKey(Schema.String) }),
  ),
})

export const getSummaryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SummarySchema),
})

export const postUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      invitationKey: Schema.optionalKey(Schema.String),
      addonBetaInvitationKey: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      pass: Schema.optionalKey(Schema.String),
      url_next: Schema.optionalKey(Schema.String),
      terms: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(WannabeUserSchema),
})

export const getUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersIdApplicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)),
})

export const getUsersUserIdGitInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const postV2ProvidersAddonMatomoResourcesHandler = defineHandler({})

export const deleteV2ProvidersAddonMatomoResourcesMatomoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ matomoId: Schema.String })),
})

export const getV3LogsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const getV3LogsAppIdDrainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const postV3LogsAppIdDrainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const getV3LogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const deleteV3LogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const getV3LogsAppIdLogsChunkedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const getV3LogsAppIdLogsSocketHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })),
})

export const getV4AddonProvidersAddonMatomoAddonsMatomoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ matomoId: Schema.String })),
})

export const getV4AddonProvidersAddonMatomoTokenValidateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ keycloakToken: Schema.optionalKey(Schema.String) }),
  ),
})

export const getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ configurationProviderId: Schema.String })),
  response: Schema.toStandardSchemaV1(AddonConfigProviderViewSchema),
})

export const getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ configurationProviderId: Schema.String })),
    response: Schema.toStandardSchemaV1(Schema.Array(EnvVarSchema)),
  })

export const putV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ configurationProviderId: Schema.String })),
    json: Schema.toStandardSchemaV1(Schema.Array(WannabeEnvVarSchema)),
    response: Schema.toStandardSchemaV1(Schema.Array(EnvVarSchema)),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(NetworkGroupSchema)),
})

export const postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeNetworkGroupSchema),
  response: Schema.toStandardSchemaV1(NetworkGroupSchema),
})

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(NetworkGroupSchema),
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
    ),
  })

export const postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(WannabeExternalPeerSchema),
    response: Schema.toStandardSchemaV1(PeerSchema),
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        ownerId: Schema.String,
        networkGroupId: Schema.String,
        peerId: Schema.String,
      }),
    ),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(Schema1Schema)),
  })

export const postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(Schema2Schema),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        ownerId: Schema.String,
        networkGroupId: Schema.String,
        memberId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema1Schema),
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        ownerId: Schema.String,
        networkGroupId: Schema.String,
        memberId: Schema.String,
      }),
    ),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(PeerSchema)),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        ownerId: Schema.String,
        networkGroupId: Schema.String,
        peerId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(PeerSchema),
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        ownerId: Schema.String,
        networkGroupId: Schema.String,
        peerId: Schema.String,
      }),
    ),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        ownerId: Schema.String,
        networkGroupId: Schema.String,
        peerId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(WireGuardConfigurationSchema),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        ownerId: Schema.String,
        networkGroupId: Schema.String,
        peerId: Schema.String,
      }),
    ),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
    ),
  })

export const postVendorAddonsHandler = defineHandler({})

export const getVendorAppsAddonIdLogscollectorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })),
})

export const getVendorAppsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)),
})

export const getVendorAppsAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })),
})

export const putVendorAppsAddonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })),
})

export const postVendorAppsAddonIdConsumptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })),
  json: Schema.toStandardSchemaV1(WannabeAddonBillingSchema),
})

export const putVendorAppsAddonIdMigrationCallbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      plan_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
    }),
  ),
})
