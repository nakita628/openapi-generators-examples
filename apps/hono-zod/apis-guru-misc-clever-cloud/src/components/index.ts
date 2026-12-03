import * as z from 'zod'

export const FeatureSchema = z.object({
  name: z.string().meta({ description: 'The name of the properties' }),
  type: z.string().meta({ description: 'The type of the feature' }),
  value: z.string().meta({ description: 'The value of the feature' }),
})

export type Feature = z.infer<typeof FeatureSchema>

export const PlanSchema = z.object({
  features: z.array(FeatureSchema).meta({ description: 'The list of the feature in the addon' }),
  id: z.string().meta({ description: '`plan_${uuid}`' }),
  name: z.string().meta({ description: 'Name of the pan' }),
  price: z.int32(),
  slug: z.string(),
})

export type Plan = z.infer<typeof PlanSchema>

export const ProviderSchema = z
  .object({
    analyticsId: z
      .string()
      .meta({ description: 'The id of the analytics page link to this addon' }),
    canUpgrade: z.boolean().default(false).meta({ description: 'Can the addon be upgraded' }),
    features: z.array(FeatureSchema).exactOptional(),
    googlePlusName: z
      .string()
      .meta({ description: 'The name of the google + page link to this addon (could be empty)' }),
    id: z.string().meta({ description: 'The id of the provider' }),
    logoUrl: z.string().meta({ description: "The url of the addon's logo" }),
    longDesc: z.string().meta({ description: 'A less concise description of the addon' }),
    name: z.string(),
    openInNewTab: z
      .boolean()
      .default(false)
      .meta({ description: 'Does the addon panel need to be open in a new tab' }),
    plans: z.array(PlanSchema).exactOptional(),
    regions: z
      .array(z.string())
      .meta({ description: 'The differents regions where the addon is available' }),
    shortDesc: z.string().meta({ description: 'A short description of the addon' }),
    status: z.string().meta({ description: 'The status of this addon (RELEASE, BETA, ...)' }),
    supportEmail: z
      .string()
      .meta({ description: 'The mail to contact in case of issue with this addon' }),
    twitterName: z
      .string()
      .meta({
        description: 'The name of the user to contact on twitter for this addon (could be empty)',
      }),
    website: z
      .string()
      .meta({
        description:
          'The website of the provider. If the addon is developped by clever-cloud, the site is "http://www.clever-cloud.com/"',
      }),
  })
  .meta({ description: 'A provider' })

export type Provider = z.infer<typeof ProviderSchema>

export const AddonSchema = z
  .object({
    configKeys: z
      .array(z.string())
      .meta({ description: 'Environments variables link to the addon.' }),
    creationDate: z.iso.date().meta({ description: 'The creation timestamp of the addon' }),
    id: z.string().meta({ description: '`addon_${uuid}`' }),
    name: z.string(),
    plan: PlanSchema,
    provider: ProviderSchema,
    realId: z.string().meta({ description: '`${provider}_${uuid2}`' }),
    region: z.string(),
  })
  .meta({ description: 'An addon' })

export type Addon = z.infer<typeof AddonSchema>

export const AddonConfigProviderViewSchema = z.any()

export type AddonConfigProviderView = z.infer<typeof AddonConfigProviderViewSchema>

export const AddonMigrationSchema = z
  .object({
    addon_id: z.string().exactOptional(),
    callback_url: z.string().exactOptional(),
    database: z.string().exactOptional(),
    database_user: z.string().exactOptional(),
    dump_restore_finished_date: z.string().exactOptional(),
    dump_restore_start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    exit_message: z.string().exactOptional(),
    hostname: z.string().exactOptional(),
    id: z.string().exactOptional(),
    kind: z.string().exactOptional(),
    last_state_update_date: z.string().exactOptional(),
    new_cluster_id: z.string().exactOptional(),
    new_cluster_label: z.string().exactOptional(),
    new_instance_id: z.string().exactOptional(),
    new_plan: z.string().exactOptional(),
    new_recipient_hostname: z.string().exactOptional(),
    new_zone: z.string().exactOptional(),
    old_cluster_id: z.string().exactOptional(),
    old_cluster_label: z.string().exactOptional(),
    old_instance_id: z.string().exactOptional(),
    old_plan: z.string().exactOptional(),
    old_recipient_hostname: z.string().exactOptional(),
    old_zone: z.string().exactOptional(),
    port: z.number().exactOptional(),
    request_date: z.string().exactOptional(),
    state: z.string().exactOptional(),
  })
  .meta({
    examples: [
      '{\n   "id": "<UUID>",\n   "addon_id": "addon_<uuid>",\n   "kind": "SHARED_TO_SHARED|SHARED_TO_DEDICATED|DEDICATED_TO_DEDICATED|DEDICATED_TO_SHARED",\n   "state": "RUNNING|FAILED|RECOVERING|RECOVERED|OK",\n   "hostname": "db.hostname",\n   "database": "dbname",\n   "port": 5432,\n   "database_user": "username",\n   "callback_url": "https://api.clever-cloud.com/v2/…",\n   "old_cluster_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "old_cluster_label": "par2-01",\n   "old_instance_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "old_plan": "s",\n   "old_zone": "par2",\n   "old_recipient_hostname": "postgresql-sdc-par2-clevercloud.services.clever-cloud.com", \n   "new_cluster_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "new_cluster_label": "par2-02",\n   "new_instance_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "new_plan": "m",\n   "new_zone": "par3",\n   "new_recipient_hostname": "postgresql-sdc-par3-clevercloud.services.clever-cloud.com", \n   "request_date": "2018-10-31T10:00:23Z",\n   "last_state_update_date":  "2018-10-31T10:00:23Z",\n   "dump_restore_start_date":  "2018-10-31T10:00:23Z",\n   "dump_restore_finished_date":  "2018-10-31T10:00:23Z",\n   "end_date":  "2018-10-31T10:00:23Z",\n   "exit_message": "Success" \n}',
    ],
  })

export type AddonMigration = z.infer<typeof AddonMigrationSchema>

export const AddonProviderSsoSchema = z.object({ macaroon: z.string(), url: z.string() })

export type AddonProviderSso = z.infer<typeof AddonProviderSsoSchema>

export const FlavorSchema = z.object({
  available: z.boolean().default(false).exactOptional(),
  cpus: z.int32(),
  disk: z.int32().exactOptional(),
  mem: z.int32(),
  microservice: z.boolean().default(false).exactOptional(),
  name: z.string(),
  nice: z.number().exactOptional(),
  price: z.number(),
})

export type Flavor = z.infer<typeof FlavorSchema>

export const AppInstanceSchema = z.object({
  appId: z.string().exactOptional(),
  appPort: z.int32().exactOptional(),
  commit: z.string().exactOptional(),
  deployNumber: z.int32().exactOptional(),
  flavor: FlavorSchema.exactOptional(),
  id: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  state: z.string().exactOptional(),
})

export type AppInstance = z.infer<typeof AppInstanceSchema>

export const DeploymentSchema = z.object({
  httpUrl: z.string().exactOptional(),
  repoState: z.string(),
  shutdownable: z.boolean().default(false),
  type: z.string(),
  url: z.string(),
})

export type Deployment = z.infer<typeof DeploymentSchema>

export const MapSchema = z.object({})

export type Map = z.infer<typeof MapSchema>

export const VariantSchema = z.object({
  deployType: z.string(),
  id: z.string(),
  logo: z.string(),
  name: z.string(),
  slug: z.string(),
})

export type Variant = z.infer<typeof VariantSchema>

export const InstanceSchema = z.object({
  buildFlavor: FlavorSchema.exactOptional(),
  comingSoon: z.boolean().default(false).exactOptional(),
  defaultEnv: MapSchema,
  defaultFlavor: FlavorSchema.exactOptional(),
  deployments: z.array(z.string()).exactOptional(),
  description: z.string().exactOptional(),
  enabled: z.boolean().default(false).exactOptional(),
  flavors: z.array(FlavorSchema),
  instanceAndVersion: z.string(),
  maxAllowedInstances: z.int32(),
  maxFlavor: FlavorSchema,
  maxInstances: z.int32(),
  minFlavor: FlavorSchema,
  minInstances: z.int32(),
  name: z.string().exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  type: z.string(),
  variant: VariantSchema,
  version: z.string(),
})

export type Instance = z.infer<typeof InstanceSchema>

export const VhostSchema = z.object({ fqdn: z.string() })

export type Vhost = z.infer<typeof VhostSchema>

export const ApplicationSchema = z.object({
  archived: z.boolean().default(false),
  branch: z.string(),
  buildFlavor: FlavorSchema,
  cancelOnPush: z.boolean().default(false),
  commitId: z.string(),
  creationDate: z.iso.date(),
  deployUrl: z.string(),
  deployment: DeploymentSchema,
  description: z.string(),
  favourite: z.boolean().default(false),
  homogeneous: z.boolean().default(false),
  id: z.string(),
  instance: InstanceSchema,
  last_deploy: z.int32(),
  name: z.string(),
  ownerId: z.string(),
  separateBuild: z.boolean().default(false),
  state: z.string(),
  stickySessions: z.boolean().default(false),
  vhosts: z.array(VhostSchema),
  webhookSecret: z.string(),
  webhookUrl: z.string(),
  zone: z.string().meta({ description: '`par` ou `mtl`' }),
})

export type Application = z.infer<typeof ApplicationSchema>

export const URLSchema = z
  .object({ url: z.string() })
  .meta({ description: 'Must be a valid HTTP URL' })

export type URL = z.infer<typeof URLSchema>

export const AvatarSchema = z
  .object({
    source: z
      .object({ source: z.string().meta({ description: 'github or gravatar' }), value: URLSchema })
      .meta({ description: '' }),
  })
  .meta({
    description:
      'If you want to upload an image from your computer, send the image in the body of the request without anything else.',
  })

export type Avatar = z.infer<typeof AvatarSchema>

export const BodySchema = z.object({ body: z.string() })

export type Body = z.infer<typeof BodySchema>

export const ChangePasswordSchema = z.object({ newPassword: z.string(), oldPassword: z.string() })

export type ChangePassword = z.infer<typeof ChangePasswordSchema>

export const ConsoSchema = z.object({
  appId: z.string(),
  conso: z.object({
    conso: z.string().meta({ description: 'One day consumption' }),
    date: z.string(),
  }),
})

export type Conso = z.infer<typeof ConsoSchema>

export const ConsumerRightsSchema = z.object({
  access_bills: z.boolean().default(false).exactOptional(),
  access_consumption_statistics: z.boolean().default(false).exactOptional(),
  access_credit_count: z.boolean().default(false).exactOptional(),
  access_organisations: z.boolean().default(false).exactOptional(),
  access_organisations_bills: z.boolean().default(false).exactOptional(),
  access_organisations_consumption_statistics: z.boolean().default(false).exactOptional(),
  access_organisations_credit_count: z.boolean().default(false).exactOptional(),
  access_personal_information: z.boolean().default(false).exactOptional(),
  almighty: z.boolean().default(false).exactOptional(),
  manage_applications: z.boolean().default(false).exactOptional(),
  manage_organisations: z.boolean().default(false).exactOptional(),
  manage_organisations_applications: z.boolean().default(false).exactOptional(),
  manage_organisations_members: z.boolean().default(false).exactOptional(),
  manage_organisations_services: z.boolean().default(false).exactOptional(),
  manage_personal_information: z.boolean().default(false).exactOptional(),
  manage_services: z.boolean().default(false).exactOptional(),
  manage_ssh_keys: z.boolean().default(false).exactOptional(),
})

export type ConsumerRights = z.infer<typeof ConsumerRightsSchema>

export const ConsumerSchema = z.object({
  baseUrl: z.string(),
  description: z.string(),
  key: z.string().exactOptional(),
  name: z.string(),
  picture: z.string().exactOptional(),
  rights: ConsumerRightsSchema,
  url: z.string(),
})

export type Consumer = z.infer<typeof ConsumerSchema>

export const CountrySchema = z.object({
  code: z.string().meta({ description: 'Code ISO 3166' }),
  name: z.string(),
})

export type Country = z.infer<typeof CountrySchema>

export const CreditsSchema = z.object({
  count: z.float32(),
  dropPrice: z.object({ currency: z.string(), value: z.float32() }),
  ownerId: z.string(),
})

export type Credits = z.infer<typeof CreditsSchema>

export const DeploymentViewSchema = z.object({
  action: z.string(),
  author: z.object({ id: z.string(), name: z.string() }).exactOptional(),
  cause: z.string(),
  commit: z.string(),
  date: z.iso.date(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  instances: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  state: z.string(),
  uuid: z.string(),
})

export type DeploymentView = z.infer<typeof DeploymentViewSchema>

export const DeploymentSummarySchema = z.object({
  '{app_id}': z.array(DeploymentViewSchema).exactOptional(),
})

export type DeploymentSummary = z.infer<typeof DeploymentSummarySchema>

export const WannabeEnvSchema = z.object({ name: z.string(), value: z.string() })

export type WannabeEnv = z.infer<typeof WannabeEnvSchema>

export const EnvSchema = z.object({
  addon_id: z.string(),
  addon_name: z.string(),
  env: z.array(WannabeEnvSchema),
  provider_id: z.string(),
})

export type Env = z.infer<typeof EnvSchema>

export const EnvVarSchema = z.any()

export type EnvVar = z.infer<typeof EnvVarSchema>

export const ErrorSchema = z
  .object({
    id: z
      .number()
      .meta({
        description: 'Unique numeric id of this error type. Eg. id = 10 is "Serialization failed".',
      })
      .exactOptional(),
    message: z.string().meta({ description: 'Description of the error.' }).exactOptional(),
    type: z.string().meta({ description: 'Value should be "error"' }).exactOptional(),
  })
  .meta({
    examples: [
      '{"id":6200,"type":"error","message":"You do not belong to this organisation so you cannot access it"}',
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

export const Function1RequestContextFutureRouteResultSchema = z.any()

export type Function1RequestContextFutureRouteResult = z.infer<
  typeof Function1RequestContextFutureRouteResultSchema
>

export const KeySchema = z.object({
  fingerprint: z.string(),
  key: z.string(),
  name: z.string().meta({ description: '' }),
})

export type Key = z.infer<typeof KeySchema>

export const LinkedAppEnvSchema = z.object({
  app_id: z.string(),
  app_name: z.string(),
  env: z.array(WannabeEnvSchema),
})

export type LinkedAppEnv = z.infer<typeof LinkedAppEnvSchema>

export const ListEnvSchema = z.object({
  name: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type ListEnv = z.infer<typeof ListEnvSchema>

export const Schema1Schema = z.object({
  job: z.string(),
  member: z.object({
    avatar: z.string().exactOptional(),
    email: z.string(),
    id: z.string(),
    name: z.string().exactOptional(),
  }),
  role: z.string(),
})

export type Schema1 = z.infer<typeof Schema1Schema>

export const MemberSchema = Schema1Schema

export type Member = z.infer<typeof MemberSchema>

export const NetworkGroupSchema = z.any()

export type NetworkGroup = z.infer<typeof NetworkGroupSchema>

export const OVDHttpRequestContextSchema = z.any()

export type OVDHttpRequestContext = z.infer<typeof OVDHttpRequestContextSchema>

export const OrganisationSchema = z.object({
  VAT: z.string(),
  address: z.string(),
  avatar: z.string(),
  city: z.string(),
  company: z.string(),
  country: z.string(),
  description: z.string(),
  id: z.string(),
  name: z.string(),
  vatState: z.string(),
  zipcode: z.string(),
})

export type Organisation = z.infer<typeof OrganisationSchema>

export const PaymentDataSchema = z.object({
  deviceData: z.string().exactOptional(),
  token: z.string(),
  type: z.enum(['NEW_CARD', 'EXISTING_CARD']),
})

export type PaymentData = z.infer<typeof PaymentDataSchema>

export const PaymentProviderSchema = z.object({
  comingSoon: z.boolean().default(false),
  imgUrl: z.string(),
  name: z.string(),
  title: z.string(),
})

export type PaymentProvider = z.infer<typeof PaymentProviderSchema>

export const PeerSchema = z.any()

export type Peer = z.infer<typeof PeerSchema>

export const ProvisionRequestSchema = z.any()

export type ProvisionRequest = z.infer<typeof ProvisionRequestSchema>

export const RightsSchema = z.object({ description: z.string(), name: z.string() })

export type Rights = z.infer<typeof RightsSchema>

export const SecretSchema = z.object({ secret: z.string(), value: z.string() })

export type Secret = z.infer<typeof SecretSchema>

export const SsoSchema = z.object({
  email: z.string(),
  id: z.string(),
  'nav-data': z.string(),
  timestamp: z.iso.date(),
  token: z.string(),
  url: z.string(),
})

export type Sso = z.infer<typeof SsoSchema>

export const SummarySchema = z.object({
  organisations: z.array(
    z.object({
      addons: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            logoUrl: z.string().exactOptional(),
            name: z.string().exactOptional(),
            providerId: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      applications: z
        .array(
          z.object({
            archived: z.boolean().default(false).exactOptional(),
            commit: z.string().exactOptional(),
            id: z.string().exactOptional(),
            instanceType: z.string().exactOptional(),
            instanceVariant: z.string().exactOptional(),
            name: z.string().exactOptional(),
            state: z.string().exactOptional(),
            variantSlug: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      avatar: z.string().exactOptional(),
      consumers: z
        .array(
          z.object({
            key: z.string().exactOptional(),
            name: z.string().exactOptional(),
            picture: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      providers: z.array(z.string()).exactOptional(),
      role: z.string().exactOptional(),
    }),
  ),
  user: z.object({
    addons: z.array(
      z.object({
        id: z.string().exactOptional(),
        logoUrl: z.string().exactOptional(),
        name: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
      }),
    ),
    admin: z.boolean().default(false),
    applications: z.array(
      z.object({
        archived: z.boolean().default(false).exactOptional(),
        commit: z.string().exactOptional(),
        id: z.string().exactOptional(),
        instanceType: z.string().exactOptional(),
        instanceVariant: z.string().exactOptional(),
        name: z.string().exactOptional(),
        state: z.string().exactOptional(),
        variantSlug: z.string().exactOptional(),
      }),
    ),
    avatar: z.string(),
    consumers: z
      .array(
        z.object({
          key: z.string().exactOptional(),
          name: z.string().exactOptional(),
          picture: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    id: z.string(),
    lang: z.string(),
    name: z.string(),
  }),
})

export type Summary = z.infer<typeof SummarySchema>

export const SupernovaInstanceViewSchema = z
  .object({
    appId: z.string().meta({ description: 'Identifier of running app/add-on' }).exactOptional(),
    appPort: z.number().meta({ description: "Port of the HV that's redirected to 8080 on VM" }),
    commitId: z.string().exactOptional(),
    createdAt: z.number().meta({ description: 'Integer unix timestamp' }).exactOptional(),
    deployId: z.string().exactOptional(),
    deployNumber: z.number().exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Generated PokéName. This name is generated from the uuid.' })
      .exactOptional(),
    flavor: z
      .object({
        cpus: z.number().exactOptional(),
        mem: z.number().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of flavor. For indication only.' })
          .exactOptional(),
        price: z.number().exactOptional(),
      })
      .meta({ description: 'The instance "flavor": memory, cpu, disk size…' }),
    hv: z.string().meta({ description: 'String name of hv.' }),
    image: z
      .string()
      .meta({ description: 'Base system image. E.g. java-20181030, node-20180912…' }),
    instanceNumber: z.number().exactOptional(),
    internalIP: z.string().exactOptional(),
    ip: z.string().meta({ description: 'Public IP of the HV' }),
    ownerId: z
      .string()
      .meta({ description: 'Identifier of the owner of the app/add-on running' })
      .exactOptional(),
    source: z.string().meta({ description: 'Who/what started this instance? E.g. "app", "cli"' }),
    sshPort: z
      .number()
      .meta({ description: "Port of the HV that's redirected to 22 on VM" })
      .exactOptional(),
    state: z.string().exactOptional(),
    uuid: z.string(),
    zabbixPort: z.number().meta({ description: "Port of the HV that's redirected to 10050 on VM" }),
    zone: z.string().exactOptional(),
  })
  .meta({
    examples: [
      '{\n  "uuid": "19d21edb-a343-49e7-8aa6-9d87c7e272b8",\n  "displayName": "Sizzling spewpa",\n  "appId": "app_2b5ad0bb-4bd7-4180-80b9-0459e98364f3",\n  "ownerId": "orga_0d221ceb-1b50-4994-a8d9-babb3cceef02",\n  "flavor": {\n    "name": "nano",\n    "mem": 512,\n    "cpus": 1,\n    "price": 0.1431844215\n  },\n  "ip": "65.10.142.94",\n  "appPort": 18605,\n  "zabbixPort": 28605,\n  "sshPort": 48605,\n  "hv": "hv-par2-049",\n  "image": "java-20181029",\n  "state": "UP",\n  "commitId": "43a4ba1726e26f039654dcd3916f61c612802947",\n  "deployNumber": 107,\n  "deployId": "deployment_cad0cf75-38e2-4dc8-b1be-ea869862bb69",\n  "source": "apps",\n  "zone": "par",\n  "internalIP": "10.6.123.92",\n  "createdAt": 1540921810532,\n  "instanceNumber": 0\n}',
    ],
  })

export type SupernovaInstanceView = z.infer<typeof SupernovaInstanceViewSchema>

export const TokenSchema = z.object({
  consumer: ConsumerSchema,
  creationDate: z.int32(),
  lastUtilisation: z.string(),
  rights: RightsSchema,
  token: z.string(),
})

export type Token = z.infer<typeof TokenSchema>

export const TransactionIdSchema = z
  .object({ transactionId: z.string().meta({ description: 'The transaction Id' }) })
  .meta({ description: 'A simple transaction id' })

export type TransactionId = z.infer<typeof TransactionIdSchema>

export const UserSchema = z
  .object({
    address: z.string().meta({ description: 'The address of the user' }),
    admin: z.boolean().default(false).meta({ description: 'Is the user an administrator ?' }),
    avatar: z.string().meta({ description: "The location of the user's avatar" }),
    canPay: z.boolean().default(false).meta({ description: 'Does the user can pay ?' }),
    city: z.string().meta({ description: 'The city of the user' }),
    country: z.string().meta({ description: 'The country of the user' }),
    creationDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The creation timestamp of the user' }),
    email: z.string().meta({ description: 'The email of the user' }),
    emailValidated: z
      .boolean()
      .default(false)
      .meta({ description: 'Does the user email is validate' }),
    hasPassword: z.boolean().default(false).exactOptional(),
    id: z.string().meta({ description: 'The id of the user : `user_${uuid}`' }),
    lang: z.string().meta({ description: 'The lang of the user' }),
    name: z.string().meta({ description: 'The name of the user' }),
    oauthApps: z.array(z.string()).meta({ description: 'The list of token oauth' }),
    phone: z.string().meta({ description: 'The phone of the user' }),
    preferredMFA: z.string().exactOptional(),
    zipcode: z.string().meta({ description: 'The zipcode of the user' }),
  })
  .meta({ description: 'A user representation' })

export type User = z.infer<typeof UserSchema>

export const WannabeAddonSchema = z.object({
  name: z.string(),
  payment: PaymentDataSchema,
  plan: z.string(),
  providerId: z.string().meta({ description: '' }),
  region: z.string(),
})

export type WannabeAddon = z.infer<typeof WannabeAddonSchema>

export const WannabeAddonBillingSchema = z.object({ cost: z.number() })

export type WannabeAddonBilling = z.infer<typeof WannabeAddonBillingSchema>

export const WannabeAddonProviderAPIUrlSchema = z.object({
  base_url: z.string(),
  sso_url: z.string(),
})

export type WannabeAddonProviderAPIUrl = z.infer<typeof WannabeAddonProviderAPIUrlSchema>

export const WannabeAddonProviderAPISchema = z.object({
  config_vars: z.array(z.string()),
  password: z.string(),
  production: WannabeAddonProviderAPIUrlSchema.exactOptional(),
  regions: z.array(z.string()).exactOptional(),
  sso_salt: z.string(),
  test: WannabeAddonProviderAPIUrlSchema.exactOptional(),
})

export type WannabeAddonProviderAPI = z.infer<typeof WannabeAddonProviderAPISchema>

export const WannabeAddonProviderSchema = z.object({
  api: WannabeAddonProviderAPISchema,
  id: z.string(),
  name: z.string(),
})

export type WannabeAddonProvider = z.infer<typeof WannabeAddonProviderSchema>

export const WannabeOauthAppSchema = z.object({
  name: z.string().exactOptional(),
  owner: z.string().exactOptional(),
})

export type WannabeOauthApp = z.infer<typeof WannabeOauthAppSchema>

export const WannabeApplicationSchema = z.object({
  archived: z.boolean().default(false).exactOptional(),
  cancelOnPush: z.boolean().default(false).exactOptional(),
  deploy: z.string(),
  description: z.string().exactOptional(),
  enabled: z.boolean().default(false),
  favourite: z.boolean().default(false).exactOptional(),
  homogeneous: z.boolean().default(false).exactOptional(),
  instanceType: z.string().exactOptional(),
  instanceVariant: z.string().exactOptional(),
  instanceVersion: z.string().exactOptional(),
  maxFlavor: z.string().exactOptional(),
  maxInstances: z.int32(),
  minFlavor: z.string().exactOptional(),
  minInstances: z.int32(),
  name: z.string(),
  oauthApp: WannabeOauthAppSchema.exactOptional(),
  oauthAppId: z.string().exactOptional(),
  oauthService: z.string().exactOptional(),
  separateBuild: z.boolean().default(false).exactOptional(),
  shutdownable: z.boolean().default(false).exactOptional(),
  stickySessions: z.boolean().default(false).exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  zone: z.string(),
})

export type WannabeApplication = z.infer<typeof WannabeApplicationSchema>

export const WannabeConsumerSchema = z.object({
  baseUrl: URLSchema,
  description: z.string().exactOptional(),
  name: z.string(),
  picture: z.string().meta({ description: '' }).exactOptional(),
  rights: z.object({ activated: z.boolean().default(false), right: z.string() }),
  url: URLSchema,
})

export type WannabeConsumer = z.infer<typeof WannabeConsumerSchema>

export const WannabeEnvVarSchema = z.any()

export type WannabeEnvVar = z.infer<typeof WannabeEnvVarSchema>

export const WannabeExternalPeerSchema = z.any()

export type WannabeExternalPeer = z.infer<typeof WannabeExternalPeerSchema>

export const WannabeFeatureSchema = z.object({
  name: z.string(),
  type: z.string().meta({ description: 'BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE' }),
})

export type WannabeFeature = z.infer<typeof WannabeFeatureSchema>

export const Schema2Schema = z.object({
  email: z.string(),
  job: z.string().exactOptional(),
  role: z.string(),
})

export type Schema2 = z.infer<typeof Schema2Schema>

export const WannabeMemberSchema = Schema2Schema

export type WannabeMember = z.infer<typeof WannabeMemberSchema>

export const WannabeNetworkGroupSchema = z.any()

export type WannabeNetworkGroup = z.infer<typeof WannabeNetworkGroupSchema>

export const WannabeOrganisationSchema = z.object({
  VAT: z.string().exactOptional(),
  address: z.string().meta({ description: 'The address of the organisation.' }).exactOptional(),
  city: z.string().meta({ description: 'The city of the organisation.' }).exactOptional(),
  company: z
    .string()
    .meta({ description: "The company's name of the organisation." })
    .exactOptional(),
  country: z.string().meta({ description: 'The country of the organisation.' }).exactOptional(),
  description: z.string().meta({ description: 'The description of the organisation.' }),
  name: z.string().meta({ description: 'The name of the organisation.' }),
  zipcode: z
    .string()
    .meta({ description: "The zipcode of the city's organisation." })
    .exactOptional(),
})

export type WannabeOrganisation = z.infer<typeof WannabeOrganisationSchema>

export const WannabePlanFeatureSchema = z.object({
  name: z.string(),
  type: z.string(),
  value: z.string(),
})

export type WannabePlanFeature = z.infer<typeof WannabePlanFeatureSchema>

export const WannabePlanSchema = z.object({
  features: z.array(WannabePlanFeatureSchema),
  name: z.string(),
  price: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  slug: z.string(),
})

export type WannabePlan = z.infer<typeof WannabePlanSchema>

export const WannabeUserSchema = z
  .object({
    address: z.string().exactOptional(),
    city: z.string().exactOptional(),
    country: z.string().exactOptional(),
    email: z.string().meta({ description: '' }),
    lang: z.string().exactOptional(),
    name: z.string().exactOptional(),
    password: z.string(),
    phone: z.string().exactOptional(),
    terms: z.boolean().default(false),
    zipcode: z.string().exactOptional(),
  })
  .meta({ description: '' })

export type WannabeUser = z.infer<typeof WannabeUserSchema>

export const WireGuardConfigurationSchema = z.any()

export type WireGuardConfiguration = z.infer<typeof WireGuardConfigurationSchema>

export const ZoneSchema = z.object({
  correspondingRegion: z.string(),
  internal: z.boolean().default(false),
  name: z.string(),
})

export type Zone = z.infer<typeof ZoneSchema>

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
export const DeleteMatomoRequestBody = { content: { '*/*': { schema: z.string() } } }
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
