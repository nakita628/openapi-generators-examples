import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AccountFeaturesSchema = type({
  'supportMultipleContainers?': type('boolean').describe(
    'Whether this Account supports multiple Containers.',
  ),
  'supportUserPermissions?': type('boolean').describe(
    'Whether this Account supports user permissions managed by GTM.',
  ),
})

export type AccountFeatures = typeof AccountFeaturesSchema.infer

export const AccountSchema = type({
  'accountId?': type('string').describe('The Account ID uniquely identifies the GTM Account.'),
  'features?': AccountFeaturesSchema.describe('Read-only Account feature set'),
  'fingerprint?': type('string').describe(
    'The fingerprint of the GTM Account as computed at storage time. This value is recomputed whenever the account is modified.',
  ),
  'name?': type('string').describe(
    'Account display name. @mutable tagmanager.accounts.create @mutable tagmanager.accounts.update',
  ),
  'path?': type('string').describe("GTM Account's API relative path."),
  'shareData?': type('boolean').describe(
    'Whether the account shares data anonymously with Google and others. This flag enables benchmarking by sharing your data in an anonymous form. Google will remove all identifiable information about your website, combine the data with hundreds of other anonymous sites and report aggregate trends in the benchmarking service. @mutable tagmanager.accounts.create @mutable tagmanager.accounts.update',
  ),
  'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
}).describe('Represents a Google Tag Manager Account.')

export type Account = typeof AccountSchema.infer

export const AccountAccessSchema = type({
  'permission?': type("'accountPermissionUnspecified' | 'noAccess' | 'user' | 'admin'").describe(
    'Whether the user has no access, user access, or admin access to an account. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
  ),
}).describe('Defines the Google Tag Manager Account access permissions.')

export type AccountAccess = typeof AccountAccessSchema.infer

export const BuiltInVariableSchema = type({
  'accountId?': type('string').describe('GTM Account ID.'),
  'containerId?': type('string').describe('GTM Container ID.'),
  'name?': type('string').describe(
    'Name of the built-in variable to be used to refer to the built-in variable.',
  ),
  'path?': type('string').describe("GTM BuiltInVariable's API relative path."),
  'type?': type
    .enumerated(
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
    )
    .describe(
      'Type of built-in variable. @required.tagmanager.accounts.containers.workspaces.built_in_variable.update @mutable tagmanager.accounts.containers.workspaces.built_in_variable.update',
    ),
  'workspaceId?': type('string').describe('GTM Workspace ID.'),
}).describe(
  'Built-in variables are a special category of variables that are pre-created and non-customizable. They provide common functionality like accessing properties of the gtm data layer, monitoring clicks, or accessing elements of a page URL.',
)

export type BuiltInVariable = typeof BuiltInVariableSchema.infer

export const ParameterSchema = scope({
  ParameterSchema: [
    {
      'key?': [
        'string',
        '@',
        'The named key that uniquely identifies a parameter. Required for top-level parameters, as well as map values. Ignored for list values. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      ],
      'list?': [
        'ParameterSchema[]',
        '@',
        "This list parameter's parameters (keys will be ignored). @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
      ],
      'map?': [
        'ParameterSchema[]',
        '@',
        "This map parameter's parameters (must have keys; keys must be unique). @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
      ],
      'type?': [
        "'typeUnspecified' | 'template' | 'integer' | 'boolean' | 'list' | 'map' | 'triggerReference' | 'tagReference'",
        '@',
        "The parameter type. Valid values are: - boolean: The value represents a boolean, represented as 'true' or 'false' - integer: The value represents a 64-bit signed integer value, in base 10 - list: A list of parameters should be specified - map: A map of parameters should be specified - template: The value represents any text; this can include variable references (even variable references that might return non-string types) - trigger_reference: The value represents a trigger, represented as the trigger id - tag_reference: The value represents a tag, represented as the tag name @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
      ],
      'value?': [
        'string',
        '@',
        'A parameter\'s value (may contain variable references such as "{{myVariable}}") as appropriate to the specified type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      ],
    },
    '@',
    'Represents a Google Tag Manager Parameter.',
  ],
}).export().ParameterSchema

export type Parameter = typeof ParameterSchema.infer

export const ClientSchema = type({
  'accountId?': type('string').describe('GTM Account ID.'),
  'clientId?': type('string').describe('The Client ID uniquely identifies the GTM client.'),
  'containerId?': type('string').describe('GTM Container ID.'),
  'fingerprint?': type('string').describe(
    'The fingerprint of the GTM Client as computed at storage time. This value is recomputed whenever the client is modified.',
  ),
  'name?': type('string').describe(
    'Client display name. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
  ),
  'notes?': type('string').describe(
    'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
  ),
  'parameter?': type(ParameterSchema)
    .array()
    .describe(
      "The client's parameters. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update",
    ),
  'parentFolderId?': type('string').describe('Parent folder id.'),
  'path?': type('string').describe("GTM client's API relative path."),
  'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Priority determines relative firing order. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
  ),
  'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
  'type?': type('string').describe(
    'Client type. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
  ),
  'workspaceId?': type('string').describe('GTM Workspace ID.'),
})

export type Client = typeof ClientSchema.infer

export const ConditionSchema = type({
  'parameter?': type(ParameterSchema)
    .array()
    .describe(
      "A list of named parameters (key/value), depending on the condition's type. Notes: - For binary operators, include parameters named arg0 and arg1 for specifying the left and right operands, respectively. - At this time, the left operand (arg0) must be a reference to a variable. - For case-insensitive Regex matching, include a boolean parameter named ignore_case that is set to true. If not specified or set to any other value, the matching will be case sensitive. - To negate an operator, include a boolean parameter named negate boolean parameter that is set to true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
    ),
  'type?': type(
    "'conditionTypeUnspecified' | 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'matchRegex' | 'greater' | 'greaterOrEquals' | 'less' | 'lessOrEquals' | 'cssSelector' | 'urlMatches'",
  ).describe(
    'The type of operator for this condition. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
}).describe('Represents a predicate.')

export type Condition = typeof ConditionSchema.infer

export const ContainerFeaturesSchema = type({
  'supportBuiltInVariables?': type('boolean').describe(
    'Whether this Container supports built-in variables',
  ),
  'supportClients?': type('boolean').describe('Whether this Container supports clients.'),
  'supportEnvironments?': type('boolean').describe('Whether this Container supports environments.'),
  'supportFolders?': type('boolean').describe('Whether this Container supports folders.'),
  'supportGtagConfigs?': type('boolean').describe(
    'Whether this Container supports Google tag config.',
  ),
  'supportTags?': type('boolean').describe('Whether this Container supports tags.'),
  'supportTemplates?': type('boolean').describe('Whether this Container supports templates.'),
  'supportTriggers?': type('boolean').describe('Whether this Container supports triggers.'),
  'supportUserPermissions?': type('boolean').describe(
    'Whether this Container supports user permissions managed by GTM.',
  ),
  'supportVariables?': type('boolean').describe('Whether this Container supports variables.'),
  'supportVersions?': type('boolean').describe(
    'Whether this Container supports Container versions.',
  ),
  'supportWorkspaces?': type('boolean').describe('Whether this Container supports workspaces.'),
  'supportZones?': type('boolean').describe('Whether this Container supports zones.'),
})

export type ContainerFeatures = typeof ContainerFeaturesSchema.infer

export const ContainerSchema = type({
  'accountId?': type('string').describe('GTM Account ID.'),
  'containerId?': type('string').describe(
    'The Container ID uniquely identifies the GTM Container.',
  ),
  'domainName?': type('string[]').describe(
    'List of domain names associated with the Container. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
  ),
  'features?': ContainerFeaturesSchema.describe('Read-only Container feature set.'),
  'fingerprint?': type('string').describe(
    'The fingerprint of the GTM Container as computed at storage time. This value is recomputed whenever the account is modified.',
  ),
  'name?': type('string').describe(
    'Container display name. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
  ),
  'notes?': type('string').describe(
    'Container Notes. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
  ),
  'path?': type('string').describe("GTM Container's API relative path."),
  'publicId?': type('string').describe('Container Public ID.'),
  'tagIds?': type('string[]').describe('All Tag IDs that refer to this Container.'),
  'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
  'taggingServerUrls?': type('string[]').describe(
    'List of server-side container URLs for the Container. If multiple URLs are provided, all URL paths must match. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
  ),
  'usageContext?': type(
    "'usageContextUnspecified' | 'web' | 'android' | 'ios' | 'androidSdk5' | 'iosSdk5' | 'amp' | 'server'",
  )
    .array()
    .describe(
      'List of Usage Contexts for the Container. Valid values include: web, android, or ios. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
    ),
}).describe(
  'Represents a Google Tag Manager Container, which specifies the platform tags will run on, manages workspaces, and retains container versions.',
)

export type Container = typeof ContainerSchema.infer

export const ContainerAccessSchema = type({
  'containerId?': type('string').describe(
    'GTM Container ID. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
  ),
  'permission?': type(
    "'containerPermissionUnspecified' | 'noAccess' | 'read' | 'edit' | 'approve' | 'publish'",
  ).describe(
    'List of Container permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
  ),
}).describe('Defines the Google Tag Manager Container access permissions.')

export type ContainerAccess = typeof ContainerAccessSchema.infer

export const GalleryReferenceSchema = type({
  'host?': type('string').describe('The name of the host for the community gallery template.'),
  'isModified?': type('boolean').describe(
    'If a user has manually edited the community gallery template.',
  ),
  'owner?': type('string').describe('The name of the owner for the community gallery template.'),
  'repository?': type('string').describe(
    'The name of the repository for the community gallery template.',
  ),
  'signature?': type('string').describe(
    'The signature of the community gallery template as computed at import time. This value is recomputed whenever the template is updated from the gallery.',
  ),
  'version?': type('string').describe('The version of the community gallery template.'),
}).describe(
  'Represents the link between a custom template and an entry on the Community Template Gallery site.',
)

export type GalleryReference = typeof GalleryReferenceSchema.infer

export const CustomTemplateSchema = type({
  'accountId?': type('string').describe('GTM Account ID.'),
  'containerId?': type('string').describe('GTM Container ID.'),
  'fingerprint?': type('string').describe(
    'The fingerprint of the GTM Custom Template as computed at storage time. This value is recomputed whenever the template is modified.',
  ),
  'galleryReference?': GalleryReferenceSchema.describe(
    'A reference to the Community Template Gallery entry.',
  ),
  'name?': type('string').describe('Custom Template display name.'),
  'path?': type('string').describe("GTM Custom Template's API relative path."),
  'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
  'templateData?': type('string').describe('The custom template in text format.'),
  'templateId?': type('string').describe(
    'The Custom Template ID uniquely identifies the GTM custom template.',
  ),
  'workspaceId?': type('string').describe('GTM Workspace ID.'),
}).describe("Represents a Google Tag Manager Custom Template's contents.")

export type CustomTemplate = typeof CustomTemplateSchema.infer

export const FolderSchema = type({
  'accountId?': type('string').describe('GTM Account ID.'),
  'containerId?': type('string').describe('GTM Container ID.'),
  'fingerprint?': type('string').describe(
    'The fingerprint of the GTM Folder as computed at storage time. This value is recomputed whenever the folder is modified.',
  ),
  'folderId?': type('string').describe('The Folder ID uniquely identifies the GTM Folder.'),
  'name?': type('string').describe(
    'Folder display name. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
  ),
  'notes?': type('string').describe(
    'User notes on how to apply this folder in the container. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
  ),
  'path?': type('string').describe("GTM Folder's API relative path."),
  'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
  'workspaceId?': type('string').describe('GTM Workspace ID.'),
}).describe('Represents a Google Tag Manager Folder.')

export type Folder = typeof FolderSchema.infer

export const GtagConfigSchema = type({
  'accountId?': type('string').describe('Google tag account ID.'),
  'containerId?': type('string').describe('Google tag container ID.'),
  'fingerprint?': type('string').describe(
    'The fingerprint of the Google tag config as computed at storage time. This value is recomputed whenever the config is modified.',
  ),
  'gtagConfigId?': type('string').describe('The ID uniquely identifies the Google tag config.'),
  'parameter?': type(ParameterSchema)
    .array()
    .describe(
      "The Google tag config's parameters. @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update",
    ),
  'path?': type('string').describe("Google tag config's API relative path."),
  'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
  'type?': type('string').describe(
    'Google tag config type. @required tagmanager.accounts.containers.workspaces.gtag_config.create @required tagmanager.accounts.containers.workspaces.gtag_config.update @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update',
  ),
  'workspaceId?': type('string').describe(
    'Google tag workspace ID. Only used by GTM containers. Set to 0 otherwise.',
  ),
}).describe('Represents a Google tag configuration.')

export type GtagConfig = typeof GtagConfigSchema.infer

export const TagConsentSettingSchema = type({
  'consentStatus?': type("'notSet' | 'notNeeded' | 'needed'").describe(
    "The tag's consent status. If set to NEEDED, the runtime will check that the consent types specified by the consent_type field have been granted.",
  ),
  'consentType?': ParameterSchema.describe(
    'The type of consents to check for during tag firing if in the consent NEEDED state. This parameter must be of type LIST where each list item is of type STRING.',
  ),
})

export type TagConsentSetting = typeof TagConsentSettingSchema.infer

export const SetupTagSchema = type({
  'stopOnSetupFailure?': type('boolean').describe(
    'If true, fire the main tag if and only if the setup tag fires successfully. If false, fire the main tag regardless of setup tag firing status.',
  ),
  'tagName?': type('string').describe('The name of the setup tag.'),
}).describe(
  'Represents a reference to atag that fires before another tag in order to set up dependencies.',
)

export type SetupTag = typeof SetupTagSchema.infer

export const TeardownTagSchema = type({
  'stopTeardownOnFailure?': type('boolean').describe(
    'If true, fire the teardown tag if and only if the main tag fires successfully. If false, fire the teardown tag regardless of main tag firing status.',
  ),
  'tagName?': type('string').describe('The name of the teardown tag.'),
}).describe('Represents a tag that fires after another tag in order to tear down dependencies.')

export type TeardownTag = typeof TeardownTagSchema.infer

export const TagSchema = type({
  'accountId?': type('string').describe('GTM Account ID.'),
  'blockingRuleId?': type('string[]').describe(
    'Blocking rule IDs. If any of the listed rules evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
  ),
  'blockingTriggerId?': type('string[]').describe(
    'Blocking trigger IDs. If any of the listed triggers evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
  ),
  'consentSettings?': TagConsentSettingSchema.describe(
    'Consent settings of a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
  ),
  'containerId?': type('string').describe('GTM Container ID.'),
  'fingerprint?': type('string').describe(
    'The fingerprint of the GTM Tag as computed at storage time. This value is recomputed whenever the tag is modified.',
  ),
  'firingRuleId?': type('string[]').describe(
    'Firing rule IDs. A tag will fire when any of the listed rules are true and all of its blockingRuleIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
  ),
  'firingTriggerId?': type('string[]').describe(
    'Firing trigger IDs. A tag will fire when any of the listed triggers are true and all of its blockingTriggerIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
  ),
  'liveOnly?': type('boolean').describe(
    'If set to true, this tag will only fire in the live environment (e.g. not in preview or debug mode). @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
  ),
  'monitoringMetadata?': ParameterSchema.describe(
    'A map of key-value pairs of tag metadata to be included in the event data for tag monitoring. Notes: - This parameter must be type MAP. - Each parameter in the map are type TEMPLATE, however cannot contain variable references. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
  ),
  'monitoringMetadataTagNameKey?': type('string').describe(
    'If non-empty, then the tag display name will be included in the monitoring metadata map using the key specified. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
  ),
  'name?': type('string').describe(
    'Tag display name. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
  ),
  'notes?': type('string').describe(
    'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
  ),
  'parameter?': type(ParameterSchema)
    .array()
    .describe(
      "The tag's parameters. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
    ),
  'parentFolderId?': type('string').describe('Parent folder id.'),
  'path?': type('string').describe("GTM Tag's API relative path."),
  'paused?': type('boolean').describe(
    'Indicates whether the tag is paused, which prevents the tag from firing. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
  ),
  'priority?': ParameterSchema.describe(
    "User defined numeric priority of the tag. Tags are fired asynchronously in order of priority. Tags with higher numeric value fire first. A tag's priority can be a positive or negative value. The default value is 0. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
  ),
  'scheduleEndMs?': type('string').describe(
    'The end timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
  ),
  'scheduleStartMs?': type('string').describe(
    'The start timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
  ),
  'setupTag?': type(SetupTagSchema)
    .array()
    .describe('The list of setup tags. Currently we only allow one.'),
  'tagFiringOption?': type(
    "'tagFiringOptionUnspecified' | 'unlimited' | 'oncePerEvent' | 'oncePerLoad'",
  ).describe('Option to fire this tag.'),
  'tagId?': type('string').describe('The Tag ID uniquely identifies the GTM Tag.'),
  'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
  'teardownTag?': type(TeardownTagSchema)
    .array()
    .describe('The list of teardown tags. Currently we only allow one.'),
  'type?': type('string').describe(
    'GTM Tag Type. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
  ),
  'workspaceId?': type('string').describe('GTM Workspace ID.'),
}).describe('Represents a Google Tag Manager Tag.')

export type Tag = typeof TagSchema.infer

export const TriggerSchema = type({
  'accountId?': type('string').describe('GTM Account ID.'),
  'autoEventFilter?': type(ConditionSchema)
    .array()
    .describe(
      'Used in the case of auto event tracking. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    ),
  'checkValidation?': ParameterSchema.describe(
    'Whether or not we should only fire tags if the form submit or link click event is not cancelled by some other event handler (e.g. because of validation). Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'containerId?': type('string').describe('GTM Container ID.'),
  'continuousTimeMinMilliseconds?': ParameterSchema.describe(
    'A visibility trigger minimum continuous visible time (in milliseconds). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'customEventFilter?': type(ConditionSchema)
    .array()
    .describe(
      'Used in the case of custom event, which is fired iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    ),
  'eventName?': ParameterSchema.describe(
    'Name of the GTM event that is fired. Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'filter?': type(ConditionSchema)
    .array()
    .describe(
      'The trigger will only fire iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    ),
  'fingerprint?': type('string').describe(
    'The fingerprint of the GTM Trigger as computed at storage time. This value is recomputed whenever the trigger is modified.',
  ),
  'horizontalScrollPercentageList?': ParameterSchema.describe(
    'List of integer percentage values for scroll triggers. The trigger will fire when each percentage is reached when the view is scrolled horizontally. Only valid for AMP scroll triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'interval?': ParameterSchema.describe(
    'Time between triggering recurring Timer Events (in milliseconds). Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'intervalSeconds?': ParameterSchema.describe(
    'Time between Timer Events to fire (in seconds). Only valid for AMP Timer trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'limit?': ParameterSchema.describe(
    'Limit of the number of GTM events this Timer Trigger will fire. If no limit is set, we will continue to fire GTM events until the user leaves the page. Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'maxTimerLengthSeconds?': ParameterSchema.describe(
    'Max time to fire Timer Events (in seconds). Only valid for AMP Timer trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'name?': type('string').describe(
    'Trigger display name. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'notes?': type('string').describe(
    'User notes on how to apply this trigger in the container. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'parameter?': type(ParameterSchema)
    .array()
    .describe(
      'Additional parameters. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    ),
  'parentFolderId?': type('string').describe('Parent folder id.'),
  'path?': type('string').describe("GTM Trigger's API relative path."),
  'selector?': ParameterSchema.describe(
    'A click trigger CSS selector (i.e. "a", "button" etc.). Only valid for AMP Click trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
  'totalTimeMinMilliseconds?': ParameterSchema.describe(
    'A visibility trigger minimum total visible time (in milliseconds). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'triggerId?': type('string').describe('The Trigger ID uniquely identifies the GTM Trigger.'),
  'type?': type
    .enumerated(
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
    )
    .describe(
      'Defines the data layer event that causes this trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    ),
  'uniqueTriggerId?': ParameterSchema.describe(
    "Globally unique id of the trigger that auto-generates this (a Form Submit, Link Click or Timer listener) if any. Used to make incompatible auto-events work together with trigger filtering based on trigger ids. This value is populated during output generation since the tags implied by triggers don't exist until then. Only valid for Form Submit, Link Click and Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
  ),
  'verticalScrollPercentageList?': ParameterSchema.describe(
    'List of integer percentage values for scroll triggers. The trigger will fire when each percentage is reached when the view is scrolled vertically. Only valid for AMP scroll triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'visibilitySelector?': ParameterSchema.describe(
    'A visibility trigger CSS selector (i.e. "#id"). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'visiblePercentageMax?': ParameterSchema.describe(
    'A visibility trigger maximum percent visibility. Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'visiblePercentageMin?': ParameterSchema.describe(
    'A visibility trigger minimum percent visibility. Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'waitForTags?': ParameterSchema.describe(
    'Whether or not we should delay the form submissions or link opening until all of the tags have fired (by preventing the default action and later simulating the default action). Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
  ),
  'waitForTagsTimeout?': ParameterSchema.describe(
    "How long to wait (in milliseconds) for tags to fire when 'waits_for_tags' above evaluates to true. Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
  ),
  'workspaceId?': type('string').describe('GTM Workspace ID.'),
}).describe('Represents a Google Tag Manager Trigger')

export type Trigger = typeof TriggerSchema.infer

export const VariableFormatValueSchema = type({
  'caseConversionType?': type("'none' | 'lowercase' | 'uppercase'").describe(
    'The option to convert a string-type variable value to either lowercase or uppercase.',
  ),
  'convertFalseToValue?': ParameterSchema.describe(
    'The value to convert if a variable value is false.',
  ),
  'convertNullToValue?': ParameterSchema.describe(
    'The value to convert if a variable value is null.',
  ),
  'convertTrueToValue?': ParameterSchema.describe(
    'The value to convert if a variable value is true.',
  ),
  'convertUndefinedToValue?': ParameterSchema.describe(
    'The value to convert if a variable value is undefined.',
  ),
})

export type VariableFormatValue = typeof VariableFormatValueSchema.infer

export const VariableSchema = type({
  'accountId?': type('string').describe('GTM Account ID.'),
  'containerId?': type('string').describe('GTM Container ID.'),
  'disablingTriggerId?': type('string[]').describe(
    'For mobile containers only: A list of trigger IDs for disabling conditional variables; the variable is enabled if one of the enabling trigger is true while all the disabling trigger are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
  ),
  'enablingTriggerId?': type('string[]').describe(
    'For mobile containers only: A list of trigger IDs for enabling conditional variables; the variable is enabled if one of the enabling triggers is true while all the disabling triggers are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
  ),
  'fingerprint?': type('string').describe(
    'The fingerprint of the GTM Variable as computed at storage time. This value is recomputed whenever the variable is modified.',
  ),
  'formatValue?': VariableFormatValueSchema.describe(
    'Option to convert a variable value to other value.',
  ),
  'name?': type('string').describe(
    'Variable display name. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
  ),
  'notes?': type('string').describe(
    'User notes on how to apply this variable in the container. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
  ),
  'parameter?': type(ParameterSchema)
    .array()
    .describe(
      "The variable's parameters. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update",
    ),
  'parentFolderId?': type('string').describe('Parent folder id.'),
  'path?': type('string').describe("GTM Variable's API relative path."),
  'scheduleEndMs?': type('string').describe(
    'The end timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
  ),
  'scheduleStartMs?': type('string').describe(
    'The start timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
  ),
  'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
  'type?': type('string').describe(
    'GTM Variable Type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
  ),
  'variableId?': type('string').describe('The Variable ID uniquely identifies the GTM Variable.'),
  'workspaceId?': type('string').describe('GTM Workspace ID.'),
}).describe('Represents a Google Tag Manager Variable.')

export type Variable = typeof VariableSchema.infer

export const ZoneBoundarySchema = type({
  'condition?': type(ConditionSchema)
    .array()
    .describe('The conditions that, when conjoined, make up the boundary.'),
  'customEvaluationTriggerId?': type('string[]').describe(
    'Custom evaluation trigger IDs. A zone will evaluate its boundary conditions when any of the listed triggers are true.',
  ),
}).describe("Represents a Zone's boundaries.")

export type ZoneBoundary = typeof ZoneBoundarySchema.infer

export const ZoneChildContainerSchema = type({
  'nickname?': type('string').describe("The zone's nickname for the child container."),
  'publicId?': type('string').describe("The child container's public id."),
}).describe('Represents a child container of a Zone.')

export type ZoneChildContainer = typeof ZoneChildContainerSchema.infer

export const ZoneTypeRestrictionSchema = type({
  'enable?': type('boolean').describe('True if type restrictions have been enabled for this Zone.'),
  'whitelistedTypeId?': type('string[]').describe(
    'List of type public ids that have been whitelisted for use in this Zone.',
  ),
}).describe("Represents a Zone's type restrictions.")

export type ZoneTypeRestriction = typeof ZoneTypeRestrictionSchema.infer

export const ZoneSchema = type({
  'accountId?': type('string').describe('GTM Account ID.'),
  'boundary?': ZoneBoundarySchema.describe("This Zone's boundary."),
  'childContainer?': type(ZoneChildContainerSchema)
    .array()
    .describe('Containers that are children of this Zone.'),
  'containerId?': type('string').describe('GTM Container ID.'),
  'fingerprint?': type('string').describe(
    'The fingerprint of the GTM Zone as computed at storage time. This value is recomputed whenever the zone is modified.',
  ),
  'name?': type('string').describe('Zone display name.'),
  'notes?': type('string').describe('User notes on how to apply this zone in the container.'),
  'path?': type('string').describe("GTM Zone's API relative path."),
  'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
  'typeRestriction?': ZoneTypeRestrictionSchema.describe("This Zone's type restrictions."),
  'workspaceId?': type('string').describe('GTM Workspace ID.'),
  'zoneId?': type('string').describe('The Zone ID uniquely identifies the GTM Zone.'),
}).describe("Represents a Google Tag Manager Zone's contents.")

export type Zone = typeof ZoneSchema.infer

export const ContainerVersionSchema = type({
  'accountId?': type('string').describe('GTM Account ID.'),
  'builtInVariable?': type(BuiltInVariableSchema)
    .array()
    .describe('The built-in variables in the container that this version was taken from.'),
  'client?': type(ClientSchema)
    .array()
    .describe('The clients in the container that this version was taken from.'),
  'container?': ContainerSchema.describe('The container that this version was taken from.'),
  'containerId?': type('string').describe('GTM Container ID.'),
  'containerVersionId?': type('string').describe(
    'The Container Version ID uniquely identifies the GTM Container Version.',
  ),
  'customTemplate?': type(CustomTemplateSchema)
    .array()
    .describe('The custom templates in the container that this version was taken from.'),
  'deleted?': type('boolean').describe(
    'A value of true indicates this container version has been deleted.',
  ),
  'description?': type('string').describe(
    'Container version description. @mutable tagmanager.accounts.containers.versions.update',
  ),
  'fingerprint?': type('string').describe(
    'The fingerprint of the GTM Container Version as computed at storage time. This value is recomputed whenever the container version is modified.',
  ),
  'folder?': type(FolderSchema)
    .array()
    .describe('The folders in the container that this version was taken from.'),
  'gtagConfig?': type(GtagConfigSchema)
    .array()
    .describe('The Google tag configs in the container that this version was taken from.'),
  'name?': type('string').describe(
    'Container version display name. @mutable tagmanager.accounts.containers.versions.update',
  ),
  'path?': type('string').describe("GTM Container Version's API relative path."),
  'tag?': type(TagSchema)
    .array()
    .describe('The tags in the container that this version was taken from.'),
  'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
  'trigger?': type(TriggerSchema)
    .array()
    .describe('The triggers in the container that this version was taken from.'),
  'variable?': type(VariableSchema)
    .array()
    .describe('The variables in the container that this version was taken from.'),
  'zone?': type(ZoneSchema)
    .array()
    .describe('The zones in the container that this version was taken from.'),
}).describe('Represents a Google Tag Manager Container Version.')

export type ContainerVersion = typeof ContainerVersionSchema.infer

export const ContainerVersionHeaderSchema = type({
  'accountId?': type('string').describe('GTM Account ID.'),
  'containerId?': type('string').describe('GTM Container ID.'),
  'containerVersionId?': type('string').describe(
    'The Container Version ID uniquely identifies the GTM Container Version.',
  ),
  'deleted?': type('boolean').describe(
    'A value of true indicates this container version has been deleted.',
  ),
  'name?': type('string').describe('Container version display name.'),
  'numClients?': type('string').describe('Number of clients in the container version.'),
  'numCustomTemplates?': type('string').describe(
    'Number of custom templates in the container version.',
  ),
  'numGtagConfigs?': type('string').describe(
    'Number of Google tag configs in the container version.',
  ),
  'numMacros?': type('string').describe('Number of macros in the container version.'),
  'numRules?': type('string').describe('Number of rules in the container version.'),
  'numTags?': type('string').describe('Number of tags in the container version.'),
  'numTransformations?': type('string').describe(
    'Number of transformations in the container version.',
  ),
  'numTriggers?': type('string').describe('Number of triggers in the container version.'),
  'numVariables?': type('string').describe('Number of variables in the container version.'),
  'numZones?': type('string').describe('Number of zones in the container version.'),
  'path?': type('string').describe("GTM Container Version's API relative path."),
}).describe('Represents a Google Tag Manager Container Version Header.')

export type ContainerVersionHeader = typeof ContainerVersionHeaderSchema.infer

export const CreateBuiltInVariableResponseSchema = type({
  'builtInVariable?': type(BuiltInVariableSchema)
    .array()
    .describe('List of created built-in variables.'),
})

export type CreateBuiltInVariableResponse = typeof CreateBuiltInVariableResponseSchema.infer

export const CreateContainerVersionRequestVersionOptionsSchema = type({
  'name?': type('string').describe('The name of the container version to be created.'),
  'notes?': type('string').describe('The notes of the container version to be created.'),
}).describe('Options for new container versions.')

export type CreateContainerVersionRequestVersionOptions =
  typeof CreateContainerVersionRequestVersionOptionsSchema.infer

export const SyncStatusSchema = type({
  'mergeConflict?': type('boolean').describe(
    'Synchornization operation detected a merge conflict.',
  ),
  'syncError?': type('boolean').describe('An error occurred during the synchronization operation.'),
}).describe('The status of a workspace after synchronization.')

export type SyncStatus = typeof SyncStatusSchema.infer

export const CreateContainerVersionResponseSchema = type({
  'compilerError?': type('boolean').describe('Compiler errors or not.'),
  'containerVersion?': ContainerVersionSchema.describe('The container version created.'),
  'newWorkspacePath?': type('string').describe(
    'Auto generated workspace path created as a result of version creation. This field should only be populated if the created version was not a quick preview.',
  ),
  'syncStatus?': SyncStatusSchema.describe(
    'Whether version creation failed when syncing the workspace to the latest container version.',
  ),
}).describe('Create container versions response.')

export type CreateContainerVersionResponse = typeof CreateContainerVersionResponseSchema.infer

export const DestinationSchema = type({
  'accountId?': type('string').describe('GTM Account ID.'),
  'containerId?': type('string').describe('GTM Container ID.'),
  'destinationId?': type('string').describe('Destination ID.'),
  'destinationLinkId?': type('string').describe(
    'The Destination link ID uniquely identifies the Destination.',
  ),
  'fingerprint?': type('string').describe(
    'The fingerprint of the Google Tag Destination as computed at storage time. This value is recomputed whenever the destination is modified.',
  ),
  'name?': type('string').describe('Destination display name.'),
  'path?': type('string').describe("Destination's API relative path."),
  'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI.'),
}).describe('Represents a Google Tag Destination.')

export type Destination = typeof DestinationSchema.infer

export const EntitySchema = type({
  'changeStatus?': type(
    "'changeStatusUnspecified' | 'none' | 'added' | 'deleted' | 'updated'",
  ).describe('Represents how the entity has been changed in the workspace.'),
  'client?': ClientSchema.describe('The client being represented by the entity.'),
  'folder?': FolderSchema.describe('The folder being represented by the entity.'),
  'tag?': TagSchema.describe('The tag being represented by the entity.'),
  'trigger?': TriggerSchema.describe('The trigger being represented by the entity.'),
  'variable?': VariableSchema.describe('The variable being represented by the entity.'),
}).describe(
  'A workspace entity that may represent a tag, trigger, variable, or folder in addition to its status in the workspace.',
)

export type Entity = typeof EntitySchema.infer

export const EnvironmentSchema = type({
  'accountId?': type('string').describe('GTM Account ID.'),
  'authorizationCode?': type('string').describe('The environment authorization code.'),
  'authorizationTimestamp?': type('string').describe(
    'The last update time-stamp for the authorization code.',
  ),
  'containerId?': type('string').describe('GTM Container ID.'),
  'containerVersionId?': type('string').describe('Represents a link to a container version.'),
  'description?': type('string').describe(
    'The environment description. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
  ),
  'enableDebug?': type('boolean').describe(
    'Whether or not to enable debug by default for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
  ),
  'environmentId?': type('string').describe(
    'GTM Environment ID uniquely identifies the GTM Environment.',
  ),
  'fingerprint?': type('string').describe(
    'The fingerprint of the GTM environment as computed at storage time. This value is recomputed whenever the environment is modified.',
  ),
  'name?': type('string').describe(
    'The environment display name. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
  ),
  'path?': type('string').describe("GTM Environment's API relative path."),
  'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
  'type?': type("'user' | 'live' | 'latest' | 'workspace'").describe(
    'The type of this environment.',
  ),
  'url?': type('string').describe(
    'Default preview page url for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
  ),
  'workspaceId?': type('string').describe('Represents a link to a quick preview of a workspace.'),
}).describe(
  'Represents a Google Tag Manager Environment. Note that a user can create, delete and update environments of type USER, but can only update the enable_debug and url fields of environments of other types.',
)

export type Environment = typeof EnvironmentSchema.infer

export const FolderEntitiesSchema = type({
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
  'tag?': type(TagSchema).array().describe('The list of tags inside the folder.'),
  'trigger?': type(TriggerSchema).array().describe('The list of triggers inside the folder.'),
  'variable?': type(VariableSchema).array().describe('The list of variables inside the folder.'),
}).describe("Represents a Google Tag Manager Folder's contents.")

export type FolderEntities = typeof FolderEntitiesSchema.infer

export const GetContainerSnippetResponseSchema = type({
  'snippet?': type('string').describe('Tagging snippet for a Container.'),
})

export type GetContainerSnippetResponse = typeof GetContainerSnippetResponseSchema.infer

export const MergeConflictSchema = type({
  'entityInBaseVersion?': EntitySchema.describe(
    'The base version entity (since the latest sync operation) that has conflicting changes compared to the workspace. If this field is missing, it means the workspace entity is deleted from the base version.',
  ),
  'entityInWorkspace?': EntitySchema.describe(
    'The workspace entity that has conflicting changes compared to the base version. If an entity is deleted in a workspace, it will still appear with a deleted change status.',
  ),
}).describe('Represents a merge conflict.')

export type MergeConflict = typeof MergeConflictSchema.infer

export const GetWorkspaceStatusResponseSchema = type({
  'mergeConflict?': type(MergeConflictSchema).array().describe('The merge conflict after sync.'),
  'workspaceChange?': type(EntitySchema)
    .array()
    .describe('Entities that have been changed in the workspace.'),
}).describe('The changes that have occurred in the workspace since the base container version.')

export type GetWorkspaceStatusResponse = typeof GetWorkspaceStatusResponseSchema.infer

export const ListAccountsResponseSchema = type({
  'account?': type(AccountSchema)
    .array()
    .describe('List of GTM Accounts that a user has access to.'),
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
}).describe('List Accounts Response.')

export type ListAccountsResponse = typeof ListAccountsResponseSchema.infer

export const ListClientsResponseSchema = type({
  'client?': type(ClientSchema).array().describe('All GTM Clients of a GTM Container.'),
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
})

export type ListClientsResponse = typeof ListClientsResponseSchema.infer

export const ListContainerVersionsResponseSchema = type({
  'containerVersionHeader?': type(ContainerVersionHeaderSchema)
    .array()
    .describe('All container version headers of a GTM Container.'),
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
}).describe('List container versions response.')

export type ListContainerVersionsResponse = typeof ListContainerVersionsResponseSchema.infer

export const ListContainersResponseSchema = type({
  'container?': type(ContainerSchema).array().describe('All Containers of a GTM Account.'),
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
}).describe('List Containers Response.')

export type ListContainersResponse = typeof ListContainersResponseSchema.infer

export const ListDestinationsResponseSchema = type({
  'destination?': type(DestinationSchema)
    .array()
    .describe('All Destinations linked to a GTM Container.'),
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
})

export type ListDestinationsResponse = typeof ListDestinationsResponseSchema.infer

export const ListEnabledBuiltInVariablesResponseSchema = type({
  'builtInVariable?': type(BuiltInVariableSchema)
    .array()
    .describe('All GTM BuiltInVariables of a GTM container.'),
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
}).describe('A list of enabled built-in variables.')

export type ListEnabledBuiltInVariablesResponse =
  typeof ListEnabledBuiltInVariablesResponseSchema.infer

export const ListEnvironmentsResponseSchema = type({
  'environment?': type(EnvironmentSchema).array().describe('All Environments of a GTM Container.'),
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
}).describe('List Environments Response.')

export type ListEnvironmentsResponse = typeof ListEnvironmentsResponseSchema.infer

export const ListFoldersResponseSchema = type({
  'folder?': type(FolderSchema).array().describe('All GTM Folders of a GTM Container.'),
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
}).describe('List Folders Response.')

export type ListFoldersResponse = typeof ListFoldersResponseSchema.infer

export const ListGtagConfigResponseSchema = type({
  'gtagConfig?': type(GtagConfigSchema).array().describe('All Google tag configs in a Container.'),
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
})

export type ListGtagConfigResponse = typeof ListGtagConfigResponseSchema.infer

export const ListTagsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
  'tag?': type(TagSchema).array().describe('All GTM Tags of a GTM Container.'),
}).describe('List Tags Response.')

export type ListTagsResponse = typeof ListTagsResponseSchema.infer

export const ListTemplatesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
  'template?': type(CustomTemplateSchema)
    .array()
    .describe('All GTM Custom Templates of a GTM Container.'),
})

export type ListTemplatesResponse = typeof ListTemplatesResponseSchema.infer

export const ListTriggersResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
  'trigger?': type(TriggerSchema).array().describe('All GTM Triggers of a GTM Container.'),
}).describe('List triggers response.')

export type ListTriggersResponse = typeof ListTriggersResponseSchema.infer

export const UserPermissionSchema = type({
  'accountAccess?': AccountAccessSchema.describe(
    'GTM Account access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
  ),
  'accountId?': type('string').describe('The Account ID uniquely identifies the GTM Account.'),
  'containerAccess?': type(ContainerAccessSchema)
    .array()
    .describe(
      'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
    ),
  'emailAddress?': type('string').describe(
    "User's email address. @mutable tagmanager.accounts.permissions.create",
  ),
  'path?': type('string').describe("GTM UserPermission's API relative path."),
}).describe("Represents a user's permissions to an account and its container.")

export type UserPermission = typeof UserPermissionSchema.infer

export const ListUserPermissionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
  'userPermission?': type(UserPermissionSchema)
    .array()
    .describe('All GTM UserPermissions of a GTM Account.'),
}).describe('List user permissions response.')

export type ListUserPermissionsResponse = typeof ListUserPermissionsResponseSchema.infer

export const ListVariablesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
  'variable?': type(VariableSchema).array().describe('All GTM Variables of a GTM Container.'),
}).describe('List Variables Response.')

export type ListVariablesResponse = typeof ListVariablesResponseSchema.infer

export const WorkspaceSchema = type({
  'accountId?': type('string').describe('GTM Account ID.'),
  'containerId?': type('string').describe('GTM Container ID.'),
  'description?': type('string').describe(
    'Workspace description. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
  ),
  'fingerprint?': type('string').describe(
    'The fingerprint of the GTM Workspace as computed at storage time. This value is recomputed whenever the workspace is modified.',
  ),
  'name?': type('string').describe(
    'Workspace display name. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
  ),
  'path?': type('string').describe("GTM Workspace's API relative path."),
  'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
  'workspaceId?': type('string').describe(
    'The Workspace ID uniquely identifies the GTM Workspace.',
  ),
}).describe('Represents a Google Tag Manager Container Workspace.')

export type Workspace = typeof WorkspaceSchema.infer

export const ListWorkspacesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
  'workspace?': type(WorkspaceSchema).array().describe('All Workspaces of a GTM Container.'),
}).describe('A list of workspaces in a container.')

export type ListWorkspacesResponse = typeof ListWorkspacesResponseSchema.infer

export const ListZonesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Continuation token for fetching the next page of results.',
  ),
  'zone?': type(ZoneSchema).array().describe('All GTM Zones of a GTM Container.'),
})

export type ListZonesResponse = typeof ListZonesResponseSchema.infer

export const PublishContainerVersionResponseSchema = type({
  'compilerError?': type('boolean').describe('Compiler errors or not.'),
  'containerVersion?': ContainerVersionSchema.describe('The container version created.'),
}).describe('Publish container version response.')

export type PublishContainerVersionResponse = typeof PublishContainerVersionResponseSchema.infer

export const QuickPreviewResponseSchema = type({
  'compilerError?': type('boolean').describe('Were there compiler errors or not.'),
  'containerVersion?': ContainerVersionSchema.describe('The quick previewed container version.'),
  'syncStatus?': SyncStatusSchema.describe(
    'Whether quick previewing failed when syncing the workspace to the latest container version.',
  ),
}).describe('Response to quick previewing a workspace.')

export type QuickPreviewResponse = typeof QuickPreviewResponseSchema.infer

export const RevertBuiltInVariableResponseSchema = type({
  'enabled?': type('boolean').describe('Whether the built-in variable is enabled after reversion.'),
}).describe('The result of reverting a built-in variable in a workspace.')

export type RevertBuiltInVariableResponse = typeof RevertBuiltInVariableResponseSchema.infer

export const RevertClientResponseSchema = type({
  'client?': ClientSchema.describe(
    'Client as it appears in the latest container version since the last workspace synchronization operation. If no client is present, that means the client was deleted in the latest container version.',
  ),
}).describe('The result of reverting a client in a workspace.')

export type RevertClientResponse = typeof RevertClientResponseSchema.infer

export const RevertFolderResponseSchema = type({
  'folder?': FolderSchema.describe(
    'Folder as it appears in the latest container version since the last workspace synchronization operation. If no folder is present, that means the folder was deleted in the latest container version.',
  ),
}).describe('The result of reverting folder changes in a workspace.')

export type RevertFolderResponse = typeof RevertFolderResponseSchema.infer

export const RevertTagResponseSchema = type({
  'tag?': TagSchema.describe(
    'Tag as it appears in the latest container version since the last workspace synchronization operation. If no tag is present, that means the tag was deleted in the latest container version.',
  ),
}).describe('The result of reverting a tag in a workspace.')

export type RevertTagResponse = typeof RevertTagResponseSchema.infer

export const RevertTemplateResponseSchema = type({
  'template?': CustomTemplateSchema.describe(
    'Template as it appears in the latest container version since the last workspace synchronization operation. If no template is present, that means the template was deleted in the latest container version.',
  ),
}).describe('The result of reverting a template in a workspace.')

export type RevertTemplateResponse = typeof RevertTemplateResponseSchema.infer

export const RevertTriggerResponseSchema = type({
  'trigger?': TriggerSchema.describe(
    'Trigger as it appears in the latest container version since the last workspace synchronization operation. If no trigger is present, that means the trigger was deleted in the latest container version.',
  ),
}).describe('The result of reverting a trigger in a workspace.')

export type RevertTriggerResponse = typeof RevertTriggerResponseSchema.infer

export const RevertVariableResponseSchema = type({
  'variable?': VariableSchema.describe(
    'Variable as it appears in the latest container version since the last workspace synchronization operation. If no variable is present, that means the variable was deleted in the latest container version.',
  ),
}).describe('The result of reverting a variable in a workspace.')

export type RevertVariableResponse = typeof RevertVariableResponseSchema.infer

export const RevertZoneResponseSchema = type({
  'zone?': ZoneSchema.describe(
    'Zone as it appears in the latest container version since the last workspace synchronization operation. If no zone is present, that means the zone was deleted in the latest container version.',
  ),
}).describe('The result of reverting a zone in a workspace.')

export type RevertZoneResponse = typeof RevertZoneResponseSchema.infer

export const SyncWorkspaceResponseSchema = type({
  'mergeConflict?': type(MergeConflictSchema)
    .array()
    .describe(
      'The merge conflict after sync. If this field is not empty, the sync is still treated as successful. But a version cannot be created until all conflicts are resolved.',
    ),
  'syncStatus?': SyncStatusSchema.describe(
    'Indicates whether synchronization caused a merge conflict or sync error.',
  ),
}).describe('A response after synchronizing the workspace to the latest container version.')

export type SyncWorkspaceResponse = typeof SyncWorkspaceResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'includeGoogleTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAccountsResponseSchema['~standard'] },
})

export const getTagmanagerV2AccountsContainersLookupHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'destinationId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ContainerSchema['~standard'] },
})

export const getTagmanagerV2ParentBuiltInVariablesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListEnabledBuiltInVariablesResponseSchema['~standard'] },
})

export const postTagmanagerV2ParentBuiltInVariablesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': CreateBuiltInVariableResponseSchema['~standard'] },
})

export const getTagmanagerV2ParentClientsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListClientsResponseSchema['~standard'] },
})

export const postTagmanagerV2ParentClientsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ClientSchema['~standard'] },
  response: { '~standard': ClientSchema['~standard'] },
})

export const getTagmanagerV2ParentContainersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListContainersResponseSchema['~standard'] },
})

export const postTagmanagerV2ParentContainersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ContainerSchema['~standard'] },
  response: { '~standard': ContainerSchema['~standard'] },
})

export const getTagmanagerV2ParentDestinationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDestinationsResponseSchema['~standard'] },
})

export const postTagmanagerV2ParentDestinationsLinkHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'allowUserPermissionFeatureUpdate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'destinationId?': 'string',
    })['~standard'],
  },
  response: { '~standard': DestinationSchema['~standard'] },
})

export const getTagmanagerV2ParentEnvironmentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListEnvironmentsResponseSchema['~standard'] },
})

export const postTagmanagerV2ParentEnvironmentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EnvironmentSchema['~standard'] },
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const getTagmanagerV2ParentFoldersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListFoldersResponseSchema['~standard'] },
})

export const postTagmanagerV2ParentFoldersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FolderSchema['~standard'] },
  response: { '~standard': FolderSchema['~standard'] },
})

export const getTagmanagerV2ParentGtagConfigHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListGtagConfigResponseSchema['~standard'] },
})

export const postTagmanagerV2ParentGtagConfigHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GtagConfigSchema['~standard'] },
  response: { '~standard': GtagConfigSchema['~standard'] },
})

export const getTagmanagerV2ParentTagsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsResponseSchema['~standard'] },
})

export const postTagmanagerV2ParentTagsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TagSchema['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const getTagmanagerV2ParentTemplatesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTemplatesResponseSchema['~standard'] },
})

export const postTagmanagerV2ParentTemplatesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CustomTemplateSchema['~standard'] },
  response: { '~standard': CustomTemplateSchema['~standard'] },
})

export const getTagmanagerV2ParentTriggersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTriggersResponseSchema['~standard'] },
})

export const postTagmanagerV2ParentTriggersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TriggerSchema['~standard'] },
  response: { '~standard': TriggerSchema['~standard'] },
})

export const getTagmanagerV2ParentUserPermissionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListUserPermissionsResponseSchema['~standard'] },
})

export const postTagmanagerV2ParentUserPermissionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UserPermissionSchema['~standard'] },
  response: { '~standard': UserPermissionSchema['~standard'] },
})

export const getTagmanagerV2ParentVariablesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListVariablesResponseSchema['~standard'] },
})

export const postTagmanagerV2ParentVariablesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': VariableSchema['~standard'] },
  response: { '~standard': VariableSchema['~standard'] },
})

export const getTagmanagerV2ParentVersionHeadersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListContainerVersionsResponseSchema['~standard'] },
})

export const getTagmanagerV2ParentVersionHeadersLatestHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ContainerVersionHeaderSchema['~standard'] },
})

export const getTagmanagerV2ParentVersionsLiveHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ContainerVersionSchema['~standard'] },
})

export const getTagmanagerV2ParentWorkspacesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListWorkspacesResponseSchema['~standard'] },
})

export const postTagmanagerV2ParentWorkspacesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': WorkspaceSchema['~standard'] },
  response: { '~standard': WorkspaceSchema['~standard'] },
})

export const getTagmanagerV2ParentZonesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListZonesResponseSchema['~standard'] },
})

export const postTagmanagerV2ParentZonesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ZoneSchema['~standard'] },
  response: { '~standard': ZoneSchema['~standard'] },
})

export const getTagmanagerV2PathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'containerVersionId?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserPermissionSchema['~standard'] },
})

export const putTagmanagerV2PathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'fingerprint?': 'string',
    })['~standard'],
  },
  json: { '~standard': UserPermissionSchema['~standard'] },
  response: { '~standard': UserPermissionSchema['~standard'] },
})

export const deleteTagmanagerV2PathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
    })['~standard'],
  },
})

export const postTagmanagerV2PathBuiltInVariablesRevertHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'type?': type.enumerated(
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
      ),
    })['~standard'],
  },
  response: { '~standard': RevertBuiltInVariableResponseSchema['~standard'] },
})

export const getTagmanagerV2PathStatusHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetWorkspaceStatusResponseSchema['~standard'] },
})

export const postTagmanagerV2PathCombineHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'allowUserPermissionFeatureUpdate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'containerId?': 'string',
      'settingSource?': "'settingSourceUnspecified' | 'current' | 'other'",
    })['~standard'],
  },
  response: { '~standard': ContainerSchema['~standard'] },
})

export const postTagmanagerV2PathCreateVersionHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateContainerVersionRequestVersionOptionsSchema['~standard'] },
  response: { '~standard': CreateContainerVersionResponseSchema['~standard'] },
})

export const postTagmanagerV2PathEntitiesHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': FolderEntitiesSchema['~standard'] },
})

export const postTagmanagerV2PathMoveEntitiesToFolderHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'tagId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'triggerId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'variableId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': FolderSchema['~standard'] },
})

export const postTagmanagerV2PathMoveTagIdHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'allowUserPermissionFeatureUpdate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'copySettings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'copyTermsOfService?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'copyUsers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tagId?': 'string',
      'tagName?': 'string',
    })['~standard'],
  },
  response: { '~standard': ContainerSchema['~standard'] },
})

export const postTagmanagerV2PathPublishHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'fingerprint?': 'string',
    })['~standard'],
  },
  response: { '~standard': PublishContainerVersionResponseSchema['~standard'] },
})

export const postTagmanagerV2PathQuickPreviewHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': QuickPreviewResponseSchema['~standard'] },
})

export const postTagmanagerV2PathReauthorizeHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EnvironmentSchema['~standard'] },
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const postTagmanagerV2PathResolveConflictHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'fingerprint?': 'string',
    })['~standard'],
  },
  json: { '~standard': EntitySchema['~standard'] },
})

export const postTagmanagerV2PathRevertHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'fingerprint?': 'string',
    })['~standard'],
  },
  response: { '~standard': RevertZoneResponseSchema['~standard'] },
})

export const postTagmanagerV2PathSetLatestHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ContainerVersionSchema['~standard'] },
})

export const getTagmanagerV2PathSnippetHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetContainerSnippetResponseSchema['~standard'] },
})

export const postTagmanagerV2PathSyncHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SyncWorkspaceResponseSchema['~standard'] },
})

export const postTagmanagerV2PathUndeleteHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ContainerVersionSchema['~standard'] },
})
