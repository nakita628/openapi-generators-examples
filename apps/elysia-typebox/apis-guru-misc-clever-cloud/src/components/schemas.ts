import { t } from 'elysia'

export const FeatureSchema = t.Object({
  name: t.String({ description: 'The name of the properties' }),
  type: t.String({ description: 'The type of the feature' }),
  value: t.String({ description: 'The value of the feature' }),
})

export const PlanSchema = t.Object({
  features: t.Array(FeatureSchema, { description: 'The list of the feature in the addon' }),
  id: t.String({ description: '`plan_${uuid}`' }),
  name: t.String({ description: 'Name of the pan' }),
  price: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  slug: t.String(),
})

export const ProviderSchema = t.Object(
  {
    analyticsId: t.String({ description: 'The id of the analytics page link to this addon' }),
    canUpgrade: t.Boolean({ description: 'Can the addon be upgraded', default: false }),
    features: t.Optional(t.Array(FeatureSchema)),
    googlePlusName: t.String({
      description: 'The name of the google + page link to this addon (could be empty)',
    }),
    id: t.String({ description: 'The id of the provider' }),
    logoUrl: t.String({ description: "The url of the addon's logo" }),
    longDesc: t.String({ description: 'A less concise description of the addon' }),
    name: t.String(),
    openInNewTab: t.Boolean({
      description: 'Does the addon panel need to be open in a new tab',
      default: false,
    }),
    plans: t.Optional(t.Array(PlanSchema)),
    regions: t.Array(t.String(), {
      description: 'The differents regions where the addon is available',
    }),
    shortDesc: t.String({ description: 'A short description of the addon' }),
    status: t.String({ description: 'The status of this addon (RELEASE, BETA, ...)' }),
    supportEmail: t.String({ description: 'The mail to contact in case of issue with this addon' }),
    twitterName: t.String({
      description: 'The name of the user to contact on twitter for this addon (could be empty)',
    }),
    website: t.String({
      description:
        'The website of the provider. If the addon is developped by clever-cloud, the site is "http://www.clever-cloud.com/"',
    }),
  },
  { description: 'A provider' },
)

export const AddonSchema = t.Object(
  {
    configKeys: t.Array(t.String(), { description: 'Environments variables link to the addon.' }),
    creationDate: t.Date({ description: 'The creation timestamp of the addon' }),
    id: t.String({ description: '`addon_${uuid}`' }),
    name: t.String(),
    plan: PlanSchema,
    provider: ProviderSchema,
    realId: t.String({ description: '`${provider}_${uuid2}`' }),
    region: t.String(),
  },
  { description: 'An addon' },
)

export const AddonConfigProviderViewSchema = t.Unknown()

export const AddonMigrationSchema = t.Object(
  {
    addon_id: t.Optional(t.String()),
    callback_url: t.Optional(t.String()),
    database: t.Optional(t.String()),
    database_user: t.Optional(t.String()),
    dump_restore_finished_date: t.Optional(t.String()),
    dump_restore_start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    exit_message: t.Optional(t.String()),
    hostname: t.Optional(t.String()),
    id: t.Optional(t.String()),
    kind: t.Optional(t.String()),
    last_state_update_date: t.Optional(t.String()),
    new_cluster_id: t.Optional(t.String()),
    new_cluster_label: t.Optional(t.String()),
    new_instance_id: t.Optional(t.String()),
    new_plan: t.Optional(t.String()),
    new_recipient_hostname: t.Optional(t.String()),
    new_zone: t.Optional(t.String()),
    old_cluster_id: t.Optional(t.String()),
    old_cluster_label: t.Optional(t.String()),
    old_instance_id: t.Optional(t.String()),
    old_plan: t.Optional(t.String()),
    old_recipient_hostname: t.Optional(t.String()),
    old_zone: t.Optional(t.String()),
    port: t.Optional(t.Number()),
    request_date: t.Optional(t.String()),
    state: t.Optional(t.String()),
  },
  {
    example:
      '{\n   "id": "<UUID>",\n   "addon_id": "addon_<uuid>",\n   "kind": "SHARED_TO_SHARED|SHARED_TO_DEDICATED|DEDICATED_TO_DEDICATED|DEDICATED_TO_SHARED",\n   "state": "RUNNING|FAILED|RECOVERING|RECOVERED|OK",\n   "hostname": "db.hostname",\n   "database": "dbname",\n   "port": 5432,\n   "database_user": "username",\n   "callback_url": "https://api.clever-cloud.com/v2/…",\n   "old_cluster_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "old_cluster_label": "par2-01",\n   "old_instance_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "old_plan": "s",\n   "old_zone": "par2",\n   "old_recipient_hostname": "postgresql-sdc-par2-clevercloud.services.clever-cloud.com", \n   "new_cluster_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "new_cluster_label": "par2-02",\n   "new_instance_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "new_plan": "m",\n   "new_zone": "par3",\n   "new_recipient_hostname": "postgresql-sdc-par3-clevercloud.services.clever-cloud.com", \n   "request_date": "2018-10-31T10:00:23Z",\n   "last_state_update_date":  "2018-10-31T10:00:23Z",\n   "dump_restore_start_date":  "2018-10-31T10:00:23Z",\n   "dump_restore_finished_date":  "2018-10-31T10:00:23Z",\n   "end_date":  "2018-10-31T10:00:23Z",\n   "exit_message": "Success" \n}',
  },
)

export const AddonProviderSsoSchema = t.Object({ macaroon: t.String(), url: t.String() })

export const FlavorSchema = t.Object({
  available: t.Optional(t.Boolean({ default: false })),
  cpus: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  disk: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  mem: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  microservice: t.Optional(t.Boolean({ default: false })),
  name: t.String(),
  nice: t.Optional(t.Number({ format: 'double' })),
  price: t.Number({ format: 'double' }),
})

export const AppInstanceSchema = t.Object({
  appId: t.Optional(t.String()),
  appPort: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  commit: t.Optional(t.String()),
  deployNumber: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  flavor: t.Optional(FlavorSchema),
  id: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  state: t.Optional(t.String()),
})

export const DeploymentSchema = t.Object({
  httpUrl: t.Optional(t.String()),
  repoState: t.String(),
  shutdownable: t.Boolean({ default: false }),
  type: t.String(),
  url: t.String(),
})

export const MapSchema = t.Object({})

export const VariantSchema = t.Object({
  deployType: t.String(),
  id: t.String(),
  logo: t.String(),
  name: t.String(),
  slug: t.String(),
})

export const InstanceSchema = t.Object({
  buildFlavor: t.Optional(FlavorSchema),
  comingSoon: t.Optional(t.Boolean({ default: false })),
  defaultEnv: MapSchema,
  defaultFlavor: t.Optional(FlavorSchema),
  deployments: t.Optional(t.Array(t.String())),
  description: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean({ default: false })),
  flavors: t.Array(FlavorSchema),
  instanceAndVersion: t.String(),
  maxAllowedInstances: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  maxFlavor: FlavorSchema,
  maxInstances: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  minFlavor: FlavorSchema,
  minInstances: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  name: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String())),
  type: t.String(),
  variant: VariantSchema,
  version: t.String(),
})

export const VhostSchema = t.Object({ fqdn: t.String() })

export const ApplicationSchema = t.Object({
  archived: t.Boolean({ default: false }),
  branch: t.String(),
  buildFlavor: FlavorSchema,
  cancelOnPush: t.Boolean({ default: false }),
  commitId: t.String(),
  creationDate: t.Date(),
  deployUrl: t.String(),
  deployment: DeploymentSchema,
  description: t.String(),
  favourite: t.Boolean({ default: false }),
  homogeneous: t.Boolean({ default: false }),
  id: t.String(),
  instance: InstanceSchema,
  last_deploy: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  name: t.String(),
  ownerId: t.String(),
  separateBuild: t.Boolean({ default: false }),
  state: t.String(),
  stickySessions: t.Boolean({ default: false }),
  vhosts: t.Array(VhostSchema),
  webhookSecret: t.String(),
  webhookUrl: t.String(),
  zone: t.String({ description: '`par` ou `mtl`' }),
})

export const URLSchema = t.Object({ url: t.String() }, { description: 'Must be a valid HTTP URL' })

export const AvatarSchema = t.Object(
  {
    source: t.Object(
      { source: t.String({ description: 'github or gravatar' }), value: URLSchema },
      { description: '' },
    ),
  },
  {
    description:
      'If you want to upload an image from your computer, send the image in the body of the request without anything else.',
  },
)

export const BodySchema = t.Object({ body: t.String() })

export const ChangePasswordSchema = t.Object({ newPassword: t.String(), oldPassword: t.String() })

export const ConsoSchema = t.Object({
  appId: t.String(),
  conso: t.Object({ conso: t.String({ description: 'One day consumption' }), date: t.String() }),
})

export const ConsumerRightsSchema = t.Object({
  access_bills: t.Optional(t.Boolean({ default: false })),
  access_consumption_statistics: t.Optional(t.Boolean({ default: false })),
  access_credit_count: t.Optional(t.Boolean({ default: false })),
  access_organisations: t.Optional(t.Boolean({ default: false })),
  access_organisations_bills: t.Optional(t.Boolean({ default: false })),
  access_organisations_consumption_statistics: t.Optional(t.Boolean({ default: false })),
  access_organisations_credit_count: t.Optional(t.Boolean({ default: false })),
  access_personal_information: t.Optional(t.Boolean({ default: false })),
  almighty: t.Optional(t.Boolean({ default: false })),
  manage_applications: t.Optional(t.Boolean({ default: false })),
  manage_organisations: t.Optional(t.Boolean({ default: false })),
  manage_organisations_applications: t.Optional(t.Boolean({ default: false })),
  manage_organisations_members: t.Optional(t.Boolean({ default: false })),
  manage_organisations_services: t.Optional(t.Boolean({ default: false })),
  manage_personal_information: t.Optional(t.Boolean({ default: false })),
  manage_services: t.Optional(t.Boolean({ default: false })),
  manage_ssh_keys: t.Optional(t.Boolean({ default: false })),
})

export const ConsumerSchema = t.Object({
  baseUrl: t.String(),
  description: t.String(),
  key: t.Optional(t.String()),
  name: t.String(),
  picture: t.Optional(t.String()),
  rights: ConsumerRightsSchema,
  url: t.String(),
})

export const CountrySchema = t.Object({
  code: t.String({ description: 'Code ISO 3166' }),
  name: t.String(),
})

export const CreditsSchema = t.Object({
  count: t.Number({ format: 'float' }),
  dropPrice: t.Object({ currency: t.String(), value: t.Number({ format: 'float' }) }),
  ownerId: t.String(),
})

export const DeploymentViewSchema = t.Object({
  action: t.String(),
  author: t.Optional(t.Object({ id: t.String(), name: t.String() })),
  cause: t.String(),
  commit: t.String(),
  date: t.Date(),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  instances: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  state: t.String(),
  uuid: t.String(),
})

export const DeploymentSummarySchema = t.Object({
  '{app_id}': t.Optional(t.Array(DeploymentViewSchema)),
})

export const WannabeEnvSchema = t.Object({ name: t.String(), value: t.String() })

export const EnvSchema = t.Object({
  addon_id: t.String(),
  addon_name: t.String(),
  env: t.Array(WannabeEnvSchema),
  provider_id: t.String(),
})

export const EnvVarSchema = t.Unknown()

export const ErrorSchema = t.Object(
  {
    id: t.Optional(
      t.Number({
        description: 'Unique numeric id of this error type. Eg. id = 10 is "Serialization failed".',
      }),
    ),
    message: t.Optional(t.String({ description: 'Description of the error.' })),
    type: t.Optional(t.String({ description: 'Value should be "error"' })),
  },
  {
    example:
      '{"id":6200,"type":"error","message":"You do not belong to this organisation so you cannot access it"}',
  },
)

export const Function1RequestContextFutureRouteResultSchema = t.Unknown()

export const KeySchema = t.Object({
  fingerprint: t.String(),
  key: t.String(),
  name: t.String({ description: '' }),
})

export const LinkedAppEnvSchema = t.Object({
  app_id: t.String(),
  app_name: t.String(),
  env: t.Array(WannabeEnvSchema),
})

export const ListEnvSchema = t.Object({
  name: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const Schema1Schema = t.Object({
  job: t.String(),
  member: t.Object({
    avatar: t.Optional(t.String()),
    email: t.String(),
    id: t.String(),
    name: t.Optional(t.String()),
  }),
  role: t.String(),
})

export const MemberSchema = Schema1Schema

export const NetworkGroupSchema = t.Unknown()

export const OVDHttpRequestContextSchema = t.Unknown()

export const OrganisationSchema = t.Object({
  VAT: t.String(),
  address: t.String(),
  avatar: t.String(),
  city: t.String(),
  company: t.String(),
  country: t.String(),
  description: t.String(),
  id: t.String(),
  name: t.String(),
  vatState: t.String(),
  zipcode: t.String(),
})

export const PaymentDataSchema = t.Object({
  deviceData: t.Optional(t.String()),
  token: t.String(),
  type: t.UnionEnum(['NEW_CARD', 'EXISTING_CARD'], { default: undefined }),
})

export const PaymentProviderSchema = t.Object({
  comingSoon: t.Boolean({ default: false }),
  imgUrl: t.String(),
  name: t.String(),
  title: t.String(),
})

export const PeerSchema = t.Unknown()

export const ProvisionRequestSchema = t.Unknown()

export const RightsSchema = t.Object({ description: t.String(), name: t.String() })

export const SecretSchema = t.Object({ secret: t.String(), value: t.String() })

export const SsoSchema = t.Object({
  email: t.String(),
  id: t.String(),
  'nav-data': t.String(),
  timestamp: t.Date(),
  token: t.String(),
  url: t.String(),
})

export const SummarySchema = t.Object({
  organisations: t.Array(
    t.Object({
      addons: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String()),
            logoUrl: t.Optional(t.String()),
            name: t.Optional(t.String()),
            providerId: t.Optional(t.String()),
          }),
        ),
      ),
      applications: t.Optional(
        t.Array(
          t.Object({
            archived: t.Optional(t.Boolean({ default: false })),
            commit: t.Optional(t.String()),
            id: t.Optional(t.String()),
            instanceType: t.Optional(t.String()),
            instanceVariant: t.Optional(t.String()),
            name: t.Optional(t.String()),
            state: t.Optional(t.String()),
            variantSlug: t.Optional(t.String()),
          }),
        ),
      ),
      avatar: t.Optional(t.String()),
      consumers: t.Optional(
        t.Array(
          t.Object({
            key: t.Optional(t.String()),
            name: t.Optional(t.String()),
            picture: t.Optional(t.String()),
          }),
        ),
      ),
      id: t.Optional(t.String()),
      name: t.Optional(t.String()),
      providers: t.Optional(t.Array(t.String())),
      role: t.Optional(t.String()),
    }),
  ),
  user: t.Object({
    addons: t.Array(
      t.Object({
        id: t.Optional(t.String()),
        logoUrl: t.Optional(t.String()),
        name: t.Optional(t.String()),
        providerId: t.Optional(t.String()),
      }),
    ),
    admin: t.Boolean({ default: false }),
    applications: t.Array(
      t.Object({
        archived: t.Optional(t.Boolean({ default: false })),
        commit: t.Optional(t.String()),
        id: t.Optional(t.String()),
        instanceType: t.Optional(t.String()),
        instanceVariant: t.Optional(t.String()),
        name: t.Optional(t.String()),
        state: t.Optional(t.String()),
        variantSlug: t.Optional(t.String()),
      }),
    ),
    avatar: t.String(),
    consumers: t.Optional(
      t.Array(
        t.Object({
          key: t.Optional(t.String()),
          name: t.Optional(t.String()),
          picture: t.Optional(t.String()),
        }),
      ),
    ),
    id: t.String(),
    lang: t.String(),
    name: t.String(),
  }),
})

export const SupernovaInstanceViewSchema = t.Object(
  {
    appId: t.Optional(t.String({ description: 'Identifier of running app/add-on' })),
    appPort: t.Number({ description: "Port of the HV that's redirected to 8080 on VM" }),
    commitId: t.Optional(t.String()),
    createdAt: t.Optional(t.Number({ description: 'Integer unix timestamp' })),
    deployId: t.Optional(t.String()),
    deployNumber: t.Optional(t.Number()),
    displayName: t.Optional(
      t.String({ description: 'Generated PokéName. This name is generated from the uuid.' }),
    ),
    flavor: t.Object(
      {
        cpus: t.Optional(t.Number()),
        mem: t.Optional(t.Number()),
        name: t.Optional(t.String({ description: 'Name of flavor. For indication only.' })),
        price: t.Optional(t.Number()),
      },
      { description: 'The instance "flavor": memory, cpu, disk size…' },
    ),
    hv: t.String({ description: 'String name of hv.' }),
    image: t.String({ description: 'Base system image. E.g. java-20181030, node-20180912…' }),
    instanceNumber: t.Optional(t.Number()),
    internalIP: t.Optional(t.String()),
    ip: t.String({ description: 'Public IP of the HV' }),
    ownerId: t.Optional(
      t.String({ description: 'Identifier of the owner of the app/add-on running' }),
    ),
    source: t.String({ description: 'Who/what started this instance? E.g. "app", "cli"' }),
    sshPort: t.Optional(t.Number({ description: "Port of the HV that's redirected to 22 on VM" })),
    state: t.Optional(t.String()),
    uuid: t.String(),
    zabbixPort: t.Number({ description: "Port of the HV that's redirected to 10050 on VM" }),
    zone: t.Optional(t.String()),
  },
  {
    example:
      '{\n  "uuid": "19d21edb-a343-49e7-8aa6-9d87c7e272b8",\n  "displayName": "Sizzling spewpa",\n  "appId": "app_2b5ad0bb-4bd7-4180-80b9-0459e98364f3",\n  "ownerId": "orga_0d221ceb-1b50-4994-a8d9-babb3cceef02",\n  "flavor": {\n    "name": "nano",\n    "mem": 512,\n    "cpus": 1,\n    "price": 0.1431844215\n  },\n  "ip": "65.10.142.94",\n  "appPort": 18605,\n  "zabbixPort": 28605,\n  "sshPort": 48605,\n  "hv": "hv-par2-049",\n  "image": "java-20181029",\n  "state": "UP",\n  "commitId": "43a4ba1726e26f039654dcd3916f61c612802947",\n  "deployNumber": 107,\n  "deployId": "deployment_cad0cf75-38e2-4dc8-b1be-ea869862bb69",\n  "source": "apps",\n  "zone": "par",\n  "internalIP": "10.6.123.92",\n  "createdAt": 1540921810532,\n  "instanceNumber": 0\n}',
  },
)

export const TokenSchema = t.Object({
  consumer: ConsumerSchema,
  creationDate: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  lastUtilisation: t.String(),
  rights: RightsSchema,
  token: t.String(),
})

export const TransactionIdSchema = t.Object(
  { transactionId: t.String({ description: 'The transaction Id' }) },
  { description: 'A simple transaction id' },
)

export const UserSchema = t.Object(
  {
    address: t.String({ description: 'The address of the user' }),
    admin: t.Boolean({ description: 'Is the user an administrator ?', default: false }),
    avatar: t.String({ description: "The location of the user's avatar" }),
    canPay: t.Boolean({ description: 'Does the user can pay ?', default: false }),
    city: t.String({ description: 'The city of the user' }),
    country: t.String({ description: 'The country of the user' }),
    creationDate: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The creation timestamp of the user',
    }),
    email: t.String({ description: 'The email of the user' }),
    emailValidated: t.Boolean({ description: 'Does the user email is validate', default: false }),
    hasPassword: t.Optional(t.Boolean({ default: false })),
    id: t.String({ description: 'The id of the user : `user_${uuid}`' }),
    lang: t.String({ description: 'The lang of the user' }),
    name: t.String({ description: 'The name of the user' }),
    oauthApps: t.Array(t.String(), { description: 'The list of token oauth' }),
    phone: t.String({ description: 'The phone of the user' }),
    preferredMFA: t.Optional(t.String()),
    zipcode: t.String({ description: 'The zipcode of the user' }),
  },
  { description: 'A user representation' },
)

export const WannabeAddonSchema = t.Object({
  name: t.String(),
  payment: PaymentDataSchema,
  plan: t.String(),
  providerId: t.String({ description: '' }),
  region: t.String(),
})

export const WannabeAddonBillingSchema = t.Object({ cost: t.Number({ format: 'double' }) })

export const WannabeAddonProviderAPIUrlSchema = t.Object({
  base_url: t.String(),
  sso_url: t.String(),
})

export const WannabeAddonProviderAPISchema = t.Object({
  config_vars: t.Array(t.String()),
  password: t.String(),
  production: t.Optional(WannabeAddonProviderAPIUrlSchema),
  regions: t.Optional(t.Array(t.String())),
  sso_salt: t.String(),
  test: t.Optional(WannabeAddonProviderAPIUrlSchema),
})

export const WannabeAddonProviderSchema = t.Object({
  api: WannabeAddonProviderAPISchema,
  id: t.String(),
  name: t.String(),
})

export const WannabeOauthAppSchema = t.Object({
  name: t.Optional(t.String()),
  owner: t.Optional(t.String()),
})

export const WannabeApplicationSchema = t.Object({
  archived: t.Optional(t.Boolean({ default: false })),
  cancelOnPush: t.Optional(t.Boolean({ default: false })),
  deploy: t.String(),
  description: t.Optional(t.String()),
  enabled: t.Boolean({ default: false }),
  favourite: t.Optional(t.Boolean({ default: false })),
  homogeneous: t.Optional(t.Boolean({ default: false })),
  instanceType: t.Optional(t.String()),
  instanceVariant: t.Optional(t.String()),
  instanceVersion: t.Optional(t.String()),
  maxFlavor: t.Optional(t.String()),
  maxInstances: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  minFlavor: t.Optional(t.String()),
  minInstances: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  name: t.String(),
  oauthApp: t.Optional(WannabeOauthAppSchema),
  oauthAppId: t.Optional(t.String()),
  oauthService: t.Optional(t.String()),
  separateBuild: t.Optional(t.Boolean({ default: false })),
  shutdownable: t.Optional(t.Boolean({ default: false })),
  stickySessions: t.Optional(t.Boolean({ default: false })),
  tags: t.Optional(t.Array(t.String())),
  zone: t.String(),
})

export const WannabeConsumerSchema = t.Object({
  baseUrl: URLSchema,
  description: t.Optional(t.String()),
  name: t.String(),
  picture: t.Optional(t.String({ description: '' })),
  rights: t.Object({ activated: t.Boolean({ default: false }), right: t.String() }),
  url: URLSchema,
})

export const WannabeEnvVarSchema = t.Unknown()

export const WannabeExternalPeerSchema = t.Unknown()

export const WannabeFeatureSchema = t.Object({
  name: t.String(),
  type: t.String({ description: 'BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE' }),
})

export const Schema2Schema = t.Object({
  email: t.String(),
  job: t.Optional(t.String()),
  role: t.String(),
})

export const WannabeMemberSchema = Schema2Schema

export const WannabeNetworkGroupSchema = t.Unknown()

export const WannabeOrganisationSchema = t.Object({
  VAT: t.Optional(t.String()),
  address: t.Optional(t.String({ description: 'The address of the organisation.' })),
  city: t.Optional(t.String({ description: 'The city of the organisation.' })),
  company: t.Optional(t.String({ description: "The company's name of the organisation." })),
  country: t.Optional(t.String({ description: 'The country of the organisation.' })),
  description: t.String({ description: 'The description of the organisation.' }),
  name: t.String({ description: 'The name of the organisation.' }),
  zipcode: t.Optional(t.String({ description: "The zipcode of the city's organisation." })),
})

export const WannabePlanFeatureSchema = t.Object({
  name: t.String(),
  type: t.String(),
  value: t.String(),
})

export const WannabePlanSchema = t.Object({
  features: t.Array(WannabePlanFeatureSchema),
  name: t.String(),
  price: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  slug: t.String(),
})

export const WannabeUserSchema = t.Object(
  {
    address: t.Optional(t.String()),
    city: t.Optional(t.String()),
    country: t.Optional(t.String()),
    email: t.String({ description: '' }),
    lang: t.Optional(t.String()),
    name: t.Optional(t.String()),
    password: t.String(),
    phone: t.Optional(t.String()),
    terms: t.Boolean({ default: false }),
    zipcode: t.Optional(t.String()),
  },
  { description: '' },
)

export const WireGuardConfigurationSchema = t.Unknown()

export const ZoneSchema = t.Object({
  correspondingRegion: t.String(),
  internal: t.Boolean({ default: false }),
  name: t.String(),
})
