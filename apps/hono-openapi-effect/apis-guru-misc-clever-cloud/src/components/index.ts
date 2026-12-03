import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const FeatureSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the properties' }),
  type: Schema.String.annotate({ description: 'The type of the feature' }),
  value: Schema.String.annotate({ description: 'The value of the feature' }),
}).annotate({ identifier: 'Feature' })

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const PlanSchema = Schema.Struct({
  features: Schema.Array(FeatureSchema).annotate({
    description: 'The list of the feature in the addon',
  }),
  id: Schema.String.annotate({ description: '`plan_${uuid}`' }),
  name: Schema.String.annotate({ description: 'Name of the pan' }),
  price: Schema.Number.check(Schema.isInt32()),
  slug: Schema.String,
}).annotate({ identifier: 'Plan' })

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
})
  .annotate({ description: 'A provider' })
  .annotate({ identifier: 'Provider' })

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
})
  .annotate({ description: 'An addon' })
  .annotate({ identifier: 'Addon' })

export type Addon = Schema.Schema.Type<typeof AddonSchema>

export const AddonConfigProviderViewSchema = Schema.Unknown.annotate({
  identifier: 'AddonConfigProviderView',
})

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
})
  .annotate({
    jsonSchemaExamples: [
      '{\n   "id": "<UUID>",\n   "addon_id": "addon_<uuid>",\n   "kind": "SHARED_TO_SHARED|SHARED_TO_DEDICATED|DEDICATED_TO_DEDICATED|DEDICATED_TO_SHARED",\n   "state": "RUNNING|FAILED|RECOVERING|RECOVERED|OK",\n   "hostname": "db.hostname",\n   "database": "dbname",\n   "port": 5432,\n   "database_user": "username",\n   "callback_url": "https://api.clever-cloud.com/v2/…",\n   "old_cluster_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "old_cluster_label": "par2-01",\n   "old_instance_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "old_plan": "s",\n   "old_zone": "par2",\n   "old_recipient_hostname": "postgresql-sdc-par2-clevercloud.services.clever-cloud.com", \n   "new_cluster_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "new_cluster_label": "par2-02",\n   "new_instance_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "new_plan": "m",\n   "new_zone": "par3",\n   "new_recipient_hostname": "postgresql-sdc-par3-clevercloud.services.clever-cloud.com", \n   "request_date": "2018-10-31T10:00:23Z",\n   "last_state_update_date":  "2018-10-31T10:00:23Z",\n   "dump_restore_start_date":  "2018-10-31T10:00:23Z",\n   "dump_restore_finished_date":  "2018-10-31T10:00:23Z",\n   "end_date":  "2018-10-31T10:00:23Z",\n   "exit_message": "Success" \n}',
    ],
  })
  .annotate({ identifier: 'AddonMigration' })

export type AddonMigration = Schema.Schema.Type<typeof AddonMigrationSchema>

export const AddonProviderSsoSchema = Schema.Struct({
  macaroon: Schema.String,
  url: Schema.String,
}).annotate({ identifier: 'AddonProviderSso' })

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
}).annotate({ identifier: 'Flavor' })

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
}).annotate({ identifier: 'AppInstance' })

export type AppInstance = Schema.Schema.Type<typeof AppInstanceSchema>

export const DeploymentSchema = Schema.Struct({
  httpUrl: Schema.optionalKey(Schema.String),
  repoState: Schema.String,
  shutdownable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  type: Schema.String,
  url: Schema.String,
}).annotate({ identifier: 'Deployment' })

export type Deployment = Schema.Schema.Type<typeof DeploymentSchema>

export const MapSchema = Schema.Struct({}).annotate({ identifier: 'Map' })

export type Map = Schema.Schema.Type<typeof MapSchema>

export const VariantSchema = Schema.Struct({
  deployType: Schema.String,
  id: Schema.String,
  logo: Schema.String,
  name: Schema.String,
  slug: Schema.String,
}).annotate({ identifier: 'Variant' })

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
}).annotate({ identifier: 'Instance' })

export type Instance = Schema.Schema.Type<typeof InstanceSchema>

export const VhostSchema = Schema.Struct({ fqdn: Schema.String }).annotate({ identifier: 'Vhost' })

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
}).annotate({ identifier: 'Application' })

export type Application = Schema.Schema.Type<typeof ApplicationSchema>

export const URLSchema = Schema.Struct({ url: Schema.String })
  .annotate({ description: 'Must be a valid HTTP URL' })
  .annotate({ identifier: 'URL' })

export type URL = Schema.Schema.Type<typeof URLSchema>

export const AvatarSchema = Schema.Struct({
  source: Schema.Struct({
    source: Schema.String.annotate({ description: 'github or gravatar' }),
    value: URLSchema,
  }).annotate({ description: '' }),
})
  .annotate({
    description:
      'If you want to upload an image from your computer, send the image in the body of the request without anything else.',
  })
  .annotate({ identifier: 'Avatar' })

export type Avatar = Schema.Schema.Type<typeof AvatarSchema>

export const BodySchema = Schema.Struct({ body: Schema.String }).annotate({ identifier: 'Body' })

export type Body = Schema.Schema.Type<typeof BodySchema>

export const ChangePasswordSchema = Schema.Struct({
  newPassword: Schema.String,
  oldPassword: Schema.String,
}).annotate({ identifier: 'Change_Password' })

export type ChangePassword = Schema.Schema.Type<typeof ChangePasswordSchema>

export const ConsoSchema = Schema.Struct({
  appId: Schema.String,
  conso: Schema.Struct({
    conso: Schema.String.annotate({ description: 'One day consumption' }),
    date: Schema.String,
  }),
}).annotate({ identifier: 'Conso' })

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
}).annotate({ identifier: 'ConsumerRights' })

export type ConsumerRights = Schema.Schema.Type<typeof ConsumerRightsSchema>

export const ConsumerSchema = Schema.Struct({
  baseUrl: Schema.String,
  description: Schema.String,
  key: Schema.optionalKey(Schema.String),
  name: Schema.String,
  picture: Schema.optionalKey(Schema.String),
  rights: ConsumerRightsSchema,
  url: Schema.String,
}).annotate({ identifier: 'Consumer' })

export type Consumer = Schema.Schema.Type<typeof ConsumerSchema>

export const CountrySchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Code ISO 3166' }),
  name: Schema.String,
}).annotate({ identifier: 'Country' })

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
}).annotate({ identifier: 'Credits' })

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
}).annotate({ identifier: 'DeploymentView' })

export type DeploymentView = Schema.Schema.Type<typeof DeploymentViewSchema>

export const DeploymentSummarySchema = Schema.Struct({
  '{app_id}': Schema.optionalKey(Schema.Array(DeploymentViewSchema)),
}).annotate({ identifier: 'DeploymentSummary' })

export type DeploymentSummary = Schema.Schema.Type<typeof DeploymentSummarySchema>

export const WannabeEnvSchema = Schema.Struct({
  name: Schema.String,
  value: Schema.String,
}).annotate({ identifier: 'WannabeEnv' })

export type WannabeEnv = Schema.Schema.Type<typeof WannabeEnvSchema>

export const EnvSchema = Schema.Struct({
  addon_id: Schema.String,
  addon_name: Schema.String,
  env: Schema.Array(WannabeEnvSchema),
  provider_id: Schema.String,
}).annotate({ identifier: 'Env' })

export type Env = Schema.Schema.Type<typeof EnvSchema>

export const EnvVarSchema = Schema.Unknown.annotate({ identifier: 'EnvVar' })

export type EnvVar = Schema.Schema.Type<typeof EnvVarSchema>

export const ErrorSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Unique numeric id of this error type. Eg. id = 10 is "Serialization failed".',
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Description of the error.' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Value should be "error"' })),
})
  .annotate({
    jsonSchemaExamples: [
      '{"id":6200,"type":"error","message":"You do not belong to this organisation so you cannot access it"}',
    ],
  })
  .annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const Function1RequestContextFutureRouteResultSchema = Schema.Unknown.annotate({
  identifier: 'Function1RequestContextFutureRouteResult',
})

export type Function1RequestContextFutureRouteResult = Schema.Schema.Type<
  typeof Function1RequestContextFutureRouteResultSchema
>

export const KeySchema = Schema.Struct({
  fingerprint: Schema.String,
  key: Schema.String,
  name: Schema.String.annotate({ description: '' }),
}).annotate({ identifier: 'Key' })

export type Key = Schema.Schema.Type<typeof KeySchema>

export const LinkedAppEnvSchema = Schema.Struct({
  app_id: Schema.String,
  app_name: Schema.String,
  env: Schema.Array(WannabeEnvSchema),
}).annotate({ identifier: 'LinkedAppEnv' })

export type LinkedAppEnv = Schema.Schema.Type<typeof LinkedAppEnvSchema>

export const ListEnvSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ListEnv' })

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
}).annotate({ identifier: 'schema1' })

export type Schema1 = Schema.Schema.Type<typeof Schema1Schema>

export const MemberSchema = Schema1Schema

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const NetworkGroupSchema = Schema.Unknown.annotate({ identifier: 'NetworkGroup' })

export type NetworkGroup = Schema.Schema.Type<typeof NetworkGroupSchema>

export const OVDHttpRequestContextSchema = Schema.Unknown.annotate({
  identifier: 'OVDHttpRequestContext',
})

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
}).annotate({ identifier: 'Organisation' })

export type Organisation = Schema.Schema.Type<typeof OrganisationSchema>

export const PaymentDataSchema = Schema.Struct({
  deviceData: Schema.optionalKey(Schema.String),
  token: Schema.String,
  type: Schema.Literals(['NEW_CARD', 'EXISTING_CARD']),
}).annotate({ identifier: 'PaymentData' })

export type PaymentData = Schema.Schema.Type<typeof PaymentDataSchema>

export const PaymentProviderSchema = Schema.Struct({
  comingSoon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  imgUrl: Schema.String,
  name: Schema.String,
  title: Schema.String,
}).annotate({ identifier: 'Payment_Provider' })

export type PaymentProvider = Schema.Schema.Type<typeof PaymentProviderSchema>

export const PeerSchema = Schema.Unknown.annotate({ identifier: 'Peer' })

export type Peer = Schema.Schema.Type<typeof PeerSchema>

export const ProvisionRequestSchema = Schema.Unknown.annotate({ identifier: 'ProvisionRequest' })

export type ProvisionRequest = Schema.Schema.Type<typeof ProvisionRequestSchema>

export const RightsSchema = Schema.Struct({
  description: Schema.String,
  name: Schema.String,
}).annotate({ identifier: 'Rights' })

export type Rights = Schema.Schema.Type<typeof RightsSchema>

export const SecretSchema = Schema.Struct({ secret: Schema.String, value: Schema.String }).annotate(
  { identifier: 'Secret' },
)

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
}).annotate({ identifier: 'Sso' })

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
}).annotate({ identifier: 'Summary' })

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
})
  .annotate({
    jsonSchemaExamples: [
      '{\n  "uuid": "19d21edb-a343-49e7-8aa6-9d87c7e272b8",\n  "displayName": "Sizzling spewpa",\n  "appId": "app_2b5ad0bb-4bd7-4180-80b9-0459e98364f3",\n  "ownerId": "orga_0d221ceb-1b50-4994-a8d9-babb3cceef02",\n  "flavor": {\n    "name": "nano",\n    "mem": 512,\n    "cpus": 1,\n    "price": 0.1431844215\n  },\n  "ip": "65.10.142.94",\n  "appPort": 18605,\n  "zabbixPort": 28605,\n  "sshPort": 48605,\n  "hv": "hv-par2-049",\n  "image": "java-20181029",\n  "state": "UP",\n  "commitId": "43a4ba1726e26f039654dcd3916f61c612802947",\n  "deployNumber": 107,\n  "deployId": "deployment_cad0cf75-38e2-4dc8-b1be-ea869862bb69",\n  "source": "apps",\n  "zone": "par",\n  "internalIP": "10.6.123.92",\n  "createdAt": 1540921810532,\n  "instanceNumber": 0\n}',
    ],
  })
  .annotate({ identifier: 'SupernovaInstanceView' })

export type SupernovaInstanceView = Schema.Schema.Type<typeof SupernovaInstanceViewSchema>

export const TokenSchema = Schema.Struct({
  consumer: ConsumerSchema,
  creationDate: Schema.Number.check(Schema.isInt32()),
  lastUtilisation: Schema.String,
  rights: RightsSchema,
  token: Schema.String,
}).annotate({ identifier: 'Token' })

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const TransactionIdSchema = Schema.Struct({
  transactionId: Schema.String.annotate({ description: 'The transaction Id' }),
})
  .annotate({ description: 'A simple transaction id' })
  .annotate({ identifier: 'Transaction_Id' })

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
})
  .annotate({ description: 'A user representation' })
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const WannabeAddonSchema = Schema.Struct({
  name: Schema.String,
  payment: PaymentDataSchema,
  plan: Schema.String,
  providerId: Schema.String.annotate({ description: '' }),
  region: Schema.String,
}).annotate({ identifier: 'WannabeAddon' })

export type WannabeAddon = Schema.Schema.Type<typeof WannabeAddonSchema>

export const WannabeAddonBillingSchema = Schema.Struct({ cost: Schema.Number }).annotate({
  identifier: 'WannabeAddonBilling',
})

export type WannabeAddonBilling = Schema.Schema.Type<typeof WannabeAddonBillingSchema>

export const WannabeAddonProviderAPIUrlSchema = Schema.Struct({
  base_url: Schema.String,
  sso_url: Schema.String,
}).annotate({ identifier: 'WannabeAddonProviderAPIUrl' })

export type WannabeAddonProviderAPIUrl = Schema.Schema.Type<typeof WannabeAddonProviderAPIUrlSchema>

export const WannabeAddonProviderAPISchema = Schema.Struct({
  config_vars: Schema.Array(Schema.String),
  password: Schema.String,
  production: Schema.optionalKey(WannabeAddonProviderAPIUrlSchema),
  regions: Schema.optionalKey(Schema.Array(Schema.String)),
  sso_salt: Schema.String,
  test: Schema.optionalKey(WannabeAddonProviderAPIUrlSchema),
}).annotate({ identifier: 'WannabeAddonProviderAPI' })

export type WannabeAddonProviderAPI = Schema.Schema.Type<typeof WannabeAddonProviderAPISchema>

export const WannabeAddonProviderSchema = Schema.Struct({
  api: WannabeAddonProviderAPISchema,
  id: Schema.String,
  name: Schema.String,
}).annotate({ identifier: 'WannabeAddonProvider' })

export type WannabeAddonProvider = Schema.Schema.Type<typeof WannabeAddonProviderSchema>

export const WannabeOauthAppSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'WannabeOauthApp' })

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
}).annotate({ identifier: 'WannabeApplication' })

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
}).annotate({ identifier: 'WannabeConsumer' })

export type WannabeConsumer = Schema.Schema.Type<typeof WannabeConsumerSchema>

export const WannabeEnvVarSchema = Schema.Unknown.annotate({ identifier: 'WannabeEnvVar' })

export type WannabeEnvVar = Schema.Schema.Type<typeof WannabeEnvVarSchema>

export const WannabeExternalPeerSchema = Schema.Unknown.annotate({
  identifier: 'WannabeExternalPeer',
})

export type WannabeExternalPeer = Schema.Schema.Type<typeof WannabeExternalPeerSchema>

export const WannabeFeatureSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.String.annotate({ description: 'BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE' }),
}).annotate({ identifier: 'WannabeFeature' })

export type WannabeFeature = Schema.Schema.Type<typeof WannabeFeatureSchema>

export const Schema2Schema = Schema.Struct({
  email: Schema.String,
  job: Schema.optionalKey(Schema.String),
  role: Schema.String,
}).annotate({ identifier: 'schema2' })

export type Schema2 = Schema.Schema.Type<typeof Schema2Schema>

export const WannabeMemberSchema = Schema2Schema

export type WannabeMember = Schema.Schema.Type<typeof WannabeMemberSchema>

export const WannabeNetworkGroupSchema = Schema.Unknown.annotate({
  identifier: 'WannabeNetworkGroup',
})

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
}).annotate({ identifier: 'WannabeOrganisation' })

export type WannabeOrganisation = Schema.Schema.Type<typeof WannabeOrganisationSchema>

export const WannabePlanFeatureSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.String,
  value: Schema.String,
}).annotate({ identifier: 'WannabePlanFeature' })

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
}).annotate({ identifier: 'WannabePlan' })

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
})
  .annotate({ description: '' })
  .annotate({ identifier: 'WannabeUser' })

export type WannabeUser = Schema.Schema.Type<typeof WannabeUserSchema>

export const WireGuardConfigurationSchema = Schema.Unknown.annotate({
  identifier: 'WireGuardConfiguration',
})

export type WireGuardConfiguration = Schema.Schema.Type<typeof WireGuardConfigurationSchema>

export const ZoneSchema = Schema.Struct({
  correspondingRegion: Schema.String,
  internal: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  name: Schema.String,
}).annotate({ identifier: 'Zone' })

export type Zone = Schema.Schema.Type<typeof ZoneSchema>

export const BodyRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(BodySchema)) } },
  required: true,
}
export const VhostRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(VhostSchema)) } },
  required: true,
}
export const WannabeAddonRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WannabeAddonSchema)) },
  },
  required: true,
}
export const WannabeAddonProviderRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WannabeAddonProviderSchema)) },
  },
  required: true,
}
export const WannabeApplicationRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WannabeApplicationSchema)) },
  },
  required: true,
}
export const WannabeConsumerRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WannabeConsumerSchema)) },
  },
  required: true,
}
export const WannabeEnvRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WannabeEnvSchema)) },
  },
  required: true,
}
export const WannabeMemberRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema2Schema)) } },
  required: true,
}
export const WannabeOrganisationRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WannabeOrganisationSchema)) },
  },
  required: true,
}
export const WannabePlanRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WannabePlanSchema)) },
  },
  required: true,
}
export const WannabeUserRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WannabeUserSchema)) },
  },
  required: true,
}
export const DeleteMatomoRequestBody = {
  content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
}
export const ListNetworkGroupsRequestBody = {
  content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(OVDHttpRequestContextSchema)) } },
}

export const AcceptedResponse = { description: '' }
export const BadRequestResponse = { description: '' }
export const MemberNotFoundResponse = { description: '' }
export const NetworkGroupNotFoundResponse = { description: '' }
export const PeerNotFoundResponse = { description: '' }
export const UnauthorizedResponse = { description: '' }

export const NetworkGroupLabelAlreadyTakenExample = {}
