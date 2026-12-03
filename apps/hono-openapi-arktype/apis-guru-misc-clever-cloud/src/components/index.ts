import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const FeatureSchema = type({
  name: type('string').describe('The name of the properties'),
  type: type('string').describe('The type of the feature'),
  value: type('string').describe('The value of the feature'),
}).configure({ ref: 'Feature' })

export type Feature = typeof FeatureSchema.infer

export const PlanSchema = type({
  features: type(FeatureSchema).array().describe('The list of the feature in the addon'),
  id: type('string').describe('`plan_${uuid}`'),
  name: type('string').describe('Name of the pan'),
  price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  slug: 'string',
}).configure({ ref: 'Plan' })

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
})
  .describe('A provider')
  .configure({ ref: 'Provider' })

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
})
  .describe('An addon')
  .configure({ ref: 'Addon' })

export type Addon = typeof AddonSchema.infer

export const AddonConfigProviderViewSchema = type('unknown').configure({
  ref: 'AddonConfigProviderView',
})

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
}).configure({ ref: 'AddonMigration' })

export type AddonMigration = typeof AddonMigrationSchema.infer

export const AddonProviderSsoSchema = type({ macaroon: 'string', url: 'string' }).configure({
  ref: 'AddonProviderSso',
})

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
}).configure({ ref: 'Flavor' })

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
}).configure({ ref: 'AppInstance' })

export type AppInstance = typeof AppInstanceSchema.infer

export const DeploymentSchema = type({
  'httpUrl?': 'string',
  repoState: 'string',
  shutdownable: 'boolean',
  type: 'string',
  url: 'string',
}).configure({ ref: 'Deployment' })

export type Deployment = typeof DeploymentSchema.infer

export const MapSchema = type({}).configure({ ref: 'Map' })

export type Map = typeof MapSchema.infer

export const VariantSchema = type({
  deployType: 'string',
  id: 'string',
  logo: 'string',
  name: 'string',
  slug: 'string',
}).configure({ ref: 'Variant' })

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
}).configure({ ref: 'Instance' })

export type Instance = typeof InstanceSchema.infer

export const VhostSchema = type({ fqdn: 'string' }).configure({ ref: 'Vhost' })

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
}).configure({ ref: 'Application' })

export type Application = typeof ApplicationSchema.infer

export const URLSchema = type({ url: 'string' })
  .describe('Must be a valid HTTP URL')
  .configure({ ref: 'URL' })

export type URL = typeof URLSchema.infer

export const AvatarSchema = type({
  source: type({
    source: type('string').describe('github or gravatar'),
    value: URLSchema,
  }).describe(''),
})
  .describe(
    'If you want to upload an image from your computer, send the image in the body of the request without anything else.',
  )
  .configure({ ref: 'Avatar' })

export type Avatar = typeof AvatarSchema.infer

export const BodySchema = type({ body: 'string' }).configure({ ref: 'Body' })

export type Body = typeof BodySchema.infer

export const ChangePasswordSchema = type({
  newPassword: 'string',
  oldPassword: 'string',
}).configure({ ref: 'Change_Password' })

export type ChangePassword = typeof ChangePasswordSchema.infer

export const ConsoSchema = type({
  appId: 'string',
  conso: type({ conso: type('string').describe('One day consumption'), date: 'string' }),
}).configure({ ref: 'Conso' })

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
}).configure({ ref: 'ConsumerRights' })

export type ConsumerRights = typeof ConsumerRightsSchema.infer

export const ConsumerSchema = type({
  baseUrl: 'string',
  description: 'string',
  'key?': 'string',
  name: 'string',
  'picture?': 'string',
  rights: ConsumerRightsSchema,
  url: 'string',
}).configure({ ref: 'Consumer' })

export type Consumer = typeof ConsumerSchema.infer

export const CountrySchema = type({
  code: type('string').describe('Code ISO 3166'),
  name: 'string',
}).configure({ ref: 'Country' })

export type Country = typeof CountrySchema.infer

export const CreditsSchema = type({
  count: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  dropPrice: type({
    currency: 'string',
    value: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  }),
  ownerId: 'string',
}).configure({ ref: 'Credits' })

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
}).configure({ ref: 'DeploymentView' })

export type DeploymentView = typeof DeploymentViewSchema.infer

export const DeploymentSummarySchema = type({
  '{app_id}?': type(DeploymentViewSchema).array(),
}).configure({ ref: 'DeploymentSummary' })

export type DeploymentSummary = typeof DeploymentSummarySchema.infer

export const WannabeEnvSchema = type({ name: 'string', value: 'string' }).configure({
  ref: 'WannabeEnv',
})

export type WannabeEnv = typeof WannabeEnvSchema.infer

export const EnvSchema = type({
  addon_id: 'string',
  addon_name: 'string',
  env: type(WannabeEnvSchema).array(),
  provider_id: 'string',
}).configure({ ref: 'Env' })

export type Env = typeof EnvSchema.infer

export const EnvVarSchema = type('unknown').configure({ ref: 'EnvVar' })

export type EnvVar = typeof EnvVarSchema.infer

export const ErrorSchema = type({
  'id?': type('number').describe(
    'Unique numeric id of this error type. Eg. id = 10 is "Serialization failed".',
  ),
  'message?': type('string').describe('Description of the error.'),
  'type?': type('string').describe('Value should be "error"'),
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const Function1RequestContextFutureRouteResultSchema = type('unknown').configure({
  ref: 'Function1RequestContextFutureRouteResult',
})

export type Function1RequestContextFutureRouteResult =
  typeof Function1RequestContextFutureRouteResultSchema.infer

export const KeySchema = type({
  fingerprint: 'string',
  key: 'string',
  name: type('string').describe(''),
}).configure({ ref: 'Key' })

export type Key = typeof KeySchema.infer

export const LinkedAppEnvSchema = type({
  app_id: 'string',
  app_name: 'string',
  env: type(WannabeEnvSchema).array(),
}).configure({ ref: 'LinkedAppEnv' })

export type LinkedAppEnv = typeof LinkedAppEnvSchema.infer

export const ListEnvSchema = type({ 'name?': 'string', 'value?': 'string' }).configure({
  ref: 'ListEnv',
})

export type ListEnv = typeof ListEnvSchema.infer

export const Schema1Schema = type({
  job: 'string',
  member: type({ 'avatar?': 'string', email: 'string', id: 'string', 'name?': 'string' }),
  role: 'string',
}).configure({ ref: 'schema1' })

export type Schema1 = typeof Schema1Schema.infer

export const MemberSchema = Schema1Schema

export type Member = typeof MemberSchema.infer

export const NetworkGroupSchema = type('unknown').configure({ ref: 'NetworkGroup' })

export type NetworkGroup = typeof NetworkGroupSchema.infer

export const OVDHttpRequestContextSchema = type('unknown').configure({
  ref: 'OVDHttpRequestContext',
})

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
}).configure({ ref: 'Organisation' })

export type Organisation = typeof OrganisationSchema.infer

export const PaymentDataSchema = type({
  'deviceData?': 'string',
  token: 'string',
  type: "'NEW_CARD' | 'EXISTING_CARD'",
}).configure({ ref: 'PaymentData' })

export type PaymentData = typeof PaymentDataSchema.infer

export const PaymentProviderSchema = type({
  comingSoon: 'boolean',
  imgUrl: 'string',
  name: 'string',
  title: 'string',
}).configure({ ref: 'Payment_Provider' })

export type PaymentProvider = typeof PaymentProviderSchema.infer

export const PeerSchema = type('unknown').configure({ ref: 'Peer' })

export type Peer = typeof PeerSchema.infer

export const ProvisionRequestSchema = type('unknown').configure({ ref: 'ProvisionRequest' })

export type ProvisionRequest = typeof ProvisionRequestSchema.infer

export const RightsSchema = type({ description: 'string', name: 'string' }).configure({
  ref: 'Rights',
})

export type Rights = typeof RightsSchema.infer

export const SecretSchema = type({ secret: 'string', value: 'string' }).configure({ ref: 'Secret' })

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
}).configure({ ref: 'Sso' })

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
}).configure({ ref: 'Summary' })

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
}).configure({ ref: 'SupernovaInstanceView' })

export type SupernovaInstanceView = typeof SupernovaInstanceViewSchema.infer

export const TokenSchema = type({
  consumer: ConsumerSchema,
  creationDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  lastUtilisation: 'string',
  rights: RightsSchema,
  token: 'string',
}).configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer

export const TransactionIdSchema = type({
  transactionId: type('string').describe('The transaction Id'),
})
  .describe('A simple transaction id')
  .configure({ ref: 'Transaction_Id' })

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
})
  .describe('A user representation')
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const WannabeAddonSchema = type({
  name: 'string',
  payment: PaymentDataSchema,
  plan: 'string',
  providerId: type('string').describe(''),
  region: 'string',
}).configure({ ref: 'WannabeAddon' })

export type WannabeAddon = typeof WannabeAddonSchema.infer

export const WannabeAddonBillingSchema = type({ cost: 'number' }).configure({
  ref: 'WannabeAddonBilling',
})

export type WannabeAddonBilling = typeof WannabeAddonBillingSchema.infer

export const WannabeAddonProviderAPIUrlSchema = type({
  base_url: 'string',
  sso_url: 'string',
}).configure({ ref: 'WannabeAddonProviderAPIUrl' })

export type WannabeAddonProviderAPIUrl = typeof WannabeAddonProviderAPIUrlSchema.infer

export const WannabeAddonProviderAPISchema = type({
  config_vars: 'string[]',
  password: 'string',
  'production?': WannabeAddonProviderAPIUrlSchema,
  'regions?': 'string[]',
  sso_salt: 'string',
  'test?': WannabeAddonProviderAPIUrlSchema,
}).configure({ ref: 'WannabeAddonProviderAPI' })

export type WannabeAddonProviderAPI = typeof WannabeAddonProviderAPISchema.infer

export const WannabeAddonProviderSchema = type({
  api: WannabeAddonProviderAPISchema,
  id: 'string',
  name: 'string',
}).configure({ ref: 'WannabeAddonProvider' })

export type WannabeAddonProvider = typeof WannabeAddonProviderSchema.infer

export const WannabeOauthAppSchema = type({ 'name?': 'string', 'owner?': 'string' }).configure({
  ref: 'WannabeOauthApp',
})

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
}).configure({ ref: 'WannabeApplication' })

export type WannabeApplication = typeof WannabeApplicationSchema.infer

export const WannabeConsumerSchema = type({
  baseUrl: URLSchema,
  'description?': 'string',
  name: 'string',
  'picture?': type('string').describe(''),
  rights: type({ activated: 'boolean', right: 'string' }),
  url: URLSchema,
}).configure({ ref: 'WannabeConsumer' })

export type WannabeConsumer = typeof WannabeConsumerSchema.infer

export const WannabeEnvVarSchema = type('unknown').configure({ ref: 'WannabeEnvVar' })

export type WannabeEnvVar = typeof WannabeEnvVarSchema.infer

export const WannabeExternalPeerSchema = type('unknown').configure({ ref: 'WannabeExternalPeer' })

export type WannabeExternalPeer = typeof WannabeExternalPeerSchema.infer

export const WannabeFeatureSchema = type({
  name: 'string',
  type: type('string').describe('BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE'),
}).configure({ ref: 'WannabeFeature' })

export type WannabeFeature = typeof WannabeFeatureSchema.infer

export const Schema2Schema = type({ email: 'string', 'job?': 'string', role: 'string' }).configure({
  ref: 'schema2',
})

export type Schema2 = typeof Schema2Schema.infer

export const WannabeMemberSchema = Schema2Schema

export type WannabeMember = typeof WannabeMemberSchema.infer

export const WannabeNetworkGroupSchema = type('unknown').configure({ ref: 'WannabeNetworkGroup' })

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
}).configure({ ref: 'WannabeOrganisation' })

export type WannabeOrganisation = typeof WannabeOrganisationSchema.infer

export const WannabePlanFeatureSchema = type({
  name: 'string',
  type: 'string',
  value: 'string',
}).configure({ ref: 'WannabePlanFeature' })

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
}).configure({ ref: 'WannabePlan' })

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
})
  .describe('')
  .configure({ ref: 'WannabeUser' })

export type WannabeUser = typeof WannabeUserSchema.infer

export const WireGuardConfigurationSchema = type('unknown').configure({
  ref: 'WireGuardConfiguration',
})

export type WireGuardConfiguration = typeof WireGuardConfigurationSchema.infer

export const ZoneSchema = type({
  correspondingRegion: 'string',
  internal: 'boolean',
  name: 'string',
}).configure({ ref: 'Zone' })

export type Zone = typeof ZoneSchema.infer

export const BodyRequestBody = {
  content: { 'application/json': { schema: resolver(BodySchema) } },
  required: true,
}
export const VhostRequestBody = {
  content: { 'application/json': { schema: resolver(VhostSchema) } },
  required: true,
}
export const WannabeAddonRequestBody = {
  content: { 'application/json': { schema: resolver(WannabeAddonSchema) } },
  required: true,
}
export const WannabeAddonProviderRequestBody = {
  content: { 'application/json': { schema: resolver(WannabeAddonProviderSchema) } },
  required: true,
}
export const WannabeApplicationRequestBody = {
  content: { 'application/json': { schema: resolver(WannabeApplicationSchema) } },
  required: true,
}
export const WannabeConsumerRequestBody = {
  content: { 'application/json': { schema: resolver(WannabeConsumerSchema) } },
  required: true,
}
export const WannabeEnvRequestBody = {
  content: { 'application/json': { schema: resolver(WannabeEnvSchema) } },
  required: true,
}
export const WannabeMemberRequestBody = {
  content: { 'application/json': { schema: resolver(Schema2Schema) } },
  required: true,
}
export const WannabeOrganisationRequestBody = {
  content: { 'application/json': { schema: resolver(WannabeOrganisationSchema) } },
  required: true,
}
export const WannabePlanRequestBody = {
  content: { 'application/json': { schema: resolver(WannabePlanSchema) } },
  required: true,
}
export const WannabeUserRequestBody = {
  content: { 'application/json': { schema: resolver(WannabeUserSchema) } },
  required: true,
}
export const DeleteMatomoRequestBody = { content: { '*/*': { schema: resolver(type('string')) } } }
export const ListNetworkGroupsRequestBody = {
  content: { '*/*': { schema: resolver(OVDHttpRequestContextSchema) } },
}

export const AcceptedResponse = { description: '' }
export const BadRequestResponse = { description: '' }
export const MemberNotFoundResponse = { description: '' }
export const NetworkGroupNotFoundResponse = { description: '' }
export const PeerNotFoundResponse = { description: '' }
export const UnauthorizedResponse = { description: '' }

export const NetworkGroupLabelAlreadyTakenExample = {}
