import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const AccountFeaturesSchema = Type.Object(
  {
    supportMultipleContainers: Type.Optional(
      Type.Boolean({ description: 'Whether this Account supports multiple Containers.' }),
    ),
    supportUserPermissions: Type.Optional(
      Type.Boolean({
        description: 'Whether this Account supports user permissions managed by GTM.',
      }),
    ),
  },
  { ref: 'AccountFeatures' },
)

export type AccountFeatures = Static<typeof AccountFeaturesSchema>

export const AccountSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'The Account ID uniquely identifies the GTM Account.' }),
    ),
    features: Type.Optional(AccountFeaturesSchema),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the GTM Account as computed at storage time. This value is recomputed whenever the account is modified.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Account display name. @mutable tagmanager.accounts.create @mutable tagmanager.accounts.update',
      }),
    ),
    path: Type.Optional(Type.String({ description: "GTM Account's API relative path." })),
    shareData: Type.Optional(
      Type.Boolean({
        description:
          'Whether the account shares data anonymously with Google and others. This flag enables benchmarking by sharing your data in an anonymous form. Google will remove all identifiable information about your website, combine the data with hundreds of other anonymous sites and report aggregate trends in the benchmarking service. @mutable tagmanager.accounts.create @mutable tagmanager.accounts.update',
      }),
    ),
    tagManagerUrl: Type.Optional(
      Type.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
  },
  { ref: 'Account', description: 'Represents a Google Tag Manager Account.' },
)

export type Account = Static<typeof AccountSchema>

export const AccountAccessSchema = Type.Object(
  {
    permission: Type.Optional(
      Type.Union(
        [
          Type.Literal('accountPermissionUnspecified'),
          Type.Literal('noAccess'),
          Type.Literal('user'),
          Type.Literal('admin'),
        ],
        {
          description:
            'Whether the user has no access, user access, or admin access to an account. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
        },
      ),
    ),
  },
  {
    ref: 'AccountAccess',
    description: 'Defines the Google Tag Manager Account access permissions.',
  },
)

export type AccountAccess = Static<typeof AccountAccessSchema>

export const BuiltInVariableSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'GTM Account ID.' })),
    containerId: Type.Optional(Type.String({ description: 'GTM Container ID.' })),
    name: Type.Optional(
      Type.String({
        description: 'Name of the built-in variable to be used to refer to the built-in variable.',
      }),
    ),
    path: Type.Optional(Type.String({ description: "GTM BuiltInVariable's API relative path." })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('builtInVariableTypeUnspecified'),
          Type.Literal('pageUrl'),
          Type.Literal('pageHostname'),
          Type.Literal('pagePath'),
          Type.Literal('referrer'),
          Type.Literal('event'),
          Type.Literal('clickElement'),
          Type.Literal('clickClasses'),
          Type.Literal('clickId'),
          Type.Literal('clickTarget'),
          Type.Literal('clickUrl'),
          Type.Literal('clickText'),
          Type.Literal('firstPartyServingUrl'),
          Type.Literal('formElement'),
          Type.Literal('formClasses'),
          Type.Literal('formId'),
          Type.Literal('formTarget'),
          Type.Literal('formUrl'),
          Type.Literal('formText'),
          Type.Literal('errorMessage'),
          Type.Literal('errorUrl'),
          Type.Literal('errorLine'),
          Type.Literal('newHistoryUrl'),
          Type.Literal('oldHistoryUrl'),
          Type.Literal('newHistoryFragment'),
          Type.Literal('oldHistoryFragment'),
          Type.Literal('newHistoryState'),
          Type.Literal('oldHistoryState'),
          Type.Literal('historySource'),
          Type.Literal('containerVersion'),
          Type.Literal('debugMode'),
          Type.Literal('randomNumber'),
          Type.Literal('containerId'),
          Type.Literal('appId'),
          Type.Literal('appName'),
          Type.Literal('appVersionCode'),
          Type.Literal('appVersionName'),
          Type.Literal('language'),
          Type.Literal('osVersion'),
          Type.Literal('platform'),
          Type.Literal('sdkVersion'),
          Type.Literal('deviceName'),
          Type.Literal('resolution'),
          Type.Literal('advertiserId'),
          Type.Literal('advertisingTrackingEnabled'),
          Type.Literal('htmlId'),
          Type.Literal('environmentName'),
          Type.Literal('ampBrowserLanguage'),
          Type.Literal('ampCanonicalPath'),
          Type.Literal('ampCanonicalUrl'),
          Type.Literal('ampCanonicalHost'),
          Type.Literal('ampReferrer'),
          Type.Literal('ampTitle'),
          Type.Literal('ampClientId'),
          Type.Literal('ampClientTimezone'),
          Type.Literal('ampClientTimestamp'),
          Type.Literal('ampClientScreenWidth'),
          Type.Literal('ampClientScreenHeight'),
          Type.Literal('ampClientScrollX'),
          Type.Literal('ampClientScrollY'),
          Type.Literal('ampClientMaxScrollX'),
          Type.Literal('ampClientMaxScrollY'),
          Type.Literal('ampTotalEngagedTime'),
          Type.Literal('ampPageViewId'),
          Type.Literal('ampPageLoadTime'),
          Type.Literal('ampPageDownloadTime'),
          Type.Literal('ampGtmEvent'),
          Type.Literal('eventName'),
          Type.Literal('firebaseEventParameterCampaign'),
          Type.Literal('firebaseEventParameterCampaignAclid'),
          Type.Literal('firebaseEventParameterCampaignAnid'),
          Type.Literal('firebaseEventParameterCampaignClickTimestamp'),
          Type.Literal('firebaseEventParameterCampaignContent'),
          Type.Literal('firebaseEventParameterCampaignCp1'),
          Type.Literal('firebaseEventParameterCampaignGclid'),
          Type.Literal('firebaseEventParameterCampaignSource'),
          Type.Literal('firebaseEventParameterCampaignTerm'),
          Type.Literal('firebaseEventParameterCurrency'),
          Type.Literal('firebaseEventParameterDynamicLinkAcceptTime'),
          Type.Literal('firebaseEventParameterDynamicLinkLinkid'),
          Type.Literal('firebaseEventParameterNotificationMessageDeviceTime'),
          Type.Literal('firebaseEventParameterNotificationMessageId'),
          Type.Literal('firebaseEventParameterNotificationMessageName'),
          Type.Literal('firebaseEventParameterNotificationMessageTime'),
          Type.Literal('firebaseEventParameterNotificationTopic'),
          Type.Literal('firebaseEventParameterPreviousAppVersion'),
          Type.Literal('firebaseEventParameterPreviousOsVersion'),
          Type.Literal('firebaseEventParameterPrice'),
          Type.Literal('firebaseEventParameterProductId'),
          Type.Literal('firebaseEventParameterQuantity'),
          Type.Literal('firebaseEventParameterValue'),
          Type.Literal('videoProvider'),
          Type.Literal('videoUrl'),
          Type.Literal('videoTitle'),
          Type.Literal('videoDuration'),
          Type.Literal('videoPercent'),
          Type.Literal('videoVisible'),
          Type.Literal('videoStatus'),
          Type.Literal('videoCurrentTime'),
          Type.Literal('scrollDepthThreshold'),
          Type.Literal('scrollDepthUnits'),
          Type.Literal('scrollDepthDirection'),
          Type.Literal('elementVisibilityRatio'),
          Type.Literal('elementVisibilityTime'),
          Type.Literal('elementVisibilityFirstTime'),
          Type.Literal('elementVisibilityRecentTime'),
          Type.Literal('requestPath'),
          Type.Literal('requestMethod'),
          Type.Literal('clientName'),
          Type.Literal('queryString'),
          Type.Literal('serverPageLocationUrl'),
          Type.Literal('serverPageLocationPath'),
          Type.Literal('serverPageLocationHostname'),
          Type.Literal('visitorRegion'),
        ],
        {
          description:
            'Type of built-in variable. @required.tagmanager.accounts.containers.workspaces.built_in_variable.update @mutable tagmanager.accounts.containers.workspaces.built_in_variable.update',
        },
      ),
    ),
    workspaceId: Type.Optional(Type.String({ description: 'GTM Workspace ID.' })),
  },
  {
    ref: 'BuiltInVariable',
    description:
      'Built-in variables are a special category of variables that are pre-created and non-customizable. They provide common functionality like accessing properties of the gtm data layer, monitoring clicks, or accessing elements of a page URL.',
  },
)

export type BuiltInVariable = Static<typeof BuiltInVariableSchema>

export const ParameterSchema = Type.Cyclic(
  {
    ParameterSchema: Type.Object(
      {
        key: Type.Optional(
          Type.String({
            description:
              'The named key that uniquely identifies a parameter. Required for top-level parameters, as well as map values. Ignored for list values. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
          }),
        ),
        list: Type.Optional(
          Type.Array(Type.Ref('ParameterSchema'), {
            description:
              "This list parameter's parameters (keys will be ignored). @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
          }),
        ),
        map: Type.Optional(
          Type.Array(Type.Ref('ParameterSchema'), {
            description:
              "This map parameter's parameters (must have keys; keys must be unique). @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('typeUnspecified'),
              Type.Literal('template'),
              Type.Literal('integer'),
              Type.Literal('boolean'),
              Type.Literal('list'),
              Type.Literal('map'),
              Type.Literal('triggerReference'),
              Type.Literal('tagReference'),
            ],
            {
              description:
                "The parameter type. Valid values are: - boolean: The value represents a boolean, represented as 'true' or 'false' - integer: The value represents a 64-bit signed integer value, in base 10 - list: A list of parameters should be specified - map: A map of parameters should be specified - template: The value represents any text; this can include variable references (even variable references that might return non-string types) - trigger_reference: The value represents a trigger, represented as the trigger id - tag_reference: The value represents a tag, represented as the tag name @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
            },
          ),
        ),
        value: Type.Optional(
          Type.String({
            description:
              'A parameter\'s value (may contain variable references such as "{{myVariable}}") as appropriate to the specified type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
          }),
        ),
      },
      { description: 'Represents a Google Tag Manager Parameter.' },
    ),
  },
  'ParameterSchema',
  { ref: 'Parameter' },
)

export type Parameter = Static<typeof ParameterSchema>

export const ClientSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'GTM Account ID.' })),
    clientId: Type.Optional(
      Type.String({ description: 'The Client ID uniquely identifies the GTM client.' }),
    ),
    containerId: Type.Optional(Type.String({ description: 'GTM Container ID.' })),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the GTM Client as computed at storage time. This value is recomputed whenever the client is modified.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Client display name. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
      }),
    ),
    notes: Type.Optional(
      Type.String({
        description:
          'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    parameter: Type.Optional(
      Type.Array(ParameterSchema, {
        description:
          "The client's parameters. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update",
      }),
    ),
    parentFolderId: Type.Optional(Type.String({ description: 'Parent folder id.' })),
    path: Type.Optional(Type.String({ description: "GTM client's API relative path." })),
    priority: Type.Optional(
      Type.Integer({
        description:
          'Priority determines relative firing order. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
      }),
    ),
    tagManagerUrl: Type.Optional(
      Type.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Client type. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
      }),
    ),
    workspaceId: Type.Optional(Type.String({ description: 'GTM Workspace ID.' })),
  },
  { ref: 'Client' },
)

export type Client = Static<typeof ClientSchema>

export const ConditionSchema = Type.Object(
  {
    parameter: Type.Optional(
      Type.Array(ParameterSchema, {
        description:
          "A list of named parameters (key/value), depending on the condition's type. Notes: - For binary operators, include parameters named arg0 and arg1 for specifying the left and right operands, respectively. - At this time, the left operand (arg0) must be a reference to a variable. - For case-insensitive Regex matching, include a boolean parameter named ignore_case that is set to true. If not specified or set to any other value, the matching will be case sensitive. - To negate an operator, include a boolean parameter named negate boolean parameter that is set to true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('conditionTypeUnspecified'),
          Type.Literal('equals'),
          Type.Literal('contains'),
          Type.Literal('startsWith'),
          Type.Literal('endsWith'),
          Type.Literal('matchRegex'),
          Type.Literal('greater'),
          Type.Literal('greaterOrEquals'),
          Type.Literal('less'),
          Type.Literal('lessOrEquals'),
          Type.Literal('cssSelector'),
          Type.Literal('urlMatches'),
        ],
        {
          description:
            'The type of operator for this condition. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        },
      ),
    ),
  },
  { ref: 'Condition', description: 'Represents a predicate.' },
)

export type Condition = Static<typeof ConditionSchema>

export const ContainerFeaturesSchema = Type.Object(
  {
    supportBuiltInVariables: Type.Optional(
      Type.Boolean({ description: 'Whether this Container supports built-in variables' }),
    ),
    supportClients: Type.Optional(
      Type.Boolean({ description: 'Whether this Container supports clients.' }),
    ),
    supportEnvironments: Type.Optional(
      Type.Boolean({ description: 'Whether this Container supports environments.' }),
    ),
    supportFolders: Type.Optional(
      Type.Boolean({ description: 'Whether this Container supports folders.' }),
    ),
    supportGtagConfigs: Type.Optional(
      Type.Boolean({ description: 'Whether this Container supports Google tag config.' }),
    ),
    supportTags: Type.Optional(
      Type.Boolean({ description: 'Whether this Container supports tags.' }),
    ),
    supportTemplates: Type.Optional(
      Type.Boolean({ description: 'Whether this Container supports templates.' }),
    ),
    supportTriggers: Type.Optional(
      Type.Boolean({ description: 'Whether this Container supports triggers.' }),
    ),
    supportUserPermissions: Type.Optional(
      Type.Boolean({
        description: 'Whether this Container supports user permissions managed by GTM.',
      }),
    ),
    supportVariables: Type.Optional(
      Type.Boolean({ description: 'Whether this Container supports variables.' }),
    ),
    supportVersions: Type.Optional(
      Type.Boolean({ description: 'Whether this Container supports Container versions.' }),
    ),
    supportWorkspaces: Type.Optional(
      Type.Boolean({ description: 'Whether this Container supports workspaces.' }),
    ),
    supportZones: Type.Optional(
      Type.Boolean({ description: 'Whether this Container supports zones.' }),
    ),
  },
  { ref: 'ContainerFeatures' },
)

export type ContainerFeatures = Static<typeof ContainerFeaturesSchema>

export const ContainerSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'GTM Account ID.' })),
    containerId: Type.Optional(
      Type.String({ description: 'The Container ID uniquely identifies the GTM Container.' }),
    ),
    domainName: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of domain names associated with the Container. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
      }),
    ),
    features: Type.Optional(ContainerFeaturesSchema),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the GTM Container as computed at storage time. This value is recomputed whenever the account is modified.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Container display name. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
      }),
    ),
    notes: Type.Optional(
      Type.String({
        description:
          'Container Notes. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
      }),
    ),
    path: Type.Optional(Type.String({ description: "GTM Container's API relative path." })),
    publicId: Type.Optional(Type.String({ description: 'Container Public ID.' })),
    tagIds: Type.Optional(
      Type.Array(Type.String(), { description: 'All Tag IDs that refer to this Container.' }),
    ),
    tagManagerUrl: Type.Optional(
      Type.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    taggingServerUrls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of server-side container URLs for the Container. If multiple URLs are provided, all URL paths must match. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
      }),
    ),
    usageContext: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('usageContextUnspecified'),
          Type.Literal('web'),
          Type.Literal('android'),
          Type.Literal('ios'),
          Type.Literal('androidSdk5'),
          Type.Literal('iosSdk5'),
          Type.Literal('amp'),
          Type.Literal('server'),
        ]),
        {
          description:
            'List of Usage Contexts for the Container. Valid values include: web, android, or ios. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
        },
      ),
    ),
  },
  {
    ref: 'Container',
    description:
      'Represents a Google Tag Manager Container, which specifies the platform tags will run on, manages workspaces, and retains container versions.',
  },
)

export type Container = Static<typeof ContainerSchema>

export const ContainerAccessSchema = Type.Object(
  {
    containerId: Type.Optional(
      Type.String({
        description:
          'GTM Container ID. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
      }),
    ),
    permission: Type.Optional(
      Type.Union(
        [
          Type.Literal('containerPermissionUnspecified'),
          Type.Literal('noAccess'),
          Type.Literal('read'),
          Type.Literal('edit'),
          Type.Literal('approve'),
          Type.Literal('publish'),
        ],
        {
          description:
            'List of Container permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
        },
      ),
    ),
  },
  {
    ref: 'ContainerAccess',
    description: 'Defines the Google Tag Manager Container access permissions.',
  },
)

export type ContainerAccess = Static<typeof ContainerAccessSchema>

export const GalleryReferenceSchema = Type.Object(
  {
    host: Type.Optional(
      Type.String({ description: 'The name of the host for the community gallery template.' }),
    ),
    isModified: Type.Optional(
      Type.Boolean({
        description: 'If a user has manually edited the community gallery template.',
      }),
    ),
    owner: Type.Optional(
      Type.String({ description: 'The name of the owner for the community gallery template.' }),
    ),
    repository: Type.Optional(
      Type.String({
        description: 'The name of the repository for the community gallery template.',
      }),
    ),
    signature: Type.Optional(
      Type.String({
        description:
          'The signature of the community gallery template as computed at import time. This value is recomputed whenever the template is updated from the gallery.',
      }),
    ),
    version: Type.Optional(
      Type.String({ description: 'The version of the community gallery template.' }),
    ),
  },
  {
    ref: 'GalleryReference',
    description:
      'Represents the link between a custom template and an entry on the Community Template Gallery site.',
  },
)

export type GalleryReference = Static<typeof GalleryReferenceSchema>

export const CustomTemplateSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'GTM Account ID.' })),
    containerId: Type.Optional(Type.String({ description: 'GTM Container ID.' })),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the GTM Custom Template as computed at storage time. This value is recomputed whenever the template is modified.',
      }),
    ),
    galleryReference: Type.Optional(GalleryReferenceSchema),
    name: Type.Optional(Type.String({ description: 'Custom Template display name.' })),
    path: Type.Optional(Type.String({ description: "GTM Custom Template's API relative path." })),
    tagManagerUrl: Type.Optional(
      Type.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    templateData: Type.Optional(
      Type.String({ description: 'The custom template in text format.' }),
    ),
    templateId: Type.Optional(
      Type.String({
        description: 'The Custom Template ID uniquely identifies the GTM custom template.',
      }),
    ),
    workspaceId: Type.Optional(Type.String({ description: 'GTM Workspace ID.' })),
  },
  {
    ref: 'CustomTemplate',
    description: "Represents a Google Tag Manager Custom Template's contents.",
  },
)

export type CustomTemplate = Static<typeof CustomTemplateSchema>

export const FolderSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'GTM Account ID.' })),
    containerId: Type.Optional(Type.String({ description: 'GTM Container ID.' })),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the GTM Folder as computed at storage time. This value is recomputed whenever the folder is modified.',
      }),
    ),
    folderId: Type.Optional(
      Type.String({ description: 'The Folder ID uniquely identifies the GTM Folder.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Folder display name. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
      }),
    ),
    notes: Type.Optional(
      Type.String({
        description:
          'User notes on how to apply this folder in the container. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
      }),
    ),
    path: Type.Optional(Type.String({ description: "GTM Folder's API relative path." })),
    tagManagerUrl: Type.Optional(
      Type.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    workspaceId: Type.Optional(Type.String({ description: 'GTM Workspace ID.' })),
  },
  { ref: 'Folder', description: 'Represents a Google Tag Manager Folder.' },
)

export type Folder = Static<typeof FolderSchema>

export const GtagConfigSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'Google tag account ID.' })),
    containerId: Type.Optional(Type.String({ description: 'Google tag container ID.' })),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the Google tag config as computed at storage time. This value is recomputed whenever the config is modified.',
      }),
    ),
    gtagConfigId: Type.Optional(
      Type.String({ description: 'The ID uniquely identifies the Google tag config.' }),
    ),
    parameter: Type.Optional(
      Type.Array(ParameterSchema, {
        description:
          "The Google tag config's parameters. @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update",
      }),
    ),
    path: Type.Optional(Type.String({ description: "Google tag config's API relative path." })),
    tagManagerUrl: Type.Optional(
      Type.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Google tag config type. @required tagmanager.accounts.containers.workspaces.gtag_config.create @required tagmanager.accounts.containers.workspaces.gtag_config.update @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update',
      }),
    ),
    workspaceId: Type.Optional(
      Type.String({
        description: 'Google tag workspace ID. Only used by GTM containers. Set to 0 otherwise.',
      }),
    ),
  },
  { ref: 'GtagConfig', description: 'Represents a Google tag configuration.' },
)

export type GtagConfig = Static<typeof GtagConfigSchema>

export const TagConsentSettingSchema = Type.Object(
  {
    consentStatus: Type.Optional(
      Type.Union([Type.Literal('notSet'), Type.Literal('notNeeded'), Type.Literal('needed')], {
        description:
          "The tag's consent status. If set to NEEDED, the runtime will check that the consent types specified by the consent_type field have been granted.",
      }),
    ),
    consentType: Type.Optional(ParameterSchema),
  },
  { ref: 'TagConsentSetting' },
)

export type TagConsentSetting = Static<typeof TagConsentSettingSchema>

export const SetupTagSchema = Type.Object(
  {
    stopOnSetupFailure: Type.Optional(
      Type.Boolean({
        description:
          'If true, fire the main tag if and only if the setup tag fires successfully. If false, fire the main tag regardless of setup tag firing status.',
      }),
    ),
    tagName: Type.Optional(Type.String({ description: 'The name of the setup tag.' })),
  },
  {
    ref: 'SetupTag',
    description:
      'Represents a reference to atag that fires before another tag in order to set up dependencies.',
  },
)

export type SetupTag = Static<typeof SetupTagSchema>

export const TeardownTagSchema = Type.Object(
  {
    stopTeardownOnFailure: Type.Optional(
      Type.Boolean({
        description:
          'If true, fire the teardown tag if and only if the main tag fires successfully. If false, fire the teardown tag regardless of main tag firing status.',
      }),
    ),
    tagName: Type.Optional(Type.String({ description: 'The name of the teardown tag.' })),
  },
  {
    ref: 'TeardownTag',
    description:
      'Represents a tag that fires after another tag in order to tear down dependencies.',
  },
)

export type TeardownTag = Static<typeof TeardownTagSchema>

export const TagSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'GTM Account ID.' })),
    blockingRuleId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Blocking rule IDs. If any of the listed rules evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    blockingTriggerId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Blocking trigger IDs. If any of the listed triggers evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    consentSettings: Type.Optional(TagConsentSettingSchema),
    containerId: Type.Optional(Type.String({ description: 'GTM Container ID.' })),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the GTM Tag as computed at storage time. This value is recomputed whenever the tag is modified.',
      }),
    ),
    firingRuleId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Firing rule IDs. A tag will fire when any of the listed rules are true and all of its blockingRuleIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    firingTriggerId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Firing trigger IDs. A tag will fire when any of the listed triggers are true and all of its blockingTriggerIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    liveOnly: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, this tag will only fire in the live environment (e.g. not in preview or debug mode). @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    monitoringMetadata: Type.Optional(ParameterSchema),
    monitoringMetadataTagNameKey: Type.Optional(
      Type.String({
        description:
          'If non-empty, then the tag display name will be included in the monitoring metadata map using the key specified. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Tag display name. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    notes: Type.Optional(
      Type.String({
        description:
          'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    parameter: Type.Optional(
      Type.Array(ParameterSchema, {
        description:
          "The tag's parameters. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
      }),
    ),
    parentFolderId: Type.Optional(Type.String({ description: 'Parent folder id.' })),
    path: Type.Optional(Type.String({ description: "GTM Tag's API relative path." })),
    paused: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the tag is paused, which prevents the tag from firing. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    priority: Type.Optional(ParameterSchema),
    scheduleEndMs: Type.Optional(
      Type.String({
        description:
          'The end timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    scheduleStartMs: Type.Optional(
      Type.String({
        description:
          'The start timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    setupTag: Type.Optional(
      Type.Array(SetupTagSchema, {
        description: 'The list of setup tags. Currently we only allow one.',
      }),
    ),
    tagFiringOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('tagFiringOptionUnspecified'),
          Type.Literal('unlimited'),
          Type.Literal('oncePerEvent'),
          Type.Literal('oncePerLoad'),
        ],
        { description: 'Option to fire this tag.' },
      ),
    ),
    tagId: Type.Optional(
      Type.String({ description: 'The Tag ID uniquely identifies the GTM Tag.' }),
    ),
    tagManagerUrl: Type.Optional(
      Type.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    teardownTag: Type.Optional(
      Type.Array(TeardownTagSchema, {
        description: 'The list of teardown tags. Currently we only allow one.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'GTM Tag Type. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    workspaceId: Type.Optional(Type.String({ description: 'GTM Workspace ID.' })),
  },
  { ref: 'Tag', description: 'Represents a Google Tag Manager Tag.' },
)

export type Tag = Static<typeof TagSchema>

export const TriggerSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'GTM Account ID.' })),
    autoEventFilter: Type.Optional(
      Type.Array(ConditionSchema, {
        description:
          'Used in the case of auto event tracking. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      }),
    ),
    checkValidation: Type.Optional(ParameterSchema),
    containerId: Type.Optional(Type.String({ description: 'GTM Container ID.' })),
    continuousTimeMinMilliseconds: Type.Optional(ParameterSchema),
    customEventFilter: Type.Optional(
      Type.Array(ConditionSchema, {
        description:
          'Used in the case of custom event, which is fired iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      }),
    ),
    eventName: Type.Optional(ParameterSchema),
    filter: Type.Optional(
      Type.Array(ConditionSchema, {
        description:
          'The trigger will only fire iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      }),
    ),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the GTM Trigger as computed at storage time. This value is recomputed whenever the trigger is modified.',
      }),
    ),
    horizontalScrollPercentageList: Type.Optional(ParameterSchema),
    interval: Type.Optional(ParameterSchema),
    intervalSeconds: Type.Optional(ParameterSchema),
    limit: Type.Optional(ParameterSchema),
    maxTimerLengthSeconds: Type.Optional(ParameterSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Trigger display name. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      }),
    ),
    notes: Type.Optional(
      Type.String({
        description:
          'User notes on how to apply this trigger in the container. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      }),
    ),
    parameter: Type.Optional(
      Type.Array(ParameterSchema, {
        description:
          'Additional parameters. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      }),
    ),
    parentFolderId: Type.Optional(Type.String({ description: 'Parent folder id.' })),
    path: Type.Optional(Type.String({ description: "GTM Trigger's API relative path." })),
    selector: Type.Optional(ParameterSchema),
    tagManagerUrl: Type.Optional(
      Type.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    totalTimeMinMilliseconds: Type.Optional(ParameterSchema),
    triggerId: Type.Optional(
      Type.String({ description: 'The Trigger ID uniquely identifies the GTM Trigger.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('eventTypeUnspecified'),
          Type.Literal('pageview'),
          Type.Literal('domReady'),
          Type.Literal('windowLoaded'),
          Type.Literal('customEvent'),
          Type.Literal('triggerGroup'),
          Type.Literal('init'),
          Type.Literal('consentInit'),
          Type.Literal('serverPageview'),
          Type.Literal('always'),
          Type.Literal('firebaseAppException'),
          Type.Literal('firebaseAppUpdate'),
          Type.Literal('firebaseCampaign'),
          Type.Literal('firebaseFirstOpen'),
          Type.Literal('firebaseInAppPurchase'),
          Type.Literal('firebaseNotificationDismiss'),
          Type.Literal('firebaseNotificationForeground'),
          Type.Literal('firebaseNotificationOpen'),
          Type.Literal('firebaseNotificationReceive'),
          Type.Literal('firebaseOsUpdate'),
          Type.Literal('firebaseSessionStart'),
          Type.Literal('firebaseUserEngagement'),
          Type.Literal('formSubmission'),
          Type.Literal('click'),
          Type.Literal('linkClick'),
          Type.Literal('jsError'),
          Type.Literal('historyChange'),
          Type.Literal('timer'),
          Type.Literal('ampClick'),
          Type.Literal('ampTimer'),
          Type.Literal('ampScroll'),
          Type.Literal('ampVisibility'),
          Type.Literal('youTubeVideo'),
          Type.Literal('scrollDepth'),
          Type.Literal('elementVisibility'),
        ],
        {
          description:
            'Defines the data layer event that causes this trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        },
      ),
    ),
    uniqueTriggerId: Type.Optional(ParameterSchema),
    verticalScrollPercentageList: Type.Optional(ParameterSchema),
    visibilitySelector: Type.Optional(ParameterSchema),
    visiblePercentageMax: Type.Optional(ParameterSchema),
    visiblePercentageMin: Type.Optional(ParameterSchema),
    waitForTags: Type.Optional(ParameterSchema),
    waitForTagsTimeout: Type.Optional(ParameterSchema),
    workspaceId: Type.Optional(Type.String({ description: 'GTM Workspace ID.' })),
  },
  { ref: 'Trigger', description: 'Represents a Google Tag Manager Trigger' },
)

export type Trigger = Static<typeof TriggerSchema>

export const VariableFormatValueSchema = Type.Object(
  {
    caseConversionType: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('lowercase'), Type.Literal('uppercase')], {
        description:
          'The option to convert a string-type variable value to either lowercase or uppercase.',
      }),
    ),
    convertFalseToValue: Type.Optional(ParameterSchema),
    convertNullToValue: Type.Optional(ParameterSchema),
    convertTrueToValue: Type.Optional(ParameterSchema),
    convertUndefinedToValue: Type.Optional(ParameterSchema),
  },
  { ref: 'VariableFormatValue' },
)

export type VariableFormatValue = Static<typeof VariableFormatValueSchema>

export const VariableSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'GTM Account ID.' })),
    containerId: Type.Optional(Type.String({ description: 'GTM Container ID.' })),
    disablingTriggerId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'For mobile containers only: A list of trigger IDs for disabling conditional variables; the variable is enabled if one of the enabling trigger is true while all the disabling trigger are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      }),
    ),
    enablingTriggerId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'For mobile containers only: A list of trigger IDs for enabling conditional variables; the variable is enabled if one of the enabling triggers is true while all the disabling triggers are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      }),
    ),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the GTM Variable as computed at storage time. This value is recomputed whenever the variable is modified.',
      }),
    ),
    formatValue: Type.Optional(VariableFormatValueSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Variable display name. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      }),
    ),
    notes: Type.Optional(
      Type.String({
        description:
          'User notes on how to apply this variable in the container. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      }),
    ),
    parameter: Type.Optional(
      Type.Array(ParameterSchema, {
        description:
          "The variable's parameters. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update",
      }),
    ),
    parentFolderId: Type.Optional(Type.String({ description: 'Parent folder id.' })),
    path: Type.Optional(Type.String({ description: "GTM Variable's API relative path." })),
    scheduleEndMs: Type.Optional(
      Type.String({
        description:
          'The end timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      }),
    ),
    scheduleStartMs: Type.Optional(
      Type.String({
        description:
          'The start timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      }),
    ),
    tagManagerUrl: Type.Optional(
      Type.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'GTM Variable Type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      }),
    ),
    variableId: Type.Optional(
      Type.String({ description: 'The Variable ID uniquely identifies the GTM Variable.' }),
    ),
    workspaceId: Type.Optional(Type.String({ description: 'GTM Workspace ID.' })),
  },
  { ref: 'Variable', description: 'Represents a Google Tag Manager Variable.' },
)

export type Variable = Static<typeof VariableSchema>

export const ZoneBoundarySchema = Type.Object(
  {
    condition: Type.Optional(
      Type.Array(ConditionSchema, {
        description: 'The conditions that, when conjoined, make up the boundary.',
      }),
    ),
    customEvaluationTriggerId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Custom evaluation trigger IDs. A zone will evaluate its boundary conditions when any of the listed triggers are true.',
      }),
    ),
  },
  { ref: 'ZoneBoundary', description: "Represents a Zone's boundaries." },
)

export type ZoneBoundary = Static<typeof ZoneBoundarySchema>

export const ZoneChildContainerSchema = Type.Object(
  {
    nickname: Type.Optional(
      Type.String({ description: "The zone's nickname for the child container." }),
    ),
    publicId: Type.Optional(Type.String({ description: "The child container's public id." })),
  },
  { ref: 'ZoneChildContainer', description: 'Represents a child container of a Zone.' },
)

export type ZoneChildContainer = Static<typeof ZoneChildContainerSchema>

export const ZoneTypeRestrictionSchema = Type.Object(
  {
    enable: Type.Optional(
      Type.Boolean({ description: 'True if type restrictions have been enabled for this Zone.' }),
    ),
    whitelistedTypeId: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of type public ids that have been whitelisted for use in this Zone.',
      }),
    ),
  },
  { ref: 'ZoneTypeRestriction', description: "Represents a Zone's type restrictions." },
)

export type ZoneTypeRestriction = Static<typeof ZoneTypeRestrictionSchema>

export const ZoneSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'GTM Account ID.' })),
    boundary: Type.Optional(ZoneBoundarySchema),
    childContainer: Type.Optional(
      Type.Array(ZoneChildContainerSchema, {
        description: 'Containers that are children of this Zone.',
      }),
    ),
    containerId: Type.Optional(Type.String({ description: 'GTM Container ID.' })),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the GTM Zone as computed at storage time. This value is recomputed whenever the zone is modified.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Zone display name.' })),
    notes: Type.Optional(
      Type.String({ description: 'User notes on how to apply this zone in the container.' }),
    ),
    path: Type.Optional(Type.String({ description: "GTM Zone's API relative path." })),
    tagManagerUrl: Type.Optional(
      Type.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    typeRestriction: Type.Optional(ZoneTypeRestrictionSchema),
    workspaceId: Type.Optional(Type.String({ description: 'GTM Workspace ID.' })),
    zoneId: Type.Optional(
      Type.String({ description: 'The Zone ID uniquely identifies the GTM Zone.' }),
    ),
  },
  { ref: 'Zone', description: "Represents a Google Tag Manager Zone's contents." },
)

export type Zone = Static<typeof ZoneSchema>

export const ContainerVersionSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'GTM Account ID.' })),
    builtInVariable: Type.Optional(
      Type.Array(BuiltInVariableSchema, {
        description: 'The built-in variables in the container that this version was taken from.',
      }),
    ),
    client: Type.Optional(
      Type.Array(ClientSchema, {
        description: 'The clients in the container that this version was taken from.',
      }),
    ),
    container: Type.Optional(ContainerSchema),
    containerId: Type.Optional(Type.String({ description: 'GTM Container ID.' })),
    containerVersionId: Type.Optional(
      Type.String({
        description: 'The Container Version ID uniquely identifies the GTM Container Version.',
      }),
    ),
    customTemplate: Type.Optional(
      Type.Array(CustomTemplateSchema, {
        description: 'The custom templates in the container that this version was taken from.',
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'A value of true indicates this container version has been deleted.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Container version description. @mutable tagmanager.accounts.containers.versions.update',
      }),
    ),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the GTM Container Version as computed at storage time. This value is recomputed whenever the container version is modified.',
      }),
    ),
    folder: Type.Optional(
      Type.Array(FolderSchema, {
        description: 'The folders in the container that this version was taken from.',
      }),
    ),
    gtagConfig: Type.Optional(
      Type.Array(GtagConfigSchema, {
        description: 'The Google tag configs in the container that this version was taken from.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Container version display name. @mutable tagmanager.accounts.containers.versions.update',
      }),
    ),
    path: Type.Optional(Type.String({ description: "GTM Container Version's API relative path." })),
    tag: Type.Optional(
      Type.Array(TagSchema, {
        description: 'The tags in the container that this version was taken from.',
      }),
    ),
    tagManagerUrl: Type.Optional(
      Type.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    trigger: Type.Optional(
      Type.Array(TriggerSchema, {
        description: 'The triggers in the container that this version was taken from.',
      }),
    ),
    variable: Type.Optional(
      Type.Array(VariableSchema, {
        description: 'The variables in the container that this version was taken from.',
      }),
    ),
    zone: Type.Optional(
      Type.Array(ZoneSchema, {
        description: 'The zones in the container that this version was taken from.',
      }),
    ),
  },
  { ref: 'ContainerVersion', description: 'Represents a Google Tag Manager Container Version.' },
)

export type ContainerVersion = Static<typeof ContainerVersionSchema>

export const ContainerVersionHeaderSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'GTM Account ID.' })),
    containerId: Type.Optional(Type.String({ description: 'GTM Container ID.' })),
    containerVersionId: Type.Optional(
      Type.String({
        description: 'The Container Version ID uniquely identifies the GTM Container Version.',
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'A value of true indicates this container version has been deleted.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Container version display name.' })),
    numClients: Type.Optional(
      Type.String({ description: 'Number of clients in the container version.' }),
    ),
    numCustomTemplates: Type.Optional(
      Type.String({ description: 'Number of custom templates in the container version.' }),
    ),
    numGtagConfigs: Type.Optional(
      Type.String({ description: 'Number of Google tag configs in the container version.' }),
    ),
    numMacros: Type.Optional(
      Type.String({ description: 'Number of macros in the container version.' }),
    ),
    numRules: Type.Optional(
      Type.String({ description: 'Number of rules in the container version.' }),
    ),
    numTags: Type.Optional(
      Type.String({ description: 'Number of tags in the container version.' }),
    ),
    numTransformations: Type.Optional(
      Type.String({ description: 'Number of transformations in the container version.' }),
    ),
    numTriggers: Type.Optional(
      Type.String({ description: 'Number of triggers in the container version.' }),
    ),
    numVariables: Type.Optional(
      Type.String({ description: 'Number of variables in the container version.' }),
    ),
    numZones: Type.Optional(
      Type.String({ description: 'Number of zones in the container version.' }),
    ),
    path: Type.Optional(Type.String({ description: "GTM Container Version's API relative path." })),
  },
  {
    ref: 'ContainerVersionHeader',
    description: 'Represents a Google Tag Manager Container Version Header.',
  },
)

export type ContainerVersionHeader = Static<typeof ContainerVersionHeaderSchema>

export const CreateBuiltInVariableResponseSchema = Type.Object(
  {
    builtInVariable: Type.Optional(
      Type.Array(BuiltInVariableSchema, { description: 'List of created built-in variables.' }),
    ),
  },
  { ref: 'CreateBuiltInVariableResponse' },
)

export type CreateBuiltInVariableResponse = Static<typeof CreateBuiltInVariableResponseSchema>

export const CreateContainerVersionRequestVersionOptionsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the container version to be created.' }),
    ),
    notes: Type.Optional(
      Type.String({ description: 'The notes of the container version to be created.' }),
    ),
  },
  {
    ref: 'CreateContainerVersionRequestVersionOptions',
    description: 'Options for new container versions.',
  },
)

export type CreateContainerVersionRequestVersionOptions = Static<
  typeof CreateContainerVersionRequestVersionOptionsSchema
>

export const SyncStatusSchema = Type.Object(
  {
    mergeConflict: Type.Optional(
      Type.Boolean({ description: 'Synchornization operation detected a merge conflict.' }),
    ),
    syncError: Type.Optional(
      Type.Boolean({ description: 'An error occurred during the synchronization operation.' }),
    ),
  },
  { ref: 'SyncStatus', description: 'The status of a workspace after synchronization.' },
)

export type SyncStatus = Static<typeof SyncStatusSchema>

export const CreateContainerVersionResponseSchema = Type.Object(
  {
    compilerError: Type.Optional(Type.Boolean({ description: 'Compiler errors or not.' })),
    containerVersion: Type.Optional(ContainerVersionSchema),
    newWorkspacePath: Type.Optional(
      Type.String({
        description:
          'Auto generated workspace path created as a result of version creation. This field should only be populated if the created version was not a quick preview.',
      }),
    ),
    syncStatus: Type.Optional(SyncStatusSchema),
  },
  { ref: 'CreateContainerVersionResponse', description: 'Create container versions response.' },
)

export type CreateContainerVersionResponse = Static<typeof CreateContainerVersionResponseSchema>

export const DestinationSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'GTM Account ID.' })),
    containerId: Type.Optional(Type.String({ description: 'GTM Container ID.' })),
    destinationId: Type.Optional(Type.String({ description: 'Destination ID.' })),
    destinationLinkId: Type.Optional(
      Type.String({ description: 'The Destination link ID uniquely identifies the Destination.' }),
    ),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the Google Tag Destination as computed at storage time. This value is recomputed whenever the destination is modified.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Destination display name.' })),
    path: Type.Optional(Type.String({ description: "Destination's API relative path." })),
    tagManagerUrl: Type.Optional(
      Type.String({ description: 'Auto generated link to the tag manager UI.' }),
    ),
  },
  { ref: 'Destination', description: 'Represents a Google Tag Destination.' },
)

export type Destination = Static<typeof DestinationSchema>

export const EntitySchema = Type.Object(
  {
    changeStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('changeStatusUnspecified'),
          Type.Literal('none'),
          Type.Literal('added'),
          Type.Literal('deleted'),
          Type.Literal('updated'),
        ],
        { description: 'Represents how the entity has been changed in the workspace.' },
      ),
    ),
    client: Type.Optional(ClientSchema),
    folder: Type.Optional(FolderSchema),
    tag: Type.Optional(TagSchema),
    trigger: Type.Optional(TriggerSchema),
    variable: Type.Optional(VariableSchema),
  },
  {
    ref: 'Entity',
    description:
      'A workspace entity that may represent a tag, trigger, variable, or folder in addition to its status in the workspace.',
  },
)

export type Entity = Static<typeof EntitySchema>

export const EnvironmentSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'GTM Account ID.' })),
    authorizationCode: Type.Optional(
      Type.String({ description: 'The environment authorization code.' }),
    ),
    authorizationTimestamp: Type.Optional(
      Type.String({ description: 'The last update time-stamp for the authorization code.' }),
    ),
    containerId: Type.Optional(Type.String({ description: 'GTM Container ID.' })),
    containerVersionId: Type.Optional(
      Type.String({ description: 'Represents a link to a container version.' }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The environment description. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
      }),
    ),
    enableDebug: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not to enable debug by default for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
      }),
    ),
    environmentId: Type.Optional(
      Type.String({ description: 'GTM Environment ID uniquely identifies the GTM Environment.' }),
    ),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the GTM environment as computed at storage time. This value is recomputed whenever the environment is modified.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The environment display name. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
      }),
    ),
    path: Type.Optional(Type.String({ description: "GTM Environment's API relative path." })),
    tagManagerUrl: Type.Optional(
      Type.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('user'),
          Type.Literal('live'),
          Type.Literal('latest'),
          Type.Literal('workspace'),
        ],
        { description: 'The type of this environment.' },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Default preview page url for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
      }),
    ),
    workspaceId: Type.Optional(
      Type.String({ description: 'Represents a link to a quick preview of a workspace.' }),
    ),
  },
  {
    ref: 'Environment',
    description:
      'Represents a Google Tag Manager Environment. Note that a user can create, delete and update environments of type USER, but can only update the enable_debug and url fields of environments of other types.',
  },
)

export type Environment = Static<typeof EnvironmentSchema>

export const FolderEntitiesSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    tag: Type.Optional(
      Type.Array(TagSchema, { description: 'The list of tags inside the folder.' }),
    ),
    trigger: Type.Optional(
      Type.Array(TriggerSchema, { description: 'The list of triggers inside the folder.' }),
    ),
    variable: Type.Optional(
      Type.Array(VariableSchema, { description: 'The list of variables inside the folder.' }),
    ),
  },
  { ref: 'FolderEntities', description: "Represents a Google Tag Manager Folder's contents." },
)

export type FolderEntities = Static<typeof FolderEntitiesSchema>

export const GetContainerSnippetResponseSchema = Type.Object(
  { snippet: Type.Optional(Type.String({ description: 'Tagging snippet for a Container.' })) },
  { ref: 'GetContainerSnippetResponse' },
)

export type GetContainerSnippetResponse = Static<typeof GetContainerSnippetResponseSchema>

export const MergeConflictSchema = Type.Object(
  {
    entityInBaseVersion: Type.Optional(EntitySchema),
    entityInWorkspace: Type.Optional(EntitySchema),
  },
  { ref: 'MergeConflict', description: 'Represents a merge conflict.' },
)

export type MergeConflict = Static<typeof MergeConflictSchema>

export const GetWorkspaceStatusResponseSchema = Type.Object(
  {
    mergeConflict: Type.Optional(
      Type.Array(MergeConflictSchema, { description: 'The merge conflict after sync.' }),
    ),
    workspaceChange: Type.Optional(
      Type.Array(EntitySchema, {
        description: 'Entities that have been changed in the workspace.',
      }),
    ),
  },
  {
    ref: 'GetWorkspaceStatusResponse',
    description:
      'The changes that have occurred in the workspace since the base container version.',
  },
)

export type GetWorkspaceStatusResponse = Static<typeof GetWorkspaceStatusResponseSchema>

export const ListAccountsResponseSchema = Type.Object(
  {
    account: Type.Optional(
      Type.Array(AccountSchema, { description: 'List of GTM Accounts that a user has access to.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
  },
  { ref: 'ListAccountsResponse', description: 'List Accounts Response.' },
)

export type ListAccountsResponse = Static<typeof ListAccountsResponseSchema>

export const ListClientsResponseSchema = Type.Object(
  {
    client: Type.Optional(
      Type.Array(ClientSchema, { description: 'All GTM Clients of a GTM Container.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
  },
  { ref: 'ListClientsResponse' },
)

export type ListClientsResponse = Static<typeof ListClientsResponseSchema>

export const ListContainerVersionsResponseSchema = Type.Object(
  {
    containerVersionHeader: Type.Optional(
      Type.Array(ContainerVersionHeaderSchema, {
        description: 'All container version headers of a GTM Container.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
  },
  { ref: 'ListContainerVersionsResponse', description: 'List container versions response.' },
)

export type ListContainerVersionsResponse = Static<typeof ListContainerVersionsResponseSchema>

export const ListContainersResponseSchema = Type.Object(
  {
    container: Type.Optional(
      Type.Array(ContainerSchema, { description: 'All Containers of a GTM Account.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
  },
  { ref: 'ListContainersResponse', description: 'List Containers Response.' },
)

export type ListContainersResponse = Static<typeof ListContainersResponseSchema>

export const ListDestinationsResponseSchema = Type.Object(
  {
    destination: Type.Optional(
      Type.Array(DestinationSchema, { description: 'All Destinations linked to a GTM Container.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
  },
  { ref: 'ListDestinationsResponse' },
)

export type ListDestinationsResponse = Static<typeof ListDestinationsResponseSchema>

export const ListEnabledBuiltInVariablesResponseSchema = Type.Object(
  {
    builtInVariable: Type.Optional(
      Type.Array(BuiltInVariableSchema, {
        description: 'All GTM BuiltInVariables of a GTM container.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
  },
  {
    ref: 'ListEnabledBuiltInVariablesResponse',
    description: 'A list of enabled built-in variables.',
  },
)

export type ListEnabledBuiltInVariablesResponse = Static<
  typeof ListEnabledBuiltInVariablesResponseSchema
>

export const ListEnvironmentsResponseSchema = Type.Object(
  {
    environment: Type.Optional(
      Type.Array(EnvironmentSchema, { description: 'All Environments of a GTM Container.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
  },
  { ref: 'ListEnvironmentsResponse', description: 'List Environments Response.' },
)

export type ListEnvironmentsResponse = Static<typeof ListEnvironmentsResponseSchema>

export const ListFoldersResponseSchema = Type.Object(
  {
    folder: Type.Optional(
      Type.Array(FolderSchema, { description: 'All GTM Folders of a GTM Container.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
  },
  { ref: 'ListFoldersResponse', description: 'List Folders Response.' },
)

export type ListFoldersResponse = Static<typeof ListFoldersResponseSchema>

export const ListGtagConfigResponseSchema = Type.Object(
  {
    gtagConfig: Type.Optional(
      Type.Array(GtagConfigSchema, { description: 'All Google tag configs in a Container.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
  },
  { ref: 'ListGtagConfigResponse' },
)

export type ListGtagConfigResponse = Static<typeof ListGtagConfigResponseSchema>

export const ListTagsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    tag: Type.Optional(Type.Array(TagSchema, { description: 'All GTM Tags of a GTM Container.' })),
  },
  { ref: 'ListTagsResponse', description: 'List Tags Response.' },
)

export type ListTagsResponse = Static<typeof ListTagsResponseSchema>

export const ListTemplatesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    template: Type.Optional(
      Type.Array(CustomTemplateSchema, {
        description: 'All GTM Custom Templates of a GTM Container.',
      }),
    ),
  },
  { ref: 'ListTemplatesResponse' },
)

export type ListTemplatesResponse = Static<typeof ListTemplatesResponseSchema>

export const ListTriggersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    trigger: Type.Optional(
      Type.Array(TriggerSchema, { description: 'All GTM Triggers of a GTM Container.' }),
    ),
  },
  { ref: 'ListTriggersResponse', description: 'List triggers response.' },
)

export type ListTriggersResponse = Static<typeof ListTriggersResponseSchema>

export const UserPermissionSchema = Type.Object(
  {
    accountAccess: Type.Optional(AccountAccessSchema),
    accountId: Type.Optional(
      Type.String({ description: 'The Account ID uniquely identifies the GTM Account.' }),
    ),
    containerAccess: Type.Optional(
      Type.Array(ContainerAccessSchema, {
        description:
          'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
      }),
    ),
    emailAddress: Type.Optional(
      Type.String({
        description: "User's email address. @mutable tagmanager.accounts.permissions.create",
      }),
    ),
    path: Type.Optional(Type.String({ description: "GTM UserPermission's API relative path." })),
  },
  {
    ref: 'UserPermission',
    description: "Represents a user's permissions to an account and its container.",
  },
)

export type UserPermission = Static<typeof UserPermissionSchema>

export const ListUserPermissionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    userPermission: Type.Optional(
      Type.Array(UserPermissionSchema, {
        description: 'All GTM UserPermissions of a GTM Account.',
      }),
    ),
  },
  { ref: 'ListUserPermissionsResponse', description: 'List user permissions response.' },
)

export type ListUserPermissionsResponse = Static<typeof ListUserPermissionsResponseSchema>

export const ListVariablesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    variable: Type.Optional(
      Type.Array(VariableSchema, { description: 'All GTM Variables of a GTM Container.' }),
    ),
  },
  { ref: 'ListVariablesResponse', description: 'List Variables Response.' },
)

export type ListVariablesResponse = Static<typeof ListVariablesResponseSchema>

export const WorkspaceSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'GTM Account ID.' })),
    containerId: Type.Optional(Type.String({ description: 'GTM Container ID.' })),
    description: Type.Optional(
      Type.String({
        description:
          'Workspace description. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
      }),
    ),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the GTM Workspace as computed at storage time. This value is recomputed whenever the workspace is modified.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Workspace display name. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
      }),
    ),
    path: Type.Optional(Type.String({ description: "GTM Workspace's API relative path." })),
    tagManagerUrl: Type.Optional(
      Type.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    workspaceId: Type.Optional(
      Type.String({ description: 'The Workspace ID uniquely identifies the GTM Workspace.' }),
    ),
  },
  { ref: 'Workspace', description: 'Represents a Google Tag Manager Container Workspace.' },
)

export type Workspace = Static<typeof WorkspaceSchema>

export const ListWorkspacesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    workspace: Type.Optional(
      Type.Array(WorkspaceSchema, { description: 'All Workspaces of a GTM Container.' }),
    ),
  },
  { ref: 'ListWorkspacesResponse', description: 'A list of workspaces in a container.' },
)

export type ListWorkspacesResponse = Static<typeof ListWorkspacesResponseSchema>

export const ListZonesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    zone: Type.Optional(
      Type.Array(ZoneSchema, { description: 'All GTM Zones of a GTM Container.' }),
    ),
  },
  { ref: 'ListZonesResponse' },
)

export type ListZonesResponse = Static<typeof ListZonesResponseSchema>

export const PublishContainerVersionResponseSchema = Type.Object(
  {
    compilerError: Type.Optional(Type.Boolean({ description: 'Compiler errors or not.' })),
    containerVersion: Type.Optional(ContainerVersionSchema),
  },
  { ref: 'PublishContainerVersionResponse', description: 'Publish container version response.' },
)

export type PublishContainerVersionResponse = Static<typeof PublishContainerVersionResponseSchema>

export const QuickPreviewResponseSchema = Type.Object(
  {
    compilerError: Type.Optional(
      Type.Boolean({ description: 'Were there compiler errors or not.' }),
    ),
    containerVersion: Type.Optional(ContainerVersionSchema),
    syncStatus: Type.Optional(SyncStatusSchema),
  },
  { ref: 'QuickPreviewResponse', description: 'Response to quick previewing a workspace.' },
)

export type QuickPreviewResponse = Static<typeof QuickPreviewResponseSchema>

export const RevertBuiltInVariableResponseSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether the built-in variable is enabled after reversion.' }),
    ),
  },
  {
    ref: 'RevertBuiltInVariableResponse',
    description: 'The result of reverting a built-in variable in a workspace.',
  },
)

export type RevertBuiltInVariableResponse = Static<typeof RevertBuiltInVariableResponseSchema>

export const RevertClientResponseSchema = Type.Object(
  { client: Type.Optional(ClientSchema) },
  { ref: 'RevertClientResponse', description: 'The result of reverting a client in a workspace.' },
)

export type RevertClientResponse = Static<typeof RevertClientResponseSchema>

export const RevertFolderResponseSchema = Type.Object(
  { folder: Type.Optional(FolderSchema) },
  {
    ref: 'RevertFolderResponse',
    description: 'The result of reverting folder changes in a workspace.',
  },
)

export type RevertFolderResponse = Static<typeof RevertFolderResponseSchema>

export const RevertTagResponseSchema = Type.Object(
  { tag: Type.Optional(TagSchema) },
  { ref: 'RevertTagResponse', description: 'The result of reverting a tag in a workspace.' },
)

export type RevertTagResponse = Static<typeof RevertTagResponseSchema>

export const RevertTemplateResponseSchema = Type.Object(
  { template: Type.Optional(CustomTemplateSchema) },
  {
    ref: 'RevertTemplateResponse',
    description: 'The result of reverting a template in a workspace.',
  },
)

export type RevertTemplateResponse = Static<typeof RevertTemplateResponseSchema>

export const RevertTriggerResponseSchema = Type.Object(
  { trigger: Type.Optional(TriggerSchema) },
  {
    ref: 'RevertTriggerResponse',
    description: 'The result of reverting a trigger in a workspace.',
  },
)

export type RevertTriggerResponse = Static<typeof RevertTriggerResponseSchema>

export const RevertVariableResponseSchema = Type.Object(
  { variable: Type.Optional(VariableSchema) },
  {
    ref: 'RevertVariableResponse',
    description: 'The result of reverting a variable in a workspace.',
  },
)

export type RevertVariableResponse = Static<typeof RevertVariableResponseSchema>

export const RevertZoneResponseSchema = Type.Object(
  { zone: Type.Optional(ZoneSchema) },
  { ref: 'RevertZoneResponse', description: 'The result of reverting a zone in a workspace.' },
)

export type RevertZoneResponse = Static<typeof RevertZoneResponseSchema>

export const SyncWorkspaceResponseSchema = Type.Object(
  {
    mergeConflict: Type.Optional(
      Type.Array(MergeConflictSchema, {
        description:
          'The merge conflict after sync. If this field is not empty, the sync is still treated as successful. But a version cannot be created until all conflicts are resolved.',
      }),
    ),
    syncStatus: Type.Optional(SyncStatusSchema),
  },
  {
    ref: 'SyncWorkspaceResponse',
    description: 'A response after synchronizing the workspace to the latest container version.',
  },
)

export type SyncWorkspaceResponse = Static<typeof SyncWorkspaceResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/tagmanager.delete.containers':
          'Delete your Google Tag Manager containers',
        'https://www.googleapis.com/auth/tagmanager.edit.containers':
          'Manage your Google Tag Manager container and its subcomponents, excluding versioning and publishing',
        'https://www.googleapis.com/auth/tagmanager.edit.containerversions':
          'Manage your Google Tag Manager container versions',
        'https://www.googleapis.com/auth/tagmanager.manage.accounts':
          'View and manage your Google Tag Manager accounts',
        'https://www.googleapis.com/auth/tagmanager.manage.users':
          'Manage user permissions of your Google Tag Manager account and container',
        'https://www.googleapis.com/auth/tagmanager.publish':
          'Publish your Google Tag Manager container versions',
        'https://www.googleapis.com/auth/tagmanager.readonly':
          'View your Google Tag Manager container and its subcomponents',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/tagmanager.delete.containers':
          'Delete your Google Tag Manager containers',
        'https://www.googleapis.com/auth/tagmanager.edit.containers':
          'Manage your Google Tag Manager container and its subcomponents, excluding versioning and publishing',
        'https://www.googleapis.com/auth/tagmanager.edit.containerversions':
          'Manage your Google Tag Manager container versions',
        'https://www.googleapis.com/auth/tagmanager.manage.accounts':
          'View and manage your Google Tag Manager accounts',
        'https://www.googleapis.com/auth/tagmanager.manage.users':
          'Manage user permissions of your Google Tag Manager account and container',
        'https://www.googleapis.com/auth/tagmanager.publish':
          'Publish your Google Tag Manager container versions',
        'https://www.googleapis.com/auth/tagmanager.readonly':
          'View your Google Tag Manager container and its subcomponents',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
