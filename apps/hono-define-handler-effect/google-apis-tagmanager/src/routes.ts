import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AccountFeaturesSchema = Schema.Struct({
  supportMultipleContainers: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this Account supports multiple Containers.' }),
  ),
  supportUserPermissions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this Account supports user permissions managed by GTM.',
    }),
  ),
})

export type AccountFeatures = Schema.Schema.Type<typeof AccountFeaturesSchema>

export const AccountSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Account ID uniquely identifies the GTM Account.' }),
  ),
  features: Schema.optionalKey(
    AccountFeaturesSchema.annotate({ description: 'Read-only Account feature set' }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the GTM Account as computed at storage time. This value is recomputed whenever the account is modified.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account display name. @mutable tagmanager.accounts.create @mutable tagmanager.accounts.update',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "GTM Account's API relative path." }),
  ),
  shareData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the account shares data anonymously with Google and others. This flag enables benchmarking by sharing your data in an anonymous form. Google will remove all identifiable information about your website, combine the data with hundreds of other anonymous sites and report aggregate trends in the benchmarking service. @mutable tagmanager.accounts.create @mutable tagmanager.accounts.update',
    }),
  ),
  tagManagerUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
  ),
}).annotate({ description: 'Represents a Google Tag Manager Account.' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountAccessSchema = Schema.Struct({
  permission: Schema.optionalKey(
    Schema.Literals(['accountPermissionUnspecified', 'noAccess', 'user', 'admin']).annotate({
      description:
        'Whether the user has no access, user access, or admin access to an account. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
    }),
  ),
}).annotate({ description: 'Defines the Google Tag Manager Account access permissions.' })

export type AccountAccess = Schema.Schema.Type<typeof AccountAccessSchema>

export const BuiltInVariableSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
  containerId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Container ID.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the built-in variable to be used to refer to the built-in variable.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "GTM BuiltInVariable's API relative path." }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'builtInVariableTypeUnspecified',
      'pageUrl',
      'pageHostname',
      'pagePath',
      'referrer',
      'event',
      'clickElement',
      'clickClasses',
      'clickId',
      'clickTarget',
      'clickUrl',
      'clickText',
      'firstPartyServingUrl',
      'formElement',
      'formClasses',
      'formId',
      'formTarget',
      'formUrl',
      'formText',
      'errorMessage',
      'errorUrl',
      'errorLine',
      'newHistoryUrl',
      'oldHistoryUrl',
      'newHistoryFragment',
      'oldHistoryFragment',
      'newHistoryState',
      'oldHistoryState',
      'historySource',
      'containerVersion',
      'debugMode',
      'randomNumber',
      'containerId',
      'appId',
      'appName',
      'appVersionCode',
      'appVersionName',
      'language',
      'osVersion',
      'platform',
      'sdkVersion',
      'deviceName',
      'resolution',
      'advertiserId',
      'advertisingTrackingEnabled',
      'htmlId',
      'environmentName',
      'ampBrowserLanguage',
      'ampCanonicalPath',
      'ampCanonicalUrl',
      'ampCanonicalHost',
      'ampReferrer',
      'ampTitle',
      'ampClientId',
      'ampClientTimezone',
      'ampClientTimestamp',
      'ampClientScreenWidth',
      'ampClientScreenHeight',
      'ampClientScrollX',
      'ampClientScrollY',
      'ampClientMaxScrollX',
      'ampClientMaxScrollY',
      'ampTotalEngagedTime',
      'ampPageViewId',
      'ampPageLoadTime',
      'ampPageDownloadTime',
      'ampGtmEvent',
      'eventName',
      'firebaseEventParameterCampaign',
      'firebaseEventParameterCampaignAclid',
      'firebaseEventParameterCampaignAnid',
      'firebaseEventParameterCampaignClickTimestamp',
      'firebaseEventParameterCampaignContent',
      'firebaseEventParameterCampaignCp1',
      'firebaseEventParameterCampaignGclid',
      'firebaseEventParameterCampaignSource',
      'firebaseEventParameterCampaignTerm',
      'firebaseEventParameterCurrency',
      'firebaseEventParameterDynamicLinkAcceptTime',
      'firebaseEventParameterDynamicLinkLinkid',
      'firebaseEventParameterNotificationMessageDeviceTime',
      'firebaseEventParameterNotificationMessageId',
      'firebaseEventParameterNotificationMessageName',
      'firebaseEventParameterNotificationMessageTime',
      'firebaseEventParameterNotificationTopic',
      'firebaseEventParameterPreviousAppVersion',
      'firebaseEventParameterPreviousOsVersion',
      'firebaseEventParameterPrice',
      'firebaseEventParameterProductId',
      'firebaseEventParameterQuantity',
      'firebaseEventParameterValue',
      'videoProvider',
      'videoUrl',
      'videoTitle',
      'videoDuration',
      'videoPercent',
      'videoVisible',
      'videoStatus',
      'videoCurrentTime',
      'scrollDepthThreshold',
      'scrollDepthUnits',
      'scrollDepthDirection',
      'elementVisibilityRatio',
      'elementVisibilityTime',
      'elementVisibilityFirstTime',
      'elementVisibilityRecentTime',
      'requestPath',
      'requestMethod',
      'clientName',
      'queryString',
      'serverPageLocationUrl',
      'serverPageLocationPath',
      'serverPageLocationHostname',
      'visitorRegion',
    ]).annotate({
      description:
        'Type of built-in variable. @required.tagmanager.accounts.containers.workspaces.built_in_variable.update @mutable tagmanager.accounts.containers.workspaces.built_in_variable.update',
    }),
  ),
  workspaceId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Workspace ID.' })),
}).annotate({
  description:
    'Built-in variables are a special category of variables that are pre-created and non-customizable. They provide common functionality like accessing properties of the gtm data layer, monitoring clicks, or accessing elements of a page URL.',
})

export type BuiltInVariable = Schema.Schema.Type<typeof BuiltInVariableSchema>

type ParameterType = {
  key?: string
  list?: readonly ParameterType[]
  map?: readonly ParameterType[]
  type?:
    | 'typeUnspecified'
    | 'template'
    | 'integer'
    | 'boolean'
    | 'list'
    | 'map'
    | 'triggerReference'
    | 'tagReference'
  value?: string
}

export const ParameterSchema: Schema.Codec<ParameterType, unknown> = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The named key that uniquely identifies a parameter. Required for top-level parameters, as well as map values. Ignored for list values. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  list: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ParameterSchema)).annotate({
      description:
        "This list parameter's parameters (keys will be ignored). @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
    }),
  ),
  map: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ParameterSchema)).annotate({
      description:
        "This map parameter's parameters (must have keys; keys must be unique). @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'typeUnspecified',
      'template',
      'integer',
      'boolean',
      'list',
      'map',
      'triggerReference',
      'tagReference',
    ]).annotate({
      description:
        "The parameter type. Valid values are: - boolean: The value represents a boolean, represented as 'true' or 'false' - integer: The value represents a 64-bit signed integer value, in base 10 - list: A list of parameters should be specified - map: A map of parameters should be specified - template: The value represents any text; this can include variable references (even variable references that might return non-string types) - trigger_reference: The value represents a trigger, represented as the trigger id - tag_reference: The value represents a tag, represented as the tag name @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A parameter\'s value (may contain variable references such as "{{myVariable}}") as appropriate to the specified type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
}).annotate({ description: 'Represents a Google Tag Manager Parameter.' })

export type Parameter = Schema.Schema.Type<typeof ParameterSchema>

export const ClientSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
  clientId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Client ID uniquely identifies the GTM client.' }),
  ),
  containerId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Container ID.' })),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the GTM Client as computed at storage time. This value is recomputed whenever the client is modified.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Client display name. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  parameter: Schema.optionalKey(
    Schema.Array(ParameterSchema).annotate({
      description:
        "The client's parameters. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update",
    }),
  ),
  parentFolderId: Schema.optionalKey(Schema.String.annotate({ description: 'Parent folder id.' })),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "GTM client's API relative path." }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Priority determines relative firing order. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
    }),
  ),
  tagManagerUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Client type. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
    }),
  ),
  workspaceId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Workspace ID.' })),
})

export type Client = Schema.Schema.Type<typeof ClientSchema>

export const ConditionSchema = Schema.Struct({
  parameter: Schema.optionalKey(
    Schema.Array(ParameterSchema).annotate({
      description:
        "A list of named parameters (key/value), depending on the condition's type. Notes: - For binary operators, include parameters named arg0 and arg1 for specifying the left and right operands, respectively. - At this time, the left operand (arg0) must be a reference to a variable. - For case-insensitive Regex matching, include a boolean parameter named ignore_case that is set to true. If not specified or set to any other value, the matching will be case sensitive. - To negate an operator, include a boolean parameter named negate boolean parameter that is set to true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'conditionTypeUnspecified',
      'equals',
      'contains',
      'startsWith',
      'endsWith',
      'matchRegex',
      'greater',
      'greaterOrEquals',
      'less',
      'lessOrEquals',
      'cssSelector',
      'urlMatches',
    ]).annotate({
      description:
        'The type of operator for this condition. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
}).annotate({ description: 'Represents a predicate.' })

export type Condition = Schema.Schema.Type<typeof ConditionSchema>

export const ContainerFeaturesSchema = Schema.Struct({
  supportBuiltInVariables: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this Container supports built-in variables' }),
  ),
  supportClients: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this Container supports clients.' }),
  ),
  supportEnvironments: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this Container supports environments.' }),
  ),
  supportFolders: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this Container supports folders.' }),
  ),
  supportGtagConfigs: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this Container supports Google tag config.' }),
  ),
  supportTags: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this Container supports tags.' }),
  ),
  supportTemplates: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this Container supports templates.' }),
  ),
  supportTriggers: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this Container supports triggers.' }),
  ),
  supportUserPermissions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this Container supports user permissions managed by GTM.',
    }),
  ),
  supportVariables: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this Container supports variables.' }),
  ),
  supportVersions: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this Container supports Container versions.' }),
  ),
  supportWorkspaces: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this Container supports workspaces.' }),
  ),
  supportZones: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this Container supports zones.' }),
  ),
})

export type ContainerFeatures = Schema.Schema.Type<typeof ContainerFeaturesSchema>

export const ContainerSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
  containerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Container ID uniquely identifies the GTM Container.',
    }),
  ),
  domainName: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of domain names associated with the Container. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
    }),
  ),
  features: Schema.optionalKey(
    ContainerFeaturesSchema.annotate({ description: 'Read-only Container feature set.' }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the GTM Container as computed at storage time. This value is recomputed whenever the account is modified.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Container display name. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Container Notes. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "GTM Container's API relative path." }),
  ),
  publicId: Schema.optionalKey(Schema.String.annotate({ description: 'Container Public ID.' })),
  tagIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'All Tag IDs that refer to this Container.',
    }),
  ),
  tagManagerUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
  ),
  taggingServerUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of server-side container URLs for the Container. If multiple URLs are provided, all URL paths must match. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
    }),
  ),
  usageContext: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'usageContextUnspecified',
        'web',
        'android',
        'ios',
        'androidSdk5',
        'iosSdk5',
        'amp',
        'server',
      ]),
    ).annotate({
      description:
        'List of Usage Contexts for the Container. Valid values include: web, android, or ios. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
    }),
  ),
}).annotate({
  description:
    'Represents a Google Tag Manager Container, which specifies the platform tags will run on, manages workspaces, and retains container versions.',
})

export type Container = Schema.Schema.Type<typeof ContainerSchema>

export const ContainerAccessSchema = Schema.Struct({
  containerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GTM Container ID. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
    }),
  ),
  permission: Schema.optionalKey(
    Schema.Literals([
      'containerPermissionUnspecified',
      'noAccess',
      'read',
      'edit',
      'approve',
      'publish',
    ]).annotate({
      description:
        'List of Container permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
    }),
  ),
}).annotate({ description: 'Defines the Google Tag Manager Container access permissions.' })

export type ContainerAccess = Schema.Schema.Type<typeof ContainerAccessSchema>

export const GalleryReferenceSchema = Schema.Struct({
  host: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the host for the community gallery template.',
    }),
  ),
  isModified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If a user has manually edited the community gallery template.',
    }),
  ),
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the owner for the community gallery template.',
    }),
  ),
  repository: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the repository for the community gallery template.',
    }),
  ),
  signature: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The signature of the community gallery template as computed at import time. This value is recomputed whenever the template is updated from the gallery.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the community gallery template.' }),
  ),
}).annotate({
  description:
    'Represents the link between a custom template and an entry on the Community Template Gallery site.',
})

export type GalleryReference = Schema.Schema.Type<typeof GalleryReferenceSchema>

export const CustomTemplateSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
  containerId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Container ID.' })),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the GTM Custom Template as computed at storage time. This value is recomputed whenever the template is modified.',
    }),
  ),
  galleryReference: Schema.optionalKey(
    GalleryReferenceSchema.annotate({
      description: 'A reference to the Community Template Gallery entry.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom Template display name.' }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "GTM Custom Template's API relative path." }),
  ),
  tagManagerUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
  ),
  templateData: Schema.optionalKey(
    Schema.String.annotate({ description: 'The custom template in text format.' }),
  ),
  templateId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Custom Template ID uniquely identifies the GTM custom template.',
    }),
  ),
  workspaceId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Workspace ID.' })),
}).annotate({ description: "Represents a Google Tag Manager Custom Template's contents." })

export type CustomTemplate = Schema.Schema.Type<typeof CustomTemplateSchema>

export const FolderSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
  containerId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Container ID.' })),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the GTM Folder as computed at storage time. This value is recomputed whenever the folder is modified.',
    }),
  ),
  folderId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Folder ID uniquely identifies the GTM Folder.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Folder display name. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User notes on how to apply this folder in the container. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "GTM Folder's API relative path." }),
  ),
  tagManagerUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
  ),
  workspaceId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Workspace ID.' })),
}).annotate({ description: 'Represents a Google Tag Manager Folder.' })

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const GtagConfigSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'Google tag account ID.' })),
  containerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Google tag container ID.' }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the Google tag config as computed at storage time. This value is recomputed whenever the config is modified.',
    }),
  ),
  gtagConfigId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID uniquely identifies the Google tag config.' }),
  ),
  parameter: Schema.optionalKey(
    Schema.Array(ParameterSchema).annotate({
      description:
        "The Google tag config's parameters. @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update",
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "Google tag config's API relative path." }),
  ),
  tagManagerUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google tag config type. @required tagmanager.accounts.containers.workspaces.gtag_config.create @required tagmanager.accounts.containers.workspaces.gtag_config.update @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update',
    }),
  ),
  workspaceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Google tag workspace ID. Only used by GTM containers. Set to 0 otherwise.',
    }),
  ),
}).annotate({ description: 'Represents a Google tag configuration.' })

export type GtagConfig = Schema.Schema.Type<typeof GtagConfigSchema>

export const TagConsentSettingSchema = Schema.Struct({
  consentStatus: Schema.optionalKey(
    Schema.Literals(['notSet', 'notNeeded', 'needed']).annotate({
      description:
        "The tag's consent status. If set to NEEDED, the runtime will check that the consent types specified by the consent_type field have been granted.",
    }),
  ),
  consentType: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'The type of consents to check for during tag firing if in the consent NEEDED state. This parameter must be of type LIST where each list item is of type STRING.',
    }),
  ),
})

export type TagConsentSetting = Schema.Schema.Type<typeof TagConsentSettingSchema>

export const SetupTagSchema = Schema.Struct({
  stopOnSetupFailure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, fire the main tag if and only if the setup tag fires successfully. If false, fire the main tag regardless of setup tag firing status.',
    }),
  ),
  tagName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the setup tag.' }),
  ),
}).annotate({
  description:
    'Represents a reference to atag that fires before another tag in order to set up dependencies.',
})

export type SetupTag = Schema.Schema.Type<typeof SetupTagSchema>

export const TeardownTagSchema = Schema.Struct({
  stopTeardownOnFailure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, fire the teardown tag if and only if the main tag fires successfully. If false, fire the teardown tag regardless of main tag firing status.',
    }),
  ),
  tagName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the teardown tag.' }),
  ),
}).annotate({
  description: 'Represents a tag that fires after another tag in order to tear down dependencies.',
})

export type TeardownTag = Schema.Schema.Type<typeof TeardownTagSchema>

export const TagSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
  blockingRuleId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Blocking rule IDs. If any of the listed rules evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  blockingTriggerId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Blocking trigger IDs. If any of the listed triggers evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  consentSettings: Schema.optionalKey(
    TagConsentSettingSchema.annotate({
      description:
        'Consent settings of a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  containerId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Container ID.' })),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the GTM Tag as computed at storage time. This value is recomputed whenever the tag is modified.',
    }),
  ),
  firingRuleId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Firing rule IDs. A tag will fire when any of the listed rules are true and all of its blockingRuleIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  firingTriggerId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Firing trigger IDs. A tag will fire when any of the listed triggers are true and all of its blockingTriggerIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  liveOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, this tag will only fire in the live environment (e.g. not in preview or debug mode). @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  monitoringMetadata: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'A map of key-value pairs of tag metadata to be included in the event data for tag monitoring. Notes: - This parameter must be type MAP. - Each parameter in the map are type TEMPLATE, however cannot contain variable references. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  monitoringMetadataTagNameKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If non-empty, then the tag display name will be included in the monitoring metadata map using the key specified. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Tag display name. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  parameter: Schema.optionalKey(
    Schema.Array(ParameterSchema).annotate({
      description:
        "The tag's parameters. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
    }),
  ),
  parentFolderId: Schema.optionalKey(Schema.String.annotate({ description: 'Parent folder id.' })),
  path: Schema.optionalKey(Schema.String.annotate({ description: "GTM Tag's API relative path." })),
  paused: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the tag is paused, which prevents the tag from firing. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  priority: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        "User defined numeric priority of the tag. Tags are fired asynchronously in order of priority. Tags with higher numeric value fire first. A tag's priority can be a positive or negative value. The default value is 0. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
    }),
  ),
  scheduleEndMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The end timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  scheduleStartMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  setupTag: Schema.optionalKey(
    Schema.Array(SetupTagSchema).annotate({
      description: 'The list of setup tags. Currently we only allow one.',
    }),
  ),
  tagFiringOption: Schema.optionalKey(
    Schema.Literals([
      'tagFiringOptionUnspecified',
      'unlimited',
      'oncePerEvent',
      'oncePerLoad',
    ]).annotate({ description: 'Option to fire this tag.' }),
  ),
  tagId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Tag ID uniquely identifies the GTM Tag.' }),
  ),
  tagManagerUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
  ),
  teardownTag: Schema.optionalKey(
    Schema.Array(TeardownTagSchema).annotate({
      description: 'The list of teardown tags. Currently we only allow one.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GTM Tag Type. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  workspaceId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Workspace ID.' })),
}).annotate({ description: 'Represents a Google Tag Manager Tag.' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TriggerSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
  autoEventFilter: Schema.optionalKey(
    Schema.Array(ConditionSchema).annotate({
      description:
        'Used in the case of auto event tracking. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  checkValidation: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'Whether or not we should only fire tags if the form submit or link click event is not cancelled by some other event handler (e.g. because of validation). Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  containerId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Container ID.' })),
  continuousTimeMinMilliseconds: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'A visibility trigger minimum continuous visible time (in milliseconds). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  customEventFilter: Schema.optionalKey(
    Schema.Array(ConditionSchema).annotate({
      description:
        'Used in the case of custom event, which is fired iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  eventName: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'Name of the GTM event that is fired. Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Array(ConditionSchema).annotate({
      description:
        'The trigger will only fire iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the GTM Trigger as computed at storage time. This value is recomputed whenever the trigger is modified.',
    }),
  ),
  horizontalScrollPercentageList: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'List of integer percentage values for scroll triggers. The trigger will fire when each percentage is reached when the view is scrolled horizontally. Only valid for AMP scroll triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  interval: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'Time between triggering recurring Timer Events (in milliseconds). Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  intervalSeconds: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'Time between Timer Events to fire (in seconds). Only valid for AMP Timer trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  limit: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'Limit of the number of GTM events this Timer Trigger will fire. If no limit is set, we will continue to fire GTM events until the user leaves the page. Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  maxTimerLengthSeconds: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'Max time to fire Timer Events (in seconds). Only valid for AMP Timer trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Trigger display name. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User notes on how to apply this trigger in the container. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  parameter: Schema.optionalKey(
    Schema.Array(ParameterSchema).annotate({
      description:
        'Additional parameters. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  parentFolderId: Schema.optionalKey(Schema.String.annotate({ description: 'Parent folder id.' })),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "GTM Trigger's API relative path." }),
  ),
  selector: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'A click trigger CSS selector (i.e. "a", "button" etc.). Only valid for AMP Click trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  tagManagerUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
  ),
  totalTimeMinMilliseconds: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'A visibility trigger minimum total visible time (in milliseconds). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  triggerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Trigger ID uniquely identifies the GTM Trigger.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'eventTypeUnspecified',
      'pageview',
      'domReady',
      'windowLoaded',
      'customEvent',
      'triggerGroup',
      'init',
      'consentInit',
      'serverPageview',
      'always',
      'firebaseAppException',
      'firebaseAppUpdate',
      'firebaseCampaign',
      'firebaseFirstOpen',
      'firebaseInAppPurchase',
      'firebaseNotificationDismiss',
      'firebaseNotificationForeground',
      'firebaseNotificationOpen',
      'firebaseNotificationReceive',
      'firebaseOsUpdate',
      'firebaseSessionStart',
      'firebaseUserEngagement',
      'formSubmission',
      'click',
      'linkClick',
      'jsError',
      'historyChange',
      'timer',
      'ampClick',
      'ampTimer',
      'ampScroll',
      'ampVisibility',
      'youTubeVideo',
      'scrollDepth',
      'elementVisibility',
    ]).annotate({
      description:
        'Defines the data layer event that causes this trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  uniqueTriggerId: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        "Globally unique id of the trigger that auto-generates this (a Form Submit, Link Click or Timer listener) if any. Used to make incompatible auto-events work together with trigger filtering based on trigger ids. This value is populated during output generation since the tags implied by triggers don't exist until then. Only valid for Form Submit, Link Click and Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
    }),
  ),
  verticalScrollPercentageList: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'List of integer percentage values for scroll triggers. The trigger will fire when each percentage is reached when the view is scrolled vertically. Only valid for AMP scroll triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  visibilitySelector: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'A visibility trigger CSS selector (i.e. "#id"). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  visiblePercentageMax: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'A visibility trigger maximum percent visibility. Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  visiblePercentageMin: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'A visibility trigger minimum percent visibility. Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  waitForTags: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        'Whether or not we should delay the form submissions or link opening until all of the tags have fired (by preventing the default action and later simulating the default action). Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }),
  ),
  waitForTagsTimeout: Schema.optionalKey(
    ParameterSchema.annotate({
      description:
        "How long to wait (in milliseconds) for tags to fire when 'waits_for_tags' above evaluates to true. Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
    }),
  ),
  workspaceId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Workspace ID.' })),
}).annotate({ description: 'Represents a Google Tag Manager Trigger' })

export type Trigger = Schema.Schema.Type<typeof TriggerSchema>

export const VariableFormatValueSchema = Schema.Struct({
  caseConversionType: Schema.optionalKey(
    Schema.Literals(['none', 'lowercase', 'uppercase']).annotate({
      description:
        'The option to convert a string-type variable value to either lowercase or uppercase.',
    }),
  ),
  convertFalseToValue: Schema.optionalKey(
    ParameterSchema.annotate({ description: 'The value to convert if a variable value is false.' }),
  ),
  convertNullToValue: Schema.optionalKey(
    ParameterSchema.annotate({ description: 'The value to convert if a variable value is null.' }),
  ),
  convertTrueToValue: Schema.optionalKey(
    ParameterSchema.annotate({ description: 'The value to convert if a variable value is true.' }),
  ),
  convertUndefinedToValue: Schema.optionalKey(
    ParameterSchema.annotate({
      description: 'The value to convert if a variable value is undefined.',
    }),
  ),
})

export type VariableFormatValue = Schema.Schema.Type<typeof VariableFormatValueSchema>

export const VariableSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
  containerId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Container ID.' })),
  disablingTriggerId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'For mobile containers only: A list of trigger IDs for disabling conditional variables; the variable is enabled if one of the enabling trigger is true while all the disabling trigger are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
    }),
  ),
  enablingTriggerId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'For mobile containers only: A list of trigger IDs for enabling conditional variables; the variable is enabled if one of the enabling triggers is true while all the disabling triggers are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
    }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the GTM Variable as computed at storage time. This value is recomputed whenever the variable is modified.',
    }),
  ),
  formatValue: Schema.optionalKey(
    VariableFormatValueSchema.annotate({
      description: 'Option to convert a variable value to other value.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Variable display name. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User notes on how to apply this variable in the container. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
    }),
  ),
  parameter: Schema.optionalKey(
    Schema.Array(ParameterSchema).annotate({
      description:
        "The variable's parameters. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update",
    }),
  ),
  parentFolderId: Schema.optionalKey(Schema.String.annotate({ description: 'Parent folder id.' })),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "GTM Variable's API relative path." }),
  ),
  scheduleEndMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The end timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
    }),
  ),
  scheduleStartMs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
    }),
  ),
  tagManagerUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GTM Variable Type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
    }),
  ),
  variableId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Variable ID uniquely identifies the GTM Variable.',
    }),
  ),
  workspaceId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Workspace ID.' })),
}).annotate({ description: 'Represents a Google Tag Manager Variable.' })

export type Variable = Schema.Schema.Type<typeof VariableSchema>

export const ZoneBoundarySchema = Schema.Struct({
  condition: Schema.optionalKey(
    Schema.Array(ConditionSchema).annotate({
      description: 'The conditions that, when conjoined, make up the boundary.',
    }),
  ),
  customEvaluationTriggerId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Custom evaluation trigger IDs. A zone will evaluate its boundary conditions when any of the listed triggers are true.',
    }),
  ),
}).annotate({ description: "Represents a Zone's boundaries." })

export type ZoneBoundary = Schema.Schema.Type<typeof ZoneBoundarySchema>

export const ZoneChildContainerSchema = Schema.Struct({
  nickname: Schema.optionalKey(
    Schema.String.annotate({ description: "The zone's nickname for the child container." }),
  ),
  publicId: Schema.optionalKey(
    Schema.String.annotate({ description: "The child container's public id." }),
  ),
}).annotate({ description: 'Represents a child container of a Zone.' })

export type ZoneChildContainer = Schema.Schema.Type<typeof ZoneChildContainerSchema>

export const ZoneTypeRestrictionSchema = Schema.Struct({
  enable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if type restrictions have been enabled for this Zone.',
    }),
  ),
  whitelistedTypeId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of type public ids that have been whitelisted for use in this Zone.',
    }),
  ),
}).annotate({ description: "Represents a Zone's type restrictions." })

export type ZoneTypeRestriction = Schema.Schema.Type<typeof ZoneTypeRestrictionSchema>

export const ZoneSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
  boundary: Schema.optionalKey(
    ZoneBoundarySchema.annotate({ description: "This Zone's boundary." }),
  ),
  childContainer: Schema.optionalKey(
    Schema.Array(ZoneChildContainerSchema).annotate({
      description: 'Containers that are children of this Zone.',
    }),
  ),
  containerId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Container ID.' })),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the GTM Zone as computed at storage time. This value is recomputed whenever the zone is modified.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Zone display name.' })),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User notes on how to apply this zone in the container.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "GTM Zone's API relative path." }),
  ),
  tagManagerUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
  ),
  typeRestriction: Schema.optionalKey(
    ZoneTypeRestrictionSchema.annotate({ description: "This Zone's type restrictions." }),
  ),
  workspaceId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Workspace ID.' })),
  zoneId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Zone ID uniquely identifies the GTM Zone.' }),
  ),
}).annotate({ description: "Represents a Google Tag Manager Zone's contents." })

export type Zone = Schema.Schema.Type<typeof ZoneSchema>

export const ContainerVersionSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
  builtInVariable: Schema.optionalKey(
    Schema.Array(BuiltInVariableSchema).annotate({
      description: 'The built-in variables in the container that this version was taken from.',
    }),
  ),
  client: Schema.optionalKey(
    Schema.Array(ClientSchema).annotate({
      description: 'The clients in the container that this version was taken from.',
    }),
  ),
  container: Schema.optionalKey(
    ContainerSchema.annotate({ description: 'The container that this version was taken from.' }),
  ),
  containerId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Container ID.' })),
  containerVersionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Container Version ID uniquely identifies the GTM Container Version.',
    }),
  ),
  customTemplate: Schema.optionalKey(
    Schema.Array(CustomTemplateSchema).annotate({
      description: 'The custom templates in the container that this version was taken from.',
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A value of true indicates this container version has been deleted.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Container version description. @mutable tagmanager.accounts.containers.versions.update',
    }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the GTM Container Version as computed at storage time. This value is recomputed whenever the container version is modified.',
    }),
  ),
  folder: Schema.optionalKey(
    Schema.Array(FolderSchema).annotate({
      description: 'The folders in the container that this version was taken from.',
    }),
  ),
  gtagConfig: Schema.optionalKey(
    Schema.Array(GtagConfigSchema).annotate({
      description: 'The Google tag configs in the container that this version was taken from.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Container version display name. @mutable tagmanager.accounts.containers.versions.update',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "GTM Container Version's API relative path." }),
  ),
  tag: Schema.optionalKey(
    Schema.Array(TagSchema).annotate({
      description: 'The tags in the container that this version was taken from.',
    }),
  ),
  tagManagerUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
  ),
  trigger: Schema.optionalKey(
    Schema.Array(TriggerSchema).annotate({
      description: 'The triggers in the container that this version was taken from.',
    }),
  ),
  variable: Schema.optionalKey(
    Schema.Array(VariableSchema).annotate({
      description: 'The variables in the container that this version was taken from.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.Array(ZoneSchema).annotate({
      description: 'The zones in the container that this version was taken from.',
    }),
  ),
}).annotate({ description: 'Represents a Google Tag Manager Container Version.' })

export type ContainerVersion = Schema.Schema.Type<typeof ContainerVersionSchema>

export const ContainerVersionHeaderSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
  containerId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Container ID.' })),
  containerVersionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Container Version ID uniquely identifies the GTM Container Version.',
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A value of true indicates this container version has been deleted.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Container version display name.' }),
  ),
  numClients: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of clients in the container version.' }),
  ),
  numCustomTemplates: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of custom templates in the container version.' }),
  ),
  numGtagConfigs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of Google tag configs in the container version.',
    }),
  ),
  numMacros: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of macros in the container version.' }),
  ),
  numRules: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of rules in the container version.' }),
  ),
  numTags: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of tags in the container version.' }),
  ),
  numTransformations: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of transformations in the container version.' }),
  ),
  numTriggers: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of triggers in the container version.' }),
  ),
  numVariables: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of variables in the container version.' }),
  ),
  numZones: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of zones in the container version.' }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "GTM Container Version's API relative path." }),
  ),
}).annotate({ description: 'Represents a Google Tag Manager Container Version Header.' })

export type ContainerVersionHeader = Schema.Schema.Type<typeof ContainerVersionHeaderSchema>

export const CreateBuiltInVariableResponseSchema = Schema.Struct({
  builtInVariable: Schema.optionalKey(
    Schema.Array(BuiltInVariableSchema).annotate({
      description: 'List of created built-in variables.',
    }),
  ),
})

export type CreateBuiltInVariableResponse = Schema.Schema.Type<
  typeof CreateBuiltInVariableResponseSchema
>

export const CreateContainerVersionRequestVersionOptionsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the container version to be created.' }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The notes of the container version to be created.' }),
  ),
}).annotate({ description: 'Options for new container versions.' })

export type CreateContainerVersionRequestVersionOptions = Schema.Schema.Type<
  typeof CreateContainerVersionRequestVersionOptionsSchema
>

export const SyncStatusSchema = Schema.Struct({
  mergeConflict: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Synchornization operation detected a merge conflict.',
    }),
  ),
  syncError: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'An error occurred during the synchronization operation.',
    }),
  ),
}).annotate({ description: 'The status of a workspace after synchronization.' })

export type SyncStatus = Schema.Schema.Type<typeof SyncStatusSchema>

export const CreateContainerVersionResponseSchema = Schema.Struct({
  compilerError: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Compiler errors or not.' }),
  ),
  containerVersion: Schema.optionalKey(
    ContainerVersionSchema.annotate({ description: 'The container version created.' }),
  ),
  newWorkspacePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Auto generated workspace path created as a result of version creation. This field should only be populated if the created version was not a quick preview.',
    }),
  ),
  syncStatus: Schema.optionalKey(
    SyncStatusSchema.annotate({
      description:
        'Whether version creation failed when syncing the workspace to the latest container version.',
    }),
  ),
}).annotate({ description: 'Create container versions response.' })

export type CreateContainerVersionResponse = Schema.Schema.Type<
  typeof CreateContainerVersionResponseSchema
>

export const DestinationSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
  containerId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Container ID.' })),
  destinationId: Schema.optionalKey(Schema.String.annotate({ description: 'Destination ID.' })),
  destinationLinkId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Destination link ID uniquely identifies the Destination.',
    }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the Google Tag Destination as computed at storage time. This value is recomputed whenever the destination is modified.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Destination display name.' })),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "Destination's API relative path." }),
  ),
  tagManagerUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto generated link to the tag manager UI.' }),
  ),
}).annotate({ description: 'Represents a Google Tag Destination.' })

export type Destination = Schema.Schema.Type<typeof DestinationSchema>

export const EntitySchema = Schema.Struct({
  changeStatus: Schema.optionalKey(
    Schema.Literals(['changeStatusUnspecified', 'none', 'added', 'deleted', 'updated']).annotate({
      description: 'Represents how the entity has been changed in the workspace.',
    }),
  ),
  client: Schema.optionalKey(
    ClientSchema.annotate({ description: 'The client being represented by the entity.' }),
  ),
  folder: Schema.optionalKey(
    FolderSchema.annotate({ description: 'The folder being represented by the entity.' }),
  ),
  tag: Schema.optionalKey(
    TagSchema.annotate({ description: 'The tag being represented by the entity.' }),
  ),
  trigger: Schema.optionalKey(
    TriggerSchema.annotate({ description: 'The trigger being represented by the entity.' }),
  ),
  variable: Schema.optionalKey(
    VariableSchema.annotate({ description: 'The variable being represented by the entity.' }),
  ),
}).annotate({
  description:
    'A workspace entity that may represent a tag, trigger, variable, or folder in addition to its status in the workspace.',
})

export type Entity = Schema.Schema.Type<typeof EntitySchema>

export const EnvironmentSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
  authorizationCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The environment authorization code.' }),
  ),
  authorizationTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last update time-stamp for the authorization code.',
    }),
  ),
  containerId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Container ID.' })),
  containerVersionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represents a link to a container version.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The environment description. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
    }),
  ),
  enableDebug: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not to enable debug by default for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
    }),
  ),
  environmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'GTM Environment ID uniquely identifies the GTM Environment.',
    }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the GTM environment as computed at storage time. This value is recomputed whenever the environment is modified.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The environment display name. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "GTM Environment's API relative path." }),
  ),
  tagManagerUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['user', 'live', 'latest', 'workspace']).annotate({
      description: 'The type of this environment.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Default preview page url for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
    }),
  ),
  workspaceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represents a link to a quick preview of a workspace.' }),
  ),
}).annotate({
  description:
    'Represents a Google Tag Manager Environment. Note that a user can create, delete and update environments of type USER, but can only update the enable_debug and url fields of environments of other types.',
})

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const FolderEntitiesSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
  tag: Schema.optionalKey(
    Schema.Array(TagSchema).annotate({ description: 'The list of tags inside the folder.' }),
  ),
  trigger: Schema.optionalKey(
    Schema.Array(TriggerSchema).annotate({
      description: 'The list of triggers inside the folder.',
    }),
  ),
  variable: Schema.optionalKey(
    Schema.Array(VariableSchema).annotate({
      description: 'The list of variables inside the folder.',
    }),
  ),
}).annotate({ description: "Represents a Google Tag Manager Folder's contents." })

export type FolderEntities = Schema.Schema.Type<typeof FolderEntitiesSchema>

export const GetContainerSnippetResponseSchema = Schema.Struct({
  snippet: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tagging snippet for a Container.' }),
  ),
})

export type GetContainerSnippetResponse = Schema.Schema.Type<
  typeof GetContainerSnippetResponseSchema
>

export const MergeConflictSchema = Schema.Struct({
  entityInBaseVersion: Schema.optionalKey(
    EntitySchema.annotate({
      description:
        'The base version entity (since the latest sync operation) that has conflicting changes compared to the workspace. If this field is missing, it means the workspace entity is deleted from the base version.',
    }),
  ),
  entityInWorkspace: Schema.optionalKey(
    EntitySchema.annotate({
      description:
        'The workspace entity that has conflicting changes compared to the base version. If an entity is deleted in a workspace, it will still appear with a deleted change status.',
    }),
  ),
}).annotate({ description: 'Represents a merge conflict.' })

export type MergeConflict = Schema.Schema.Type<typeof MergeConflictSchema>

export const GetWorkspaceStatusResponseSchema = Schema.Struct({
  mergeConflict: Schema.optionalKey(
    Schema.Array(MergeConflictSchema).annotate({ description: 'The merge conflict after sync.' }),
  ),
  workspaceChange: Schema.optionalKey(
    Schema.Array(EntitySchema).annotate({
      description: 'Entities that have been changed in the workspace.',
    }),
  ),
}).annotate({
  description: 'The changes that have occurred in the workspace since the base container version.',
})

export type GetWorkspaceStatusResponse = Schema.Schema.Type<typeof GetWorkspaceStatusResponseSchema>

export const ListAccountsResponseSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.Array(AccountSchema).annotate({
      description: 'List of GTM Accounts that a user has access to.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
}).annotate({ description: 'List Accounts Response.' })

export type ListAccountsResponse = Schema.Schema.Type<typeof ListAccountsResponseSchema>

export const ListClientsResponseSchema = Schema.Struct({
  client: Schema.optionalKey(
    Schema.Array(ClientSchema).annotate({ description: 'All GTM Clients of a GTM Container.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
})

export type ListClientsResponse = Schema.Schema.Type<typeof ListClientsResponseSchema>

export const ListContainerVersionsResponseSchema = Schema.Struct({
  containerVersionHeader: Schema.optionalKey(
    Schema.Array(ContainerVersionHeaderSchema).annotate({
      description: 'All container version headers of a GTM Container.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
}).annotate({ description: 'List container versions response.' })

export type ListContainerVersionsResponse = Schema.Schema.Type<
  typeof ListContainerVersionsResponseSchema
>

export const ListContainersResponseSchema = Schema.Struct({
  container: Schema.optionalKey(
    Schema.Array(ContainerSchema).annotate({ description: 'All Containers of a GTM Account.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
}).annotate({ description: 'List Containers Response.' })

export type ListContainersResponse = Schema.Schema.Type<typeof ListContainersResponseSchema>

export const ListDestinationsResponseSchema = Schema.Struct({
  destination: Schema.optionalKey(
    Schema.Array(DestinationSchema).annotate({
      description: 'All Destinations linked to a GTM Container.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
})

export type ListDestinationsResponse = Schema.Schema.Type<typeof ListDestinationsResponseSchema>

export const ListEnabledBuiltInVariablesResponseSchema = Schema.Struct({
  builtInVariable: Schema.optionalKey(
    Schema.Array(BuiltInVariableSchema).annotate({
      description: 'All GTM BuiltInVariables of a GTM container.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
}).annotate({ description: 'A list of enabled built-in variables.' })

export type ListEnabledBuiltInVariablesResponse = Schema.Schema.Type<
  typeof ListEnabledBuiltInVariablesResponseSchema
>

export const ListEnvironmentsResponseSchema = Schema.Struct({
  environment: Schema.optionalKey(
    Schema.Array(EnvironmentSchema).annotate({
      description: 'All Environments of a GTM Container.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
}).annotate({ description: 'List Environments Response.' })

export type ListEnvironmentsResponse = Schema.Schema.Type<typeof ListEnvironmentsResponseSchema>

export const ListFoldersResponseSchema = Schema.Struct({
  folder: Schema.optionalKey(
    Schema.Array(FolderSchema).annotate({ description: 'All GTM Folders of a GTM Container.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
}).annotate({ description: 'List Folders Response.' })

export type ListFoldersResponse = Schema.Schema.Type<typeof ListFoldersResponseSchema>

export const ListGtagConfigResponseSchema = Schema.Struct({
  gtagConfig: Schema.optionalKey(
    Schema.Array(GtagConfigSchema).annotate({
      description: 'All Google tag configs in a Container.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
})

export type ListGtagConfigResponse = Schema.Schema.Type<typeof ListGtagConfigResponseSchema>

export const ListTagsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
  tag: Schema.optionalKey(
    Schema.Array(TagSchema).annotate({ description: 'All GTM Tags of a GTM Container.' }),
  ),
}).annotate({ description: 'List Tags Response.' })

export type ListTagsResponse = Schema.Schema.Type<typeof ListTagsResponseSchema>

export const ListTemplatesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
  template: Schema.optionalKey(
    Schema.Array(CustomTemplateSchema).annotate({
      description: 'All GTM Custom Templates of a GTM Container.',
    }),
  ),
})

export type ListTemplatesResponse = Schema.Schema.Type<typeof ListTemplatesResponseSchema>

export const ListTriggersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
  trigger: Schema.optionalKey(
    Schema.Array(TriggerSchema).annotate({ description: 'All GTM Triggers of a GTM Container.' }),
  ),
}).annotate({ description: 'List triggers response.' })

export type ListTriggersResponse = Schema.Schema.Type<typeof ListTriggersResponseSchema>

export const UserPermissionSchema = Schema.Struct({
  accountAccess: Schema.optionalKey(
    AccountAccessSchema.annotate({
      description:
        'GTM Account access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
    }),
  ),
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Account ID uniquely identifies the GTM Account.' }),
  ),
  containerAccess: Schema.optionalKey(
    Schema.Array(ContainerAccessSchema).annotate({
      description:
        'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
    }),
  ),
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "User's email address. @mutable tagmanager.accounts.permissions.create",
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "GTM UserPermission's API relative path." }),
  ),
}).annotate({ description: "Represents a user's permissions to an account and its container." })

export type UserPermission = Schema.Schema.Type<typeof UserPermissionSchema>

export const ListUserPermissionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
  userPermission: Schema.optionalKey(
    Schema.Array(UserPermissionSchema).annotate({
      description: 'All GTM UserPermissions of a GTM Account.',
    }),
  ),
}).annotate({ description: 'List user permissions response.' })

export type ListUserPermissionsResponse = Schema.Schema.Type<
  typeof ListUserPermissionsResponseSchema
>

export const ListVariablesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
  variable: Schema.optionalKey(
    Schema.Array(VariableSchema).annotate({ description: 'All GTM Variables of a GTM Container.' }),
  ),
}).annotate({ description: 'List Variables Response.' })

export type ListVariablesResponse = Schema.Schema.Type<typeof ListVariablesResponseSchema>

export const WorkspaceSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
  containerId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Container ID.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Workspace description. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
    }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the GTM Workspace as computed at storage time. This value is recomputed whenever the workspace is modified.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Workspace display name. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "GTM Workspace's API relative path." }),
  ),
  tagManagerUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
  ),
  workspaceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Workspace ID uniquely identifies the GTM Workspace.',
    }),
  ),
}).annotate({ description: 'Represents a Google Tag Manager Container Workspace.' })

export type Workspace = Schema.Schema.Type<typeof WorkspaceSchema>

export const ListWorkspacesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
  workspace: Schema.optionalKey(
    Schema.Array(WorkspaceSchema).annotate({ description: 'All Workspaces of a GTM Container.' }),
  ),
}).annotate({ description: 'A list of workspaces in a container.' })

export type ListWorkspacesResponse = Schema.Schema.Type<typeof ListWorkspacesResponseSchema>

export const ListZonesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Continuation token for fetching the next page of results.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.Array(ZoneSchema).annotate({ description: 'All GTM Zones of a GTM Container.' }),
  ),
})

export type ListZonesResponse = Schema.Schema.Type<typeof ListZonesResponseSchema>

export const PublishContainerVersionResponseSchema = Schema.Struct({
  compilerError: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Compiler errors or not.' }),
  ),
  containerVersion: Schema.optionalKey(
    ContainerVersionSchema.annotate({ description: 'The container version created.' }),
  ),
}).annotate({ description: 'Publish container version response.' })

export type PublishContainerVersionResponse = Schema.Schema.Type<
  typeof PublishContainerVersionResponseSchema
>

export const QuickPreviewResponseSchema = Schema.Struct({
  compilerError: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Were there compiler errors or not.' }),
  ),
  containerVersion: Schema.optionalKey(
    ContainerVersionSchema.annotate({ description: 'The quick previewed container version.' }),
  ),
  syncStatus: Schema.optionalKey(
    SyncStatusSchema.annotate({
      description:
        'Whether quick previewing failed when syncing the workspace to the latest container version.',
    }),
  ),
}).annotate({ description: 'Response to quick previewing a workspace.' })

export type QuickPreviewResponse = Schema.Schema.Type<typeof QuickPreviewResponseSchema>

export const RevertBuiltInVariableResponseSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the built-in variable is enabled after reversion.',
    }),
  ),
}).annotate({ description: 'The result of reverting a built-in variable in a workspace.' })

export type RevertBuiltInVariableResponse = Schema.Schema.Type<
  typeof RevertBuiltInVariableResponseSchema
>

export const RevertClientResponseSchema = Schema.Struct({
  client: Schema.optionalKey(
    ClientSchema.annotate({
      description:
        'Client as it appears in the latest container version since the last workspace synchronization operation. If no client is present, that means the client was deleted in the latest container version.',
    }),
  ),
}).annotate({ description: 'The result of reverting a client in a workspace.' })

export type RevertClientResponse = Schema.Schema.Type<typeof RevertClientResponseSchema>

export const RevertFolderResponseSchema = Schema.Struct({
  folder: Schema.optionalKey(
    FolderSchema.annotate({
      description:
        'Folder as it appears in the latest container version since the last workspace synchronization operation. If no folder is present, that means the folder was deleted in the latest container version.',
    }),
  ),
}).annotate({ description: 'The result of reverting folder changes in a workspace.' })

export type RevertFolderResponse = Schema.Schema.Type<typeof RevertFolderResponseSchema>

export const RevertTagResponseSchema = Schema.Struct({
  tag: Schema.optionalKey(
    TagSchema.annotate({
      description:
        'Tag as it appears in the latest container version since the last workspace synchronization operation. If no tag is present, that means the tag was deleted in the latest container version.',
    }),
  ),
}).annotate({ description: 'The result of reverting a tag in a workspace.' })

export type RevertTagResponse = Schema.Schema.Type<typeof RevertTagResponseSchema>

export const RevertTemplateResponseSchema = Schema.Struct({
  template: Schema.optionalKey(
    CustomTemplateSchema.annotate({
      description:
        'Template as it appears in the latest container version since the last workspace synchronization operation. If no template is present, that means the template was deleted in the latest container version.',
    }),
  ),
}).annotate({ description: 'The result of reverting a template in a workspace.' })

export type RevertTemplateResponse = Schema.Schema.Type<typeof RevertTemplateResponseSchema>

export const RevertTriggerResponseSchema = Schema.Struct({
  trigger: Schema.optionalKey(
    TriggerSchema.annotate({
      description:
        'Trigger as it appears in the latest container version since the last workspace synchronization operation. If no trigger is present, that means the trigger was deleted in the latest container version.',
    }),
  ),
}).annotate({ description: 'The result of reverting a trigger in a workspace.' })

export type RevertTriggerResponse = Schema.Schema.Type<typeof RevertTriggerResponseSchema>

export const RevertVariableResponseSchema = Schema.Struct({
  variable: Schema.optionalKey(
    VariableSchema.annotate({
      description:
        'Variable as it appears in the latest container version since the last workspace synchronization operation. If no variable is present, that means the variable was deleted in the latest container version.',
    }),
  ),
}).annotate({ description: 'The result of reverting a variable in a workspace.' })

export type RevertVariableResponse = Schema.Schema.Type<typeof RevertVariableResponseSchema>

export const RevertZoneResponseSchema = Schema.Struct({
  zone: Schema.optionalKey(
    ZoneSchema.annotate({
      description:
        'Zone as it appears in the latest container version since the last workspace synchronization operation. If no zone is present, that means the zone was deleted in the latest container version.',
    }),
  ),
}).annotate({ description: 'The result of reverting a zone in a workspace.' })

export type RevertZoneResponse = Schema.Schema.Type<typeof RevertZoneResponseSchema>

export const SyncWorkspaceResponseSchema = Schema.Struct({
  mergeConflict: Schema.optionalKey(
    Schema.Array(MergeConflictSchema).annotate({
      description:
        'The merge conflict after sync. If this field is not empty, the sync is still treated as successful. But a version cannot be created until all conflicts are resolved.',
    }),
  ),
  syncStatus: Schema.optionalKey(
    SyncStatusSchema.annotate({
      description: 'Indicates whether synchronization caused a merge conflict or sync error.',
    }),
  ),
}).annotate({
  description: 'A response after synchronizing the workspace to the latest container version.',
})

export type SyncWorkspaceResponse = Schema.Schema.Type<typeof SyncWorkspaceResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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

export const getTagmanagerV2AccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeGoogleTags: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAccountsResponseSchema),
})

export const getTagmanagerV2AccountsContainersLookupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      destinationId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContainerSchema),
})

export const getTagmanagerV2ParentBuiltInVariablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListEnabledBuiltInVariablesResponseSchema),
})

export const postTagmanagerV2ParentBuiltInVariablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'builtInVariableTypeUnspecified',
                'pageUrl',
                'pageHostname',
                'pagePath',
                'referrer',
                'event',
                'clickElement',
                'clickClasses',
                'clickId',
                'clickTarget',
                'clickUrl',
                'clickText',
                'firstPartyServingUrl',
                'formElement',
                'formClasses',
                'formId',
                'formTarget',
                'formUrl',
                'formText',
                'errorMessage',
                'errorUrl',
                'errorLine',
                'newHistoryUrl',
                'oldHistoryUrl',
                'newHistoryFragment',
                'oldHistoryFragment',
                'newHistoryState',
                'oldHistoryState',
                'historySource',
                'containerVersion',
                'debugMode',
                'randomNumber',
                'containerId',
                'appId',
                'appName',
                'appVersionCode',
                'appVersionName',
                'language',
                'osVersion',
                'platform',
                'sdkVersion',
                'deviceName',
                'resolution',
                'advertiserId',
                'advertisingTrackingEnabled',
                'htmlId',
                'environmentName',
                'ampBrowserLanguage',
                'ampCanonicalPath',
                'ampCanonicalUrl',
                'ampCanonicalHost',
                'ampReferrer',
                'ampTitle',
                'ampClientId',
                'ampClientTimezone',
                'ampClientTimestamp',
                'ampClientScreenWidth',
                'ampClientScreenHeight',
                'ampClientScrollX',
                'ampClientScrollY',
                'ampClientMaxScrollX',
                'ampClientMaxScrollY',
                'ampTotalEngagedTime',
                'ampPageViewId',
                'ampPageLoadTime',
                'ampPageDownloadTime',
                'ampGtmEvent',
                'eventName',
                'firebaseEventParameterCampaign',
                'firebaseEventParameterCampaignAclid',
                'firebaseEventParameterCampaignAnid',
                'firebaseEventParameterCampaignClickTimestamp',
                'firebaseEventParameterCampaignContent',
                'firebaseEventParameterCampaignCp1',
                'firebaseEventParameterCampaignGclid',
                'firebaseEventParameterCampaignSource',
                'firebaseEventParameterCampaignTerm',
                'firebaseEventParameterCurrency',
                'firebaseEventParameterDynamicLinkAcceptTime',
                'firebaseEventParameterDynamicLinkLinkid',
                'firebaseEventParameterNotificationMessageDeviceTime',
                'firebaseEventParameterNotificationMessageId',
                'firebaseEventParameterNotificationMessageName',
                'firebaseEventParameterNotificationMessageTime',
                'firebaseEventParameterNotificationTopic',
                'firebaseEventParameterPreviousAppVersion',
                'firebaseEventParameterPreviousOsVersion',
                'firebaseEventParameterPrice',
                'firebaseEventParameterProductId',
                'firebaseEventParameterQuantity',
                'firebaseEventParameterValue',
                'videoProvider',
                'videoUrl',
                'videoTitle',
                'videoDuration',
                'videoPercent',
                'videoVisible',
                'videoStatus',
                'videoCurrentTime',
                'scrollDepthThreshold',
                'scrollDepthUnits',
                'scrollDepthDirection',
                'elementVisibilityRatio',
                'elementVisibilityTime',
                'elementVisibilityFirstTime',
                'elementVisibilityRecentTime',
                'requestPath',
                'requestMethod',
                'clientName',
                'queryString',
                'serverPageLocationUrl',
                'serverPageLocationPath',
                'serverPageLocationHostname',
                'visitorRegion',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreateBuiltInVariableResponseSchema),
})

export const getTagmanagerV2ParentClientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListClientsResponseSchema),
})

export const postTagmanagerV2ParentClientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClientSchema),
  response: Schema.toStandardSchemaV1(ClientSchema),
})

export const getTagmanagerV2ParentContainersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListContainersResponseSchema),
})

export const postTagmanagerV2ParentContainersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContainerSchema),
  response: Schema.toStandardSchemaV1(ContainerSchema),
})

export const getTagmanagerV2ParentDestinationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDestinationsResponseSchema),
})

export const postTagmanagerV2ParentDestinationsLinkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      allowUserPermissionFeatureUpdate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      destinationId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DestinationSchema),
})

export const getTagmanagerV2ParentEnvironmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListEnvironmentsResponseSchema),
})

export const postTagmanagerV2ParentEnvironmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EnvironmentSchema),
  response: Schema.toStandardSchemaV1(EnvironmentSchema),
})

export const getTagmanagerV2ParentFoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFoldersResponseSchema),
})

export const postTagmanagerV2ParentFoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FolderSchema),
  response: Schema.toStandardSchemaV1(FolderSchema),
})

export const getTagmanagerV2ParentGtagConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListGtagConfigResponseSchema),
})

export const postTagmanagerV2ParentGtagConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GtagConfigSchema),
  response: Schema.toStandardSchemaV1(GtagConfigSchema),
})

export const getTagmanagerV2ParentTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTagsResponseSchema),
})

export const postTagmanagerV2ParentTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TagSchema),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getTagmanagerV2ParentTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTemplatesResponseSchema),
})

export const postTagmanagerV2ParentTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomTemplateSchema),
  response: Schema.toStandardSchemaV1(CustomTemplateSchema),
})

export const getTagmanagerV2ParentTriggersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTriggersResponseSchema),
})

export const postTagmanagerV2ParentTriggersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TriggerSchema),
  response: Schema.toStandardSchemaV1(TriggerSchema),
})

export const getTagmanagerV2ParentUserPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListUserPermissionsResponseSchema),
})

export const postTagmanagerV2ParentUserPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserPermissionSchema),
  response: Schema.toStandardSchemaV1(UserPermissionSchema),
})

export const getTagmanagerV2ParentVariablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListVariablesResponseSchema),
})

export const postTagmanagerV2ParentVariablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(VariableSchema),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const getTagmanagerV2ParentVersionHeadersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeDeleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListContainerVersionsResponseSchema),
})

export const getTagmanagerV2ParentVersionHeadersLatestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContainerVersionHeaderSchema),
})

export const getTagmanagerV2ParentVersionsLiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContainerVersionSchema),
})

export const getTagmanagerV2ParentWorkspacesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWorkspacesResponseSchema),
})

export const postTagmanagerV2ParentWorkspacesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(WorkspaceSchema),
  response: Schema.toStandardSchemaV1(WorkspaceSchema),
})

export const getTagmanagerV2ParentZonesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListZonesResponseSchema),
})

export const postTagmanagerV2ParentZonesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ZoneSchema),
  response: Schema.toStandardSchemaV1(ZoneSchema),
})

export const getTagmanagerV2PathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      containerVersionId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserPermissionSchema),
})

export const putTagmanagerV2PathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      fingerprint: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserPermissionSchema),
  response: Schema.toStandardSchemaV1(UserPermissionSchema),
})

export const deleteTagmanagerV2PathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'builtInVariableTypeUnspecified',
                'pageUrl',
                'pageHostname',
                'pagePath',
                'referrer',
                'event',
                'clickElement',
                'clickClasses',
                'clickId',
                'clickTarget',
                'clickUrl',
                'clickText',
                'firstPartyServingUrl',
                'formElement',
                'formClasses',
                'formId',
                'formTarget',
                'formUrl',
                'formText',
                'errorMessage',
                'errorUrl',
                'errorLine',
                'newHistoryUrl',
                'oldHistoryUrl',
                'newHistoryFragment',
                'oldHistoryFragment',
                'newHistoryState',
                'oldHistoryState',
                'historySource',
                'containerVersion',
                'debugMode',
                'randomNumber',
                'containerId',
                'appId',
                'appName',
                'appVersionCode',
                'appVersionName',
                'language',
                'osVersion',
                'platform',
                'sdkVersion',
                'deviceName',
                'resolution',
                'advertiserId',
                'advertisingTrackingEnabled',
                'htmlId',
                'environmentName',
                'ampBrowserLanguage',
                'ampCanonicalPath',
                'ampCanonicalUrl',
                'ampCanonicalHost',
                'ampReferrer',
                'ampTitle',
                'ampClientId',
                'ampClientTimezone',
                'ampClientTimestamp',
                'ampClientScreenWidth',
                'ampClientScreenHeight',
                'ampClientScrollX',
                'ampClientScrollY',
                'ampClientMaxScrollX',
                'ampClientMaxScrollY',
                'ampTotalEngagedTime',
                'ampPageViewId',
                'ampPageLoadTime',
                'ampPageDownloadTime',
                'ampGtmEvent',
                'eventName',
                'firebaseEventParameterCampaign',
                'firebaseEventParameterCampaignAclid',
                'firebaseEventParameterCampaignAnid',
                'firebaseEventParameterCampaignClickTimestamp',
                'firebaseEventParameterCampaignContent',
                'firebaseEventParameterCampaignCp1',
                'firebaseEventParameterCampaignGclid',
                'firebaseEventParameterCampaignSource',
                'firebaseEventParameterCampaignTerm',
                'firebaseEventParameterCurrency',
                'firebaseEventParameterDynamicLinkAcceptTime',
                'firebaseEventParameterDynamicLinkLinkid',
                'firebaseEventParameterNotificationMessageDeviceTime',
                'firebaseEventParameterNotificationMessageId',
                'firebaseEventParameterNotificationMessageName',
                'firebaseEventParameterNotificationMessageTime',
                'firebaseEventParameterNotificationTopic',
                'firebaseEventParameterPreviousAppVersion',
                'firebaseEventParameterPreviousOsVersion',
                'firebaseEventParameterPrice',
                'firebaseEventParameterProductId',
                'firebaseEventParameterQuantity',
                'firebaseEventParameterValue',
                'videoProvider',
                'videoUrl',
                'videoTitle',
                'videoDuration',
                'videoPercent',
                'videoVisible',
                'videoStatus',
                'videoCurrentTime',
                'scrollDepthThreshold',
                'scrollDepthUnits',
                'scrollDepthDirection',
                'elementVisibilityRatio',
                'elementVisibilityTime',
                'elementVisibilityFirstTime',
                'elementVisibilityRecentTime',
                'requestPath',
                'requestMethod',
                'clientName',
                'queryString',
                'serverPageLocationUrl',
                'serverPageLocationPath',
                'serverPageLocationHostname',
                'visitorRegion',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
})

export const postTagmanagerV2PathBuiltInVariablesRevertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(
        Schema.Literals([
          'builtInVariableTypeUnspecified',
          'pageUrl',
          'pageHostname',
          'pagePath',
          'referrer',
          'event',
          'clickElement',
          'clickClasses',
          'clickId',
          'clickTarget',
          'clickUrl',
          'clickText',
          'firstPartyServingUrl',
          'formElement',
          'formClasses',
          'formId',
          'formTarget',
          'formUrl',
          'formText',
          'errorMessage',
          'errorUrl',
          'errorLine',
          'newHistoryUrl',
          'oldHistoryUrl',
          'newHistoryFragment',
          'oldHistoryFragment',
          'newHistoryState',
          'oldHistoryState',
          'historySource',
          'containerVersion',
          'debugMode',
          'randomNumber',
          'containerId',
          'appId',
          'appName',
          'appVersionCode',
          'appVersionName',
          'language',
          'osVersion',
          'platform',
          'sdkVersion',
          'deviceName',
          'resolution',
          'advertiserId',
          'advertisingTrackingEnabled',
          'htmlId',
          'environmentName',
          'ampBrowserLanguage',
          'ampCanonicalPath',
          'ampCanonicalUrl',
          'ampCanonicalHost',
          'ampReferrer',
          'ampTitle',
          'ampClientId',
          'ampClientTimezone',
          'ampClientTimestamp',
          'ampClientScreenWidth',
          'ampClientScreenHeight',
          'ampClientScrollX',
          'ampClientScrollY',
          'ampClientMaxScrollX',
          'ampClientMaxScrollY',
          'ampTotalEngagedTime',
          'ampPageViewId',
          'ampPageLoadTime',
          'ampPageDownloadTime',
          'ampGtmEvent',
          'eventName',
          'firebaseEventParameterCampaign',
          'firebaseEventParameterCampaignAclid',
          'firebaseEventParameterCampaignAnid',
          'firebaseEventParameterCampaignClickTimestamp',
          'firebaseEventParameterCampaignContent',
          'firebaseEventParameterCampaignCp1',
          'firebaseEventParameterCampaignGclid',
          'firebaseEventParameterCampaignSource',
          'firebaseEventParameterCampaignTerm',
          'firebaseEventParameterCurrency',
          'firebaseEventParameterDynamicLinkAcceptTime',
          'firebaseEventParameterDynamicLinkLinkid',
          'firebaseEventParameterNotificationMessageDeviceTime',
          'firebaseEventParameterNotificationMessageId',
          'firebaseEventParameterNotificationMessageName',
          'firebaseEventParameterNotificationMessageTime',
          'firebaseEventParameterNotificationTopic',
          'firebaseEventParameterPreviousAppVersion',
          'firebaseEventParameterPreviousOsVersion',
          'firebaseEventParameterPrice',
          'firebaseEventParameterProductId',
          'firebaseEventParameterQuantity',
          'firebaseEventParameterValue',
          'videoProvider',
          'videoUrl',
          'videoTitle',
          'videoDuration',
          'videoPercent',
          'videoVisible',
          'videoStatus',
          'videoCurrentTime',
          'scrollDepthThreshold',
          'scrollDepthUnits',
          'scrollDepthDirection',
          'elementVisibilityRatio',
          'elementVisibilityTime',
          'elementVisibilityFirstTime',
          'elementVisibilityRecentTime',
          'requestPath',
          'requestMethod',
          'clientName',
          'queryString',
          'serverPageLocationUrl',
          'serverPageLocationPath',
          'serverPageLocationHostname',
          'visitorRegion',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RevertBuiltInVariableResponseSchema),
})

export const getTagmanagerV2PathStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetWorkspaceStatusResponseSchema),
})

export const postTagmanagerV2PathCombineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      allowUserPermissionFeatureUpdate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      containerId: Schema.optionalKey(Schema.String),
      settingSource: Schema.optionalKey(
        Schema.Literals(['settingSourceUnspecified', 'current', 'other']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContainerSchema),
})

export const postTagmanagerV2PathCreateVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateContainerVersionRequestVersionOptionsSchema),
  response: Schema.toStandardSchemaV1(CreateContainerVersionResponseSchema),
})

export const postTagmanagerV2PathEntitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FolderEntitiesSchema),
})

export const postTagmanagerV2PathMoveEntitiesToFolderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      tagId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      triggerId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      variableId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(FolderSchema),
})

export const postTagmanagerV2PathMoveTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      allowUserPermissionFeatureUpdate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      copySettings: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      copyTermsOfService: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      copyUsers: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      tagId: Schema.optionalKey(Schema.String),
      tagName: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContainerSchema),
})

export const postTagmanagerV2PathPublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      fingerprint: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublishContainerVersionResponseSchema),
})

export const postTagmanagerV2PathQuickPreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuickPreviewResponseSchema),
})

export const postTagmanagerV2PathReauthorizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EnvironmentSchema),
  response: Schema.toStandardSchemaV1(EnvironmentSchema),
})

export const postTagmanagerV2PathResolveConflictHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      fingerprint: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EntitySchema),
})

export const postTagmanagerV2PathRevertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      fingerprint: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RevertZoneResponseSchema),
})

export const postTagmanagerV2PathSetLatestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContainerVersionSchema),
})

export const getTagmanagerV2PathSnippetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetContainerSnippetResponseSchema),
})

export const postTagmanagerV2PathSyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SyncWorkspaceResponseSchema),
})

export const postTagmanagerV2PathUndeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContainerVersionSchema),
})
