import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const FeatureSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the properties')),
    type: v.pipe(v.string(), v.description('The type of the feature')),
    value: v.pipe(v.string(), v.description('The value of the feature')),
  }),
  v.metadata({ ref: 'Feature' }),
)

export type Feature = v.InferOutput<typeof FeatureSchema>

export const PlanSchema = v.pipe(
  v.object({
    features: v.pipe(v.array(FeatureSchema), v.description('The list of the feature in the addon')),
    id: v.pipe(v.string(), v.description('`plan_${uuid}`')),
    name: v.pipe(v.string(), v.description('Name of the pan')),
    price: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    slug: v.string(),
  }),
  v.metadata({ ref: 'Plan' }),
)

export type Plan = v.InferOutput<typeof PlanSchema>

export const ProviderSchema = v.pipe(
  v.pipe(
    v.object({
      analyticsId: v.pipe(
        v.string(),
        v.description('The id of the analytics page link to this addon'),
      ),
      canUpgrade: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Can the addon be upgraded'),
      ),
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
  ),
  v.metadata({ ref: 'Provider' }),
)

export type Provider = v.InferOutput<typeof ProviderSchema>

export const AddonSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Addon' }),
)

export type Addon = v.InferOutput<typeof AddonSchema>

export const AddonConfigProviderViewSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AddonConfigProviderView' }),
)

export type AddonConfigProviderView = v.InferOutput<typeof AddonConfigProviderViewSchema>

export const AddonMigrationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AddonMigration' }),
)

export type AddonMigration = v.InferOutput<typeof AddonMigrationSchema>

export const AddonProviderSsoSchema = v.pipe(
  v.object({ macaroon: v.string(), url: v.string() }),
  v.metadata({ ref: 'AddonProviderSso' }),
)

export type AddonProviderSso = v.InferOutput<typeof AddonProviderSsoSchema>

export const FlavorSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Flavor' }),
)

export type Flavor = v.InferOutput<typeof FlavorSchema>

export const AppInstanceSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.string(),
      appPort: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      commit: v.string(),
      deployNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      flavor: FlavorSchema,
      id: v.string(),
      ip: v.string(),
      state: v.string(),
    }),
  ),
  v.metadata({ ref: 'AppInstance' }),
)

export type AppInstance = v.InferOutput<typeof AppInstanceSchema>

export const DeploymentSchema = v.pipe(
  v.object({
    httpUrl: v.optional(v.string()),
    repoState: v.string(),
    shutdownable: v.optional(v.boolean(), false),
    type: v.string(),
    url: v.string(),
  }),
  v.metadata({ ref: 'Deployment' }),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const MapSchema = v.pipe(v.object({}), v.metadata({ ref: 'Map' }))

export type Map = v.InferOutput<typeof MapSchema>

export const VariantSchema = v.pipe(
  v.object({
    deployType: v.string(),
    id: v.string(),
    logo: v.string(),
    name: v.string(),
    slug: v.string(),
  }),
  v.metadata({ ref: 'Variant' }),
)

export type Variant = v.InferOutput<typeof VariantSchema>

export const InstanceSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Instance' }),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const VhostSchema = v.pipe(v.object({ fqdn: v.string() }), v.metadata({ ref: 'Vhost' }))

export type Vhost = v.InferOutput<typeof VhostSchema>

export const ApplicationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Application' }),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const URLSchema = v.pipe(
  v.pipe(v.object({ url: v.string() }), v.description('Must be a valid HTTP URL')),
  v.metadata({ ref: 'URL' }),
)

export type URL = v.InferOutput<typeof URLSchema>

export const AvatarSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Avatar' }),
)

export type Avatar = v.InferOutput<typeof AvatarSchema>

export const BodySchema = v.pipe(v.object({ body: v.string() }), v.metadata({ ref: 'Body' }))

export type Body = v.InferOutput<typeof BodySchema>

export const ChangePasswordSchema = v.pipe(
  v.object({ newPassword: v.string(), oldPassword: v.string() }),
  v.metadata({ ref: 'Change_Password' }),
)

export type ChangePassword = v.InferOutput<typeof ChangePasswordSchema>

export const ConsoSchema = v.pipe(
  v.object({
    appId: v.string(),
    conso: v.object({
      conso: v.pipe(v.string(), v.description('One day consumption')),
      date: v.string(),
    }),
  }),
  v.metadata({ ref: 'Conso' }),
)

export type Conso = v.InferOutput<typeof ConsoSchema>

export const ConsumerRightsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ConsumerRights' }),
)

export type ConsumerRights = v.InferOutput<typeof ConsumerRightsSchema>

export const ConsumerSchema = v.pipe(
  v.object({
    baseUrl: v.string(),
    description: v.string(),
    key: v.optional(v.string()),
    name: v.string(),
    picture: v.optional(v.string()),
    rights: ConsumerRightsSchema,
    url: v.string(),
  }),
  v.metadata({ ref: 'Consumer' }),
)

export type Consumer = v.InferOutput<typeof ConsumerSchema>

export const CountrySchema = v.pipe(
  v.object({ code: v.pipe(v.string(), v.description('Code ISO 3166')), name: v.string() }),
  v.metadata({ ref: 'Country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const CreditsSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    dropPrice: v.object({
      currency: v.string(),
      value: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
    ownerId: v.string(),
  }),
  v.metadata({ ref: 'Credits' }),
)

export type Credits = v.InferOutput<typeof CreditsSchema>

export const DeploymentViewSchema = v.pipe(
  v.object({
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
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    instances: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    state: v.string(),
    uuid: v.string(),
  }),
  v.metadata({ ref: 'DeploymentView' }),
)

export type DeploymentView = v.InferOutput<typeof DeploymentViewSchema>

export const DeploymentSummarySchema = v.pipe(
  v.partial(v.object({ '{app_id}': v.array(DeploymentViewSchema) })),
  v.metadata({ ref: 'DeploymentSummary' }),
)

export type DeploymentSummary = v.InferOutput<typeof DeploymentSummarySchema>

export const WannabeEnvSchema = v.pipe(
  v.object({ name: v.string(), value: v.string() }),
  v.metadata({ ref: 'WannabeEnv' }),
)

export type WannabeEnv = v.InferOutput<typeof WannabeEnvSchema>

export const EnvSchema = v.pipe(
  v.object({
    addon_id: v.string(),
    addon_name: v.string(),
    env: v.array(WannabeEnvSchema),
    provider_id: v.string(),
  }),
  v.metadata({ ref: 'Env' }),
)

export type Env = v.InferOutput<typeof EnvSchema>

export const EnvVarSchema = v.pipe(v.any(), v.metadata({ ref: 'EnvVar' }))

export type EnvVar = v.InferOutput<typeof EnvVarSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const Function1RequestContextFutureRouteResultSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Function1RequestContextFutureRouteResult' }),
)

export type Function1RequestContextFutureRouteResult = v.InferOutput<
  typeof Function1RequestContextFutureRouteResultSchema
>

export const KeySchema = v.pipe(
  v.object({
    fingerprint: v.string(),
    key: v.string(),
    name: v.pipe(v.string(), v.description('')),
  }),
  v.metadata({ ref: 'Key' }),
)

export type Key = v.InferOutput<typeof KeySchema>

export const LinkedAppEnvSchema = v.pipe(
  v.object({ app_id: v.string(), app_name: v.string(), env: v.array(WannabeEnvSchema) }),
  v.metadata({ ref: 'LinkedAppEnv' }),
)

export type LinkedAppEnv = v.InferOutput<typeof LinkedAppEnvSchema>

export const ListEnvSchema = v.pipe(
  v.partial(v.object({ name: v.string(), value: v.string() })),
  v.metadata({ ref: 'ListEnv' }),
)

export type ListEnv = v.InferOutput<typeof ListEnvSchema>

export const Schema1Schema = v.pipe(
  v.object({
    job: v.string(),
    member: v.object({
      avatar: v.optional(v.string()),
      email: v.string(),
      id: v.string(),
      name: v.optional(v.string()),
    }),
    role: v.string(),
  }),
  v.metadata({ ref: 'schema1' }),
)

export type Schema1 = v.InferOutput<typeof Schema1Schema>

export const MemberSchema = Schema1Schema

export type Member = v.InferOutput<typeof MemberSchema>

export const NetworkGroupSchema = v.pipe(v.any(), v.metadata({ ref: 'NetworkGroup' }))

export type NetworkGroup = v.InferOutput<typeof NetworkGroupSchema>

export const OVDHttpRequestContextSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OVDHttpRequestContext' }),
)

export type OVDHttpRequestContext = v.InferOutput<typeof OVDHttpRequestContextSchema>

export const OrganisationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Organisation' }),
)

export type Organisation = v.InferOutput<typeof OrganisationSchema>

export const PaymentDataSchema = v.pipe(
  v.object({
    deviceData: v.optional(v.string()),
    token: v.string(),
    type: v.picklist(['NEW_CARD', 'EXISTING_CARD']),
  }),
  v.metadata({ ref: 'PaymentData' }),
)

export type PaymentData = v.InferOutput<typeof PaymentDataSchema>

export const PaymentProviderSchema = v.pipe(
  v.object({
    comingSoon: v.optional(v.boolean(), false),
    imgUrl: v.string(),
    name: v.string(),
    title: v.string(),
  }),
  v.metadata({ ref: 'Payment_Provider' }),
)

export type PaymentProvider = v.InferOutput<typeof PaymentProviderSchema>

export const PeerSchema = v.pipe(v.any(), v.metadata({ ref: 'Peer' }))

export type Peer = v.InferOutput<typeof PeerSchema>

export const ProvisionRequestSchema = v.pipe(v.any(), v.metadata({ ref: 'ProvisionRequest' }))

export type ProvisionRequest = v.InferOutput<typeof ProvisionRequestSchema>

export const RightsSchema = v.pipe(
  v.object({ description: v.string(), name: v.string() }),
  v.metadata({ ref: 'Rights' }),
)

export type Rights = v.InferOutput<typeof RightsSchema>

export const SecretSchema = v.pipe(
  v.object({ secret: v.string(), value: v.string() }),
  v.metadata({ ref: 'Secret' }),
)

export type Secret = v.InferOutput<typeof SecretSchema>

export const SsoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Sso' }),
)

export type Sso = v.InferOutput<typeof SsoSchema>

export const SummarySchema = v.pipe(
  v.object({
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
          v.object({
            id: v.string(),
            logoUrl: v.string(),
            name: v.string(),
            providerId: v.string(),
          }),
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
  }),
  v.metadata({ ref: 'Summary' }),
)

export type Summary = v.InferOutput<typeof SummarySchema>

export const SupernovaInstanceViewSchema = v.pipe(
  v.pipe(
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
      source: v.pipe(
        v.string(),
        v.description('Who/what started this instance? E.g. "app", "cli"'),
      ),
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
  ),
  v.metadata({ ref: 'SupernovaInstanceView' }),
)

export type SupernovaInstanceView = v.InferOutput<typeof SupernovaInstanceViewSchema>

export const TokenSchema = v.pipe(
  v.object({
    consumer: ConsumerSchema,
    creationDate: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastUtilisation: v.string(),
    rights: RightsSchema,
    token: v.string(),
  }),
  v.metadata({ ref: 'Token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const TransactionIdSchema = v.pipe(
  v.pipe(
    v.object({ transactionId: v.pipe(v.string(), v.description('The transaction Id')) }),
    v.description('A simple transaction id'),
  ),
  v.metadata({ ref: 'Transaction_Id' }),
)

export type TransactionId = v.InferOutput<typeof TransactionIdSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.pipe(v.string(), v.description('The address of the user')),
      admin: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Is the user an administrator ?'),
      ),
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
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const WannabeAddonSchema = v.pipe(
  v.object({
    name: v.string(),
    payment: PaymentDataSchema,
    plan: v.string(),
    providerId: v.pipe(v.string(), v.description('')),
    region: v.string(),
  }),
  v.metadata({ ref: 'WannabeAddon' }),
)

export type WannabeAddon = v.InferOutput<typeof WannabeAddonSchema>

export const WannabeAddonBillingSchema = v.pipe(
  v.object({ cost: v.number() }),
  v.metadata({ ref: 'WannabeAddonBilling' }),
)

export type WannabeAddonBilling = v.InferOutput<typeof WannabeAddonBillingSchema>

export const WannabeAddonProviderAPIUrlSchema = v.pipe(
  v.object({ base_url: v.string(), sso_url: v.string() }),
  v.metadata({ ref: 'WannabeAddonProviderAPIUrl' }),
)

export type WannabeAddonProviderAPIUrl = v.InferOutput<typeof WannabeAddonProviderAPIUrlSchema>

export const WannabeAddonProviderAPISchema = v.pipe(
  v.object({
    config_vars: v.array(v.string()),
    password: v.string(),
    production: v.optional(WannabeAddonProviderAPIUrlSchema),
    regions: v.optional(v.array(v.string())),
    sso_salt: v.string(),
    test: v.optional(WannabeAddonProviderAPIUrlSchema),
  }),
  v.metadata({ ref: 'WannabeAddonProviderAPI' }),
)

export type WannabeAddonProviderAPI = v.InferOutput<typeof WannabeAddonProviderAPISchema>

export const WannabeAddonProviderSchema = v.pipe(
  v.object({ api: WannabeAddonProviderAPISchema, id: v.string(), name: v.string() }),
  v.metadata({ ref: 'WannabeAddonProvider' }),
)

export type WannabeAddonProvider = v.InferOutput<typeof WannabeAddonProviderSchema>

export const WannabeOauthAppSchema = v.pipe(
  v.partial(v.object({ name: v.string(), owner: v.string() })),
  v.metadata({ ref: 'WannabeOauthApp' }),
)

export type WannabeOauthApp = v.InferOutput<typeof WannabeOauthAppSchema>

export const WannabeApplicationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WannabeApplication' }),
)

export type WannabeApplication = v.InferOutput<typeof WannabeApplicationSchema>

export const WannabeConsumerSchema = v.pipe(
  v.object({
    baseUrl: URLSchema,
    description: v.optional(v.string()),
    name: v.string(),
    picture: v.optional(v.pipe(v.string(), v.description(''))),
    rights: v.object({ activated: v.optional(v.boolean(), false), right: v.string() }),
    url: URLSchema,
  }),
  v.metadata({ ref: 'WannabeConsumer' }),
)

export type WannabeConsumer = v.InferOutput<typeof WannabeConsumerSchema>

export const WannabeEnvVarSchema = v.pipe(v.any(), v.metadata({ ref: 'WannabeEnvVar' }))

export type WannabeEnvVar = v.InferOutput<typeof WannabeEnvVarSchema>

export const WannabeExternalPeerSchema = v.pipe(v.any(), v.metadata({ ref: 'WannabeExternalPeer' }))

export type WannabeExternalPeer = v.InferOutput<typeof WannabeExternalPeerSchema>

export const WannabeFeatureSchema = v.pipe(
  v.object({
    name: v.string(),
    type: v.pipe(v.string(), v.description('BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE')),
  }),
  v.metadata({ ref: 'WannabeFeature' }),
)

export type WannabeFeature = v.InferOutput<typeof WannabeFeatureSchema>

export const Schema2Schema = v.pipe(
  v.object({ email: v.string(), job: v.optional(v.string()), role: v.string() }),
  v.metadata({ ref: 'schema2' }),
)

export type Schema2 = v.InferOutput<typeof Schema2Schema>

export const WannabeMemberSchema = Schema2Schema

export type WannabeMember = v.InferOutput<typeof WannabeMemberSchema>

export const WannabeNetworkGroupSchema = v.pipe(v.any(), v.metadata({ ref: 'WannabeNetworkGroup' }))

export type WannabeNetworkGroup = v.InferOutput<typeof WannabeNetworkGroupSchema>

export const WannabeOrganisationSchema = v.pipe(
  v.object({
    VAT: v.optional(v.string()),
    address: v.optional(v.pipe(v.string(), v.description('The address of the organisation.'))),
    city: v.optional(v.pipe(v.string(), v.description('The city of the organisation.'))),
    company: v.optional(
      v.pipe(v.string(), v.description("The company's name of the organisation.")),
    ),
    country: v.optional(v.pipe(v.string(), v.description('The country of the organisation.'))),
    description: v.pipe(v.string(), v.description('The description of the organisation.')),
    name: v.pipe(v.string(), v.description('The name of the organisation.')),
    zipcode: v.optional(
      v.pipe(v.string(), v.description("The zipcode of the city's organisation.")),
    ),
  }),
  v.metadata({ ref: 'WannabeOrganisation' }),
)

export type WannabeOrganisation = v.InferOutput<typeof WannabeOrganisationSchema>

export const WannabePlanFeatureSchema = v.pipe(
  v.object({ name: v.string(), type: v.string(), value: v.string() }),
  v.metadata({ ref: 'WannabePlanFeature' }),
)

export type WannabePlanFeature = v.InferOutput<typeof WannabePlanFeatureSchema>

export const WannabePlanSchema = v.pipe(
  v.object({
    features: v.array(WannabePlanFeatureSchema),
    name: v.string(),
    price: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    slug: v.string(),
  }),
  v.metadata({ ref: 'WannabePlan' }),
)

export type WannabePlan = v.InferOutput<typeof WannabePlanSchema>

export const WannabeUserSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'WannabeUser' }),
)

export type WannabeUser = v.InferOutput<typeof WannabeUserSchema>

export const WireGuardConfigurationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WireGuardConfiguration' }),
)

export type WireGuardConfiguration = v.InferOutput<typeof WireGuardConfigurationSchema>

export const ZoneSchema = v.pipe(
  v.object({
    correspondingRegion: v.string(),
    internal: v.optional(v.boolean(), false),
    name: v.string(),
  }),
  v.metadata({ ref: 'Zone' }),
)

export type Zone = v.InferOutput<typeof ZoneSchema>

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
export const DeleteMatomoRequestBody = { content: { '*/*': { schema: resolver(v.string()) } } }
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
