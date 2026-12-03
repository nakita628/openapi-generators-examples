import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const FeatureSchema = type({
  name: type('string').describe('The name of the properties'),
  type: type('string').describe('The type of the feature'),
  value: type('string').describe('The value of the feature'),
})

export type Feature = typeof FeatureSchema.infer

export const PlanSchema = type({
  features: type(FeatureSchema).array().describe('The list of the feature in the addon'),
  id: type('string').describe('`plan_${uuid}`'),
  name: type('string').describe('Name of the pan'),
  price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  slug: 'string',
})

export type Plan = typeof PlanSchema.infer

export const ProviderSchema = type({
  analyticsId: type('string').describe('The id of the analytics page link to this addon'),
  canUpgrade: type('boolean').describe('Can the addon be upgraded'),
  'features?': type(FeatureSchema).array(),
  googlePlusName: type('string').describe(
    'The name of the google + page link to this addon (could be empty)',
  ),
  id: type('string').describe('The id of the provider'),
  logoUrl: type('string').describe("The url of the addon's logo"),
  longDesc: type('string').describe('A less concise description of the addon'),
  name: 'string',
  openInNewTab: type('boolean').describe('Does the addon panel need to be open in a new tab'),
  'plans?': type(PlanSchema).array(),
  regions: type('string[]').describe('The differents regions where the addon is available'),
  shortDesc: type('string').describe('A short description of the addon'),
  status: type('string').describe('The status of this addon (RELEASE, BETA, ...)'),
  supportEmail: type('string').describe('The mail to contact in case of issue with this addon'),
  twitterName: type('string').describe(
    'The name of the user to contact on twitter for this addon (could be empty)',
  ),
  website: type('string').describe(
    'The website of the provider. If the addon is developped by clever-cloud, the site is "http://www.clever-cloud.com/"',
  ),
}).describe('A provider')

export type Provider = typeof ProviderSchema.infer

export const AddonSchema = type({
  configKeys: type('string[]').describe('Environments variables link to the addon.'),
  creationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The creation timestamp of the addon'),
  id: type('string').describe('`addon_${uuid}`'),
  name: 'string',
  plan: PlanSchema,
  provider: ProviderSchema,
  realId: type('string').describe('`${provider}_${uuid2}`'),
  region: 'string',
}).describe('An addon')

export type Addon = typeof AddonSchema.infer

export const AddonConfigProviderViewSchema = type('unknown')

export type AddonConfigProviderView = typeof AddonConfigProviderViewSchema.infer

export const AddonMigrationSchema = type({
  'addon_id?': 'string',
  'callback_url?': 'string',
  'database?': 'string',
  'database_user?': 'string',
  'dump_restore_finished_date?': 'string',
  'dump_restore_start_date?': 'string',
  'end_date?': 'string',
  'exit_message?': 'string',
  'hostname?': 'string',
  'id?': 'string',
  'kind?': 'string',
  'last_state_update_date?': 'string',
  'new_cluster_id?': 'string',
  'new_cluster_label?': 'string',
  'new_instance_id?': 'string',
  'new_plan?': 'string',
  'new_recipient_hostname?': 'string',
  'new_zone?': 'string',
  'old_cluster_id?': 'string',
  'old_cluster_label?': 'string',
  'old_instance_id?': 'string',
  'old_plan?': 'string',
  'old_recipient_hostname?': 'string',
  'old_zone?': 'string',
  'port?': 'number',
  'request_date?': 'string',
  'state?': 'string',
})

export type AddonMigration = typeof AddonMigrationSchema.infer

export const AddonProviderSsoSchema = type({ macaroon: 'string', url: 'string' })

export type AddonProviderSso = typeof AddonProviderSsoSchema.infer

export const FlavorSchema = type({
  'available?': 'boolean',
  cpus: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'disk?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  mem: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'microservice?': 'boolean',
  name: 'string',
  'nice?': 'number',
  price: 'number',
})

export type Flavor = typeof FlavorSchema.infer

export const AppInstanceSchema = type({
  'appId?': 'string',
  'appPort?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'commit?': 'string',
  'deployNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'flavor?': FlavorSchema,
  'id?': 'string',
  'ip?': 'string',
  'state?': 'string',
})

export type AppInstance = typeof AppInstanceSchema.infer

export const DeploymentSchema = type({
  'httpUrl?': 'string',
  repoState: 'string',
  shutdownable: 'boolean',
  type: 'string',
  url: 'string',
})

export type Deployment = typeof DeploymentSchema.infer

export const MapSchema = type({})

export type Map = typeof MapSchema.infer

export const VariantSchema = type({
  deployType: 'string',
  id: 'string',
  logo: 'string',
  name: 'string',
  slug: 'string',
})

export type Variant = typeof VariantSchema.infer

export const InstanceSchema = type({
  'buildFlavor?': FlavorSchema,
  'comingSoon?': 'boolean',
  defaultEnv: MapSchema,
  'defaultFlavor?': FlavorSchema,
  'deployments?': 'string[]',
  'description?': 'string',
  'enabled?': 'boolean',
  flavors: type(FlavorSchema).array(),
  instanceAndVersion: 'string',
  maxAllowedInstances: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  maxFlavor: FlavorSchema,
  maxInstances: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  minFlavor: FlavorSchema,
  minInstances: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
  'tags?': 'string[]',
  type: 'string',
  variant: VariantSchema,
  version: 'string',
})

export type Instance = typeof InstanceSchema.infer

export const VhostSchema = type({ fqdn: 'string' })

export type Vhost = typeof VhostSchema.infer

export const ApplicationSchema = type({
  archived: 'boolean',
  branch: 'string',
  buildFlavor: FlavorSchema,
  cancelOnPush: 'boolean',
  commitId: 'string',
  creationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  deployUrl: 'string',
  deployment: DeploymentSchema,
  description: 'string',
  favourite: 'boolean',
  homogeneous: 'boolean',
  id: 'string',
  instance: InstanceSchema,
  last_deploy: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string',
  ownerId: 'string',
  separateBuild: 'boolean',
  state: 'string',
  stickySessions: 'boolean',
  vhosts: type(VhostSchema).array(),
  webhookSecret: 'string',
  webhookUrl: 'string',
  zone: type('string').describe('`par` ou `mtl`'),
})

export type Application = typeof ApplicationSchema.infer

export const URLSchema = type({ url: 'string' }).describe('Must be a valid HTTP URL')

export type URL = typeof URLSchema.infer

export const AvatarSchema = type({
  source: type({
    source: type('string').describe('github or gravatar'),
    value: URLSchema,
  }).describe(''),
}).describe(
  'If you want to upload an image from your computer, send the image in the body of the request without anything else.',
)

export type Avatar = typeof AvatarSchema.infer

export const BodySchema = type({ body: 'string' })

export type Body = typeof BodySchema.infer

export const ChangePasswordSchema = type({ newPassword: 'string', oldPassword: 'string' })

export type ChangePassword = typeof ChangePasswordSchema.infer

export const ConsoSchema = type({
  appId: 'string',
  conso: type({ conso: type('string').describe('One day consumption'), date: 'string' }),
})

export type Conso = typeof ConsoSchema.infer

export const ConsumerRightsSchema = type({
  'access_bills?': 'boolean',
  'access_consumption_statistics?': 'boolean',
  'access_credit_count?': 'boolean',
  'access_organisations?': 'boolean',
  'access_organisations_bills?': 'boolean',
  'access_organisations_consumption_statistics?': 'boolean',
  'access_organisations_credit_count?': 'boolean',
  'access_personal_information?': 'boolean',
  'almighty?': 'boolean',
  'manage_applications?': 'boolean',
  'manage_organisations?': 'boolean',
  'manage_organisations_applications?': 'boolean',
  'manage_organisations_members?': 'boolean',
  'manage_organisations_services?': 'boolean',
  'manage_personal_information?': 'boolean',
  'manage_services?': 'boolean',
  'manage_ssh_keys?': 'boolean',
})

export type ConsumerRights = typeof ConsumerRightsSchema.infer

export const ConsumerSchema = type({
  baseUrl: 'string',
  description: 'string',
  'key?': 'string',
  name: 'string',
  'picture?': 'string',
  rights: ConsumerRightsSchema,
  url: 'string',
})

export type Consumer = typeof ConsumerSchema.infer

export const CountrySchema = type({
  code: type('string').describe('Code ISO 3166'),
  name: 'string',
})

export type Country = typeof CountrySchema.infer

export const CreditsSchema = type({
  count: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  dropPrice: type({
    currency: 'string',
    value: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  }),
  ownerId: 'string',
})

export type Credits = typeof CreditsSchema.infer

export const DeploymentViewSchema = type({
  action: 'string',
  'author?': type({ id: 'string', name: 'string' }),
  cause: 'string',
  commit: 'string',
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  instances: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  state: 'string',
  uuid: 'string',
})

export type DeploymentView = typeof DeploymentViewSchema.infer

export const DeploymentSummarySchema = type({ '{app_id}?': type(DeploymentViewSchema).array() })

export type DeploymentSummary = typeof DeploymentSummarySchema.infer

export const WannabeEnvSchema = type({ name: 'string', value: 'string' })

export type WannabeEnv = typeof WannabeEnvSchema.infer

export const EnvSchema = type({
  addon_id: 'string',
  addon_name: 'string',
  env: type(WannabeEnvSchema).array(),
  provider_id: 'string',
})

export type Env = typeof EnvSchema.infer

export const EnvVarSchema = type('unknown')

export type EnvVar = typeof EnvVarSchema.infer

export const ErrorSchema = type({
  'id?': type('number').describe(
    'Unique numeric id of this error type. Eg. id = 10 is "Serialization failed".',
  ),
  'message?': type('string').describe('Description of the error.'),
  'type?': type('string').describe('Value should be "error"'),
})

export type Error = typeof ErrorSchema.infer

export const Function1RequestContextFutureRouteResultSchema = type('unknown')

export type Function1RequestContextFutureRouteResult =
  typeof Function1RequestContextFutureRouteResultSchema.infer

export const KeySchema = type({
  fingerprint: 'string',
  key: 'string',
  name: type('string').describe(''),
})

export type Key = typeof KeySchema.infer

export const LinkedAppEnvSchema = type({
  app_id: 'string',
  app_name: 'string',
  env: type(WannabeEnvSchema).array(),
})

export type LinkedAppEnv = typeof LinkedAppEnvSchema.infer

export const ListEnvSchema = type({ 'name?': 'string', 'value?': 'string' })

export type ListEnv = typeof ListEnvSchema.infer

export const Schema1Schema = type({
  job: 'string',
  member: type({ 'avatar?': 'string', email: 'string', id: 'string', 'name?': 'string' }),
  role: 'string',
})

export type Schema1 = typeof Schema1Schema.infer

export const MemberSchema = Schema1Schema

export type Member = typeof MemberSchema.infer

export const NetworkGroupSchema = type('unknown')

export type NetworkGroup = typeof NetworkGroupSchema.infer

export const OVDHttpRequestContextSchema = type('unknown')

export type OVDHttpRequestContext = typeof OVDHttpRequestContextSchema.infer

export const OrganisationSchema = type({
  VAT: 'string',
  address: 'string',
  avatar: 'string',
  city: 'string',
  company: 'string',
  country: 'string',
  description: 'string',
  id: 'string',
  name: 'string',
  vatState: 'string',
  zipcode: 'string',
})

export type Organisation = typeof OrganisationSchema.infer

export const PaymentDataSchema = type({
  'deviceData?': 'string',
  token: 'string',
  type: "'NEW_CARD' | 'EXISTING_CARD'",
})

export type PaymentData = typeof PaymentDataSchema.infer

export const PaymentProviderSchema = type({
  comingSoon: 'boolean',
  imgUrl: 'string',
  name: 'string',
  title: 'string',
})

export type PaymentProvider = typeof PaymentProviderSchema.infer

export const PeerSchema = type('unknown')

export type Peer = typeof PeerSchema.infer

export const ProvisionRequestSchema = type('unknown')

export type ProvisionRequest = typeof ProvisionRequestSchema.infer

export const RightsSchema = type({ description: 'string', name: 'string' })

export type Rights = typeof RightsSchema.infer

export const SecretSchema = type({ secret: 'string', value: 'string' })

export type Secret = typeof SecretSchema.infer

export const SsoSchema = type({
  email: 'string',
  id: 'string',
  'nav-data': 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  token: 'string',
  url: 'string',
})

export type Sso = typeof SsoSchema.infer

export const SummarySchema = type({
  organisations: type(
    type({
      'addons?': type(
        type({ 'id?': 'string', 'logoUrl?': 'string', 'name?': 'string', 'providerId?': 'string' }),
      ).array(),
      'applications?': type(
        type({
          'archived?': 'boolean',
          'commit?': 'string',
          'id?': 'string',
          'instanceType?': 'string',
          'instanceVariant?': 'string',
          'name?': 'string',
          'state?': 'string',
          'variantSlug?': 'string',
        }),
      ).array(),
      'avatar?': 'string',
      'consumers?': type(
        type({ 'key?': 'string', 'name?': 'string', 'picture?': 'string' }),
      ).array(),
      'id?': 'string',
      'name?': 'string',
      'providers?': 'string[]',
      'role?': 'string',
    }),
  ).array(),
  user: type({
    addons: type(
      type({ 'id?': 'string', 'logoUrl?': 'string', 'name?': 'string', 'providerId?': 'string' }),
    ).array(),
    admin: 'boolean',
    applications: type(
      type({
        'archived?': 'boolean',
        'commit?': 'string',
        'id?': 'string',
        'instanceType?': 'string',
        'instanceVariant?': 'string',
        'name?': 'string',
        'state?': 'string',
        'variantSlug?': 'string',
      }),
    ).array(),
    avatar: 'string',
    'consumers?': type(type({ 'key?': 'string', 'name?': 'string', 'picture?': 'string' })).array(),
    id: 'string',
    lang: 'string',
    name: 'string',
  }),
})

export type Summary = typeof SummarySchema.infer

export const SupernovaInstanceViewSchema = type({
  'appId?': type('string').describe('Identifier of running app/add-on'),
  appPort: type('number').describe("Port of the HV that's redirected to 8080 on VM"),
  'commitId?': 'string',
  'createdAt?': type('number').describe('Integer unix timestamp'),
  'deployId?': 'string',
  'deployNumber?': 'number',
  'displayName?': type('string').describe(
    'Generated PokéName. This name is generated from the uuid.',
  ),
  flavor: type({
    'cpus?': 'number',
    'mem?': 'number',
    'name?': type('string').describe('Name of flavor. For indication only.'),
    'price?': 'number',
  }).describe('The instance "flavor": memory, cpu, disk size…'),
  hv: type('string').describe('String name of hv.'),
  image: type('string').describe('Base system image. E.g. java-20181030, node-20180912…'),
  'instanceNumber?': 'number',
  'internalIP?': 'string',
  ip: type('string').describe('Public IP of the HV'),
  'ownerId?': type('string').describe('Identifier of the owner of the app/add-on running'),
  source: type('string').describe('Who/what started this instance? E.g. "app", "cli"'),
  'sshPort?': type('number').describe("Port of the HV that's redirected to 22 on VM"),
  'state?': 'string',
  uuid: 'string',
  zabbixPort: type('number').describe("Port of the HV that's redirected to 10050 on VM"),
  'zone?': 'string',
})

export type SupernovaInstanceView = typeof SupernovaInstanceViewSchema.infer

export const TokenSchema = type({
  consumer: ConsumerSchema,
  creationDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  lastUtilisation: 'string',
  rights: RightsSchema,
  token: 'string',
})

export type Token = typeof TokenSchema.infer

export const TransactionIdSchema = type({
  transactionId: type('string').describe('The transaction Id'),
}).describe('A simple transaction id')

export type TransactionId = typeof TransactionIdSchema.infer

export const UserSchema = type({
  address: type('string').describe('The address of the user'),
  admin: type('boolean').describe('Is the user an administrator ?'),
  avatar: type('string').describe("The location of the user's avatar"),
  canPay: type('boolean').describe('Does the user can pay ?'),
  city: type('string').describe('The city of the user'),
  country: type('string').describe('The country of the user'),
  creationDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The creation timestamp of the user'),
  email: type('string').describe('The email of the user'),
  emailValidated: type('boolean').describe('Does the user email is validate'),
  'hasPassword?': 'boolean',
  id: type('string').describe('The id of the user : `user_${uuid}`'),
  lang: type('string').describe('The lang of the user'),
  name: type('string').describe('The name of the user'),
  oauthApps: type('string[]').describe('The list of token oauth'),
  phone: type('string').describe('The phone of the user'),
  'preferredMFA?': 'string',
  zipcode: type('string').describe('The zipcode of the user'),
}).describe('A user representation')

export type User = typeof UserSchema.infer

export const WannabeAddonSchema = type({
  name: 'string',
  payment: PaymentDataSchema,
  plan: 'string',
  providerId: type('string').describe(''),
  region: 'string',
})

export type WannabeAddon = typeof WannabeAddonSchema.infer

export const WannabeAddonBillingSchema = type({ cost: 'number' })

export type WannabeAddonBilling = typeof WannabeAddonBillingSchema.infer

export const WannabeAddonProviderAPIUrlSchema = type({ base_url: 'string', sso_url: 'string' })

export type WannabeAddonProviderAPIUrl = typeof WannabeAddonProviderAPIUrlSchema.infer

export const WannabeAddonProviderAPISchema = type({
  config_vars: 'string[]',
  password: 'string',
  'production?': WannabeAddonProviderAPIUrlSchema,
  'regions?': 'string[]',
  sso_salt: 'string',
  'test?': WannabeAddonProviderAPIUrlSchema,
})

export type WannabeAddonProviderAPI = typeof WannabeAddonProviderAPISchema.infer

export const WannabeAddonProviderSchema = type({
  api: WannabeAddonProviderAPISchema,
  id: 'string',
  name: 'string',
})

export type WannabeAddonProvider = typeof WannabeAddonProviderSchema.infer

export const WannabeOauthAppSchema = type({ 'name?': 'string', 'owner?': 'string' })

export type WannabeOauthApp = typeof WannabeOauthAppSchema.infer

export const WannabeApplicationSchema = type({
  'archived?': 'boolean',
  'cancelOnPush?': 'boolean',
  deploy: 'string',
  'description?': 'string',
  enabled: 'boolean',
  'favourite?': 'boolean',
  'homogeneous?': 'boolean',
  'instanceType?': 'string',
  'instanceVariant?': 'string',
  'instanceVersion?': 'string',
  'maxFlavor?': 'string',
  maxInstances: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minFlavor?': 'string',
  minInstances: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string',
  'oauthApp?': WannabeOauthAppSchema,
  'oauthAppId?': 'string',
  'oauthService?': 'string',
  'separateBuild?': 'boolean',
  'shutdownable?': 'boolean',
  'stickySessions?': 'boolean',
  'tags?': 'string[]',
  zone: 'string',
})

export type WannabeApplication = typeof WannabeApplicationSchema.infer

export const WannabeConsumerSchema = type({
  baseUrl: URLSchema,
  'description?': 'string',
  name: 'string',
  'picture?': type('string').describe(''),
  rights: type({ activated: 'boolean', right: 'string' }),
  url: URLSchema,
})

export type WannabeConsumer = typeof WannabeConsumerSchema.infer

export const WannabeEnvVarSchema = type('unknown')

export type WannabeEnvVar = typeof WannabeEnvVarSchema.infer

export const WannabeExternalPeerSchema = type('unknown')

export type WannabeExternalPeer = typeof WannabeExternalPeerSchema.infer

export const WannabeFeatureSchema = type({
  name: 'string',
  type: type('string').describe('BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE'),
})

export type WannabeFeature = typeof WannabeFeatureSchema.infer

export const Schema2Schema = type({ email: 'string', 'job?': 'string', role: 'string' })

export type Schema2 = typeof Schema2Schema.infer

export const WannabeMemberSchema = Schema2Schema

export type WannabeMember = typeof WannabeMemberSchema.infer

export const WannabeNetworkGroupSchema = type('unknown')

export type WannabeNetworkGroup = typeof WannabeNetworkGroupSchema.infer

export const WannabeOrganisationSchema = type({
  'VAT?': 'string',
  'address?': type('string').describe('The address of the organisation.'),
  'city?': type('string').describe('The city of the organisation.'),
  'company?': type('string').describe("The company's name of the organisation."),
  'country?': type('string').describe('The country of the organisation.'),
  description: type('string').describe('The description of the organisation.'),
  name: type('string').describe('The name of the organisation.'),
  'zipcode?': type('string').describe("The zipcode of the city's organisation."),
})

export type WannabeOrganisation = typeof WannabeOrganisationSchema.infer

export const WannabePlanFeatureSchema = type({ name: 'string', type: 'string', value: 'string' })

export type WannabePlanFeature = typeof WannabePlanFeatureSchema.infer

export const WannabePlanSchema = type({
  features: type(WannabePlanFeatureSchema).array(),
  name: 'string',
  price: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  slug: 'string',
})

export type WannabePlan = typeof WannabePlanSchema.infer

export const WannabeUserSchema = type({
  'address?': 'string',
  'city?': 'string',
  'country?': 'string',
  email: type('string').describe(''),
  'lang?': 'string',
  'name?': 'string',
  password: 'string',
  'phone?': 'string',
  terms: 'boolean',
  'zipcode?': 'string',
}).describe('')

export type WannabeUser = typeof WannabeUserSchema.infer

export const WireGuardConfigurationSchema = type('unknown')

export type WireGuardConfiguration = typeof WireGuardConfigurationSchema.infer

export const ZoneSchema = type({
  correspondingRegion: 'string',
  internal: 'boolean',
  name: 'string',
})

export type Zone = typeof ZoneSchema.infer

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
export const DeleteMatomoRequestBody = { content: { '*/*': { schema: type('string') } } }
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
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const putApplicationAppIdEnvironmentHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postAuthorizeHandler = defineHandler({})

export const getEventsEventSocketHandler = defineHandler({})

export const getGithubHandler = defineHandler({
  response: { '~standard': TransactionIdSchema['~standard'] },
})

export const getGithubApplicationsHandler = defineHandler({
  response: { '~standard': type(ApplicationSchema).array()['~standard'] },
})

export const getGithubCallbackHandler = defineHandler({
  query: {
    '~standard': type({
      'code?': 'string',
      'state?': 'string',
      'error?': 'string',
      'error_description?': 'string',
      'error_uri?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'cookie?': 'string' })['~standard'] },
})

export const getGithubEmailsHandler = defineHandler({})

export const getGithubKeysHandler = defineHandler({
  response: { '~standard': type(KeySchema).array()['~standard'] },
})

export const getGithubLinkHandler = defineHandler({
  query: {
    '~standard': type({ 'transactionId?': 'string', 'redirectUrl?': 'string' })['~standard'],
  },
})

export const deleteGithubLinkHandler = defineHandler({})

export const getGithubLoginHandler = defineHandler({
  query: {
    '~standard': type({ 'redirectUrl?': 'string', 'fromAuthorize?': 'string' })['~standard'],
  },
})

export const postGithubRedeployHandler = defineHandler({
  header: {
    '~standard': type({
      'user-agent?': 'string',
      'x-github-event?': 'string',
      'x-hub-signature?': 'string',
    })['~standard'],
  },
})

export const getGithubSignupHandler = defineHandler({
  query: {
    '~standard': type({ 'redirectUrl?': 'string', 'fromAuthorize?': 'string' })['~standard'],
  },
})

export const postGithubSignupHandler = defineHandler({
  query: {
    '~standard': type({
      'transactionId?': 'string',
      'name?': 'string',
      'otherId?': 'string',
      'otherEmail?': 'string',
      'password?': 'string',
      'autoLink?': 'string',
      'terms?': 'string',
    })['~standard'],
  },
})

export const getGithubUsernameHandler = defineHandler({})

export const getLogsSocketAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const getLogsDrainsHandler = defineHandler({})

export const putLogsDrainsDrainIdHandler = defineHandler({
  param: { '~standard': type({ drainId: 'string' })['~standard'] },
})

export const getLogsLogsChunkedAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getLogsLogsSocketAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'filter?': 'string',
      'deployment_id?': 'string',
    })['~standard'],
  },
})

export const getLogsAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'order?': "'asc' | 'desc'",
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'filter?': 'string',
      'deployment_id?': 'string',
    })['~standard'],
  },
})

export const getLogsAppIdDrainsHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const postLogsAppIdDrainsHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const getLogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const deleteLogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const getLogsAppIdSseHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const getNewsfeedsBlogHandler = defineHandler({})

export const getNewsfeedsEngineeringHandler = defineHandler({})

export const getNotificationsEmailhooksOwnerIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
})

export const postNotificationsEmailhooksOwnerIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
})

export const putNotificationsEmailhooksOwnerIdIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
})

export const deleteNotificationsEmailhooksOwnerIdIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
})

export const getNotificationsInfoEventsHandler = defineHandler({})

export const getNotificationsInfoWebhookformatsHandler = defineHandler({})

export const getNotificationsWebhooksOwnerIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
})

export const postNotificationsWebhooksOwnerIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
})

export const putNotificationsWebhooksOwnerIdIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
})

export const deleteNotificationsWebhooksOwnerIdIdHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
})

export const postOauthAccessTokenHandler = defineHandler({
  query: {
    '~standard': type({
      'oauth_consumer_key?': 'string',
      'oauth_token?': 'string',
      'oauth_signature_method?': 'string',
      'oauth_signature?': 'string',
      'oauth_timestamp?': 'string',
      'oauth_nonce?': 'string',
      'oauth_version?': 'string',
      'oauth_verifier?': 'string',
      'oauth_callback?': 'string',
      'oauth_token_secret?': 'string',
      'oauth_callback_confirmed?': 'string',
    })['~standard'],
  },
})

export const postOauthAccessTokenQueryHandler = defineHandler({
  query: {
    '~standard': type({
      'oauth_consumer_key?': 'string',
      'oauth_token?': 'string',
      'oauth_signature_method?': 'string',
      'oauth_signature?': 'string',
      'oauth_timestamp?': 'string',
      'oauth_nonce?': 'string',
      'oauth_version?': 'string',
      'oauth_verifier?': 'string',
      'oauth_callback?': 'string',
      'oauth_token_secret?': 'string',
      'oauth_callback_confirmed?': 'string',
    })['~standard'],
  },
})

export const getOauthAuthorizeHandler = defineHandler({
  query: { '~standard': type({ 'oauth_token?': 'string' })['~standard'] },
  header: { '~standard': type({ 'cookie?': 'string' })['~standard'] },
})

export const postOauthAuthorizeHandler = defineHandler({
  query: {
    '~standard': type({
      'almighty?': 'string',
      'access_organisations?': 'string',
      'manage_organisations?': 'string',
      'manage_organisations_services?': 'string',
      'manage_organisations_applications?': 'string',
      'manage_organisations_members?': 'string',
      'access_organisations_bills?': 'string',
      'access_organisations_credit_count?': 'string',
      'access_organisations_consumption_statistics?': 'string',
      'access_personal_information?': 'string',
      'manage_personal_information?': 'string',
      'manage_ssh_keys?': 'string',
      'manage_services?': 'string',
      'manage_applications?': 'string',
      'access_bills?': 'string',
      'access_credit_count?': 'string',
      'access_consumption_statistics?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'cookie?': 'string' })['~standard'] },
})

export const postOauthRequestTokenHandler = defineHandler({
  query: {
    '~standard': type({
      'oauth_consumer_key?': 'string',
      'oauth_token?': 'string',
      'oauth_signature_method?': 'string',
      'oauth_signature?': 'string',
      'oauth_timestamp?': 'string',
      'oauth_nonce?': 'string',
      'oauth_version?': 'string',
      'oauth_verifier?': 'string',
      'oauth_callback?': 'string',
      'oauth_token_secret?': 'string',
      'oauth_callback_confirmed?': 'string',
    })['~standard'],
  },
})

export const postOauthRequestTokenQueryHandler = defineHandler({
  query: {
    '~standard': type({
      'oauth_consumer_key?': 'string',
      'oauth_token?': 'string',
      'oauth_signature_method?': 'string',
      'oauth_signature?': 'string',
      'oauth_timestamp?': 'string',
      'oauth_nonce?': 'string',
      'oauth_version?': 'string',
      'oauth_verifier?': 'string',
      'oauth_callback?': 'string',
      'oauth_token_secret?': 'string',
      'oauth_callback_confirmed?': 'string',
    })['~standard'],
  },
})

export const getOauthRightsHandler = defineHandler({
  response: { '~standard': RightsSchema['~standard'] },
})

export const getOpenapiTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
})

export const getOrganisationsHandler = defineHandler({
  query: { '~standard': type({ 'user?': 'string' })['~standard'] },
  response: { '~standard': type(OrganisationSchema).array()['~standard'] },
})

export const postOrganisationsHandler = defineHandler({
  json: { '~standard': WannabeOrganisationSchema['~standard'] },
})

export const getOrganisationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': OrganisationSchema['~standard'] },
})

export const putOrganisationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': WannabeOrganisationSchema['~standard'] },
})

export const deleteOrganisationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getOrganisationsIdAddonprovidersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type(ProviderSchema).array()['~standard'] },
})

export const postOrganisationsIdAddonprovidersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': WannabeAddonProviderSchema['~standard'] },
})

export const getOrganisationsIdAddonprovidersProviderIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', providerId: 'string' })['~standard'] },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const putOrganisationsIdAddonprovidersProviderIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', providerId: 'string' })['~standard'] },
  json: { '~standard': WannabeAddonProviderSchema['~standard'] },
})

export const deleteOrganisationsIdAddonprovidersProviderIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', providerId: 'string' })['~standard'] },
})

export const getOrganisationsIdAddonprovidersProviderIdFeaturesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', providerId: 'string' })['~standard'] },
  response: { '~standard': type(FeatureSchema).array()['~standard'] },
})

export const postOrganisationsIdAddonprovidersProviderIdFeaturesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', providerId: 'string' })['~standard'] },
  json: { '~standard': WannabeFeatureSchema['~standard'] },
})

export const deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', featureId: 'string', providerId: 'string' })['~standard'],
  },
})

export const getOrganisationsIdAddonprovidersProviderIdPlansHandler = defineHandler({
  param: { '~standard': type({ id: 'string', providerId: 'string' })['~standard'] },
  response: { '~standard': type(PlanSchema).array()['~standard'] },
})

export const postOrganisationsIdAddonprovidersProviderIdPlansHandler = defineHandler({
  param: { '~standard': type({ id: 'string', providerId: 'string' })['~standard'] },
  json: { '~standard': WannabePlanSchema['~standard'] },
})

export const getOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', providerId: 'string', planId: 'string' })['~standard'],
  },
  response: { '~standard': PlanSchema['~standard'] },
})

export const putOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', providerId: 'string', planId: 'string' })['~standard'],
  },
  json: { '~standard': WannabePlanSchema['~standard'] },
})

export const deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', providerId: 'string', planId: 'string' })['~standard'],
  },
})

export const putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        id: 'string',
        featureName: 'string',
        providerId: 'string',
        planId: 'string',
      })['~standard'],
    },
    json: { '~standard': WannabePlanFeatureSchema['~standard'] },
  })

export const deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        id: 'string',
        featureName: 'string',
        providerId: 'string',
        planId: 'string',
      })['~standard'],
    },
  })

export const getOrganisationsIdAddonprovidersProviderIdSsoHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string', id: 'string' })['~standard'] },
  response: { '~standard': AddonProviderSsoSchema['~standard'] },
})

export const getOrganisationsIdAddonprovidersProviderIdTagsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', providerId: 'string' })['~standard'] },
})

export const postOrganisationsIdAddonprovidersProviderIdTestersHandler = defineHandler({
  param: { '~standard': type({ id: 'string', providerId: 'string' })['~standard'] },
})

export const getOrganisationsIdAddonsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type(AddonSchema).array()['~standard'] },
})

export const postOrganisationsIdAddonsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': WannabeAddonSchema['~standard'] },
})

export const postOrganisationsIdAddonsPreordersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': WannabeAddonSchema['~standard'] },
})

export const getOrganisationsIdAddonsAddonIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', addonId: 'string' })['~standard'] },
  response: { '~standard': AddonSchema['~standard'] },
})

export const putOrganisationsIdAddonsAddonIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', addonId: 'string' })['~standard'] },
  json: { '~standard': WannabeAddonSchema['~standard'] },
})

export const deleteOrganisationsIdAddonsAddonIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', addonId: 'string' })['~standard'] },
})

export const getOrganisationsIdAddonsAddonIdApplicationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', addonId: 'string' })['~standard'] },
  response: { '~standard': type(ApplicationSchema).array()['~standard'] },
})

export const getOrganisationsIdAddonsAddonIdEnvHandler = defineHandler({
  param: { '~standard': type({ id: 'string', addonId: 'string' })['~standard'] },
  response: { '~standard': type(ListEnvSchema).array()['~standard'] },
})

export const getOrganisationsIdAddonsAddonIdInstancesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', addonId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'deploymentId?': 'string', 'withDeleted?': 'string' })['~standard'],
  },
  response: {
    '~standard': type(SupernovaInstanceViewSchema).array().describe('List of instances.')[
      '~standard'
    ],
  },
})

export const getOrganisationsIdAddonsAddonIdInstancesInstanceIdHandler = defineHandler({
  param: {
    '~standard': type({ instanceId: 'string', id: 'string', addonId: 'string' })['~standard'],
  },
  response: { '~standard': SupernovaInstanceViewSchema['~standard'] },
})

export const getOrganisationsIdAddonsAddonIdMigrationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', addonId: 'string' })['~standard'] },
  response: { '~standard': type(AddonMigrationSchema).array()['~standard'] },
})

export const postOrganisationsIdAddonsAddonIdMigrationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', addonId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'planId?': type('string').describe(
        'Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"',
      ),
      'region?': type('string').describe('New region. E.g. "EU", "US", "Par2"'),
    })['~standard'],
  },
  response: {
    '~standard': type({}).describe('The output of the POST to the add-on API.')['~standard'],
  },
})

export const getOrganisationsIdAddonsAddonIdMigrationsMigrationIdHandler = defineHandler({
  param: {
    '~standard': type({ migrationId: 'string', id: 'string', addonId: 'string' })['~standard'],
  },
  response: { '~standard': AddonMigrationSchema['~standard'] },
})

export const getOrganisationsIdAddonsAddonIdSsoHandler = defineHandler({
  param: { '~standard': type({ id: 'string', addonId: 'string' })['~standard'] },
  response: { '~standard': SsoSchema['~standard'] },
})

export const getOrganisationsIdAddonsAddonIdTagsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', addonId: 'string' })['~standard'] },
})

export const putOrganisationsIdAddonsAddonIdTagsTagHandler = defineHandler({
  param: { '~standard': type({ id: 'string', tag: 'string', addonId: 'string' })['~standard'] },
  json: { '~standard': BodySchema['~standard'] },
})

export const deleteOrganisationsIdAddonsAddonIdTagsTagHandler = defineHandler({
  param: { '~standard': type({ id: 'string', tag: 'string', addonId: 'string' })['~standard'] },
})

export const getOrganisationsIdApplicationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type(ApplicationSchema).array()['~standard'] },
})

export const postOrganisationsIdApplicationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': WannabeApplicationSchema['~standard'] },
})

export const getOrganisationsIdApplicationsAppIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
  response: { '~standard': ApplicationSchema['~standard'] },
})

export const putOrganisationsIdApplicationsAppIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
  json: { '~standard': WannabeApplicationSchema['~standard'] },
})

export const deleteOrganisationsIdApplicationsAppIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
})

export const getOrganisationsIdApplicationsAppIdAddonsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
  response: { '~standard': type(AddonSchema).array()['~standard'] },
})

export const postOrganisationsIdApplicationsAppIdAddonsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
  json: { '~standard': BodySchema['~standard'] },
})

export const getOrganisationsIdApplicationsAppIdAddonsEnvHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
  response: { '~standard': type(EnvSchema).array()['~standard'] },
})

export const deleteOrganisationsIdApplicationsAppIdAddonsAddonIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string', addonId: 'string' })['~standard'] },
})

export const putOrganisationsIdApplicationsAppIdBranchHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', id: 'string' })['~standard'] },
})

export const getOrganisationsIdApplicationsAppIdBranchesHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', id: 'string' })['~standard'] },
})

export const putOrganisationsIdApplicationsAppIdBuildflavorHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', id: 'string' })['~standard'] },
})

export const getOrganisationsIdApplicationsAppIdDependenciesHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(ApplicationSchema).array()['~standard'] },
})

export const getOrganisationsIdApplicationsAppIdDependenciesEnvHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', id: 'string' })['~standard'] },
})

export const putOrganisationsIdApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: {
    '~standard': type({ dependencyId: 'string', appId: 'string', id: 'string' })['~standard'],
  },
  json: { '~standard': BodySchema['~standard'] },
})

export const deleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: {
    '~standard': type({ dependencyId: 'string', appId: 'string', id: 'string' })['~standard'],
  },
})

export const getOrganisationsIdApplicationsAppIdDependentsHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', id: 'string' })['~standard'] },
  response: { '~standard': type(ApplicationSchema).array()['~standard'] },
})

export const getOrganisationsIdApplicationsAppIdDeploymentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'limit?': 'string', 'offset?': 'string', 'action?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(DeploymentSchema).array()['~standard'] },
})

export const getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdHandler = defineHandler({
  param: {
    '~standard': type({ appId: 'string', deploymentId: 'string', id: 'string' })['~standard'],
  },
})

export const deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesHandler =
  defineHandler({
    param: {
      '~standard': type({ id: 'string', appId: 'string', deploymentId: 'string' })['~standard'],
    },
  })

export const getOrganisationsIdApplicationsAppIdEnvHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
  response: { '~standard': type(ListEnvSchema).array()['~standard'] },
})

export const putOrganisationsIdApplicationsAppIdEnvHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
  json: { '~standard': WannabeEnvSchema['~standard'] },
})

export const putOrganisationsIdApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string', envName: 'string' })['~standard'] },
  json: { '~standard': WannabeEnvSchema['~standard'] },
})

export const deleteOrganisationsIdApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string', envName: 'string' })['~standard'] },
})

export const getOrganisationsIdApplicationsAppIdExposedEnvHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', id: 'string' })['~standard'] },
})

export const putOrganisationsIdApplicationsAppIdExposedEnvHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', id: 'string' })['~standard'] },
})

export const getOrganisationsIdApplicationsAppIdInstancesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
  response: { '~standard': type(AppInstanceSchema).array()['~standard'] },
})

export const postOrganisationsIdApplicationsAppIdInstancesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
  query: { '~standard': type({ 'commit?': 'string' })['~standard'] },
})

export const deleteOrganisationsIdApplicationsAppIdInstancesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
})

export const getOrganisationsIdApplicationsAppIdInstancesInstanceIdHandler = defineHandler({
  param: {
    '~standard': type({ instanceId: 'string', appId: 'string', id: 'string' })['~standard'],
  },
})

export const getOrganisationsIdApplicationsAppIdTagsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
})

export const putOrganisationsIdApplicationsAppIdTagsTagHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string', tag: 'string' })['~standard'] },
  json: { '~standard': BodySchema['~standard'] },
})

export const deleteOrganisationsIdApplicationsAppIdTagsTagHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string', tag: 'string' })['~standard'] },
})

export const getOrganisationsIdApplicationsAppIdVhostsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
  response: { '~standard': type(VhostSchema).array()['~standard'] },
})

export const getOrganisationsIdApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
  response: { '~standard': VhostSchema['~standard'] },
})

export const putOrganisationsIdApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
  json: { '~standard': VhostSchema['~standard'] },
})

export const deleteOrganisationsIdApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string' })['~standard'] },
})

export const putOrganisationsIdApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string', domain: 'string' })['~standard'] },
  json: { '~standard': VhostSchema['~standard'] },
})

export const deleteOrganisationsIdApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: { '~standard': type({ id: 'string', appId: 'string', domain: 'string' })['~standard'] },
})

export const putOrganisationsIdAvatarHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getOrganisationsIdConsumersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type(ConsumerSchema).array()['~standard'] },
})

export const postOrganisationsIdConsumersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': WannabeConsumerSchema['~standard'] },
})

export const getOrganisationsIdConsumersKeyHandler = defineHandler({
  param: { '~standard': type({ id: 'string', key: 'string' })['~standard'] },
  response: { '~standard': ConsumerSchema['~standard'] },
})

export const putOrganisationsIdConsumersKeyHandler = defineHandler({
  param: { '~standard': type({ id: 'string', key: 'string' })['~standard'] },
  json: { '~standard': WannabeConsumerSchema['~standard'] },
})

export const deleteOrganisationsIdConsumersKeyHandler = defineHandler({
  param: { '~standard': type({ id: 'string', key: 'string' })['~standard'] },
})

export const getOrganisationsIdConsumersKeySecretHandler = defineHandler({
  param: { '~standard': type({ id: 'string', key: 'string' })['~standard'] },
  response: { '~standard': SecretSchema['~standard'] },
})

export const getOrganisationsIdConsumptionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'appId?': 'string', 'from?': 'string', 'to?': 'string' })['~standard'],
  },
  response: { '~standard': ConsoSchema['~standard'] },
})

export const getOrganisationsIdCreditsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': CreditsSchema['~standard'] },
})

export const getOrganisationsIdDeploymentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DeploymentSummarySchema['~standard'] },
})

export const getOrganisationsIdInstancesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getOrganisationsIdMembersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type(Schema1Schema).array()['~standard'] },
})

export const postOrganisationsIdMembersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'invitationKey?': 'string' })['~standard'] },
  json: { '~standard': Schema2Schema['~standard'] },
})

export const putOrganisationsIdMembersUserIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', userId: 'string' })['~standard'] },
  json: { '~standard': Schema2Schema['~standard'] },
})

export const deleteOrganisationsIdMembersUserIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', userId: 'string' })['~standard'] },
})

export const getOrganisationsIdPaymentInfoHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getOrganisationsIdPaymentsBillingsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postOrganisationsIdPaymentsBillingsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getOrganisationsIdPaymentsBillingsUnpaidHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getOrganisationsIdPaymentsBillingsBidHandler = defineHandler({
  param: { '~standard': type({ id: 'string', bid: 'string' })['~standard'] },
})

export const putOrganisationsIdPaymentsBillingsBidHandler = defineHandler({
  param: { '~standard': type({ id: 'string', bid: 'string' })['~standard'] },
})

export const deleteOrganisationsIdPaymentsBillingsBidHandler = defineHandler({
  param: { '~standard': type({ id: 'string', bid: 'string' })['~standard'] },
})

export const getOrganisationsIdPaymentsBillingsBidPdfHandler = defineHandler({
  param: { '~standard': type({ id: 'string', bid: 'string' })['~standard'] },
  query: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const getOrganisationsIdPaymentsFullpricePriceHandler = defineHandler({
  param: { '~standard': type({ id: 'string', price: 'string' })['~standard'] },
})

export const getOrganisationsIdPaymentsMethodsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postOrganisationsIdPaymentsMethodsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BodySchema['~standard'] },
})

export const getOrganisationsIdPaymentsMethodsDefaultHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const putOrganisationsIdPaymentsMethodsDefaultHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PaymentDataSchema['~standard'] },
})

export const deleteOrganisationsIdPaymentsMethodsMIdHandler = defineHandler({
  param: { '~standard': type({ mId: 'string', id: 'string' })['~standard'] },
})

export const getOrganisationsIdPaymentsMonthlyinvoiceHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const putOrganisationsIdPaymentsMonthlyinvoiceMaxcreditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getOrganisationsIdPaymentsRecurringHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const deleteOrganisationsIdPaymentsRecurringHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getPasswordForgottenHandler = defineHandler({})

export const postPasswordForgottenHandler = defineHandler({
  query: { '~standard': type({ 'login?': 'string', 'drop_tokens?': 'string' })['~standard'] },
  header: { '~standard': type({ 'testerpass?': 'string' })['~standard'] },
})

export const getPasswordForgottenKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
})

export const postPasswordForgottenKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: { '~standard': type({ 'pass?': 'string', 'pass2?': 'string' })['~standard'] },
})

export const getPaymentsAssetsPayButtonTokenButtonPngHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
})

export const getPaymentsCouponsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const getPaymentsProvidersHandler = defineHandler({
  response: { '~standard': type(PaymentProviderSchema).array()['~standard'] },
})

export const getPaymentsTokensStripeHandler = defineHandler({})

export const postPaymentsBidEndStripeHandler = defineHandler({
  param: { '~standard': type({ bid: 'string' })['~standard'] },
})

export const getProductsAddonprovidersHandler = defineHandler({
  response: { '~standard': type(ProviderSchema).array()['~standard'] },
})

export const getProductsAddonprovidersProviderIdHandler = defineHandler({
  param: { '~standard': type({ provider_id: 'string' })['~standard'] },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const getProductsAddonprovidersProviderIdVersionsHandler = defineHandler({
  param: { '~standard': type({ provider_id: 'string' })['~standard'] },
})

export const getProductsCountriesHandler = defineHandler({
  response: { '~standard': CountrySchema['~standard'] },
})

export const getProductsCountrycodesHandler = defineHandler({
  response: { '~standard': CountrySchema['~standard'] },
})

export const getProductsInstancesHandler = defineHandler({
  query: { '~standard': type({ 'for?': 'string' })['~standard'] },
  response: { '~standard': type(InstanceSchema).array()['~standard'] },
})

export const getProductsInstancesTypeVersionHandler = defineHandler({
  param: { '~standard': type({ type: 'string', version: 'string' })['~standard'] },
  query: { '~standard': type({ 'for?': 'string', 'app?': 'string' })['~standard'] },
  response: { '~standard': InstanceSchema['~standard'] },
})

export const getProductsMfaKindsHandler = defineHandler({})

export const getProductsPackagesHandler = defineHandler({
  query: {
    '~standard': type({ 'coupon?': 'string', 'orgaId?': 'string', 'currency?': 'string' })[
      '~standard'
    ],
  },
})

export const getProductsPricesHandler = defineHandler({})

export const getProductsZonesHandler = defineHandler({
  response: { '~standard': type(ZoneSchema).array()['~standard'] },
})

export const getSelfHandler = defineHandler({ response: { '~standard': UserSchema['~standard'] } })

export const putSelfHandler = defineHandler({
  json: { '~standard': WannabeUserSchema['~standard'] },
})

export const deleteSelfHandler = defineHandler({})

export const getSelfAddonsHandler = defineHandler({
  response: { '~standard': type(AddonSchema).array()['~standard'] },
})

export const postSelfAddonsHandler = defineHandler({
  json: { '~standard': WannabeAddonSchema['~standard'] },
})

export const postSelfAddonsPreordersHandler = defineHandler({
  json: { '~standard': WannabeAddonSchema['~standard'] },
})

export const getSelfAddonsAddonIdHandler = defineHandler({
  param: { '~standard': type({ addonId: 'string' })['~standard'] },
  response: { '~standard': AddonSchema['~standard'] },
})

export const putSelfAddonsAddonIdHandler = defineHandler({
  param: { '~standard': type({ addonId: 'string' })['~standard'] },
  json: { '~standard': WannabeAddonSchema['~standard'] },
})

export const deleteSelfAddonsAddonIdHandler = defineHandler({
  param: { '~standard': type({ addonId: 'string' })['~standard'] },
})

export const getSelfAddonsAddonIdApplicationsHandler = defineHandler({
  param: { '~standard': type({ addonId: 'string' })['~standard'] },
  response: { '~standard': type(ApplicationSchema).array()['~standard'] },
})

export const getSelfAddonsAddonIdEnvHandler = defineHandler({
  param: { '~standard': type({ addonId: 'string' })['~standard'] },
  response: { '~standard': type(ListEnvSchema).array()['~standard'] },
})

export const putSelfAddonsAddonIdPlanHandler = defineHandler({
  param: { '~standard': type({ addonId: 'string' })['~standard'] },
  json: { '~standard': WannabePlanSchema['~standard'] },
})

export const getSelfAddonsAddonIdSsoHandler = defineHandler({
  param: { '~standard': type({ addonId: 'string' })['~standard'] },
  response: { '~standard': SsoSchema['~standard'] },
})

export const getSelfAddonsAddonIdTagsHandler = defineHandler({
  param: { '~standard': type({ addonId: 'string' })['~standard'] },
})

export const putSelfAddonsAddonIdTagsTagHandler = defineHandler({
  param: { '~standard': type({ tag: 'string', addonId: 'string' })['~standard'] },
  json: { '~standard': BodySchema['~standard'] },
})

export const deleteSelfAddonsAddonIdTagsTagHandler = defineHandler({
  param: { '~standard': type({ tag: 'string', addonId: 'string' })['~standard'] },
})

export const getSelfApplicationsHandler = defineHandler({
  response: { '~standard': type(ApplicationSchema).array()['~standard'] },
})

export const postSelfApplicationsHandler = defineHandler({
  json: { '~standard': WannabeApplicationSchema['~standard'] },
})

export const getSelfApplicationsAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  response: { '~standard': ApplicationSchema['~standard'] },
})

export const putSelfApplicationsAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  json: { '~standard': WannabeApplicationSchema['~standard'] },
})

export const deleteSelfApplicationsAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const getSelfApplicationsAppIdAddonsHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  response: { '~standard': type(AddonSchema).array()['~standard'] },
})

export const postSelfApplicationsAppIdAddonsHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  json: { '~standard': BodySchema['~standard'] },
})

export const getSelfApplicationsAppIdAddonsEnvHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  response: { '~standard': type(EnvSchema).array()['~standard'] },
})

export const deleteSelfApplicationsAppIdAddonsAddonIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', addonId: 'string' })['~standard'] },
})

export const putSelfApplicationsAppIdBranchHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const getSelfApplicationsAppIdBranchesHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const putSelfApplicationsAppIdBuildflavorHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const getSelfApplicationsAppIdDependenciesHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  response: { '~standard': type(ApplicationSchema).array()['~standard'] },
})

export const getSelfApplicationsAppIdDependenciesEnvHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const putSelfApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: { '~standard': type({ dependencyId: 'string', appId: 'string' })['~standard'] },
  json: { '~standard': WannabeApplicationSchema['~standard'] },
})

export const deleteSelfApplicationsAppIdDependenciesDependencyIdHandler = defineHandler({
  param: { '~standard': type({ dependencyId: 'string', appId: 'string' })['~standard'] },
})

export const getSelfApplicationsAppIdDependentsHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  response: { '~standard': type(ApplicationSchema).array()['~standard'] },
})

export const getSelfApplicationsAppIdDeploymentsHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'limit?': 'string', 'offset?': 'string', 'action?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(DeploymentSchema).array()['~standard'] },
})

export const getSelfApplicationsAppIdDeploymentsDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', deploymentId: 'string' })['~standard'] },
})

export const deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', deploymentId: 'string' })['~standard'] },
})

export const getSelfApplicationsAppIdEnvHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  response: { '~standard': type(ListEnvSchema).array()['~standard'] },
})

export const putSelfApplicationsAppIdEnvHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  json: { '~standard': WannabeEnvSchema['~standard'] },
})

export const putSelfApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', envName: 'string' })['~standard'] },
  json: { '~standard': WannabeEnvSchema['~standard'] },
})

export const deleteSelfApplicationsAppIdEnvEnvNameHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', envName: 'string' })['~standard'] },
})

export const getSelfApplicationsAppIdExposedEnvHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const putSelfApplicationsAppIdExposedEnvHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const getSelfApplicationsAppIdInstancesHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  response: { '~standard': type(InstanceSchema).array()['~standard'] },
})

export const postSelfApplicationsAppIdInstancesHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: { '~standard': type({ 'commit?': 'string' })['~standard'] },
})

export const deleteSelfApplicationsAppIdInstancesHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const getSelfApplicationsAppIdInstancesInstanceIdHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string', appId: 'string' })['~standard'] },
})

export const getSelfApplicationsAppIdTagsHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const putSelfApplicationsAppIdTagsTagHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', tag: 'string' })['~standard'] },
  json: { '~standard': BodySchema['~standard'] },
})

export const deleteSelfApplicationsAppIdTagsTagHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', tag: 'string' })['~standard'] },
})

export const getSelfApplicationsAppIdVhostsHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  response: { '~standard': type(VhostSchema).array()['~standard'] },
})

export const getSelfApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  response: { '~standard': VhostSchema['~standard'] },
})

export const putSelfApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  json: { '~standard': VhostSchema['~standard'] },
})

export const deleteSelfApplicationsAppIdVhostsFavouriteHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const putSelfApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', domain: 'string' })['~standard'] },
  json: { '~standard': VhostSchema['~standard'] },
})

export const deleteSelfApplicationsAppIdVhostsDomainHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', domain: 'string' })['~standard'] },
})

export const putSelfAvatarHandler = defineHandler({
  json: { '~standard': AvatarSchema['~standard'] },
})

export const putSelfChangePasswordHandler = defineHandler({
  response: { '~standard': ChangePasswordSchema['~standard'] },
})

export const getSelfCliTokensHandler = defineHandler({
  query: { '~standard': type({ 'cli_token?': 'string' })['~standard'] },
})

export const getSelfConfirmationEmailHandler = defineHandler({})

export const getSelfConsumersHandler = defineHandler({
  response: { '~standard': type(ConsumerSchema).array()['~standard'] },
})

export const postSelfConsumersHandler = defineHandler({
  json: { '~standard': WannabeConsumerSchema['~standard'] },
})

export const getSelfConsumersKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': ConsumerSchema['~standard'] },
})

export const putSelfConsumersKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  json: { '~standard': WannabeConsumerSchema['~standard'] },
})

export const deleteSelfConsumersKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
})

export const getSelfConsumersKeySecretHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': SecretSchema['~standard'] },
})

export const getSelfConsumptionsHandler = defineHandler({
  query: {
    '~standard': type({ 'appId?': 'string', 'from?': 'string', 'to?': 'string' })['~standard'],
  },
  response: { '~standard': ConsoSchema['~standard'] },
})

export const getSelfCreditsHandler = defineHandler({
  response: { '~standard': CreditsSchema['~standard'] },
})

export const getSelfEmailsHandler = defineHandler({})

export const putSelfEmailsEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
  json: { '~standard': BodySchema['~standard'] },
})

export const deleteSelfEmailsEmailHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
})

export const getSelfIdHandler = defineHandler({})

export const getSelfInstancesHandler = defineHandler({
  response: { '~standard': type(InstanceSchema).array()['~standard'] },
})

export const getSelfKeysHandler = defineHandler({
  response: { '~standard': type(KeySchema).array()['~standard'] },
})

export const putSelfKeysKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  json: { '~standard': BodySchema['~standard'] },
})

export const deleteSelfKeysKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
})

export const putSelfMfaKindHandler = defineHandler({
  param: { '~standard': type({ kind: 'string' })['~standard'] },
})

export const postSelfMfaKindHandler = defineHandler({
  param: { '~standard': type({ kind: 'string' })['~standard'] },
})

export const deleteSelfMfaKindHandler = defineHandler({
  param: { '~standard': type({ kind: 'string' })['~standard'] },
})

export const getSelfMfaKindBackupcodesHandler = defineHandler({
  param: { '~standard': type({ kind: 'string' })['~standard'] },
})

export const postSelfMfaKindConfirmationHandler = defineHandler({
  param: { '~standard': type({ kind: 'string' })['~standard'] },
})

export const getSelfPaymentInfoHandler = defineHandler({})

export const getSelfPaymentsBillingsHandler = defineHandler({})

export const postSelfPaymentsBillingsHandler = defineHandler({})

export const getSelfPaymentsBillingsBidHandler = defineHandler({
  param: { '~standard': type({ bid: 'string' })['~standard'] },
})

export const putSelfPaymentsBillingsBidHandler = defineHandler({
  param: { '~standard': type({ bid: 'string' })['~standard'] },
})

export const deleteSelfPaymentsBillingsBidHandler = defineHandler({
  param: { '~standard': type({ bid: 'string' })['~standard'] },
})

export const getSelfPaymentsBillingsBidPdfHandler = defineHandler({
  param: { '~standard': type({ bid: 'string' })['~standard'] },
  query: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const getSelfPaymentsFullpricePriceHandler = defineHandler({
  param: { '~standard': type({ price: 'string' })['~standard'] },
})

export const getSelfPaymentsMethodsHandler = defineHandler({})

export const postSelfPaymentsMethodsHandler = defineHandler({})

export const getSelfPaymentsMethodsDefaultHandler = defineHandler({})

export const putSelfPaymentsMethodsDefaultHandler = defineHandler({})

export const deleteSelfPaymentsMethodsMIdHandler = defineHandler({
  param: { '~standard': type({ mId: 'string' })['~standard'] },
})

export const getSelfPaymentsMonthlyinvoiceHandler = defineHandler({})

export const putSelfPaymentsMonthlyinvoiceMaxcreditHandler = defineHandler({})

export const getSelfPaymentsRecurringHandler = defineHandler({})

export const deleteSelfPaymentsRecurringHandler = defineHandler({})

export const getSelfPaymentsTokensStripeHandler = defineHandler({})

export const getSelfTokensHandler = defineHandler({
  response: { '~standard': type(TokenSchema).array()['~standard'] },
})

export const deleteSelfTokensHandler = defineHandler({})

export const deleteSelfTokensTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
})

export const getSelfValidateEmailHandler = defineHandler({
  query: { '~standard': type({ 'validationKey?': 'string' })['~standard'] },
})

export const getSummaryHandler = defineHandler({
  response: { '~standard': SummarySchema['~standard'] },
})

export const postUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'invitationKey?': 'string',
      'addonBetaInvitationKey?': 'string',
      'email?': 'string',
      'pass?': 'string',
      'url_next?': 'string',
      'terms?': 'string',
    })['~standard'],
  },
  json: { '~standard': WannabeUserSchema['~standard'] },
})

export const getUsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersIdApplicationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type(ApplicationSchema).array()['~standard'] },
})

export const getUsersUserIdGitInfoHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const postV2ProvidersAddonMatomoResourcesHandler = defineHandler({})

export const deleteV2ProvidersAddonMatomoResourcesMatomoIdHandler = defineHandler({
  param: { '~standard': type({ matomoId: 'string' })['~standard'] },
})

export const getV3LogsAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const getV3LogsAppIdDrainsHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const postV3LogsAppIdDrainsHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const getV3LogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const deleteV3LogsAppIdDrainsIdOrUrlHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const getV3LogsAppIdLogsChunkedHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const getV3LogsAppIdLogsSocketHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const getV4AddonProvidersAddonMatomoAddonsMatomoIdHandler = defineHandler({
  param: { '~standard': type({ matomoId: 'string' })['~standard'] },
})

export const getV4AddonProvidersAddonMatomoTokenValidateHandler = defineHandler({
  query: { '~standard': type({ 'keycloakToken?': 'string' })['~standard'] },
})

export const getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdHandler = defineHandler({
  param: { '~standard': type({ configurationProviderId: 'string' })['~standard'] },
  response: { '~standard': AddonConfigProviderViewSchema['~standard'] },
})

export const getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvHandler =
  defineHandler({
    param: { '~standard': type({ configurationProviderId: 'string' })['~standard'] },
    response: { '~standard': type(EnvVarSchema).array()['~standard'] },
  })

export const putV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvHandler =
  defineHandler({
    param: { '~standard': type({ configurationProviderId: 'string' })['~standard'] },
    json: { '~standard': type(WannabeEnvVarSchema).array()['~standard'] },
    response: { '~standard': type(EnvVarSchema).array()['~standard'] },
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
  response: { '~standard': type(NetworkGroupSchema).array()['~standard'] },
})

export const postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsHandler = defineHandler({
  param: { '~standard': type({ ownerId: 'string' })['~standard'] },
  json: { '~standard': WannabeNetworkGroupSchema['~standard'] },
  response: { '~standard': NetworkGroupSchema['~standard'] },
})

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdHandler =
  defineHandler({
    param: { '~standard': type({ ownerId: 'string', networkGroupId: 'string' })['~standard'] },
    response: { '~standard': NetworkGroupSchema['~standard'] },
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdHandler =
  defineHandler({
    param: { '~standard': type({ ownerId: 'string', networkGroupId: 'string' })['~standard'] },
  })

export const postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersHandler =
  defineHandler({
    param: { '~standard': type({ ownerId: 'string', networkGroupId: 'string' })['~standard'] },
    json: { '~standard': WannabeExternalPeerSchema['~standard'] },
    response: { '~standard': PeerSchema['~standard'] },
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdHandler =
  defineHandler({
    param: {
      '~standard': type({ ownerId: 'string', networkGroupId: 'string', peerId: 'string' })[
        '~standard'
      ],
    },
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersHandler =
  defineHandler({
    param: { '~standard': type({ ownerId: 'string', networkGroupId: 'string' })['~standard'] },
    response: { '~standard': type(Schema1Schema).array()['~standard'] },
  })

export const postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersHandler =
  defineHandler({
    param: { '~standard': type({ ownerId: 'string', networkGroupId: 'string' })['~standard'] },
    json: { '~standard': Schema2Schema['~standard'] },
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdHandler =
  defineHandler({
    param: {
      '~standard': type({ ownerId: 'string', networkGroupId: 'string', memberId: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': Schema1Schema['~standard'] },
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdHandler =
  defineHandler({
    param: {
      '~standard': type({ ownerId: 'string', networkGroupId: 'string', memberId: 'string' })[
        '~standard'
      ],
    },
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersHandler =
  defineHandler({
    param: { '~standard': type({ ownerId: 'string', networkGroupId: 'string' })['~standard'] },
    response: { '~standard': type(PeerSchema).array()['~standard'] },
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdHandler =
  defineHandler({
    param: {
      '~standard': type({ ownerId: 'string', networkGroupId: 'string', peerId: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': PeerSchema['~standard'] },
  })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdHandler =
  defineHandler({
    param: {
      '~standard': type({ ownerId: 'string', networkGroupId: 'string', peerId: 'string' })[
        '~standard'
      ],
    },
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationHandler =
  defineHandler({
    param: {
      '~standard': type({ ownerId: 'string', networkGroupId: 'string', peerId: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': WireGuardConfigurationSchema['~standard'] },
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamHandler =
  defineHandler({
    param: {
      '~standard': type({ ownerId: 'string', networkGroupId: 'string', peerId: 'string' })[
        '~standard'
      ],
    },
  })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamHandler =
  defineHandler({
    param: { '~standard': type({ ownerId: 'string', networkGroupId: 'string' })['~standard'] },
  })

export const postVendorAddonsHandler = defineHandler({})

export const getVendorAppsAddonIdLogscollectorHandler = defineHandler({
  param: { '~standard': type({ addonId: 'string' })['~standard'] },
})

export const getVendorAppsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ApplicationSchema).array()['~standard'] },
})

export const getVendorAppsAddonIdHandler = defineHandler({
  param: { '~standard': type({ addonId: 'string' })['~standard'] },
})

export const putVendorAppsAddonIdHandler = defineHandler({
  param: { '~standard': type({ addonId: 'string' })['~standard'] },
})

export const postVendorAppsAddonIdConsumptionsHandler = defineHandler({
  param: { '~standard': type({ addonId: 'string' })['~standard'] },
  json: { '~standard': WannabeAddonBillingSchema['~standard'] },
})

export const putVendorAppsAddonIdMigrationCallbackHandler = defineHandler({
  param: { '~standard': type({ addonId: 'string' })['~standard'] },
  query: { '~standard': type({ 'plan_id?': 'string', 'region?': 'string' })['~standard'] },
})
