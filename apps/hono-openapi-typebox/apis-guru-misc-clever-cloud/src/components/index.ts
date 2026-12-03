import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const FeatureSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the properties' }),
    type: Type.String({ description: 'The type of the feature' }),
    value: Type.String({ description: 'The value of the feature' }),
  },
  { ref: 'Feature' },
)

export type Feature = Static<typeof FeatureSchema>

export const PlanSchema = Type.Object(
  {
    features: Type.Array(FeatureSchema, { description: 'The list of the feature in the addon' }),
    id: Type.String({ description: '`plan_${uuid}`' }),
    name: Type.String({ description: 'Name of the pan' }),
    price: Type.Integer(),
    slug: Type.String(),
  },
  { ref: 'Plan' },
)

export type Plan = Static<typeof PlanSchema>

export const ProviderSchema = Type.Object(
  {
    analyticsId: Type.String({ description: 'The id of the analytics page link to this addon' }),
    canUpgrade: Type.Optional(
      Type.Boolean({ description: 'Can the addon be upgraded', default: false }),
    ),
    features: Type.Optional(Type.Array(FeatureSchema)),
    googlePlusName: Type.String({
      description: 'The name of the google + page link to this addon (could be empty)',
    }),
    id: Type.String({ description: 'The id of the provider' }),
    logoUrl: Type.String({ description: "The url of the addon's logo" }),
    longDesc: Type.String({ description: 'A less concise description of the addon' }),
    name: Type.String(),
    openInNewTab: Type.Optional(
      Type.Boolean({
        description: 'Does the addon panel need to be open in a new tab',
        default: false,
      }),
    ),
    plans: Type.Optional(Type.Array(PlanSchema)),
    regions: Type.Array(Type.String(), {
      description: 'The differents regions where the addon is available',
    }),
    shortDesc: Type.String({ description: 'A short description of the addon' }),
    status: Type.String({ description: 'The status of this addon (RELEASE, BETA, ...)' }),
    supportEmail: Type.String({
      description: 'The mail to contact in case of issue with this addon',
    }),
    twitterName: Type.String({
      description: 'The name of the user to contact on twitter for this addon (could be empty)',
    }),
    website: Type.String({
      description:
        'The website of the provider. If the addon is developped by clever-cloud, the site is "http://www.clever-cloud.com/"',
    }),
  },
  { ref: 'Provider', description: 'A provider' },
)

export type Provider = Static<typeof ProviderSchema>

export const AddonSchema = Type.Object(
  {
    configKeys: Type.Array(Type.String(), {
      description: 'Environments variables link to the addon.',
    }),
    creationDate: Type.String({
      format: 'date',
      description: 'The creation timestamp of the addon',
    }),
    id: Type.String({ description: '`addon_${uuid}`' }),
    name: Type.String(),
    plan: PlanSchema,
    provider: ProviderSchema,
    realId: Type.String({ description: '`${provider}_${uuid2}`' }),
    region: Type.String(),
  },
  { ref: 'Addon', description: 'An addon' },
)

export type Addon = Static<typeof AddonSchema>

export const AddonConfigProviderViewSchema = Type.Any({ ref: 'AddonConfigProviderView' })

export type AddonConfigProviderView = Static<typeof AddonConfigProviderViewSchema>

export const AddonMigrationSchema = Type.Object(
  {
    addon_id: Type.Optional(Type.String()),
    callback_url: Type.Optional(Type.String()),
    database: Type.Optional(Type.String()),
    database_user: Type.Optional(Type.String()),
    dump_restore_finished_date: Type.Optional(Type.String()),
    dump_restore_start_date: Type.Optional(Type.String()),
    end_date: Type.Optional(Type.String()),
    exit_message: Type.Optional(Type.String()),
    hostname: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    kind: Type.Optional(Type.String()),
    last_state_update_date: Type.Optional(Type.String()),
    new_cluster_id: Type.Optional(Type.String()),
    new_cluster_label: Type.Optional(Type.String()),
    new_instance_id: Type.Optional(Type.String()),
    new_plan: Type.Optional(Type.String()),
    new_recipient_hostname: Type.Optional(Type.String()),
    new_zone: Type.Optional(Type.String()),
    old_cluster_id: Type.Optional(Type.String()),
    old_cluster_label: Type.Optional(Type.String()),
    old_instance_id: Type.Optional(Type.String()),
    old_plan: Type.Optional(Type.String()),
    old_recipient_hostname: Type.Optional(Type.String()),
    old_zone: Type.Optional(Type.String()),
    port: Type.Optional(Type.Number()),
    request_date: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
  },
  {
    ref: 'AddonMigration',
    examples: [
      '{\n   "id": "<UUID>",\n   "addon_id": "addon_<uuid>",\n   "kind": "SHARED_TO_SHARED|SHARED_TO_DEDICATED|DEDICATED_TO_DEDICATED|DEDICATED_TO_SHARED",\n   "state": "RUNNING|FAILED|RECOVERING|RECOVERED|OK",\n   "hostname": "db.hostname",\n   "database": "dbname",\n   "port": 5432,\n   "database_user": "username",\n   "callback_url": "https://api.clever-cloud.com/v2/…",\n   "old_cluster_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "old_cluster_label": "par2-01",\n   "old_instance_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "old_plan": "s",\n   "old_zone": "par2",\n   "old_recipient_hostname": "postgresql-sdc-par2-clevercloud.services.clever-cloud.com", \n   "new_cluster_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "new_cluster_label": "par2-02",\n   "new_instance_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "new_plan": "m",\n   "new_zone": "par3",\n   "new_recipient_hostname": "postgresql-sdc-par3-clevercloud.services.clever-cloud.com", \n   "request_date": "2018-10-31T10:00:23Z",\n   "last_state_update_date":  "2018-10-31T10:00:23Z",\n   "dump_restore_start_date":  "2018-10-31T10:00:23Z",\n   "dump_restore_finished_date":  "2018-10-31T10:00:23Z",\n   "end_date":  "2018-10-31T10:00:23Z",\n   "exit_message": "Success" \n}',
    ],
  },
)

export type AddonMigration = Static<typeof AddonMigrationSchema>

export const AddonProviderSsoSchema = Type.Object(
  { macaroon: Type.String(), url: Type.String() },
  { ref: 'AddonProviderSso' },
)

export type AddonProviderSso = Static<typeof AddonProviderSsoSchema>

export const FlavorSchema = Type.Object(
  {
    available: Type.Optional(Type.Boolean({ default: false })),
    cpus: Type.Integer(),
    disk: Type.Optional(Type.Integer()),
    mem: Type.Integer(),
    microservice: Type.Optional(Type.Boolean({ default: false })),
    name: Type.String(),
    nice: Type.Optional(Type.Number()),
    price: Type.Number(),
  },
  { ref: 'Flavor' },
)

export type Flavor = Static<typeof FlavorSchema>

export const AppInstanceSchema = Type.Object(
  {
    appId: Type.Optional(Type.String()),
    appPort: Type.Optional(Type.Integer()),
    commit: Type.Optional(Type.String()),
    deployNumber: Type.Optional(Type.Integer()),
    flavor: Type.Optional(FlavorSchema),
    id: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
  },
  { ref: 'AppInstance' },
)

export type AppInstance = Static<typeof AppInstanceSchema>

export const DeploymentSchema = Type.Object(
  {
    httpUrl: Type.Optional(Type.String()),
    repoState: Type.String(),
    shutdownable: Type.Optional(Type.Boolean({ default: false })),
    type: Type.String(),
    url: Type.String(),
  },
  { ref: 'Deployment' },
)

export type Deployment = Static<typeof DeploymentSchema>

export const MapSchema = Type.Object({}, { ref: 'Map' })

export type Map = Static<typeof MapSchema>

export const VariantSchema = Type.Object(
  {
    deployType: Type.String(),
    id: Type.String(),
    logo: Type.String(),
    name: Type.String(),
    slug: Type.String(),
  },
  { ref: 'Variant' },
)

export type Variant = Static<typeof VariantSchema>

export const InstanceSchema = Type.Object(
  {
    buildFlavor: Type.Optional(FlavorSchema),
    comingSoon: Type.Optional(Type.Boolean({ default: false })),
    defaultEnv: MapSchema,
    defaultFlavor: Type.Optional(FlavorSchema),
    deployments: Type.Optional(Type.Array(Type.String())),
    description: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean({ default: false })),
    flavors: Type.Array(FlavorSchema),
    instanceAndVersion: Type.String(),
    maxAllowedInstances: Type.Integer(),
    maxFlavor: FlavorSchema,
    maxInstances: Type.Integer(),
    minFlavor: FlavorSchema,
    minInstances: Type.Integer(),
    name: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    type: Type.String(),
    variant: VariantSchema,
    version: Type.String(),
  },
  { ref: 'Instance' },
)

export type Instance = Static<typeof InstanceSchema>

export const VhostSchema = Type.Object({ fqdn: Type.String() }, { ref: 'Vhost' })

export type Vhost = Static<typeof VhostSchema>

export const ApplicationSchema = Type.Object(
  {
    archived: Type.Optional(Type.Boolean({ default: false })),
    branch: Type.String(),
    buildFlavor: FlavorSchema,
    cancelOnPush: Type.Optional(Type.Boolean({ default: false })),
    commitId: Type.String(),
    creationDate: Type.String({ format: 'date' }),
    deployUrl: Type.String(),
    deployment: DeploymentSchema,
    description: Type.String(),
    favourite: Type.Optional(Type.Boolean({ default: false })),
    homogeneous: Type.Optional(Type.Boolean({ default: false })),
    id: Type.String(),
    instance: InstanceSchema,
    last_deploy: Type.Integer(),
    name: Type.String(),
    ownerId: Type.String(),
    separateBuild: Type.Optional(Type.Boolean({ default: false })),
    state: Type.String(),
    stickySessions: Type.Optional(Type.Boolean({ default: false })),
    vhosts: Type.Array(VhostSchema),
    webhookSecret: Type.String(),
    webhookUrl: Type.String(),
    zone: Type.String({ description: '`par` ou `mtl`' }),
  },
  { ref: 'Application' },
)

export type Application = Static<typeof ApplicationSchema>

export const URLSchema = Type.Object(
  { url: Type.String() },
  { ref: 'URL', description: 'Must be a valid HTTP URL' },
)

export type URL = Static<typeof URLSchema>

export const AvatarSchema = Type.Object(
  {
    source: Type.Object(
      { source: Type.String({ description: 'github or gravatar' }), value: URLSchema },
      { description: '' },
    ),
  },
  {
    ref: 'Avatar',
    description:
      'If you want to upload an image from your computer, send the image in the body of the request without anything else.',
  },
)

export type Avatar = Static<typeof AvatarSchema>

export const BodySchema = Type.Object({ body: Type.String() }, { ref: 'Body' })

export type Body = Static<typeof BodySchema>

export const ChangePasswordSchema = Type.Object(
  { newPassword: Type.String(), oldPassword: Type.String() },
  { ref: 'Change_Password' },
)

export type ChangePassword = Static<typeof ChangePasswordSchema>

export const ConsoSchema = Type.Object(
  {
    appId: Type.String(),
    conso: Type.Object({
      conso: Type.String({ description: 'One day consumption' }),
      date: Type.String(),
    }),
  },
  { ref: 'Conso' },
)

export type Conso = Static<typeof ConsoSchema>

export const ConsumerRightsSchema = Type.Object(
  {
    access_bills: Type.Optional(Type.Boolean({ default: false })),
    access_consumption_statistics: Type.Optional(Type.Boolean({ default: false })),
    access_credit_count: Type.Optional(Type.Boolean({ default: false })),
    access_organisations: Type.Optional(Type.Boolean({ default: false })),
    access_organisations_bills: Type.Optional(Type.Boolean({ default: false })),
    access_organisations_consumption_statistics: Type.Optional(Type.Boolean({ default: false })),
    access_organisations_credit_count: Type.Optional(Type.Boolean({ default: false })),
    access_personal_information: Type.Optional(Type.Boolean({ default: false })),
    almighty: Type.Optional(Type.Boolean({ default: false })),
    manage_applications: Type.Optional(Type.Boolean({ default: false })),
    manage_organisations: Type.Optional(Type.Boolean({ default: false })),
    manage_organisations_applications: Type.Optional(Type.Boolean({ default: false })),
    manage_organisations_members: Type.Optional(Type.Boolean({ default: false })),
    manage_organisations_services: Type.Optional(Type.Boolean({ default: false })),
    manage_personal_information: Type.Optional(Type.Boolean({ default: false })),
    manage_services: Type.Optional(Type.Boolean({ default: false })),
    manage_ssh_keys: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'ConsumerRights' },
)

export type ConsumerRights = Static<typeof ConsumerRightsSchema>

export const ConsumerSchema = Type.Object(
  {
    baseUrl: Type.String(),
    description: Type.String(),
    key: Type.Optional(Type.String()),
    name: Type.String(),
    picture: Type.Optional(Type.String()),
    rights: ConsumerRightsSchema,
    url: Type.String(),
  },
  { ref: 'Consumer' },
)

export type Consumer = Static<typeof ConsumerSchema>

export const CountrySchema = Type.Object(
  { code: Type.String({ description: 'Code ISO 3166' }), name: Type.String() },
  { ref: 'Country' },
)

export type Country = Static<typeof CountrySchema>

export const CreditsSchema = Type.Object(
  {
    count: Type.Number(),
    dropPrice: Type.Object({ currency: Type.String(), value: Type.Number() }),
    ownerId: Type.String(),
  },
  { ref: 'Credits' },
)

export type Credits = Static<typeof CreditsSchema>

export const DeploymentViewSchema = Type.Object(
  {
    action: Type.String(),
    author: Type.Optional(Type.Object({ id: Type.String(), name: Type.String() })),
    cause: Type.String(),
    commit: Type.String(),
    date: Type.String({ format: 'date' }),
    id: Type.Integer(),
    instances: Type.Integer(),
    state: Type.String(),
    uuid: Type.String(),
  },
  { ref: 'DeploymentView' },
)

export type DeploymentView = Static<typeof DeploymentViewSchema>

export const DeploymentSummarySchema = Type.Object(
  { '{app_id}': Type.Optional(Type.Array(DeploymentViewSchema)) },
  { ref: 'DeploymentSummary' },
)

export type DeploymentSummary = Static<typeof DeploymentSummarySchema>

export const WannabeEnvSchema = Type.Object(
  { name: Type.String(), value: Type.String() },
  { ref: 'WannabeEnv' },
)

export type WannabeEnv = Static<typeof WannabeEnvSchema>

export const EnvSchema = Type.Object(
  {
    addon_id: Type.String(),
    addon_name: Type.String(),
    env: Type.Array(WannabeEnvSchema),
    provider_id: Type.String(),
  },
  { ref: 'Env' },
)

export type Env = Static<typeof EnvSchema>

export const EnvVarSchema = Type.Any({ ref: 'EnvVar' })

export type EnvVar = Static<typeof EnvVarSchema>

export const ErrorSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Number({
        description: 'Unique numeric id of this error type. Eg. id = 10 is "Serialization failed".',
      }),
    ),
    message: Type.Optional(Type.String({ description: 'Description of the error.' })),
    type: Type.Optional(Type.String({ description: 'Value should be "error"' })),
  },
  {
    ref: 'Error',
    examples: [
      '{"id":6200,"type":"error","message":"You do not belong to this organisation so you cannot access it"}',
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const Function1RequestContextFutureRouteResultSchema = Type.Any({
  ref: 'Function1RequestContextFutureRouteResult',
})

export type Function1RequestContextFutureRouteResult = Static<
  typeof Function1RequestContextFutureRouteResultSchema
>

export const KeySchema = Type.Object(
  { fingerprint: Type.String(), key: Type.String(), name: Type.String({ description: '' }) },
  { ref: 'Key' },
)

export type Key = Static<typeof KeySchema>

export const LinkedAppEnvSchema = Type.Object(
  { app_id: Type.String(), app_name: Type.String(), env: Type.Array(WannabeEnvSchema) },
  { ref: 'LinkedAppEnv' },
)

export type LinkedAppEnv = Static<typeof LinkedAppEnvSchema>

export const ListEnvSchema = Type.Object(
  { name: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'ListEnv' },
)

export type ListEnv = Static<typeof ListEnvSchema>

export const Schema1Schema = Type.Object(
  {
    job: Type.String(),
    member: Type.Object({
      avatar: Type.Optional(Type.String()),
      email: Type.String(),
      id: Type.String(),
      name: Type.Optional(Type.String()),
    }),
    role: Type.String(),
  },
  { ref: 'schema1' },
)

export type Schema1 = Static<typeof Schema1Schema>

export const MemberSchema = Schema1Schema

export type Member = Static<typeof MemberSchema>

export const NetworkGroupSchema = Type.Any({ ref: 'NetworkGroup' })

export type NetworkGroup = Static<typeof NetworkGroupSchema>

export const OVDHttpRequestContextSchema = Type.Any({ ref: 'OVDHttpRequestContext' })

export type OVDHttpRequestContext = Static<typeof OVDHttpRequestContextSchema>

export const OrganisationSchema = Type.Object(
  {
    VAT: Type.String(),
    address: Type.String(),
    avatar: Type.String(),
    city: Type.String(),
    company: Type.String(),
    country: Type.String(),
    description: Type.String(),
    id: Type.String(),
    name: Type.String(),
    vatState: Type.String(),
    zipcode: Type.String(),
  },
  { ref: 'Organisation' },
)

export type Organisation = Static<typeof OrganisationSchema>

export const PaymentDataSchema = Type.Object(
  {
    deviceData: Type.Optional(Type.String()),
    token: Type.String(),
    type: Type.Union([Type.Literal('NEW_CARD'), Type.Literal('EXISTING_CARD')]),
  },
  { ref: 'PaymentData' },
)

export type PaymentData = Static<typeof PaymentDataSchema>

export const PaymentProviderSchema = Type.Object(
  {
    comingSoon: Type.Optional(Type.Boolean({ default: false })),
    imgUrl: Type.String(),
    name: Type.String(),
    title: Type.String(),
  },
  { ref: 'Payment_Provider' },
)

export type PaymentProvider = Static<typeof PaymentProviderSchema>

export const PeerSchema = Type.Any({ ref: 'Peer' })

export type Peer = Static<typeof PeerSchema>

export const ProvisionRequestSchema = Type.Any({ ref: 'ProvisionRequest' })

export type ProvisionRequest = Static<typeof ProvisionRequestSchema>

export const RightsSchema = Type.Object(
  { description: Type.String(), name: Type.String() },
  { ref: 'Rights' },
)

export type Rights = Static<typeof RightsSchema>

export const SecretSchema = Type.Object(
  { secret: Type.String(), value: Type.String() },
  { ref: 'Secret' },
)

export type Secret = Static<typeof SecretSchema>

export const SsoSchema = Type.Object(
  {
    email: Type.String(),
    id: Type.String(),
    'nav-data': Type.String(),
    timestamp: Type.String({ format: 'date' }),
    token: Type.String(),
    url: Type.String(),
  },
  { ref: 'Sso' },
)

export type Sso = Static<typeof SsoSchema>

export const SummarySchema = Type.Object(
  {
    organisations: Type.Array(
      Type.Object({
        addons: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String()),
              logoUrl: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              providerId: Type.Optional(Type.String()),
            }),
          ),
        ),
        applications: Type.Optional(
          Type.Array(
            Type.Object({
              archived: Type.Optional(Type.Boolean({ default: false })),
              commit: Type.Optional(Type.String()),
              id: Type.Optional(Type.String()),
              instanceType: Type.Optional(Type.String()),
              instanceVariant: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              state: Type.Optional(Type.String()),
              variantSlug: Type.Optional(Type.String()),
            }),
          ),
        ),
        avatar: Type.Optional(Type.String()),
        consumers: Type.Optional(
          Type.Array(
            Type.Object({
              key: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              picture: Type.Optional(Type.String()),
            }),
          ),
        ),
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        providers: Type.Optional(Type.Array(Type.String())),
        role: Type.Optional(Type.String()),
      }),
    ),
    user: Type.Object({
      addons: Type.Array(
        Type.Object({
          id: Type.Optional(Type.String()),
          logoUrl: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          providerId: Type.Optional(Type.String()),
        }),
      ),
      admin: Type.Optional(Type.Boolean({ default: false })),
      applications: Type.Array(
        Type.Object({
          archived: Type.Optional(Type.Boolean({ default: false })),
          commit: Type.Optional(Type.String()),
          id: Type.Optional(Type.String()),
          instanceType: Type.Optional(Type.String()),
          instanceVariant: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
          variantSlug: Type.Optional(Type.String()),
        }),
      ),
      avatar: Type.String(),
      consumers: Type.Optional(
        Type.Array(
          Type.Object({
            key: Type.Optional(Type.String()),
            name: Type.Optional(Type.String()),
            picture: Type.Optional(Type.String()),
          }),
        ),
      ),
      id: Type.String(),
      lang: Type.String(),
      name: Type.String(),
    }),
  },
  { ref: 'Summary' },
)

export type Summary = Static<typeof SummarySchema>

export const SupernovaInstanceViewSchema = Type.Object(
  {
    appId: Type.Optional(Type.String({ description: 'Identifier of running app/add-on' })),
    appPort: Type.Number({ description: "Port of the HV that's redirected to 8080 on VM" }),
    commitId: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.Number({ description: 'Integer unix timestamp' })),
    deployId: Type.Optional(Type.String()),
    deployNumber: Type.Optional(Type.Number()),
    displayName: Type.Optional(
      Type.String({ description: 'Generated PokéName. This name is generated from the uuid.' }),
    ),
    flavor: Type.Object(
      {
        cpus: Type.Optional(Type.Number()),
        mem: Type.Optional(Type.Number()),
        name: Type.Optional(Type.String({ description: 'Name of flavor. For indication only.' })),
        price: Type.Optional(Type.Number()),
      },
      { description: 'The instance "flavor": memory, cpu, disk size…' },
    ),
    hv: Type.String({ description: 'String name of hv.' }),
    image: Type.String({ description: 'Base system image. E.g. java-20181030, node-20180912…' }),
    instanceNumber: Type.Optional(Type.Number()),
    internalIP: Type.Optional(Type.String()),
    ip: Type.String({ description: 'Public IP of the HV' }),
    ownerId: Type.Optional(
      Type.String({ description: 'Identifier of the owner of the app/add-on running' }),
    ),
    source: Type.String({ description: 'Who/what started this instance? E.g. "app", "cli"' }),
    sshPort: Type.Optional(
      Type.Number({ description: "Port of the HV that's redirected to 22 on VM" }),
    ),
    state: Type.Optional(Type.String()),
    uuid: Type.String(),
    zabbixPort: Type.Number({ description: "Port of the HV that's redirected to 10050 on VM" }),
    zone: Type.Optional(Type.String()),
  },
  {
    ref: 'SupernovaInstanceView',
    examples: [
      '{\n  "uuid": "19d21edb-a343-49e7-8aa6-9d87c7e272b8",\n  "displayName": "Sizzling spewpa",\n  "appId": "app_2b5ad0bb-4bd7-4180-80b9-0459e98364f3",\n  "ownerId": "orga_0d221ceb-1b50-4994-a8d9-babb3cceef02",\n  "flavor": {\n    "name": "nano",\n    "mem": 512,\n    "cpus": 1,\n    "price": 0.1431844215\n  },\n  "ip": "65.10.142.94",\n  "appPort": 18605,\n  "zabbixPort": 28605,\n  "sshPort": 48605,\n  "hv": "hv-par2-049",\n  "image": "java-20181029",\n  "state": "UP",\n  "commitId": "43a4ba1726e26f039654dcd3916f61c612802947",\n  "deployNumber": 107,\n  "deployId": "deployment_cad0cf75-38e2-4dc8-b1be-ea869862bb69",\n  "source": "apps",\n  "zone": "par",\n  "internalIP": "10.6.123.92",\n  "createdAt": 1540921810532,\n  "instanceNumber": 0\n}',
    ],
  },
)

export type SupernovaInstanceView = Static<typeof SupernovaInstanceViewSchema>

export const TokenSchema = Type.Object(
  {
    consumer: ConsumerSchema,
    creationDate: Type.Integer(),
    lastUtilisation: Type.String(),
    rights: RightsSchema,
    token: Type.String(),
  },
  { ref: 'Token' },
)

export type Token = Static<typeof TokenSchema>

export const TransactionIdSchema = Type.Object(
  { transactionId: Type.String({ description: 'The transaction Id' }) },
  { ref: 'Transaction_Id', description: 'A simple transaction id' },
)

export type TransactionId = Static<typeof TransactionIdSchema>

export const UserSchema = Type.Object(
  {
    address: Type.String({ description: 'The address of the user' }),
    admin: Type.Optional(
      Type.Boolean({ description: 'Is the user an administrator ?', default: false }),
    ),
    avatar: Type.String({ description: "The location of the user's avatar" }),
    canPay: Type.Optional(Type.Boolean({ description: 'Does the user can pay ?', default: false })),
    city: Type.String({ description: 'The city of the user' }),
    country: Type.String({ description: 'The country of the user' }),
    creationDate: Type.Integer({ description: 'The creation timestamp of the user' }),
    email: Type.String({ description: 'The email of the user' }),
    emailValidated: Type.Optional(
      Type.Boolean({ description: 'Does the user email is validate', default: false }),
    ),
    hasPassword: Type.Optional(Type.Boolean({ default: false })),
    id: Type.String({ description: 'The id of the user : `user_${uuid}`' }),
    lang: Type.String({ description: 'The lang of the user' }),
    name: Type.String({ description: 'The name of the user' }),
    oauthApps: Type.Array(Type.String(), { description: 'The list of token oauth' }),
    phone: Type.String({ description: 'The phone of the user' }),
    preferredMFA: Type.Optional(Type.String()),
    zipcode: Type.String({ description: 'The zipcode of the user' }),
  },
  { ref: 'User', description: 'A user representation' },
)

export type User = Static<typeof UserSchema>

export const WannabeAddonSchema = Type.Object(
  {
    name: Type.String(),
    payment: PaymentDataSchema,
    plan: Type.String(),
    providerId: Type.String({ description: '' }),
    region: Type.String(),
  },
  { ref: 'WannabeAddon' },
)

export type WannabeAddon = Static<typeof WannabeAddonSchema>

export const WannabeAddonBillingSchema = Type.Object(
  { cost: Type.Number() },
  { ref: 'WannabeAddonBilling' },
)

export type WannabeAddonBilling = Static<typeof WannabeAddonBillingSchema>

export const WannabeAddonProviderAPIUrlSchema = Type.Object(
  { base_url: Type.String(), sso_url: Type.String() },
  { ref: 'WannabeAddonProviderAPIUrl' },
)

export type WannabeAddonProviderAPIUrl = Static<typeof WannabeAddonProviderAPIUrlSchema>

export const WannabeAddonProviderAPISchema = Type.Object(
  {
    config_vars: Type.Array(Type.String()),
    password: Type.String(),
    production: Type.Optional(WannabeAddonProviderAPIUrlSchema),
    regions: Type.Optional(Type.Array(Type.String())),
    sso_salt: Type.String(),
    test: Type.Optional(WannabeAddonProviderAPIUrlSchema),
  },
  { ref: 'WannabeAddonProviderAPI' },
)

export type WannabeAddonProviderAPI = Static<typeof WannabeAddonProviderAPISchema>

export const WannabeAddonProviderSchema = Type.Object(
  { api: WannabeAddonProviderAPISchema, id: Type.String(), name: Type.String() },
  { ref: 'WannabeAddonProvider' },
)

export type WannabeAddonProvider = Static<typeof WannabeAddonProviderSchema>

export const WannabeOauthAppSchema = Type.Object(
  { name: Type.Optional(Type.String()), owner: Type.Optional(Type.String()) },
  { ref: 'WannabeOauthApp' },
)

export type WannabeOauthApp = Static<typeof WannabeOauthAppSchema>

export const WannabeApplicationSchema = Type.Object(
  {
    archived: Type.Optional(Type.Boolean({ default: false })),
    cancelOnPush: Type.Optional(Type.Boolean({ default: false })),
    deploy: Type.String(),
    description: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean({ default: false })),
    favourite: Type.Optional(Type.Boolean({ default: false })),
    homogeneous: Type.Optional(Type.Boolean({ default: false })),
    instanceType: Type.Optional(Type.String()),
    instanceVariant: Type.Optional(Type.String()),
    instanceVersion: Type.Optional(Type.String()),
    maxFlavor: Type.Optional(Type.String()),
    maxInstances: Type.Integer(),
    minFlavor: Type.Optional(Type.String()),
    minInstances: Type.Integer(),
    name: Type.String(),
    oauthApp: Type.Optional(WannabeOauthAppSchema),
    oauthAppId: Type.Optional(Type.String()),
    oauthService: Type.Optional(Type.String()),
    separateBuild: Type.Optional(Type.Boolean({ default: false })),
    shutdownable: Type.Optional(Type.Boolean({ default: false })),
    stickySessions: Type.Optional(Type.Boolean({ default: false })),
    tags: Type.Optional(Type.Array(Type.String())),
    zone: Type.String(),
  },
  { ref: 'WannabeApplication' },
)

export type WannabeApplication = Static<typeof WannabeApplicationSchema>

export const WannabeConsumerSchema = Type.Object(
  {
    baseUrl: URLSchema,
    description: Type.Optional(Type.String()),
    name: Type.String(),
    picture: Type.Optional(Type.String({ description: '' })),
    rights: Type.Object({
      activated: Type.Optional(Type.Boolean({ default: false })),
      right: Type.String(),
    }),
    url: URLSchema,
  },
  { ref: 'WannabeConsumer' },
)

export type WannabeConsumer = Static<typeof WannabeConsumerSchema>

export const WannabeEnvVarSchema = Type.Any({ ref: 'WannabeEnvVar' })

export type WannabeEnvVar = Static<typeof WannabeEnvVarSchema>

export const WannabeExternalPeerSchema = Type.Any({ ref: 'WannabeExternalPeer' })

export type WannabeExternalPeer = Static<typeof WannabeExternalPeerSchema>

export const WannabeFeatureSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.String({ description: 'BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE' }),
  },
  { ref: 'WannabeFeature' },
)

export type WannabeFeature = Static<typeof WannabeFeatureSchema>

export const Schema2Schema = Type.Object(
  { email: Type.String(), job: Type.Optional(Type.String()), role: Type.String() },
  { ref: 'schema2' },
)

export type Schema2 = Static<typeof Schema2Schema>

export const WannabeMemberSchema = Schema2Schema

export type WannabeMember = Static<typeof WannabeMemberSchema>

export const WannabeNetworkGroupSchema = Type.Any({ ref: 'WannabeNetworkGroup' })

export type WannabeNetworkGroup = Static<typeof WannabeNetworkGroupSchema>

export const WannabeOrganisationSchema = Type.Object(
  {
    VAT: Type.Optional(Type.String()),
    address: Type.Optional(Type.String({ description: 'The address of the organisation.' })),
    city: Type.Optional(Type.String({ description: 'The city of the organisation.' })),
    company: Type.Optional(Type.String({ description: "The company's name of the organisation." })),
    country: Type.Optional(Type.String({ description: 'The country of the organisation.' })),
    description: Type.String({ description: 'The description of the organisation.' }),
    name: Type.String({ description: 'The name of the organisation.' }),
    zipcode: Type.Optional(Type.String({ description: "The zipcode of the city's organisation." })),
  },
  { ref: 'WannabeOrganisation' },
)

export type WannabeOrganisation = Static<typeof WannabeOrganisationSchema>

export const WannabePlanFeatureSchema = Type.Object(
  { name: Type.String(), type: Type.String(), value: Type.String() },
  { ref: 'WannabePlanFeature' },
)

export type WannabePlanFeature = Static<typeof WannabePlanFeatureSchema>

export const WannabePlanSchema = Type.Object(
  {
    features: Type.Array(WannabePlanFeatureSchema),
    name: Type.String(),
    price: Type.Integer(),
    slug: Type.String(),
  },
  { ref: 'WannabePlan' },
)

export type WannabePlan = Static<typeof WannabePlanSchema>

export const WannabeUserSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    email: Type.String({ description: '' }),
    lang: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    password: Type.String(),
    phone: Type.Optional(Type.String()),
    terms: Type.Optional(Type.Boolean({ default: false })),
    zipcode: Type.Optional(Type.String()),
  },
  { ref: 'WannabeUser', description: '' },
)

export type WannabeUser = Static<typeof WannabeUserSchema>

export const WireGuardConfigurationSchema = Type.Any({ ref: 'WireGuardConfiguration' })

export type WireGuardConfiguration = Static<typeof WireGuardConfigurationSchema>

export const ZoneSchema = Type.Object(
  {
    correspondingRegion: Type.String(),
    internal: Type.Optional(Type.Boolean({ default: false })),
    name: Type.String(),
  },
  { ref: 'Zone' },
)

export type Zone = Static<typeof ZoneSchema>

export const BodyRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(BodySchema)) } },
  required: true,
}
export const VhostRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(VhostSchema)) } },
  required: true,
}
export const WannabeAddonRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WannabeAddonSchema)) } },
  required: true,
}
export const WannabeAddonProviderRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WannabeAddonProviderSchema)) },
  },
  required: true,
}
export const WannabeApplicationRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WannabeApplicationSchema)) },
  },
  required: true,
}
export const WannabeConsumerRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WannabeConsumerSchema)) } },
  required: true,
}
export const WannabeEnvRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WannabeEnvSchema)) } },
  required: true,
}
export const WannabeMemberRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(Schema2Schema)) } },
  required: true,
}
export const WannabeOrganisationRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(WannabeOrganisationSchema)) },
  },
  required: true,
}
export const WannabePlanRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WannabePlanSchema)) } },
  required: true,
}
export const WannabeUserRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WannabeUserSchema)) } },
  required: true,
}
export const DeleteMatomoRequestBody = {
  content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
}
export const ListNetworkGroupsRequestBody = {
  content: { '*/*': { schema: resolver(toStandardSchemaV1(OVDHttpRequestContextSchema)) } },
}

export const AcceptedResponse = { description: '' }
export const BadRequestResponse = { description: '' }
export const MemberNotFoundResponse = { description: '' }
export const NetworkGroupNotFoundResponse = { description: '' }
export const PeerNotFoundResponse = { description: '' }
export const UnauthorizedResponse = { description: '' }

export const NetworkGroupLabelAlreadyTakenExample = {}
