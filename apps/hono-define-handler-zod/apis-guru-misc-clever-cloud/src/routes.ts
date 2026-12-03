import { defineHandler } from 'hono/factory'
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

export const getOpenapiHandler = defineHandler({})

export const getApplicationAppIdEnvironmentHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({ token: z.string().exactOptional() }),
})

export const putApplicationAppIdEnvironmentHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({ token: z.string().exactOptional() }),
})

export const postAuthorizeHandler = defineHandler({})

export const getEventsEventSocketHandler = defineHandler({})

export const getGithubHandler = defineHandler({ response: TransactionIdSchema })

export const getGithubApplicationsHandler = defineHandler({ response: z.array(ApplicationSchema) })

export const getGithubCallbackHandler = defineHandler({
  query: z.object({
    code: z.string().exactOptional(),
    state: z.string().exactOptional(),
    error: z.string().exactOptional(),
    error_description: z.string().exactOptional(),
    error_uri: z.string().exactOptional(),
  }),
  header: z.object({ cookie: z.string().exactOptional() }),
})

export const getGithubEmailsHandler = defineHandler({})

export const getGithubKeysHandler = defineHandler({ response: z.array(KeySchema) })

export const getGithubLinkHandler = defineHandler({
  query: z.object({
    transactionId: z.string().exactOptional(),
    redirectUrl: z.string().exactOptional(),
  }),
})

export const deleteGithubLinkHandler = defineHandler({})

export const getGithubLoginHandler = defineHandler({
  query: z.object({
    redirectUrl: z.string().exactOptional(),
    fromAuthorize: z.string().exactOptional(),
  }),
})

export const postGithubRedeployHandler = defineHandler({
  header: z.object({
    'user-agent': z.string().exactOptional(),
    'x-github-event': z.string().exactOptional(),
    'x-hub-signature': z.string().exactOptional(),
  }),
})

export const getGithubSignupHandler = defineHandler({
  query: z.object({
    redirectUrl: z.string().exactOptional(),
    fromAuthorize: z.string().exactOptional(),
  }),
})

export const postGithubSignupHandler = defineHandler({
  query: z.object({
    transactionId: z.string().exactOptional(),
    name: z.string().exactOptional(),
    otherId: z.string().exactOptional(),
    otherEmail: z.string().exactOptional(),
    password: z.string().exactOptional(),
    autoLink: z.string().exactOptional(),
    terms: z.string().exactOptional(),
  }),
})

export const getGithubUsernameHandler = defineHandler({})

export const getLogsSocketAppIdHandler = defineHandler({ param: z.object({ appId: z.string() }) })

export const getLogsDrainsHandler = defineHandler({})

export const putLogsDrainsDrainIdHandler = defineHandler({
  param: z.object({ drainId: z.string() }),
})

export const getLogsLogsChunkedAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({ download: z.stringbool().exactOptional() }),
})

export const getLogsLogsSocketAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({
    since: z.iso.datetime({ offset: true }).exactOptional(),
    filter: z.string().exactOptional(),
    deployment_id: z.string().exactOptional(),
  }),
})

export const getLogsAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    after: z.iso.datetime({ offset: true }).exactOptional(),
    before: z.iso.datetime({ offset: true }).exactOptional(),
    filter: z.string().exactOptional(),
    deployment_id: z.string().exactOptional(),
  }),
})

export const getLogsAppIdDrainsHandler = defineHandler({ param: z.object({ appId: z.string() }) })

export const postLogsAppIdDrainsHandler = defineHandler({ param: z.object({ appId: z.string() }) })

export const getLogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const deleteLogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const getLogsAppIdSseHandler = defineHandler({ param: z.object({ appId: z.string() }) })

export const getNewsfeedsBlogHandler = defineHandler({})

export const getNewsfeedsEngineeringHandler = defineHandler({})

export const getNotificationsEmailhooksOwnerIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
})

export const postNotificationsEmailhooksOwnerIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
})

export const putNotificationsEmailhooksOwnerIdIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
})

export const deleteNotificationsEmailhooksOwnerIdIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
})

export const getNotificationsInfoEventsHandler = defineHandler({})

export const getNotificationsInfoWebhookformatsHandler = defineHandler({})

export const getNotificationsWebhooksOwnerIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
})

export const postNotificationsWebhooksOwnerIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
})

export const putNotificationsWebhooksOwnerIdIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
})

export const deleteNotificationsWebhooksOwnerIdIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
})

export const postOauthAccessTokenHandler = defineHandler({
  query: z.object({
    oauth_consumer_key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    oauth_signature_method: z.string().exactOptional(),
    oauth_signature: z.string().exactOptional(),
    oauth_timestamp: z.string().exactOptional(),
    oauth_nonce: z.string().exactOptional(),
    oauth_version: z.string().exactOptional(),
    oauth_verifier: z.string().exactOptional(),
    oauth_callback: z.string().exactOptional(),
    oauth_token_secret: z.string().exactOptional(),
    oauth_callback_confirmed: z.string().exactOptional(),
  }),
})

export const postOauthAccessTokenQueryHandler = defineHandler({
  query: z.object({
    oauth_consumer_key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    oauth_signature_method: z.string().exactOptional(),
    oauth_signature: z.string().exactOptional(),
    oauth_timestamp: z.string().exactOptional(),
    oauth_nonce: z.string().exactOptional(),
    oauth_version: z.string().exactOptional(),
    oauth_verifier: z.string().exactOptional(),
    oauth_callback: z.string().exactOptional(),
    oauth_token_secret: z.string().exactOptional(),
    oauth_callback_confirmed: z.string().exactOptional(),
  }),
})

export const getOauthAuthorizeHandler = defineHandler({
  query: z.object({ oauth_token: z.string().exactOptional() }),
  header: z.object({ cookie: z.string().exactOptional() }),
})

export const postOauthAuthorizeHandler = defineHandler({
  query: z.object({
    almighty: z.string().exactOptional(),
    access_organisations: z.string().exactOptional(),
    manage_organisations: z.string().exactOptional(),
    manage_organisations_services: z.string().exactOptional(),
    manage_organisations_applications: z.string().exactOptional(),
    manage_organisations_members: z.string().exactOptional(),
    access_organisations_bills: z.string().exactOptional(),
    access_organisations_credit_count: z.string().exactOptional(),
    access_organisations_consumption_statistics: z.string().exactOptional(),
    access_personal_information: z.string().exactOptional(),
    manage_personal_information: z.string().exactOptional(),
    manage_ssh_keys: z.string().exactOptional(),
    manage_services: z.string().exactOptional(),
    manage_applications: z.string().exactOptional(),
    access_bills: z.string().exactOptional(),
    access_credit_count: z.string().exactOptional(),
    access_consumption_statistics: z.string().exactOptional(),
  }),
  header: z.object({ cookie: z.string().exactOptional() }),
})

export const postOauthRequestTokenHandler = defineHandler({
  query: z.object({
    oauth_consumer_key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    oauth_signature_method: z.string().exactOptional(),
    oauth_signature: z.string().exactOptional(),
    oauth_timestamp: z.string().exactOptional(),
    oauth_nonce: z.string().exactOptional(),
    oauth_version: z.string().exactOptional(),
    oauth_verifier: z.string().exactOptional(),
    oauth_callback: z.string().exactOptional(),
    oauth_token_secret: z.string().exactOptional(),
    oauth_callback_confirmed: z.string().exactOptional(),
  }),
})

export const postOauthRequestTokenQueryHandler = defineHandler({
  query: z.object({
    oauth_consumer_key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    oauth_signature_method: z.string().exactOptional(),
    oauth_signature: z.string().exactOptional(),
    oauth_timestamp: z.string().exactOptional(),
    oauth_nonce: z.string().exactOptional(),
    oauth_version: z.string().exactOptional(),
    oauth_verifier: z.string().exactOptional(),
    oauth_callback: z.string().exactOptional(),
    oauth_token_secret: z.string().exactOptional(),
    oauth_callback_confirmed: z.string().exactOptional(),
  }),
})

export const getOauthRightsHandler = defineHandler({ response: RightsSchema })

export const getOpenapiTypeHandler = defineHandler({ param: z.object({ type: z.string() }) })

export const getOrganisationsHandler = defineHandler({
  query: z.object({ user: z.string().exactOptional() }),
  response: z.array(OrganisationSchema),
})

export const postOrganisationsHandler = defineHandler({ json: WannabeOrganisationSchema })

export const getOrganisationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: OrganisationSchema,
})

export const putOrganisationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: WannabeOrganisationSchema,
})

export const deleteOrganisationsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getOrganisationsIdAddonprovidersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(ProviderSchema),
})

export const postOrganisationsIdAddonprovidersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: WannabeAddonProviderSchema,
})

export const getOrganisationsIdAddonprovidersProviderIdHandler = defineHandler({
  param: z.object({ id: z.string(), providerId: z.string() }),
  response: ProviderSchema,
})

export const putOrganisationsIdAddonprovidersProviderIdHandler = defineHandler({
  param: z.object({ id: z.string(), providerId: z.string() }),
  json: WannabeAddonProviderSchema,
})

export const deleteOrganisationsIdAddonprovidersProviderIdHandler = defineHandler({
  param: z.object({ id: z.string(), providerId: z.string() }),
})

export const getOrganisationsIdAddonprovidersProviderIdFeaturesHandler = defineHandler({
  param: z.object({ id: z.string(), providerId: z.string() }),
  response: z.array(FeatureSchema),
})

export const postOrganisationsIdAddonprovidersProviderIdFeaturesHandler = defineHandler({
  param: z.object({ id: z.string(), providerId: z.string() }),
  json: WannabeFeatureSchema,
})

export const deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdHandler = defineHandler({
  param: z.object({ id: z.string(), featureId: z.string(), providerId: z.string() }),
})

export const getOrganisationsIdAddonprovidersProviderIdPlansHandler = defineHandler({
  param: z.object({ id: z.string(), providerId: z.string() }),
  response: z.array(PlanSchema),
})

export const postOrganisationsIdAddonprovidersProviderIdPlansHandler = defineHandler({
  param: z.object({ id: z.string(), providerId: z.string() }),
  json: WannabePlanSchema,
})

export const getOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler = defineHandler({
  param: z.object({ id: z.string(), providerId: z.string(), planId: z.string() }),
  response: PlanSchema,
})

export const putOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler = defineHandler({
  param: z.object({ id: z.string(), providerId: z.string(), planId: z.string() }),
  json: WannabePlanSchema,
})

export const deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler = defineHandler({
  param: z.object({ id: z.string(), providerId: z.string(), planId: z.string() }),
})

export const putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameHandler =
  defineHandler({
    param: z.object({
      id: z.string(),
      featureName: z.string(),
      providerId: z.string(),
      planId: z.string(),
    }),
    json: WannabePlanFeatureSchema,
  })

export const deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameHandler =
  defineHandler({
    param: z.object({
      id: z.string(),
      featureName: z.string(),
      providerId: z.string(),
      planId: z.string(),
    }),
  })

export const getOrganisationsIdAddonprovidersProviderIdSsoHandler = defineHandler({
  param: z.object({ providerId: z.string(), id: z.string() }),
  response: AddonProviderSsoSchema,
})

export const getOrganisationsIdAddonprovidersProviderIdTagsHandler = defineHandler({
  param: z.object({ id: z.string(), providerId: z.string() }),
})

export const postOrganisationsIdAddonprovidersProviderIdTestersHandler = defineHandler({
  param: z.object({ id: z.string(), providerId: z.string() }),
})

export const getOrganisationsIdAddonsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(AddonSchema),
})

export const postOrganisationsIdAddonsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: WannabeAddonSchema,
})

export const postOrganisationsIdAddonsPreordersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: WannabeAddonSchema,
})

export const getOrganisationsIdAddonsAddonIdHandler = defineHandler({
  param: z.object({ id: z.string(), addonId: z.string() }),
  response: AddonSchema,
})

export const putOrganisationsIdAddonsAddonIdHandler = defineHandler({
  param: z.object({ id: z.string(), addonId: z.string() }),
  json: WannabeAddonSchema,
})

export const deleteOrganisationsIdAddonsAddonIdHandler = defineHandler({
  param: z.object({ id: z.string(), addonId: z.string() }),
})

export const getOrganisationsIdAddonsAddonIdApplicationsHandler = defineHandler({
  param: z.object({ id: z.string(), addonId: z.string() }),
  response: z.array(ApplicationSchema),
})

export const getOrganisationsIdAddonsAddonIdEnvHandler = defineHandler({
  param: z.object({ id: z.string(), addonId: z.string() }),
  response: z.array(ListEnvSchema),
})

export const getOrganisationsIdAddonsAddonIdInstancesHandler = defineHandler({
  param: z.object({ id: z.string(), addonId: z.string() }),
  query: z.object({
    deploymentId: z.string().exactOptional(),
    withDeleted: z.string().exactOptional(),
  }),
  response: z.array(SupernovaInstanceViewSchema).meta({ description: 'List of instances.' }),
})

export const getOrganisationsIdAddonsAddonIdInstancesInstanceIdHandler = defineHandler({
  param: z.object({ instanceId: z.string(), id: z.string(), addonId: z.string() }),
  response: SupernovaInstanceViewSchema,
})

export const getOrganisationsIdAddonsAddonIdMigrationsHandler = defineHandler({
  param: z.object({ id: z.string(), addonId: z.string() }),
  response: z.array(AddonMigrationSchema),
})

export const postOrganisationsIdAddonsAddonIdMigrationsHandler = defineHandler({
  param: z.object({ id: z.string(), addonId: z.string() }),
  json: z.object({
    planId: z
      .string()
      .meta({ description: 'Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"' })
      .exactOptional(),
    region: z.string().meta({ description: 'New region. E.g. "EU", "US", "Par2"' }).exactOptional(),
  }),
  response: z.object({}).meta({ description: 'The output of the POST to the add-on API.' }),
})

export const getOrganisationsIdAddonsAddonIdMigrationsMigrationIdHandler = defineHandler({
  param: z.object({ migrationId: z.string(), id: z.string(), addonId: z.string() }),
  response: AddonMigrationSchema,
})

export const getOrganisationsIdAddonsAddonIdSsoHandler = defineHandler({
  param: z.object({ id: z.string(), addonId: z.string() }),
  response: SsoSchema,
})

export const getOrganisationsIdAddonsAddonIdTagsHandler = defineHandler({
  param: z.object({ id: z.string(), addonId: z.string() }),
})

export const putOrganisationsIdAddonsAddonIdTagsTagHandler = defineHandler({
  param: z.object({ id: z.string(), tag: z.string(), addonId: z.string() }),
  json: BodySchema,
})

export const deleteOrganisationsIdAddonsAddonIdTagsTagHandler = defineHandler({
  param: z.object({ id: z.string(), tag: z.string(), addonId: z.string() }),
})

export const getOrganisationsIdApplicationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(ApplicationSchema),
})

export const postOrganisationsIdApplicationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: WannabeApplicationSchema,
})

export const getOrganisationsIdApplicationsAppIdHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
  response: ApplicationSchema,
})

export const putOrganisationsIdApplicationsAppIdHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
  json: WannabeApplicationSchema,
})

export const deleteOrganisationsIdApplicationsAppIdHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
})

export const getOrganisationsIdApplicationsAppIdAddonsHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
  response: z.array(AddonSchema),
})

export const postOrganisationsIdApplicationsAppIdAddonsHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
  json: BodySchema,
})

export const getOrganisationsIdApplicationsAppIdAddonsEnvHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
  response: z.array(EnvSchema),
})

export const deleteOrganisationsIdApplicationsAppIdAddonsAddonIdHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string(), addonId: z.string() }),
})

export const putOrganisationsIdApplicationsAppIdBranchHandler = defineHandler({
  param: z.object({ appId: z.string(), id: z.string() }),
})

export const getOrganisationsIdApplicationsAppIdBranchesHandler = defineHandler({
  param: z.object({ appId: z.string(), id: z.string() }),
})

export const putOrganisationsIdApplicationsAppIdBuildflavorHandler = defineHandler({
  param: z.object({ appId: z.string(), id: z.string() }),
})

export const getOrganisationsIdApplicationsAppIdDependenciesHandler = defineHandler({
  param: z.object({ appId: z.string(), id: z.string() }),
  response: z.array(ApplicationSchema),
})

export const getOrganisationsIdApplicationsAppIdDependenciesEnvHandler = defineHandler({
  param: z.object({ appId: z.string(), id: z.string() }),
})

export const putOrganisationsIdApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: z.object({ dependencyId: z.string(), appId: z.string(), id: z.string() }),
  json: BodySchema,
})

export const deleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: z.object({ dependencyId: z.string(), appId: z.string(), id: z.string() }),
})

export const getOrganisationsIdApplicationsAppIdDependentsHandler = defineHandler({
  param: z.object({ appId: z.string(), id: z.string() }),
  response: z.array(ApplicationSchema),
})

export const getOrganisationsIdApplicationsAppIdDeploymentsHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
  query: z.object({
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
    action: z.string().exactOptional(),
  }),
  response: z.array(DeploymentSchema),
})

export const getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ appId: z.string(), deploymentId: z.string(), id: z.string() }),
})

export const deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesHandler =
  defineHandler({
    param: z.object({ id: z.string(), appId: z.string(), deploymentId: z.string() }),
  })

export const getOrganisationsIdApplicationsAppIdEnvHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
  response: z.array(ListEnvSchema),
})

export const putOrganisationsIdApplicationsAppIdEnvHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
  json: WannabeEnvSchema,
})

export const putOrganisationsIdApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string(), envName: z.string() }),
  json: WannabeEnvSchema,
})

export const deleteOrganisationsIdApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string(), envName: z.string() }),
})

export const getOrganisationsIdApplicationsAppIdExposedEnvHandler = defineHandler({
  param: z.object({ appId: z.string(), id: z.string() }),
})

export const putOrganisationsIdApplicationsAppIdExposedEnvHandler = defineHandler({
  param: z.object({ appId: z.string(), id: z.string() }),
})

export const getOrganisationsIdApplicationsAppIdInstancesHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
  response: z.array(AppInstanceSchema),
})

export const postOrganisationsIdApplicationsAppIdInstancesHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
  query: z.object({ commit: z.string().exactOptional() }),
})

export const deleteOrganisationsIdApplicationsAppIdInstancesHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
})

export const getOrganisationsIdApplicationsAppIdInstancesInstanceIdHandler = defineHandler({
  param: z.object({ instanceId: z.string(), appId: z.string(), id: z.string() }),
})

export const getOrganisationsIdApplicationsAppIdTagsHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
})

export const putOrganisationsIdApplicationsAppIdTagsTagHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string(), tag: z.string() }),
  json: BodySchema,
})

export const deleteOrganisationsIdApplicationsAppIdTagsTagHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string(), tag: z.string() }),
})

export const getOrganisationsIdApplicationsAppIdVhostsHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
  response: z.array(VhostSchema),
})

export const getOrganisationsIdApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
  response: VhostSchema,
})

export const putOrganisationsIdApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
  json: VhostSchema,
})

export const deleteOrganisationsIdApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string() }),
})

export const putOrganisationsIdApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string(), domain: z.string() }),
  json: VhostSchema,
})

export const deleteOrganisationsIdApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: z.object({ id: z.string(), appId: z.string(), domain: z.string() }),
})

export const putOrganisationsIdAvatarHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getOrganisationsIdConsumersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(ConsumerSchema),
})

export const postOrganisationsIdConsumersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: WannabeConsumerSchema,
})

export const getOrganisationsIdConsumersKeyHandler = defineHandler({
  param: z.object({ id: z.string(), key: z.string() }),
  response: ConsumerSchema,
})

export const putOrganisationsIdConsumersKeyHandler = defineHandler({
  param: z.object({ id: z.string(), key: z.string() }),
  json: WannabeConsumerSchema,
})

export const deleteOrganisationsIdConsumersKeyHandler = defineHandler({
  param: z.object({ id: z.string(), key: z.string() }),
})

export const getOrganisationsIdConsumersKeySecretHandler = defineHandler({
  param: z.object({ id: z.string(), key: z.string() }),
  response: SecretSchema,
})

export const getOrganisationsIdConsumptionsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    appId: z.string().exactOptional(),
    from: z.string().exactOptional(),
    to: z.string().exactOptional(),
  }),
  response: ConsoSchema,
})

export const getOrganisationsIdCreditsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CreditsSchema,
})

export const getOrganisationsIdDeploymentsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DeploymentSummarySchema,
})

export const getOrganisationsIdInstancesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({}),
})

export const getOrganisationsIdMembersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(Schema1Schema),
})

export const postOrganisationsIdMembersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ invitationKey: z.string().exactOptional() }),
  json: Schema2Schema,
})

export const putOrganisationsIdMembersUserIdHandler = defineHandler({
  param: z.object({ id: z.string(), userId: z.string() }),
  json: Schema2Schema,
})

export const deleteOrganisationsIdMembersUserIdHandler = defineHandler({
  param: z.object({ id: z.string(), userId: z.string() }),
})

export const getOrganisationsIdPaymentInfoHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getOrganisationsIdPaymentsBillingsHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postOrganisationsIdPaymentsBillingsHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getOrganisationsIdPaymentsBillingsUnpaidHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getOrganisationsIdPaymentsBillingsBidHandler = defineHandler({
  param: z.object({ id: z.string(), bid: z.string() }),
})

export const putOrganisationsIdPaymentsBillingsBidHandler = defineHandler({
  param: z.object({ id: z.string(), bid: z.string() }),
})

export const deleteOrganisationsIdPaymentsBillingsBidHandler = defineHandler({
  param: z.object({ id: z.string(), bid: z.string() }),
})

export const getOrganisationsIdPaymentsBillingsBidPdfHandler = defineHandler({
  param: z.object({ id: z.string(), bid: z.string() }),
  query: z.object({ token: z.string().exactOptional() }),
})

export const getOrganisationsIdPaymentsFullpricePriceHandler = defineHandler({
  param: z.object({ id: z.string(), price: z.string() }),
})

export const getOrganisationsIdPaymentsMethodsHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postOrganisationsIdPaymentsMethodsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BodySchema,
})

export const getOrganisationsIdPaymentsMethodsDefaultHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const putOrganisationsIdPaymentsMethodsDefaultHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: PaymentDataSchema,
})

export const deleteOrganisationsIdPaymentsMethodsMIdHandler = defineHandler({
  param: z.object({ mId: z.string(), id: z.string() }),
})

export const getOrganisationsIdPaymentsMonthlyinvoiceHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const putOrganisationsIdPaymentsMonthlyinvoiceMaxcreditHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getOrganisationsIdPaymentsRecurringHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const deleteOrganisationsIdPaymentsRecurringHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getPasswordForgottenHandler = defineHandler({})

export const postPasswordForgottenHandler = defineHandler({
  query: z.object({ login: z.string().exactOptional(), drop_tokens: z.string().exactOptional() }),
  header: z.object({ testerpass: z.string().exactOptional() }),
})

export const getPasswordForgottenKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
})

export const postPasswordForgottenKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({ pass: z.string().exactOptional(), pass2: z.string().exactOptional() }),
})

export const getPaymentsAssetsPayButtonTokenButtonPngHandler = defineHandler({
  param: z.object({ token: z.string() }),
})

export const getPaymentsCouponsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const getPaymentsProvidersHandler = defineHandler({
  response: z.array(PaymentProviderSchema),
})

export const getPaymentsTokensStripeHandler = defineHandler({})

export const postPaymentsBidEndStripeHandler = defineHandler({
  param: z.object({ bid: z.string() }),
})

export const getProductsAddonprovidersHandler = defineHandler({ response: z.array(ProviderSchema) })

export const getProductsAddonprovidersProviderIdHandler = defineHandler({
  param: z.object({ provider_id: z.string() }),
  response: ProviderSchema,
})

export const getProductsAddonprovidersProviderIdVersionsHandler = defineHandler({
  param: z.object({ provider_id: z.string() }),
})

export const getProductsCountriesHandler = defineHandler({ response: CountrySchema })

export const getProductsCountrycodesHandler = defineHandler({ response: CountrySchema })

export const getProductsInstancesHandler = defineHandler({
  query: z.object({ for: z.string().exactOptional() }),
  response: z.array(InstanceSchema),
})

export const getProductsInstancesTypeVersionHandler = defineHandler({
  param: z.object({ type: z.string(), version: z.string() }),
  query: z.object({ for: z.string().exactOptional(), app: z.string().exactOptional() }),
  response: InstanceSchema,
})

export const getProductsMfaKindsHandler = defineHandler({})

export const getProductsPackagesHandler = defineHandler({
  query: z.object({
    coupon: z.string().exactOptional(),
    orgaId: z.string().exactOptional(),
    currency: z.string().exactOptional(),
  }),
})

export const getProductsPricesHandler = defineHandler({})

export const getProductsZonesHandler = defineHandler({ response: z.array(ZoneSchema) })

export const getSelfHandler = defineHandler({ response: UserSchema })

export const putSelfHandler = defineHandler({ json: WannabeUserSchema })

export const deleteSelfHandler = defineHandler({})

export const getSelfAddonsHandler = defineHandler({ response: z.array(AddonSchema) })

export const postSelfAddonsHandler = defineHandler({ json: WannabeAddonSchema })

export const postSelfAddonsPreordersHandler = defineHandler({ json: WannabeAddonSchema })

export const getSelfAddonsAddonIdHandler = defineHandler({
  param: z.object({ addonId: z.string() }),
  response: AddonSchema,
})

export const putSelfAddonsAddonIdHandler = defineHandler({
  param: z.object({ addonId: z.string() }),
  json: WannabeAddonSchema,
})

export const deleteSelfAddonsAddonIdHandler = defineHandler({
  param: z.object({ addonId: z.string() }),
})

export const getSelfAddonsAddonIdApplicationsHandler = defineHandler({
  param: z.object({ addonId: z.string() }),
  response: z.array(ApplicationSchema),
})

export const getSelfAddonsAddonIdEnvHandler = defineHandler({
  param: z.object({ addonId: z.string() }),
  response: z.array(ListEnvSchema),
})

export const putSelfAddonsAddonIdPlanHandler = defineHandler({
  param: z.object({ addonId: z.string() }),
  json: WannabePlanSchema,
})

export const getSelfAddonsAddonIdSsoHandler = defineHandler({
  param: z.object({ addonId: z.string() }),
  response: SsoSchema,
})

export const getSelfAddonsAddonIdTagsHandler = defineHandler({
  param: z.object({ addonId: z.string() }),
})

export const putSelfAddonsAddonIdTagsTagHandler = defineHandler({
  param: z.object({ tag: z.string(), addonId: z.string() }),
  json: BodySchema,
})

export const deleteSelfAddonsAddonIdTagsTagHandler = defineHandler({
  param: z.object({ tag: z.string(), addonId: z.string() }),
})

export const getSelfApplicationsHandler = defineHandler({ response: z.array(ApplicationSchema) })

export const postSelfApplicationsHandler = defineHandler({ json: WannabeApplicationSchema })

export const getSelfApplicationsAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  response: ApplicationSchema,
})

export const putSelfApplicationsAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  json: WannabeApplicationSchema,
})

export const deleteSelfApplicationsAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const getSelfApplicationsAppIdAddonsHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  response: z.array(AddonSchema),
})

export const postSelfApplicationsAppIdAddonsHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  json: BodySchema,
})

export const getSelfApplicationsAppIdAddonsEnvHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  response: z.array(EnvSchema),
})

export const deleteSelfApplicationsAppIdAddonsAddonIdHandler = defineHandler({
  param: z.object({ appId: z.string(), addonId: z.string() }),
})

export const putSelfApplicationsAppIdBranchHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const getSelfApplicationsAppIdBranchesHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const putSelfApplicationsAppIdBuildflavorHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const getSelfApplicationsAppIdDependenciesHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  response: z.array(ApplicationSchema),
})

export const getSelfApplicationsAppIdDependenciesEnvHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const putSelfApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: z.object({ dependencyId: z.string(), appId: z.string() }),
  json: WannabeApplicationSchema,
})

export const deleteSelfApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: z.object({ dependencyId: z.string(), appId: z.string() }),
})

export const getSelfApplicationsAppIdDependentsHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  response: z.array(ApplicationSchema),
})

export const getSelfApplicationsAppIdDeploymentsHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
    action: z.string().exactOptional(),
  }),
  response: z.array(DeploymentSchema),
})

export const getSelfApplicationsAppIdDeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ appId: z.string(), deploymentId: z.string() }),
})

export const deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesHandler = defineHandler({
  param: z.object({ appId: z.string(), deploymentId: z.string() }),
})

export const getSelfApplicationsAppIdEnvHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  response: z.array(ListEnvSchema),
})

export const putSelfApplicationsAppIdEnvHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  json: WannabeEnvSchema,
})

export const putSelfApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: z.object({ appId: z.string(), envName: z.string() }),
  json: WannabeEnvSchema,
})

export const deleteSelfApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: z.object({ appId: z.string(), envName: z.string() }),
})

export const getSelfApplicationsAppIdExposedEnvHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const putSelfApplicationsAppIdExposedEnvHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const getSelfApplicationsAppIdInstancesHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  response: z.array(InstanceSchema),
})

export const postSelfApplicationsAppIdInstancesHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({ commit: z.string().exactOptional() }),
})

export const deleteSelfApplicationsAppIdInstancesHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const getSelfApplicationsAppIdInstancesInstanceIdHandler = defineHandler({
  param: z.object({ instanceId: z.string(), appId: z.string() }),
})

export const getSelfApplicationsAppIdTagsHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const putSelfApplicationsAppIdTagsTagHandler = defineHandler({
  param: z.object({ appId: z.string(), tag: z.string() }),
  json: BodySchema,
})

export const deleteSelfApplicationsAppIdTagsTagHandler = defineHandler({
  param: z.object({ appId: z.string(), tag: z.string() }),
})

export const getSelfApplicationsAppIdVhostsHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  response: z.array(VhostSchema),
})

export const getSelfApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  response: VhostSchema,
})

export const putSelfApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  json: VhostSchema,
})

export const deleteSelfApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const putSelfApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: z.object({ appId: z.string(), domain: z.string() }),
  json: VhostSchema,
})

export const deleteSelfApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: z.object({ appId: z.string(), domain: z.string() }),
})

export const putSelfAvatarHandler = defineHandler({ json: AvatarSchema })

export const putSelfChangePasswordHandler = defineHandler({ response: ChangePasswordSchema })

export const getSelfCliTokensHandler = defineHandler({
  query: z.object({ cli_token: z.string().exactOptional() }),
})

export const getSelfConfirmationEmailHandler = defineHandler({})

export const getSelfConsumersHandler = defineHandler({ response: z.array(ConsumerSchema) })

export const postSelfConsumersHandler = defineHandler({ json: WannabeConsumerSchema })

export const getSelfConsumersKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: ConsumerSchema,
})

export const putSelfConsumersKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  json: WannabeConsumerSchema,
})

export const deleteSelfConsumersKeyHandler = defineHandler({ param: z.object({ key: z.string() }) })

export const getSelfConsumersKeySecretHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: SecretSchema,
})

export const getSelfConsumptionsHandler = defineHandler({
  query: z.object({
    appId: z.string().exactOptional(),
    from: z.string().exactOptional(),
    to: z.string().exactOptional(),
  }),
  response: ConsoSchema,
})

export const getSelfCreditsHandler = defineHandler({ response: CreditsSchema })

export const getSelfEmailsHandler = defineHandler({})

export const putSelfEmailsEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  json: BodySchema,
})

export const deleteSelfEmailsEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
})

export const getSelfIdHandler = defineHandler({})

export const getSelfInstancesHandler = defineHandler({ response: z.array(InstanceSchema) })

export const getSelfKeysHandler = defineHandler({ response: z.array(KeySchema) })

export const putSelfKeysKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  json: BodySchema,
})

export const deleteSelfKeysKeyHandler = defineHandler({ param: z.object({ key: z.string() }) })

export const putSelfMfaKindHandler = defineHandler({ param: z.object({ kind: z.string() }) })

export const postSelfMfaKindHandler = defineHandler({ param: z.object({ kind: z.string() }) })

export const deleteSelfMfaKindHandler = defineHandler({ param: z.object({ kind: z.string() }) })

export const getSelfMfaKindBackupcodesHandler = defineHandler({
  param: z.object({ kind: z.string() }),
})

export const postSelfMfaKindConfirmationHandler = defineHandler({
  param: z.object({ kind: z.string() }),
})

export const getSelfPaymentInfoHandler = defineHandler({})

export const getSelfPaymentsBillingsHandler = defineHandler({})

export const postSelfPaymentsBillingsHandler = defineHandler({})

export const getSelfPaymentsBillingsBidHandler = defineHandler({
  param: z.object({ bid: z.string() }),
})

export const putSelfPaymentsBillingsBidHandler = defineHandler({
  param: z.object({ bid: z.string() }),
})

export const deleteSelfPaymentsBillingsBidHandler = defineHandler({
  param: z.object({ bid: z.string() }),
})

export const getSelfPaymentsBillingsBidPdfHandler = defineHandler({
  param: z.object({ bid: z.string() }),
  query: z.object({ token: z.string().exactOptional() }),
})

export const getSelfPaymentsFullpricePriceHandler = defineHandler({
  param: z.object({ price: z.string() }),
})

export const getSelfPaymentsMethodsHandler = defineHandler({})

export const postSelfPaymentsMethodsHandler = defineHandler({})

export const getSelfPaymentsMethodsDefaultHandler = defineHandler({})

export const putSelfPaymentsMethodsDefaultHandler = defineHandler({})

export const deleteSelfPaymentsMethodsMIdHandler = defineHandler({
  param: z.object({ mId: z.string() }),
})

export const getSelfPaymentsMonthlyinvoiceHandler = defineHandler({})

export const putSelfPaymentsMonthlyinvoiceMaxcreditHandler = defineHandler({})

export const getSelfPaymentsRecurringHandler = defineHandler({})

export const deleteSelfPaymentsRecurringHandler = defineHandler({})

export const getSelfPaymentsTokensStripeHandler = defineHandler({})

export const getSelfTokensHandler = defineHandler({ response: z.array(TokenSchema) })

export const deleteSelfTokensHandler = defineHandler({})

export const deleteSelfTokensTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
})

export const getSelfValidateEmailHandler = defineHandler({
  query: z.object({ validationKey: z.string().exactOptional() }),
})

export const getSummaryHandler = defineHandler({ response: SummarySchema })

export const postUsersHandler = defineHandler({
  query: z.object({
    invitationKey: z.string().exactOptional(),
    addonBetaInvitationKey: z.string().exactOptional(),
    email: z.string().exactOptional(),
    pass: z.string().exactOptional(),
    url_next: z.string().exactOptional(),
    terms: z.string().exactOptional(),
  }),
  json: WannabeUserSchema,
})

export const getUsersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: UserSchema,
})

export const getUsersIdApplicationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(ApplicationSchema),
})

export const getUsersUserIdGitInfoHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const postV2ProvidersAddonMatomoResourcesHandler = defineHandler({})

export const deleteV2ProvidersAddonMatomoResourcesMatomoIdHandler = defineHandler({
  param: z.object({ matomoId: z.string() }),
})

export const getV3LogsAppIdHandler = defineHandler({ param: z.object({ appId: z.string() }) })

export const getV3LogsAppIdDrainsHandler = defineHandler({ param: z.object({ appId: z.string() }) })

export const postV3LogsAppIdDrainsHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const getV3LogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const deleteV3LogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const getV3LogsAppIdLogsChunkedHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const getV3LogsAppIdLogsSocketHandler = defineHandler({
  param: z.object({ appId: z.string() }),
})

export const getV4AddonProvidersAddonMatomoAddonsMatomoIdHandler = defineHandler({
  param: z.object({ matomoId: z.string() }),
})

export const getV4AddonProvidersAddonMatomoTokenValidateHandler = defineHandler({
  query: z.object({ keycloakToken: z.string().exactOptional() }),
})

export const getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdHandler = defineHandler({
  param: z.object({ configurationProviderId: z.string() }),
  response: AddonConfigProviderViewSchema,
})

export const getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvHandler =
  defineHandler({
    param: z.object({ configurationProviderId: z.string() }),
    response: z.array(EnvVarSchema),
  })

export const putV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvHandler =
  defineHandler({
    param: z.object({ configurationProviderId: z.string() }),
    json: z.array(WannabeEnvVarSchema),
    response: z.array(EnvVarSchema),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
  response: z.array(NetworkGroupSchema),
})

export const postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
  json: WannabeNetworkGroupSchema,
  response: NetworkGroupSchema,
})

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdHandler =
  defineHandler({
    param: z.object({ ownerId: z.string(), networkGroupId: z.string() }),
    response: NetworkGroupSchema,
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdHandler =
  defineHandler({ param: z.object({ ownerId: z.string(), networkGroupId: z.string() }) })

export const postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersHandler =
  defineHandler({
    param: z.object({ ownerId: z.string(), networkGroupId: z.string() }),
    json: WannabeExternalPeerSchema,
    response: PeerSchema,
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdHandler =
  defineHandler({
    param: z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersHandler =
  defineHandler({
    param: z.object({ ownerId: z.string(), networkGroupId: z.string() }),
    response: z.array(Schema1Schema),
  })

export const postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersHandler =
  defineHandler({
    param: z.object({ ownerId: z.string(), networkGroupId: z.string() }),
    json: Schema2Schema,
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdHandler =
  defineHandler({
    param: z.object({ ownerId: z.string(), networkGroupId: z.string(), memberId: z.string() }),
    response: Schema1Schema,
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdHandler =
  defineHandler({
    param: z.object({ ownerId: z.string(), networkGroupId: z.string(), memberId: z.string() }),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersHandler =
  defineHandler({
    param: z.object({ ownerId: z.string(), networkGroupId: z.string() }),
    response: z.array(PeerSchema),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdHandler =
  defineHandler({
    param: z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }),
    response: PeerSchema,
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdHandler =
  defineHandler({
    param: z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationHandler =
  defineHandler({
    param: z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }),
    response: WireGuardConfigurationSchema,
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamHandler =
  defineHandler({
    param: z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }),
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamHandler =
  defineHandler({ param: z.object({ ownerId: z.string(), networkGroupId: z.string() }) })

export const postVendorAddonsHandler = defineHandler({})

export const getVendorAppsAddonIdLogscollectorHandler = defineHandler({
  param: z.object({ addonId: z.string() }),
})

export const getVendorAppsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(ApplicationSchema),
})

export const getVendorAppsAddonIdHandler = defineHandler({
  param: z.object({ addonId: z.string() }),
})

export const putVendorAppsAddonIdHandler = defineHandler({
  param: z.object({ addonId: z.string() }),
})

export const postVendorAppsAddonIdConsumptionsHandler = defineHandler({
  param: z.object({ addonId: z.string() }),
  json: WannabeAddonBillingSchema,
})

export const putVendorAppsAddonIdMigrationCallbackHandler = defineHandler({
  param: z.object({ addonId: z.string() }),
  query: z.object({ plan_id: z.string().exactOptional(), region: z.string().exactOptional() }),
})
