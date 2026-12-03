import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const FeatureSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the properties')),
  type: v.pipe(v.string(), v.description('The type of the feature')),
  value: v.pipe(v.string(), v.description('The value of the feature')),
})

export type Feature = v.InferOutput<typeof FeatureSchema>

export const PlanSchema = v.object({
  features: v.pipe(v.array(FeatureSchema), v.description('The list of the feature in the addon')),
  id: v.pipe(v.string(), v.description('`plan_${uuid}`')),
  name: v.pipe(v.string(), v.description('Name of the pan')),
  price: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  slug: v.string(),
})

export type Plan = v.InferOutput<typeof PlanSchema>

export const ProviderSchema = v.pipe(
  v.object({
    analyticsId: v.pipe(
      v.string(),
      v.description('The id of the analytics page link to this addon'),
    ),
    canUpgrade: v.pipe(v.optional(v.boolean(), false), v.description('Can the addon be upgraded')),
    features: v.optional(v.array(FeatureSchema)),
    googlePlusName: v.pipe(
      v.string(),
      v.description('The name of the google + page link to this addon (could be empty)'),
    ),
    id: v.pipe(v.string(), v.description('The id of the provider')),
    logoUrl: v.pipe(v.string(), v.description("The url of the addon's logo")),
    longDesc: v.pipe(v.string(), v.description('A less concise description of the addon')),
    name: v.string(),
    openInNewTab: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Does the addon panel need to be open in a new tab'),
    ),
    plans: v.optional(v.array(PlanSchema)),
    regions: v.pipe(
      v.array(v.string()),
      v.description('The differents regions where the addon is available'),
    ),
    shortDesc: v.pipe(v.string(), v.description('A short description of the addon')),
    status: v.pipe(v.string(), v.description('The status of this addon (RELEASE, BETA, ...)')),
    supportEmail: v.pipe(
      v.string(),
      v.description('The mail to contact in case of issue with this addon'),
    ),
    twitterName: v.pipe(
      v.string(),
      v.description('The name of the user to contact on twitter for this addon (could be empty)'),
    ),
    website: v.pipe(
      v.string(),
      v.description(
        'The website of the provider. If the addon is developped by clever-cloud, the site is "http://www.clever-cloud.com/"',
      ),
    ),
  }),
  v.description('A provider'),
)

export type Provider = v.InferOutput<typeof ProviderSchema>

export const AddonSchema = v.pipe(
  v.object({
    configKeys: v.pipe(
      v.array(v.string()),
      v.description('Environments variables link to the addon.'),
    ),
    creationDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The creation timestamp of the addon'),
    ),
    id: v.pipe(v.string(), v.description('`addon_${uuid}`')),
    name: v.string(),
    plan: PlanSchema,
    provider: ProviderSchema,
    realId: v.pipe(v.string(), v.description('`${provider}_${uuid2}`')),
    region: v.string(),
  }),
  v.description('An addon'),
)

export type Addon = v.InferOutput<typeof AddonSchema>

export const AddonConfigProviderViewSchema = v.any()

export type AddonConfigProviderView = v.InferOutput<typeof AddonConfigProviderViewSchema>

export const AddonMigrationSchema = v.pipe(
  v.partial(
    v.object({
      addon_id: v.string(),
      callback_url: v.string(),
      database: v.string(),
      database_user: v.string(),
      dump_restore_finished_date: v.string(),
      dump_restore_start_date: v.string(),
      end_date: v.string(),
      exit_message: v.string(),
      hostname: v.string(),
      id: v.string(),
      kind: v.string(),
      last_state_update_date: v.string(),
      new_cluster_id: v.string(),
      new_cluster_label: v.string(),
      new_instance_id: v.string(),
      new_plan: v.string(),
      new_recipient_hostname: v.string(),
      new_zone: v.string(),
      old_cluster_id: v.string(),
      old_cluster_label: v.string(),
      old_instance_id: v.string(),
      old_plan: v.string(),
      old_recipient_hostname: v.string(),
      old_zone: v.string(),
      port: v.number(),
      request_date: v.string(),
      state: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      '{\n   "id": "<UUID>",\n   "addon_id": "addon_<uuid>",\n   "kind": "SHARED_TO_SHARED|SHARED_TO_DEDICATED|DEDICATED_TO_DEDICATED|DEDICATED_TO_SHARED",\n   "state": "RUNNING|FAILED|RECOVERING|RECOVERED|OK",\n   "hostname": "db.hostname",\n   "database": "dbname",\n   "port": 5432,\n   "database_user": "username",\n   "callback_url": "https://api.clever-cloud.com/v2/…",\n   "old_cluster_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "old_cluster_label": "par2-01",\n   "old_instance_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "old_plan": "s",\n   "old_zone": "par2",\n   "old_recipient_hostname": "postgresql-sdc-par2-clevercloud.services.clever-cloud.com", \n   "new_cluster_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "new_cluster_label": "par2-02",\n   "new_instance_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "new_plan": "m",\n   "new_zone": "par3",\n   "new_recipient_hostname": "postgresql-sdc-par3-clevercloud.services.clever-cloud.com", \n   "request_date": "2018-10-31T10:00:23Z",\n   "last_state_update_date":  "2018-10-31T10:00:23Z",\n   "dump_restore_start_date":  "2018-10-31T10:00:23Z",\n   "dump_restore_finished_date":  "2018-10-31T10:00:23Z",\n   "end_date":  "2018-10-31T10:00:23Z",\n   "exit_message": "Success" \n}',
    ],
  }),
)

export type AddonMigration = v.InferOutput<typeof AddonMigrationSchema>

export const AddonProviderSsoSchema = v.object({ macaroon: v.string(), url: v.string() })

export type AddonProviderSso = v.InferOutput<typeof AddonProviderSsoSchema>

export const FlavorSchema = v.object({
  available: v.optional(v.boolean(), false),
  cpus: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  disk: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  mem: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  microservice: v.optional(v.boolean(), false),
  name: v.string(),
  nice: v.optional(v.number()),
  price: v.number(),
})

export type Flavor = v.InferOutput<typeof FlavorSchema>

export const AppInstanceSchema = v.partial(
  v.object({
    appId: v.string(),
    appPort: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    commit: v.string(),
    deployNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    flavor: FlavorSchema,
    id: v.string(),
    ip: v.string(),
    state: v.string(),
  }),
)

export type AppInstance = v.InferOutput<typeof AppInstanceSchema>

export const DeploymentSchema = v.object({
  httpUrl: v.optional(v.string()),
  repoState: v.string(),
  shutdownable: v.optional(v.boolean(), false),
  type: v.string(),
  url: v.string(),
})

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const MapSchema = v.object({})

export type Map = v.InferOutput<typeof MapSchema>

export const VariantSchema = v.object({
  deployType: v.string(),
  id: v.string(),
  logo: v.string(),
  name: v.string(),
  slug: v.string(),
})

export type Variant = v.InferOutput<typeof VariantSchema>

export const InstanceSchema = v.object({
  buildFlavor: v.optional(FlavorSchema),
  comingSoon: v.optional(v.boolean(), false),
  defaultEnv: MapSchema,
  defaultFlavor: v.optional(FlavorSchema),
  deployments: v.optional(v.array(v.string())),
  description: v.optional(v.string()),
  enabled: v.optional(v.boolean(), false),
  flavors: v.array(FlavorSchema),
  instanceAndVersion: v.string(),
  maxAllowedInstances: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  maxFlavor: FlavorSchema,
  maxInstances: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  minFlavor: FlavorSchema,
  minInstances: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  name: v.optional(v.string()),
  tags: v.optional(v.array(v.string())),
  type: v.string(),
  variant: VariantSchema,
  version: v.string(),
})

export type Instance = v.InferOutput<typeof InstanceSchema>

export const VhostSchema = v.object({ fqdn: v.string() })

export type Vhost = v.InferOutput<typeof VhostSchema>

export const ApplicationSchema = v.object({
  archived: v.optional(v.boolean(), false),
  branch: v.string(),
  buildFlavor: FlavorSchema,
  cancelOnPush: v.optional(v.boolean(), false),
  commitId: v.string(),
  creationDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  deployUrl: v.string(),
  deployment: DeploymentSchema,
  description: v.string(),
  favourite: v.optional(v.boolean(), false),
  homogeneous: v.optional(v.boolean(), false),
  id: v.string(),
  instance: InstanceSchema,
  last_deploy: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  name: v.string(),
  ownerId: v.string(),
  separateBuild: v.optional(v.boolean(), false),
  state: v.string(),
  stickySessions: v.optional(v.boolean(), false),
  vhosts: v.array(VhostSchema),
  webhookSecret: v.string(),
  webhookUrl: v.string(),
  zone: v.pipe(v.string(), v.description('`par` ou `mtl`')),
})

export type Application = v.InferOutput<typeof ApplicationSchema>

export const URLSchema = v.pipe(
  v.object({ url: v.string() }),
  v.description('Must be a valid HTTP URL'),
)

export type URL = v.InferOutput<typeof URLSchema>

export const AvatarSchema = v.pipe(
  v.object({
    source: v.pipe(
      v.object({
        source: v.pipe(v.string(), v.description('github or gravatar')),
        value: URLSchema,
      }),
      v.description(''),
    ),
  }),
  v.description(
    'If you want to upload an image from your computer, send the image in the body of the request without anything else.',
  ),
)

export type Avatar = v.InferOutput<typeof AvatarSchema>

export const BodySchema = v.object({ body: v.string() })

export type Body = v.InferOutput<typeof BodySchema>

export const ChangePasswordSchema = v.object({ newPassword: v.string(), oldPassword: v.string() })

export type ChangePassword = v.InferOutput<typeof ChangePasswordSchema>

export const ConsoSchema = v.object({
  appId: v.string(),
  conso: v.object({
    conso: v.pipe(v.string(), v.description('One day consumption')),
    date: v.string(),
  }),
})

export type Conso = v.InferOutput<typeof ConsoSchema>

export const ConsumerRightsSchema = v.object({
  access_bills: v.optional(v.boolean(), false),
  access_consumption_statistics: v.optional(v.boolean(), false),
  access_credit_count: v.optional(v.boolean(), false),
  access_organisations: v.optional(v.boolean(), false),
  access_organisations_bills: v.optional(v.boolean(), false),
  access_organisations_consumption_statistics: v.optional(v.boolean(), false),
  access_organisations_credit_count: v.optional(v.boolean(), false),
  access_personal_information: v.optional(v.boolean(), false),
  almighty: v.optional(v.boolean(), false),
  manage_applications: v.optional(v.boolean(), false),
  manage_organisations: v.optional(v.boolean(), false),
  manage_organisations_applications: v.optional(v.boolean(), false),
  manage_organisations_members: v.optional(v.boolean(), false),
  manage_organisations_services: v.optional(v.boolean(), false),
  manage_personal_information: v.optional(v.boolean(), false),
  manage_services: v.optional(v.boolean(), false),
  manage_ssh_keys: v.optional(v.boolean(), false),
})

export type ConsumerRights = v.InferOutput<typeof ConsumerRightsSchema>

export const ConsumerSchema = v.object({
  baseUrl: v.string(),
  description: v.string(),
  key: v.optional(v.string()),
  name: v.string(),
  picture: v.optional(v.string()),
  rights: ConsumerRightsSchema,
  url: v.string(),
})

export type Consumer = v.InferOutput<typeof ConsumerSchema>

export const CountrySchema = v.object({
  code: v.pipe(v.string(), v.description('Code ISO 3166')),
  name: v.string(),
})

export type Country = v.InferOutput<typeof CountrySchema>

export const CreditsSchema = v.object({
  count: v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  dropPrice: v.object({
    currency: v.string(),
    value: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
  ownerId: v.string(),
})

export type Credits = v.InferOutput<typeof CreditsSchema>

export const DeploymentViewSchema = v.object({
  action: v.string(),
  author: v.optional(v.object({ id: v.string(), name: v.string() })),
  cause: v.string(),
  commit: v.string(),
  date: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  instances: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  state: v.string(),
  uuid: v.string(),
})

export type DeploymentView = v.InferOutput<typeof DeploymentViewSchema>

export const DeploymentSummarySchema = v.partial(
  v.object({ '{app_id}': v.array(DeploymentViewSchema) }),
)

export type DeploymentSummary = v.InferOutput<typeof DeploymentSummarySchema>

export const WannabeEnvSchema = v.object({ name: v.string(), value: v.string() })

export type WannabeEnv = v.InferOutput<typeof WannabeEnvSchema>

export const EnvSchema = v.object({
  addon_id: v.string(),
  addon_name: v.string(),
  env: v.array(WannabeEnvSchema),
  provider_id: v.string(),
})

export type Env = v.InferOutput<typeof EnvSchema>

export const EnvVarSchema = v.any()

export type EnvVar = v.InferOutput<typeof EnvVarSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.number(),
        v.description(
          'Unique numeric id of this error type. Eg. id = 10 is "Serialization failed".',
        ),
      ),
      message: v.pipe(v.string(), v.description('Description of the error.')),
      type: v.pipe(v.string(), v.description('Value should be "error"')),
    }),
  ),
  v.metadata({
    examples: [
      '{"id":6200,"type":"error","message":"You do not belong to this organisation so you cannot access it"}',
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const Function1RequestContextFutureRouteResultSchema = v.any()

export type Function1RequestContextFutureRouteResult = v.InferOutput<
  typeof Function1RequestContextFutureRouteResultSchema
>

export const KeySchema = v.object({
  fingerprint: v.string(),
  key: v.string(),
  name: v.pipe(v.string(), v.description('')),
})

export type Key = v.InferOutput<typeof KeySchema>

export const LinkedAppEnvSchema = v.object({
  app_id: v.string(),
  app_name: v.string(),
  env: v.array(WannabeEnvSchema),
})

export type LinkedAppEnv = v.InferOutput<typeof LinkedAppEnvSchema>

export const ListEnvSchema = v.partial(v.object({ name: v.string(), value: v.string() }))

export type ListEnv = v.InferOutput<typeof ListEnvSchema>

export const Schema1Schema = v.object({
  job: v.string(),
  member: v.object({
    avatar: v.optional(v.string()),
    email: v.string(),
    id: v.string(),
    name: v.optional(v.string()),
  }),
  role: v.string(),
})

export type Schema1 = v.InferOutput<typeof Schema1Schema>

export const MemberSchema = Schema1Schema

export type Member = v.InferOutput<typeof MemberSchema>

export const NetworkGroupSchema = v.any()

export type NetworkGroup = v.InferOutput<typeof NetworkGroupSchema>

export const OVDHttpRequestContextSchema = v.any()

export type OVDHttpRequestContext = v.InferOutput<typeof OVDHttpRequestContextSchema>

export const OrganisationSchema = v.object({
  VAT: v.string(),
  address: v.string(),
  avatar: v.string(),
  city: v.string(),
  company: v.string(),
  country: v.string(),
  description: v.string(),
  id: v.string(),
  name: v.string(),
  vatState: v.string(),
  zipcode: v.string(),
})

export type Organisation = v.InferOutput<typeof OrganisationSchema>

export const PaymentDataSchema = v.object({
  deviceData: v.optional(v.string()),
  token: v.string(),
  type: v.picklist(['NEW_CARD', 'EXISTING_CARD']),
})

export type PaymentData = v.InferOutput<typeof PaymentDataSchema>

export const PaymentProviderSchema = v.object({
  comingSoon: v.optional(v.boolean(), false),
  imgUrl: v.string(),
  name: v.string(),
  title: v.string(),
})

export type PaymentProvider = v.InferOutput<typeof PaymentProviderSchema>

export const PeerSchema = v.any()

export type Peer = v.InferOutput<typeof PeerSchema>

export const ProvisionRequestSchema = v.any()

export type ProvisionRequest = v.InferOutput<typeof ProvisionRequestSchema>

export const RightsSchema = v.object({ description: v.string(), name: v.string() })

export type Rights = v.InferOutput<typeof RightsSchema>

export const SecretSchema = v.object({ secret: v.string(), value: v.string() })

export type Secret = v.InferOutput<typeof SecretSchema>

export const SsoSchema = v.object({
  email: v.string(),
  id: v.string(),
  'nav-data': v.string(),
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  token: v.string(),
  url: v.string(),
})

export type Sso = v.InferOutput<typeof SsoSchema>

export const SummarySchema = v.object({
  organisations: v.array(
    v.partial(
      v.object({
        addons: v.array(
          v.partial(
            v.object({
              id: v.string(),
              logoUrl: v.string(),
              name: v.string(),
              providerId: v.string(),
            }),
          ),
        ),
        applications: v.array(
          v.object({
            archived: v.optional(v.boolean(), false),
            commit: v.optional(v.string()),
            id: v.optional(v.string()),
            instanceType: v.optional(v.string()),
            instanceVariant: v.optional(v.string()),
            name: v.optional(v.string()),
            state: v.optional(v.string()),
            variantSlug: v.optional(v.string()),
          }),
        ),
        avatar: v.string(),
        consumers: v.array(
          v.partial(v.object({ key: v.string(), name: v.string(), picture: v.string() })),
        ),
        id: v.string(),
        name: v.string(),
        providers: v.array(v.string()),
        role: v.string(),
      }),
    ),
  ),
  user: v.object({
    addons: v.array(
      v.partial(
        v.object({ id: v.string(), logoUrl: v.string(), name: v.string(), providerId: v.string() }),
      ),
    ),
    admin: v.optional(v.boolean(), false),
    applications: v.array(
      v.object({
        archived: v.optional(v.boolean(), false),
        commit: v.optional(v.string()),
        id: v.optional(v.string()),
        instanceType: v.optional(v.string()),
        instanceVariant: v.optional(v.string()),
        name: v.optional(v.string()),
        state: v.optional(v.string()),
        variantSlug: v.optional(v.string()),
      }),
    ),
    avatar: v.string(),
    consumers: v.optional(
      v.array(v.partial(v.object({ key: v.string(), name: v.string(), picture: v.string() }))),
    ),
    id: v.string(),
    lang: v.string(),
    name: v.string(),
  }),
})

export type Summary = v.InferOutput<typeof SummarySchema>

export const SupernovaInstanceViewSchema = v.pipe(
  v.object({
    appId: v.optional(v.pipe(v.string(), v.description('Identifier of running app/add-on'))),
    appPort: v.pipe(v.number(), v.description("Port of the HV that's redirected to 8080 on VM")),
    commitId: v.optional(v.string()),
    createdAt: v.optional(v.pipe(v.number(), v.description('Integer unix timestamp'))),
    deployId: v.optional(v.string()),
    deployNumber: v.optional(v.number()),
    displayName: v.optional(
      v.pipe(
        v.string(),
        v.description('Generated PokéName. This name is generated from the uuid.'),
      ),
    ),
    flavor: v.pipe(
      v.partial(
        v.object({
          cpus: v.number(),
          mem: v.number(),
          name: v.pipe(v.string(), v.description('Name of flavor. For indication only.')),
          price: v.number(),
        }),
      ),
      v.description('The instance "flavor": memory, cpu, disk size…'),
    ),
    hv: v.pipe(v.string(), v.description('String name of hv.')),
    image: v.pipe(
      v.string(),
      v.description('Base system image. E.g. java-20181030, node-20180912…'),
    ),
    instanceNumber: v.optional(v.number()),
    internalIP: v.optional(v.string()),
    ip: v.pipe(v.string(), v.description('Public IP of the HV')),
    ownerId: v.optional(
      v.pipe(v.string(), v.description('Identifier of the owner of the app/add-on running')),
    ),
    source: v.pipe(v.string(), v.description('Who/what started this instance? E.g. "app", "cli"')),
    sshPort: v.optional(
      v.pipe(v.number(), v.description("Port of the HV that's redirected to 22 on VM")),
    ),
    state: v.optional(v.string()),
    uuid: v.string(),
    zabbixPort: v.pipe(
      v.number(),
      v.description("Port of the HV that's redirected to 10050 on VM"),
    ),
    zone: v.optional(v.string()),
  }),
  v.metadata({
    examples: [
      '{\n  "uuid": "19d21edb-a343-49e7-8aa6-9d87c7e272b8",\n  "displayName": "Sizzling spewpa",\n  "appId": "app_2b5ad0bb-4bd7-4180-80b9-0459e98364f3",\n  "ownerId": "orga_0d221ceb-1b50-4994-a8d9-babb3cceef02",\n  "flavor": {\n    "name": "nano",\n    "mem": 512,\n    "cpus": 1,\n    "price": 0.1431844215\n  },\n  "ip": "65.10.142.94",\n  "appPort": 18605,\n  "zabbixPort": 28605,\n  "sshPort": 48605,\n  "hv": "hv-par2-049",\n  "image": "java-20181029",\n  "state": "UP",\n  "commitId": "43a4ba1726e26f039654dcd3916f61c612802947",\n  "deployNumber": 107,\n  "deployId": "deployment_cad0cf75-38e2-4dc8-b1be-ea869862bb69",\n  "source": "apps",\n  "zone": "par",\n  "internalIP": "10.6.123.92",\n  "createdAt": 1540921810532,\n  "instanceNumber": 0\n}',
    ],
  }),
)

export type SupernovaInstanceView = v.InferOutput<typeof SupernovaInstanceViewSchema>

export const TokenSchema = v.object({
  consumer: ConsumerSchema,
  creationDate: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  lastUtilisation: v.string(),
  rights: RightsSchema,
  token: v.string(),
})

export type Token = v.InferOutput<typeof TokenSchema>

export const TransactionIdSchema = v.pipe(
  v.object({ transactionId: v.pipe(v.string(), v.description('The transaction Id')) }),
  v.description('A simple transaction id'),
)

export type TransactionId = v.InferOutput<typeof TransactionIdSchema>

export const UserSchema = v.pipe(
  v.object({
    address: v.pipe(v.string(), v.description('The address of the user')),
    admin: v.pipe(v.optional(v.boolean(), false), v.description('Is the user an administrator ?')),
    avatar: v.pipe(v.string(), v.description("The location of the user's avatar")),
    canPay: v.pipe(v.optional(v.boolean(), false), v.description('Does the user can pay ?')),
    city: v.pipe(v.string(), v.description('The city of the user')),
    country: v.pipe(v.string(), v.description('The country of the user')),
    creationDate: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The creation timestamp of the user'),
    ),
    email: v.pipe(v.string(), v.description('The email of the user')),
    emailValidated: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Does the user email is validate'),
    ),
    hasPassword: v.optional(v.boolean(), false),
    id: v.pipe(v.string(), v.description('The id of the user : `user_${uuid}`')),
    lang: v.pipe(v.string(), v.description('The lang of the user')),
    name: v.pipe(v.string(), v.description('The name of the user')),
    oauthApps: v.pipe(v.array(v.string()), v.description('The list of token oauth')),
    phone: v.pipe(v.string(), v.description('The phone of the user')),
    preferredMFA: v.optional(v.string()),
    zipcode: v.pipe(v.string(), v.description('The zipcode of the user')),
  }),
  v.description('A user representation'),
)

export type User = v.InferOutput<typeof UserSchema>

export const WannabeAddonSchema = v.object({
  name: v.string(),
  payment: PaymentDataSchema,
  plan: v.string(),
  providerId: v.pipe(v.string(), v.description('')),
  region: v.string(),
})

export type WannabeAddon = v.InferOutput<typeof WannabeAddonSchema>

export const WannabeAddonBillingSchema = v.object({ cost: v.number() })

export type WannabeAddonBilling = v.InferOutput<typeof WannabeAddonBillingSchema>

export const WannabeAddonProviderAPIUrlSchema = v.object({
  base_url: v.string(),
  sso_url: v.string(),
})

export type WannabeAddonProviderAPIUrl = v.InferOutput<typeof WannabeAddonProviderAPIUrlSchema>

export const WannabeAddonProviderAPISchema = v.object({
  config_vars: v.array(v.string()),
  password: v.string(),
  production: v.optional(WannabeAddonProviderAPIUrlSchema),
  regions: v.optional(v.array(v.string())),
  sso_salt: v.string(),
  test: v.optional(WannabeAddonProviderAPIUrlSchema),
})

export type WannabeAddonProviderAPI = v.InferOutput<typeof WannabeAddonProviderAPISchema>

export const WannabeAddonProviderSchema = v.object({
  api: WannabeAddonProviderAPISchema,
  id: v.string(),
  name: v.string(),
})

export type WannabeAddonProvider = v.InferOutput<typeof WannabeAddonProviderSchema>

export const WannabeOauthAppSchema = v.partial(v.object({ name: v.string(), owner: v.string() }))

export type WannabeOauthApp = v.InferOutput<typeof WannabeOauthAppSchema>

export const WannabeApplicationSchema = v.object({
  archived: v.optional(v.boolean(), false),
  cancelOnPush: v.optional(v.boolean(), false),
  deploy: v.string(),
  description: v.optional(v.string()),
  enabled: v.optional(v.boolean(), false),
  favourite: v.optional(v.boolean(), false),
  homogeneous: v.optional(v.boolean(), false),
  instanceType: v.optional(v.string()),
  instanceVariant: v.optional(v.string()),
  instanceVersion: v.optional(v.string()),
  maxFlavor: v.optional(v.string()),
  maxInstances: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  minFlavor: v.optional(v.string()),
  minInstances: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  name: v.string(),
  oauthApp: v.optional(WannabeOauthAppSchema),
  oauthAppId: v.optional(v.string()),
  oauthService: v.optional(v.string()),
  separateBuild: v.optional(v.boolean(), false),
  shutdownable: v.optional(v.boolean(), false),
  stickySessions: v.optional(v.boolean(), false),
  tags: v.optional(v.array(v.string())),
  zone: v.string(),
})

export type WannabeApplication = v.InferOutput<typeof WannabeApplicationSchema>

export const WannabeConsumerSchema = v.object({
  baseUrl: URLSchema,
  description: v.optional(v.string()),
  name: v.string(),
  picture: v.optional(v.pipe(v.string(), v.description(''))),
  rights: v.object({ activated: v.optional(v.boolean(), false), right: v.string() }),
  url: URLSchema,
})

export type WannabeConsumer = v.InferOutput<typeof WannabeConsumerSchema>

export const WannabeEnvVarSchema = v.any()

export type WannabeEnvVar = v.InferOutput<typeof WannabeEnvVarSchema>

export const WannabeExternalPeerSchema = v.any()

export type WannabeExternalPeer = v.InferOutput<typeof WannabeExternalPeerSchema>

export const WannabeFeatureSchema = v.object({
  name: v.string(),
  type: v.pipe(v.string(), v.description('BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE')),
})

export type WannabeFeature = v.InferOutput<typeof WannabeFeatureSchema>

export const Schema2Schema = v.object({
  email: v.string(),
  job: v.optional(v.string()),
  role: v.string(),
})

export type Schema2 = v.InferOutput<typeof Schema2Schema>

export const WannabeMemberSchema = Schema2Schema

export type WannabeMember = v.InferOutput<typeof WannabeMemberSchema>

export const WannabeNetworkGroupSchema = v.any()

export type WannabeNetworkGroup = v.InferOutput<typeof WannabeNetworkGroupSchema>

export const WannabeOrganisationSchema = v.object({
  VAT: v.optional(v.string()),
  address: v.optional(v.pipe(v.string(), v.description('The address of the organisation.'))),
  city: v.optional(v.pipe(v.string(), v.description('The city of the organisation.'))),
  company: v.optional(v.pipe(v.string(), v.description("The company's name of the organisation."))),
  country: v.optional(v.pipe(v.string(), v.description('The country of the organisation.'))),
  description: v.pipe(v.string(), v.description('The description of the organisation.')),
  name: v.pipe(v.string(), v.description('The name of the organisation.')),
  zipcode: v.optional(v.pipe(v.string(), v.description("The zipcode of the city's organisation."))),
})

export type WannabeOrganisation = v.InferOutput<typeof WannabeOrganisationSchema>

export const WannabePlanFeatureSchema = v.object({
  name: v.string(),
  type: v.string(),
  value: v.string(),
})

export type WannabePlanFeature = v.InferOutput<typeof WannabePlanFeatureSchema>

export const WannabePlanSchema = v.object({
  features: v.array(WannabePlanFeatureSchema),
  name: v.string(),
  price: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  slug: v.string(),
})

export type WannabePlan = v.InferOutput<typeof WannabePlanSchema>

export const WannabeUserSchema = v.pipe(
  v.object({
    address: v.optional(v.string()),
    city: v.optional(v.string()),
    country: v.optional(v.string()),
    email: v.pipe(v.string(), v.description('')),
    lang: v.optional(v.string()),
    name: v.optional(v.string()),
    password: v.string(),
    phone: v.optional(v.string()),
    terms: v.optional(v.boolean(), false),
    zipcode: v.optional(v.string()),
  }),
  v.description(''),
)

export type WannabeUser = v.InferOutput<typeof WannabeUserSchema>

export const WireGuardConfigurationSchema = v.any()

export type WireGuardConfiguration = v.InferOutput<typeof WireGuardConfigurationSchema>

export const ZoneSchema = v.object({
  correspondingRegion: v.string(),
  internal: v.optional(v.boolean(), false),
  name: v.string(),
})

export type Zone = v.InferOutput<typeof ZoneSchema>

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
export const DeleteMatomoRequestBody = { content: { '*/*': { schema: v.string() } } }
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
  param: v.object({ appId: v.string() }),
  query: v.partial(v.object({ token: v.string() })),
})

export const putApplicationAppIdEnvironmentHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.partial(v.object({ token: v.string() })),
})

export const postAuthorizeHandler = defineHandler({})

export const getEventsEventSocketHandler = defineHandler({})

export const getGithubHandler = defineHandler({ response: TransactionIdSchema })

export const getGithubApplicationsHandler = defineHandler({ response: v.array(ApplicationSchema) })

export const getGithubCallbackHandler = defineHandler({
  query: v.partial(
    v.object({
      code: v.string(),
      state: v.string(),
      error: v.string(),
      error_description: v.string(),
      error_uri: v.string(),
    }),
  ),
  header: v.partial(v.object({ cookie: v.string() })),
})

export const getGithubEmailsHandler = defineHandler({})

export const getGithubKeysHandler = defineHandler({ response: v.array(KeySchema) })

export const getGithubLinkHandler = defineHandler({
  query: v.partial(v.object({ transactionId: v.string(), redirectUrl: v.string() })),
})

export const deleteGithubLinkHandler = defineHandler({})

export const getGithubLoginHandler = defineHandler({
  query: v.partial(v.object({ redirectUrl: v.string(), fromAuthorize: v.string() })),
})

export const postGithubRedeployHandler = defineHandler({
  header: v.partial(
    v.object({
      'user-agent': v.string(),
      'x-github-event': v.string(),
      'x-hub-signature': v.string(),
    }),
  ),
})

export const getGithubSignupHandler = defineHandler({
  query: v.partial(v.object({ redirectUrl: v.string(), fromAuthorize: v.string() })),
})

export const postGithubSignupHandler = defineHandler({
  query: v.partial(
    v.object({
      transactionId: v.string(),
      name: v.string(),
      otherId: v.string(),
      otherEmail: v.string(),
      password: v.string(),
      autoLink: v.string(),
      terms: v.string(),
    }),
  ),
})

export const getGithubUsernameHandler = defineHandler({})

export const getLogsSocketAppIdHandler = defineHandler({ param: v.object({ appId: v.string() }) })

export const getLogsDrainsHandler = defineHandler({})

export const putLogsDrainsDrainIdHandler = defineHandler({
  param: v.object({ drainId: v.string() }),
})

export const getLogsLogsChunkedAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.partial(
    v.object({
      download: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getLogsLogsSocketAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      filter: v.string(),
      deployment_id: v.string(),
    }),
  ),
})

export const getLogsAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    filter: v.optional(v.string()),
    deployment_id: v.optional(v.string()),
  }),
})

export const getLogsAppIdDrainsHandler = defineHandler({ param: v.object({ appId: v.string() }) })

export const postLogsAppIdDrainsHandler = defineHandler({ param: v.object({ appId: v.string() }) })

export const getLogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const deleteLogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const getLogsAppIdSseHandler = defineHandler({ param: v.object({ appId: v.string() }) })

export const getNewsfeedsBlogHandler = defineHandler({})

export const getNewsfeedsEngineeringHandler = defineHandler({})

export const getNotificationsEmailhooksOwnerIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
})

export const postNotificationsEmailhooksOwnerIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
})

export const putNotificationsEmailhooksOwnerIdIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
})

export const deleteNotificationsEmailhooksOwnerIdIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
})

export const getNotificationsInfoEventsHandler = defineHandler({})

export const getNotificationsInfoWebhookformatsHandler = defineHandler({})

export const getNotificationsWebhooksOwnerIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
})

export const postNotificationsWebhooksOwnerIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
})

export const putNotificationsWebhooksOwnerIdIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
})

export const deleteNotificationsWebhooksOwnerIdIdHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
})

export const postOauthAccessTokenHandler = defineHandler({
  query: v.partial(
    v.object({
      oauth_consumer_key: v.string(),
      oauth_token: v.string(),
      oauth_signature_method: v.string(),
      oauth_signature: v.string(),
      oauth_timestamp: v.string(),
      oauth_nonce: v.string(),
      oauth_version: v.string(),
      oauth_verifier: v.string(),
      oauth_callback: v.string(),
      oauth_token_secret: v.string(),
      oauth_callback_confirmed: v.string(),
    }),
  ),
})

export const postOauthAccessTokenQueryHandler = defineHandler({
  query: v.partial(
    v.object({
      oauth_consumer_key: v.string(),
      oauth_token: v.string(),
      oauth_signature_method: v.string(),
      oauth_signature: v.string(),
      oauth_timestamp: v.string(),
      oauth_nonce: v.string(),
      oauth_version: v.string(),
      oauth_verifier: v.string(),
      oauth_callback: v.string(),
      oauth_token_secret: v.string(),
      oauth_callback_confirmed: v.string(),
    }),
  ),
})

export const getOauthAuthorizeHandler = defineHandler({
  query: v.partial(v.object({ oauth_token: v.string() })),
  header: v.partial(v.object({ cookie: v.string() })),
})

export const postOauthAuthorizeHandler = defineHandler({
  query: v.partial(
    v.object({
      almighty: v.string(),
      access_organisations: v.string(),
      manage_organisations: v.string(),
      manage_organisations_services: v.string(),
      manage_organisations_applications: v.string(),
      manage_organisations_members: v.string(),
      access_organisations_bills: v.string(),
      access_organisations_credit_count: v.string(),
      access_organisations_consumption_statistics: v.string(),
      access_personal_information: v.string(),
      manage_personal_information: v.string(),
      manage_ssh_keys: v.string(),
      manage_services: v.string(),
      manage_applications: v.string(),
      access_bills: v.string(),
      access_credit_count: v.string(),
      access_consumption_statistics: v.string(),
    }),
  ),
  header: v.partial(v.object({ cookie: v.string() })),
})

export const postOauthRequestTokenHandler = defineHandler({
  query: v.partial(
    v.object({
      oauth_consumer_key: v.string(),
      oauth_token: v.string(),
      oauth_signature_method: v.string(),
      oauth_signature: v.string(),
      oauth_timestamp: v.string(),
      oauth_nonce: v.string(),
      oauth_version: v.string(),
      oauth_verifier: v.string(),
      oauth_callback: v.string(),
      oauth_token_secret: v.string(),
      oauth_callback_confirmed: v.string(),
    }),
  ),
})

export const postOauthRequestTokenQueryHandler = defineHandler({
  query: v.partial(
    v.object({
      oauth_consumer_key: v.string(),
      oauth_token: v.string(),
      oauth_signature_method: v.string(),
      oauth_signature: v.string(),
      oauth_timestamp: v.string(),
      oauth_nonce: v.string(),
      oauth_version: v.string(),
      oauth_verifier: v.string(),
      oauth_callback: v.string(),
      oauth_token_secret: v.string(),
      oauth_callback_confirmed: v.string(),
    }),
  ),
})

export const getOauthRightsHandler = defineHandler({ response: RightsSchema })

export const getOpenapiTypeHandler = defineHandler({ param: v.object({ type: v.string() }) })

export const getOrganisationsHandler = defineHandler({
  query: v.partial(v.object({ user: v.string() })),
  response: v.array(OrganisationSchema),
})

export const postOrganisationsHandler = defineHandler({ json: WannabeOrganisationSchema })

export const getOrganisationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: OrganisationSchema,
})

export const putOrganisationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: WannabeOrganisationSchema,
})

export const deleteOrganisationsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getOrganisationsIdAddonprovidersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(ProviderSchema),
})

export const postOrganisationsIdAddonprovidersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: WannabeAddonProviderSchema,
})

export const getOrganisationsIdAddonprovidersProviderIdHandler = defineHandler({
  param: v.object({ id: v.string(), providerId: v.string() }),
  response: ProviderSchema,
})

export const putOrganisationsIdAddonprovidersProviderIdHandler = defineHandler({
  param: v.object({ id: v.string(), providerId: v.string() }),
  json: WannabeAddonProviderSchema,
})

export const deleteOrganisationsIdAddonprovidersProviderIdHandler = defineHandler({
  param: v.object({ id: v.string(), providerId: v.string() }),
})

export const getOrganisationsIdAddonprovidersProviderIdFeaturesHandler = defineHandler({
  param: v.object({ id: v.string(), providerId: v.string() }),
  response: v.array(FeatureSchema),
})

export const postOrganisationsIdAddonprovidersProviderIdFeaturesHandler = defineHandler({
  param: v.object({ id: v.string(), providerId: v.string() }),
  json: WannabeFeatureSchema,
})

export const deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdHandler = defineHandler({
  param: v.object({ id: v.string(), featureId: v.string(), providerId: v.string() }),
})

export const getOrganisationsIdAddonprovidersProviderIdPlansHandler = defineHandler({
  param: v.object({ id: v.string(), providerId: v.string() }),
  response: v.array(PlanSchema),
})

export const postOrganisationsIdAddonprovidersProviderIdPlansHandler = defineHandler({
  param: v.object({ id: v.string(), providerId: v.string() }),
  json: WannabePlanSchema,
})

export const getOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler = defineHandler({
  param: v.object({ id: v.string(), providerId: v.string(), planId: v.string() }),
  response: PlanSchema,
})

export const putOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler = defineHandler({
  param: v.object({ id: v.string(), providerId: v.string(), planId: v.string() }),
  json: WannabePlanSchema,
})

export const deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler = defineHandler({
  param: v.object({ id: v.string(), providerId: v.string(), planId: v.string() }),
})

export const putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameHandler =
  defineHandler({
    param: v.object({
      id: v.string(),
      featureName: v.string(),
      providerId: v.string(),
      planId: v.string(),
    }),
    json: WannabePlanFeatureSchema,
  })

export const deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameHandler =
  defineHandler({
    param: v.object({
      id: v.string(),
      featureName: v.string(),
      providerId: v.string(),
      planId: v.string(),
    }),
  })

export const getOrganisationsIdAddonprovidersProviderIdSsoHandler = defineHandler({
  param: v.object({ providerId: v.string(), id: v.string() }),
  response: AddonProviderSsoSchema,
})

export const getOrganisationsIdAddonprovidersProviderIdTagsHandler = defineHandler({
  param: v.object({ id: v.string(), providerId: v.string() }),
})

export const postOrganisationsIdAddonprovidersProviderIdTestersHandler = defineHandler({
  param: v.object({ id: v.string(), providerId: v.string() }),
})

export const getOrganisationsIdAddonsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(AddonSchema),
})

export const postOrganisationsIdAddonsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: WannabeAddonSchema,
})

export const postOrganisationsIdAddonsPreordersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: WannabeAddonSchema,
})

export const getOrganisationsIdAddonsAddonIdHandler = defineHandler({
  param: v.object({ id: v.string(), addonId: v.string() }),
  response: AddonSchema,
})

export const putOrganisationsIdAddonsAddonIdHandler = defineHandler({
  param: v.object({ id: v.string(), addonId: v.string() }),
  json: WannabeAddonSchema,
})

export const deleteOrganisationsIdAddonsAddonIdHandler = defineHandler({
  param: v.object({ id: v.string(), addonId: v.string() }),
})

export const getOrganisationsIdAddonsAddonIdApplicationsHandler = defineHandler({
  param: v.object({ id: v.string(), addonId: v.string() }),
  response: v.array(ApplicationSchema),
})

export const getOrganisationsIdAddonsAddonIdEnvHandler = defineHandler({
  param: v.object({ id: v.string(), addonId: v.string() }),
  response: v.array(ListEnvSchema),
})

export const getOrganisationsIdAddonsAddonIdInstancesHandler = defineHandler({
  param: v.object({ id: v.string(), addonId: v.string() }),
  query: v.partial(v.object({ deploymentId: v.string(), withDeleted: v.string() })),
  response: v.pipe(v.array(SupernovaInstanceViewSchema), v.description('List of instances.')),
})

export const getOrganisationsIdAddonsAddonIdInstancesInstanceIdHandler = defineHandler({
  param: v.object({ instanceId: v.string(), id: v.string(), addonId: v.string() }),
  response: SupernovaInstanceViewSchema,
})

export const getOrganisationsIdAddonsAddonIdMigrationsHandler = defineHandler({
  param: v.object({ id: v.string(), addonId: v.string() }),
  response: v.array(AddonMigrationSchema),
})

export const postOrganisationsIdAddonsAddonIdMigrationsHandler = defineHandler({
  param: v.object({ id: v.string(), addonId: v.string() }),
  json: v.partial(
    v.object({
      planId: v.pipe(
        v.string(),
        v.description('Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"'),
      ),
      region: v.pipe(v.string(), v.description('New region. E.g. "EU", "US", "Par2"')),
    }),
  ),
  response: v.pipe(v.object({}), v.description('The output of the POST to the add-on API.')),
})

export const getOrganisationsIdAddonsAddonIdMigrationsMigrationIdHandler = defineHandler({
  param: v.object({ migrationId: v.string(), id: v.string(), addonId: v.string() }),
  response: AddonMigrationSchema,
})

export const getOrganisationsIdAddonsAddonIdSsoHandler = defineHandler({
  param: v.object({ id: v.string(), addonId: v.string() }),
  response: SsoSchema,
})

export const getOrganisationsIdAddonsAddonIdTagsHandler = defineHandler({
  param: v.object({ id: v.string(), addonId: v.string() }),
})

export const putOrganisationsIdAddonsAddonIdTagsTagHandler = defineHandler({
  param: v.object({ id: v.string(), tag: v.string(), addonId: v.string() }),
  json: BodySchema,
})

export const deleteOrganisationsIdAddonsAddonIdTagsTagHandler = defineHandler({
  param: v.object({ id: v.string(), tag: v.string(), addonId: v.string() }),
})

export const getOrganisationsIdApplicationsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(ApplicationSchema),
})

export const postOrganisationsIdApplicationsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: WannabeApplicationSchema,
})

export const getOrganisationsIdApplicationsAppIdHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
  response: ApplicationSchema,
})

export const putOrganisationsIdApplicationsAppIdHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
  json: WannabeApplicationSchema,
})

export const deleteOrganisationsIdApplicationsAppIdHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
})

export const getOrganisationsIdApplicationsAppIdAddonsHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
  response: v.array(AddonSchema),
})

export const postOrganisationsIdApplicationsAppIdAddonsHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
  json: BodySchema,
})

export const getOrganisationsIdApplicationsAppIdAddonsEnvHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
  response: v.array(EnvSchema),
})

export const deleteOrganisationsIdApplicationsAppIdAddonsAddonIdHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string(), addonId: v.string() }),
})

export const putOrganisationsIdApplicationsAppIdBranchHandler = defineHandler({
  param: v.object({ appId: v.string(), id: v.string() }),
})

export const getOrganisationsIdApplicationsAppIdBranchesHandler = defineHandler({
  param: v.object({ appId: v.string(), id: v.string() }),
})

export const putOrganisationsIdApplicationsAppIdBuildflavorHandler = defineHandler({
  param: v.object({ appId: v.string(), id: v.string() }),
})

export const getOrganisationsIdApplicationsAppIdDependenciesHandler = defineHandler({
  param: v.object({ appId: v.string(), id: v.string() }),
  response: v.array(ApplicationSchema),
})

export const getOrganisationsIdApplicationsAppIdDependenciesEnvHandler = defineHandler({
  param: v.object({ appId: v.string(), id: v.string() }),
})

export const putOrganisationsIdApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: v.object({ dependencyId: v.string(), appId: v.string(), id: v.string() }),
  json: BodySchema,
})

export const deleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: v.object({ dependencyId: v.string(), appId: v.string(), id: v.string() }),
})

export const getOrganisationsIdApplicationsAppIdDependentsHandler = defineHandler({
  param: v.object({ appId: v.string(), id: v.string() }),
  response: v.array(ApplicationSchema),
})

export const getOrganisationsIdApplicationsAppIdDeploymentsHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
  query: v.partial(v.object({ limit: v.string(), offset: v.string(), action: v.string() })),
  response: v.array(DeploymentSchema),
})

export const getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ appId: v.string(), deploymentId: v.string(), id: v.string() }),
})

export const deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesHandler =
  defineHandler({
    param: v.object({ id: v.string(), appId: v.string(), deploymentId: v.string() }),
  })

export const getOrganisationsIdApplicationsAppIdEnvHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
  response: v.array(ListEnvSchema),
})

export const putOrganisationsIdApplicationsAppIdEnvHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
  json: WannabeEnvSchema,
})

export const putOrganisationsIdApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string(), envName: v.string() }),
  json: WannabeEnvSchema,
})

export const deleteOrganisationsIdApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string(), envName: v.string() }),
})

export const getOrganisationsIdApplicationsAppIdExposedEnvHandler = defineHandler({
  param: v.object({ appId: v.string(), id: v.string() }),
})

export const putOrganisationsIdApplicationsAppIdExposedEnvHandler = defineHandler({
  param: v.object({ appId: v.string(), id: v.string() }),
})

export const getOrganisationsIdApplicationsAppIdInstancesHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
  response: v.array(AppInstanceSchema),
})

export const postOrganisationsIdApplicationsAppIdInstancesHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
  query: v.partial(v.object({ commit: v.string() })),
})

export const deleteOrganisationsIdApplicationsAppIdInstancesHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
})

export const getOrganisationsIdApplicationsAppIdInstancesInstanceIdHandler = defineHandler({
  param: v.object({ instanceId: v.string(), appId: v.string(), id: v.string() }),
})

export const getOrganisationsIdApplicationsAppIdTagsHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
})

export const putOrganisationsIdApplicationsAppIdTagsTagHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string(), tag: v.string() }),
  json: BodySchema,
})

export const deleteOrganisationsIdApplicationsAppIdTagsTagHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string(), tag: v.string() }),
})

export const getOrganisationsIdApplicationsAppIdVhostsHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
  response: v.array(VhostSchema),
})

export const getOrganisationsIdApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
  response: VhostSchema,
})

export const putOrganisationsIdApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
  json: VhostSchema,
})

export const deleteOrganisationsIdApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string() }),
})

export const putOrganisationsIdApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string(), domain: v.string() }),
  json: VhostSchema,
})

export const deleteOrganisationsIdApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: v.object({ id: v.string(), appId: v.string(), domain: v.string() }),
})

export const putOrganisationsIdAvatarHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getOrganisationsIdConsumersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(ConsumerSchema),
})

export const postOrganisationsIdConsumersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: WannabeConsumerSchema,
})

export const getOrganisationsIdConsumersKeyHandler = defineHandler({
  param: v.object({ id: v.string(), key: v.string() }),
  response: ConsumerSchema,
})

export const putOrganisationsIdConsumersKeyHandler = defineHandler({
  param: v.object({ id: v.string(), key: v.string() }),
  json: WannabeConsumerSchema,
})

export const deleteOrganisationsIdConsumersKeyHandler = defineHandler({
  param: v.object({ id: v.string(), key: v.string() }),
})

export const getOrganisationsIdConsumersKeySecretHandler = defineHandler({
  param: v.object({ id: v.string(), key: v.string() }),
  response: SecretSchema,
})

export const getOrganisationsIdConsumptionsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ appId: v.string(), from: v.string(), to: v.string() })),
  response: ConsoSchema,
})

export const getOrganisationsIdCreditsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: CreditsSchema,
})

export const getOrganisationsIdDeploymentsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DeploymentSummarySchema,
})

export const getOrganisationsIdInstancesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.object({}),
})

export const getOrganisationsIdMembersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(Schema1Schema),
})

export const postOrganisationsIdMembersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ invitationKey: v.string() })),
  json: Schema2Schema,
})

export const putOrganisationsIdMembersUserIdHandler = defineHandler({
  param: v.object({ id: v.string(), userId: v.string() }),
  json: Schema2Schema,
})

export const deleteOrganisationsIdMembersUserIdHandler = defineHandler({
  param: v.object({ id: v.string(), userId: v.string() }),
})

export const getOrganisationsIdPaymentInfoHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getOrganisationsIdPaymentsBillingsHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postOrganisationsIdPaymentsBillingsHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getOrganisationsIdPaymentsBillingsUnpaidHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getOrganisationsIdPaymentsBillingsBidHandler = defineHandler({
  param: v.object({ id: v.string(), bid: v.string() }),
})

export const putOrganisationsIdPaymentsBillingsBidHandler = defineHandler({
  param: v.object({ id: v.string(), bid: v.string() }),
})

export const deleteOrganisationsIdPaymentsBillingsBidHandler = defineHandler({
  param: v.object({ id: v.string(), bid: v.string() }),
})

export const getOrganisationsIdPaymentsBillingsBidPdfHandler = defineHandler({
  param: v.object({ id: v.string(), bid: v.string() }),
  query: v.partial(v.object({ token: v.string() })),
})

export const getOrganisationsIdPaymentsFullpricePriceHandler = defineHandler({
  param: v.object({ id: v.string(), price: v.string() }),
})

export const getOrganisationsIdPaymentsMethodsHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postOrganisationsIdPaymentsMethodsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BodySchema,
})

export const getOrganisationsIdPaymentsMethodsDefaultHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const putOrganisationsIdPaymentsMethodsDefaultHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: PaymentDataSchema,
})

export const deleteOrganisationsIdPaymentsMethodsMIdHandler = defineHandler({
  param: v.object({ mId: v.string(), id: v.string() }),
})

export const getOrganisationsIdPaymentsMonthlyinvoiceHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const putOrganisationsIdPaymentsMonthlyinvoiceMaxcreditHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getOrganisationsIdPaymentsRecurringHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const deleteOrganisationsIdPaymentsRecurringHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getPasswordForgottenHandler = defineHandler({})

export const postPasswordForgottenHandler = defineHandler({
  query: v.partial(v.object({ login: v.string(), drop_tokens: v.string() })),
  header: v.partial(v.object({ testerpass: v.string() })),
})

export const getPasswordForgottenKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
})

export const postPasswordForgottenKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.partial(v.object({ pass: v.string(), pass2: v.string() })),
})

export const getPaymentsAssetsPayButtonTokenButtonPngHandler = defineHandler({
  param: v.object({ token: v.string() }),
})

export const getPaymentsCouponsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
})

export const getPaymentsProvidersHandler = defineHandler({
  response: v.array(PaymentProviderSchema),
})

export const getPaymentsTokensStripeHandler = defineHandler({})

export const postPaymentsBidEndStripeHandler = defineHandler({
  param: v.object({ bid: v.string() }),
})

export const getProductsAddonprovidersHandler = defineHandler({ response: v.array(ProviderSchema) })

export const getProductsAddonprovidersProviderIdHandler = defineHandler({
  param: v.object({ provider_id: v.string() }),
  response: ProviderSchema,
})

export const getProductsAddonprovidersProviderIdVersionsHandler = defineHandler({
  param: v.object({ provider_id: v.string() }),
})

export const getProductsCountriesHandler = defineHandler({ response: CountrySchema })

export const getProductsCountrycodesHandler = defineHandler({ response: CountrySchema })

export const getProductsInstancesHandler = defineHandler({
  query: v.partial(v.object({ for: v.string() })),
  response: v.array(InstanceSchema),
})

export const getProductsInstancesTypeVersionHandler = defineHandler({
  param: v.object({ type: v.string(), version: v.string() }),
  query: v.partial(v.object({ for: v.string(), app: v.string() })),
  response: InstanceSchema,
})

export const getProductsMfaKindsHandler = defineHandler({})

export const getProductsPackagesHandler = defineHandler({
  query: v.partial(v.object({ coupon: v.string(), orgaId: v.string(), currency: v.string() })),
})

export const getProductsPricesHandler = defineHandler({})

export const getProductsZonesHandler = defineHandler({ response: v.array(ZoneSchema) })

export const getSelfHandler = defineHandler({ response: UserSchema })

export const putSelfHandler = defineHandler({ json: WannabeUserSchema })

export const deleteSelfHandler = defineHandler({})

export const getSelfAddonsHandler = defineHandler({ response: v.array(AddonSchema) })

export const postSelfAddonsHandler = defineHandler({ json: WannabeAddonSchema })

export const postSelfAddonsPreordersHandler = defineHandler({ json: WannabeAddonSchema })

export const getSelfAddonsAddonIdHandler = defineHandler({
  param: v.object({ addonId: v.string() }),
  response: AddonSchema,
})

export const putSelfAddonsAddonIdHandler = defineHandler({
  param: v.object({ addonId: v.string() }),
  json: WannabeAddonSchema,
})

export const deleteSelfAddonsAddonIdHandler = defineHandler({
  param: v.object({ addonId: v.string() }),
})

export const getSelfAddonsAddonIdApplicationsHandler = defineHandler({
  param: v.object({ addonId: v.string() }),
  response: v.array(ApplicationSchema),
})

export const getSelfAddonsAddonIdEnvHandler = defineHandler({
  param: v.object({ addonId: v.string() }),
  response: v.array(ListEnvSchema),
})

export const putSelfAddonsAddonIdPlanHandler = defineHandler({
  param: v.object({ addonId: v.string() }),
  json: WannabePlanSchema,
})

export const getSelfAddonsAddonIdSsoHandler = defineHandler({
  param: v.object({ addonId: v.string() }),
  response: SsoSchema,
})

export const getSelfAddonsAddonIdTagsHandler = defineHandler({
  param: v.object({ addonId: v.string() }),
})

export const putSelfAddonsAddonIdTagsTagHandler = defineHandler({
  param: v.object({ tag: v.string(), addonId: v.string() }),
  json: BodySchema,
})

export const deleteSelfAddonsAddonIdTagsTagHandler = defineHandler({
  param: v.object({ tag: v.string(), addonId: v.string() }),
})

export const getSelfApplicationsHandler = defineHandler({ response: v.array(ApplicationSchema) })

export const postSelfApplicationsHandler = defineHandler({ json: WannabeApplicationSchema })

export const getSelfApplicationsAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  response: ApplicationSchema,
})

export const putSelfApplicationsAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  json: WannabeApplicationSchema,
})

export const deleteSelfApplicationsAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const getSelfApplicationsAppIdAddonsHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  response: v.array(AddonSchema),
})

export const postSelfApplicationsAppIdAddonsHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  json: BodySchema,
})

export const getSelfApplicationsAppIdAddonsEnvHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  response: v.array(EnvSchema),
})

export const deleteSelfApplicationsAppIdAddonsAddonIdHandler = defineHandler({
  param: v.object({ appId: v.string(), addonId: v.string() }),
})

export const putSelfApplicationsAppIdBranchHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const getSelfApplicationsAppIdBranchesHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const putSelfApplicationsAppIdBuildflavorHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const getSelfApplicationsAppIdDependenciesHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  response: v.array(ApplicationSchema),
})

export const getSelfApplicationsAppIdDependenciesEnvHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const putSelfApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: v.object({ dependencyId: v.string(), appId: v.string() }),
  json: WannabeApplicationSchema,
})

export const deleteSelfApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: v.object({ dependencyId: v.string(), appId: v.string() }),
})

export const getSelfApplicationsAppIdDependentsHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  response: v.array(ApplicationSchema),
})

export const getSelfApplicationsAppIdDeploymentsHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.partial(v.object({ limit: v.string(), offset: v.string(), action: v.string() })),
  response: v.array(DeploymentSchema),
})

export const getSelfApplicationsAppIdDeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ appId: v.string(), deploymentId: v.string() }),
})

export const deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesHandler = defineHandler({
  param: v.object({ appId: v.string(), deploymentId: v.string() }),
})

export const getSelfApplicationsAppIdEnvHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  response: v.array(ListEnvSchema),
})

export const putSelfApplicationsAppIdEnvHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  json: WannabeEnvSchema,
})

export const putSelfApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: v.object({ appId: v.string(), envName: v.string() }),
  json: WannabeEnvSchema,
})

export const deleteSelfApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: v.object({ appId: v.string(), envName: v.string() }),
})

export const getSelfApplicationsAppIdExposedEnvHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const putSelfApplicationsAppIdExposedEnvHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const getSelfApplicationsAppIdInstancesHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  response: v.array(InstanceSchema),
})

export const postSelfApplicationsAppIdInstancesHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.partial(v.object({ commit: v.string() })),
})

export const deleteSelfApplicationsAppIdInstancesHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const getSelfApplicationsAppIdInstancesInstanceIdHandler = defineHandler({
  param: v.object({ instanceId: v.string(), appId: v.string() }),
})

export const getSelfApplicationsAppIdTagsHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const putSelfApplicationsAppIdTagsTagHandler = defineHandler({
  param: v.object({ appId: v.string(), tag: v.string() }),
  json: BodySchema,
})

export const deleteSelfApplicationsAppIdTagsTagHandler = defineHandler({
  param: v.object({ appId: v.string(), tag: v.string() }),
})

export const getSelfApplicationsAppIdVhostsHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  response: v.array(VhostSchema),
})

export const getSelfApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  response: VhostSchema,
})

export const putSelfApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  json: VhostSchema,
})

export const deleteSelfApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const putSelfApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: v.object({ appId: v.string(), domain: v.string() }),
  json: VhostSchema,
})

export const deleteSelfApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: v.object({ appId: v.string(), domain: v.string() }),
})

export const putSelfAvatarHandler = defineHandler({ json: AvatarSchema })

export const putSelfChangePasswordHandler = defineHandler({ response: ChangePasswordSchema })

export const getSelfCliTokensHandler = defineHandler({
  query: v.partial(v.object({ cli_token: v.string() })),
})

export const getSelfConfirmationEmailHandler = defineHandler({})

export const getSelfConsumersHandler = defineHandler({ response: v.array(ConsumerSchema) })

export const postSelfConsumersHandler = defineHandler({ json: WannabeConsumerSchema })

export const getSelfConsumersKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: ConsumerSchema,
})

export const putSelfConsumersKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  json: WannabeConsumerSchema,
})

export const deleteSelfConsumersKeyHandler = defineHandler({ param: v.object({ key: v.string() }) })

export const getSelfConsumersKeySecretHandler = defineHandler({
  param: v.object({ key: v.string() }),
  response: SecretSchema,
})

export const getSelfConsumptionsHandler = defineHandler({
  query: v.partial(v.object({ appId: v.string(), from: v.string(), to: v.string() })),
  response: ConsoSchema,
})

export const getSelfCreditsHandler = defineHandler({ response: CreditsSchema })

export const getSelfEmailsHandler = defineHandler({})

export const putSelfEmailsEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  json: BodySchema,
})

export const deleteSelfEmailsEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
})

export const getSelfIdHandler = defineHandler({})

export const getSelfInstancesHandler = defineHandler({ response: v.array(InstanceSchema) })

export const getSelfKeysHandler = defineHandler({ response: v.array(KeySchema) })

export const putSelfKeysKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  json: BodySchema,
})

export const deleteSelfKeysKeyHandler = defineHandler({ param: v.object({ key: v.string() }) })

export const putSelfMfaKindHandler = defineHandler({ param: v.object({ kind: v.string() }) })

export const postSelfMfaKindHandler = defineHandler({ param: v.object({ kind: v.string() }) })

export const deleteSelfMfaKindHandler = defineHandler({ param: v.object({ kind: v.string() }) })

export const getSelfMfaKindBackupcodesHandler = defineHandler({
  param: v.object({ kind: v.string() }),
})

export const postSelfMfaKindConfirmationHandler = defineHandler({
  param: v.object({ kind: v.string() }),
})

export const getSelfPaymentInfoHandler = defineHandler({})

export const getSelfPaymentsBillingsHandler = defineHandler({})

export const postSelfPaymentsBillingsHandler = defineHandler({})

export const getSelfPaymentsBillingsBidHandler = defineHandler({
  param: v.object({ bid: v.string() }),
})

export const putSelfPaymentsBillingsBidHandler = defineHandler({
  param: v.object({ bid: v.string() }),
})

export const deleteSelfPaymentsBillingsBidHandler = defineHandler({
  param: v.object({ bid: v.string() }),
})

export const getSelfPaymentsBillingsBidPdfHandler = defineHandler({
  param: v.object({ bid: v.string() }),
  query: v.partial(v.object({ token: v.string() })),
})

export const getSelfPaymentsFullpricePriceHandler = defineHandler({
  param: v.object({ price: v.string() }),
})

export const getSelfPaymentsMethodsHandler = defineHandler({})

export const postSelfPaymentsMethodsHandler = defineHandler({})

export const getSelfPaymentsMethodsDefaultHandler = defineHandler({})

export const putSelfPaymentsMethodsDefaultHandler = defineHandler({})

export const deleteSelfPaymentsMethodsMIdHandler = defineHandler({
  param: v.object({ mId: v.string() }),
})

export const getSelfPaymentsMonthlyinvoiceHandler = defineHandler({})

export const putSelfPaymentsMonthlyinvoiceMaxcreditHandler = defineHandler({})

export const getSelfPaymentsRecurringHandler = defineHandler({})

export const deleteSelfPaymentsRecurringHandler = defineHandler({})

export const getSelfPaymentsTokensStripeHandler = defineHandler({})

export const getSelfTokensHandler = defineHandler({ response: v.array(TokenSchema) })

export const deleteSelfTokensHandler = defineHandler({})

export const deleteSelfTokensTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
})

export const getSelfValidateEmailHandler = defineHandler({
  query: v.partial(v.object({ validationKey: v.string() })),
})

export const getSummaryHandler = defineHandler({ response: SummarySchema })

export const postUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      invitationKey: v.string(),
      addonBetaInvitationKey: v.string(),
      email: v.string(),
      pass: v.string(),
      url_next: v.string(),
      terms: v.string(),
    }),
  ),
  json: WannabeUserSchema,
})

export const getUsersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: UserSchema,
})

export const getUsersIdApplicationsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(ApplicationSchema),
})

export const getUsersUserIdGitInfoHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const postV2ProvidersAddonMatomoResourcesHandler = defineHandler({})

export const deleteV2ProvidersAddonMatomoResourcesMatomoIdHandler = defineHandler({
  param: v.object({ matomoId: v.string() }),
})

export const getV3LogsAppIdHandler = defineHandler({ param: v.object({ appId: v.string() }) })

export const getV3LogsAppIdDrainsHandler = defineHandler({ param: v.object({ appId: v.string() }) })

export const postV3LogsAppIdDrainsHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const getV3LogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const deleteV3LogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const getV3LogsAppIdLogsChunkedHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const getV3LogsAppIdLogsSocketHandler = defineHandler({
  param: v.object({ appId: v.string() }),
})

export const getV4AddonProvidersAddonMatomoAddonsMatomoIdHandler = defineHandler({
  param: v.object({ matomoId: v.string() }),
})

export const getV4AddonProvidersAddonMatomoTokenValidateHandler = defineHandler({
  query: v.partial(v.object({ keycloakToken: v.string() })),
})

export const getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdHandler = defineHandler({
  param: v.object({ configurationProviderId: v.string() }),
  response: AddonConfigProviderViewSchema,
})

export const getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvHandler =
  defineHandler({
    param: v.object({ configurationProviderId: v.string() }),
    response: v.array(EnvVarSchema),
  })

export const putV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvHandler =
  defineHandler({
    param: v.object({ configurationProviderId: v.string() }),
    json: v.array(WannabeEnvVarSchema),
    response: v.array(EnvVarSchema),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
  response: v.array(NetworkGroupSchema),
})

export const postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsHandler = defineHandler({
  param: v.object({ ownerId: v.string() }),
  json: WannabeNetworkGroupSchema,
  response: NetworkGroupSchema,
})

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdHandler =
  defineHandler({
    param: v.object({ ownerId: v.string(), networkGroupId: v.string() }),
    response: NetworkGroupSchema,
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdHandler =
  defineHandler({ param: v.object({ ownerId: v.string(), networkGroupId: v.string() }) })

export const postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersHandler =
  defineHandler({
    param: v.object({ ownerId: v.string(), networkGroupId: v.string() }),
    json: WannabeExternalPeerSchema,
    response: PeerSchema,
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdHandler =
  defineHandler({
    param: v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersHandler =
  defineHandler({
    param: v.object({ ownerId: v.string(), networkGroupId: v.string() }),
    response: v.array(Schema1Schema),
  })

export const postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersHandler =
  defineHandler({
    param: v.object({ ownerId: v.string(), networkGroupId: v.string() }),
    json: Schema2Schema,
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdHandler =
  defineHandler({
    param: v.object({ ownerId: v.string(), networkGroupId: v.string(), memberId: v.string() }),
    response: Schema1Schema,
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdHandler =
  defineHandler({
    param: v.object({ ownerId: v.string(), networkGroupId: v.string(), memberId: v.string() }),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersHandler =
  defineHandler({
    param: v.object({ ownerId: v.string(), networkGroupId: v.string() }),
    response: v.array(PeerSchema),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdHandler =
  defineHandler({
    param: v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }),
    response: PeerSchema,
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdHandler =
  defineHandler({
    param: v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationHandler =
  defineHandler({
    param: v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }),
    response: WireGuardConfigurationSchema,
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamHandler =
  defineHandler({
    param: v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamHandler =
  defineHandler({ param: v.object({ ownerId: v.string(), networkGroupId: v.string() }) })

export const postVendorAddonsHandler = defineHandler({})

export const getVendorAppsAddonIdLogscollectorHandler = defineHandler({
  param: v.object({ addonId: v.string() }),
})

export const getVendorAppsHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(ApplicationSchema),
})

export const getVendorAppsAddonIdHandler = defineHandler({
  param: v.object({ addonId: v.string() }),
})

export const putVendorAppsAddonIdHandler = defineHandler({
  param: v.object({ addonId: v.string() }),
})

export const postVendorAppsAddonIdConsumptionsHandler = defineHandler({
  param: v.object({ addonId: v.string() }),
  json: WannabeAddonBillingSchema,
})

export const putVendorAppsAddonIdMigrationCallbackHandler = defineHandler({
  param: v.object({ addonId: v.string() }),
  query: v.partial(v.object({ plan_id: v.string(), region: v.string() })),
})
