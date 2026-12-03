import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountFeaturesSchema = v.partial(
  v.object({
    supportMultipleContainers: v.pipe(
      v.boolean(),
      v.description('Whether this Account supports multiple Containers.'),
    ),
    supportUserPermissions: v.pipe(
      v.boolean(),
      v.description('Whether this Account supports user permissions managed by GTM.'),
    ),
  }),
)

export type AccountFeatures = v.InferOutput<typeof AccountFeaturesSchema>

export const AccountSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description('The Account ID uniquely identifies the GTM Account.'),
      ),
      features: v.pipe(AccountFeaturesSchema, v.description('Read-only Account feature set')),
      fingerprint: v.pipe(
        v.string(),
        v.description(
          'The fingerprint of the GTM Account as computed at storage time. This value is recomputed whenever the account is modified.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Account display name. @mutable tagmanager.accounts.create @mutable tagmanager.accounts.update',
        ),
      ),
      path: v.pipe(v.string(), v.description("GTM Account's API relative path.")),
      shareData: v.pipe(
        v.boolean(),
        v.description(
          'Whether the account shares data anonymously with Google and others. This flag enables benchmarking by sharing your data in an anonymous form. Google will remove all identifiable information about your website, combine the data with hundreds of other anonymous sites and report aggregate trends in the benchmarking service. @mutable tagmanager.accounts.create @mutable tagmanager.accounts.update',
        ),
      ),
      tagManagerUrl: v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
    }),
  ),
  v.description('Represents a Google Tag Manager Account.'),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountAccessSchema = v.pipe(
  v.partial(
    v.object({
      permission: v.pipe(
        v.picklist(['accountPermissionUnspecified', 'noAccess', 'user', 'admin']),
        v.description(
          'Whether the user has no access, user access, or admin access to an account. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
        ),
      ),
    }),
  ),
  v.description('Defines the Google Tag Manager Account access permissions.'),
)

export type AccountAccess = v.InferOutput<typeof AccountAccessSchema>

export const BuiltInVariableSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('GTM Account ID.')),
      containerId: v.pipe(v.string(), v.description('GTM Container ID.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the built-in variable to be used to refer to the built-in variable.',
        ),
      ),
      path: v.pipe(v.string(), v.description("GTM BuiltInVariable's API relative path.")),
      type: v.pipe(
        v.picklist([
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
        v.description(
          'Type of built-in variable. @required.tagmanager.accounts.containers.workspaces.built_in_variable.update @mutable tagmanager.accounts.containers.workspaces.built_in_variable.update',
        ),
      ),
      workspaceId: v.pipe(v.string(), v.description('GTM Workspace ID.')),
    }),
  ),
  v.description(
    'Built-in variables are a special category of variables that are pre-created and non-customizable. They provide common functionality like accessing properties of the gtm data layer, monitoring clicks, or accessing elements of a page URL.',
  ),
)

export type BuiltInVariable = v.InferOutput<typeof BuiltInVariableSchema>

type ParameterType = {
  key?: string | undefined
  list?: ParameterType[] | undefined
  map?: ParameterType[] | undefined
  type?:
    | 'typeUnspecified'
    | 'template'
    | 'integer'
    | 'boolean'
    | 'list'
    | 'map'
    | 'triggerReference'
    | 'tagReference'
    | undefined
  value?: string | undefined
}

export const ParameterSchema: v.GenericSchema<ParameterType> = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description(
          'The named key that uniquely identifies a parameter. Required for top-level parameters, as well as map values. Ignored for list values. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
      list: v.pipe(
        v.array(v.lazy(() => ParameterSchema)),
        v.description(
          "This list parameter's parameters (keys will be ignored). @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
        ),
      ),
      map: v.pipe(
        v.array(v.lazy(() => ParameterSchema)),
        v.description(
          "This map parameter's parameters (must have keys; keys must be unique). @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
        ),
      ),
      type: v.pipe(
        v.picklist([
          'typeUnspecified',
          'template',
          'integer',
          'boolean',
          'list',
          'map',
          'triggerReference',
          'tagReference',
        ]),
        v.description(
          "The parameter type. Valid values are: - boolean: The value represents a boolean, represented as 'true' or 'false' - integer: The value represents a 64-bit signed integer value, in base 10 - list: A list of parameters should be specified - map: A map of parameters should be specified - template: The value represents any text; this can include variable references (even variable references that might return non-string types) - trigger_reference: The value represents a trigger, represented as the trigger id - tag_reference: The value represents a tag, represented as the tag name @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'A parameter\'s value (may contain variable references such as "{{myVariable}}") as appropriate to the specified type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
    }),
  ),
  v.description('Represents a Google Tag Manager Parameter.'),
)

export type Parameter = v.InferOutput<typeof ParameterSchema>

export const ClientSchema = v.partial(
  v.object({
    accountId: v.pipe(v.string(), v.description('GTM Account ID.')),
    clientId: v.pipe(
      v.string(),
      v.description('The Client ID uniquely identifies the GTM client.'),
    ),
    containerId: v.pipe(v.string(), v.description('GTM Container ID.')),
    fingerprint: v.pipe(
      v.string(),
      v.description(
        'The fingerprint of the GTM Client as computed at storage time. This value is recomputed whenever the client is modified.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Client display name. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
      ),
    ),
    notes: v.pipe(
      v.string(),
      v.description(
        'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      ),
    ),
    parameter: v.pipe(
      v.array(ParameterSchema),
      v.description(
        "The client's parameters. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update",
      ),
    ),
    parentFolderId: v.pipe(v.string(), v.description('Parent folder id.')),
    path: v.pipe(v.string(), v.description("GTM client's API relative path.")),
    priority: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Priority determines relative firing order. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
      ),
    ),
    tagManagerUrl: v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
    type: v.pipe(
      v.string(),
      v.description(
        'Client type. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
      ),
    ),
    workspaceId: v.pipe(v.string(), v.description('GTM Workspace ID.')),
  }),
)

export type Client = v.InferOutput<typeof ClientSchema>

export const ConditionSchema = v.pipe(
  v.partial(
    v.object({
      parameter: v.pipe(
        v.array(ParameterSchema),
        v.description(
          "A list of named parameters (key/value), depending on the condition's type. Notes: - For binary operators, include parameters named arg0 and arg1 for specifying the left and right operands, respectively. - At this time, the left operand (arg0) must be a reference to a variable. - For case-insensitive Regex matching, include a boolean parameter named ignore_case that is set to true. If not specified or set to any other value, the matching will be case sensitive. - To negate an operator, include a boolean parameter named negate boolean parameter that is set to true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
        ),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The type of operator for this condition. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
    }),
  ),
  v.description('Represents a predicate.'),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const ContainerFeaturesSchema = v.partial(
  v.object({
    supportBuiltInVariables: v.pipe(
      v.boolean(),
      v.description('Whether this Container supports built-in variables'),
    ),
    supportClients: v.pipe(v.boolean(), v.description('Whether this Container supports clients.')),
    supportEnvironments: v.pipe(
      v.boolean(),
      v.description('Whether this Container supports environments.'),
    ),
    supportFolders: v.pipe(v.boolean(), v.description('Whether this Container supports folders.')),
    supportGtagConfigs: v.pipe(
      v.boolean(),
      v.description('Whether this Container supports Google tag config.'),
    ),
    supportTags: v.pipe(v.boolean(), v.description('Whether this Container supports tags.')),
    supportTemplates: v.pipe(
      v.boolean(),
      v.description('Whether this Container supports templates.'),
    ),
    supportTriggers: v.pipe(
      v.boolean(),
      v.description('Whether this Container supports triggers.'),
    ),
    supportUserPermissions: v.pipe(
      v.boolean(),
      v.description('Whether this Container supports user permissions managed by GTM.'),
    ),
    supportVariables: v.pipe(
      v.boolean(),
      v.description('Whether this Container supports variables.'),
    ),
    supportVersions: v.pipe(
      v.boolean(),
      v.description('Whether this Container supports Container versions.'),
    ),
    supportWorkspaces: v.pipe(
      v.boolean(),
      v.description('Whether this Container supports workspaces.'),
    ),
    supportZones: v.pipe(v.boolean(), v.description('Whether this Container supports zones.')),
  }),
)

export type ContainerFeatures = v.InferOutput<typeof ContainerFeaturesSchema>

export const ContainerSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('GTM Account ID.')),
      containerId: v.pipe(
        v.string(),
        v.description('The Container ID uniquely identifies the GTM Container.'),
      ),
      domainName: v.pipe(
        v.array(v.string()),
        v.description(
          'List of domain names associated with the Container. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
        ),
      ),
      features: v.pipe(ContainerFeaturesSchema, v.description('Read-only Container feature set.')),
      fingerprint: v.pipe(
        v.string(),
        v.description(
          'The fingerprint of the GTM Container as computed at storage time. This value is recomputed whenever the account is modified.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Container display name. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
        ),
      ),
      notes: v.pipe(
        v.string(),
        v.description(
          'Container Notes. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
        ),
      ),
      path: v.pipe(v.string(), v.description("GTM Container's API relative path.")),
      publicId: v.pipe(v.string(), v.description('Container Public ID.')),
      tagIds: v.pipe(
        v.array(v.string()),
        v.description('All Tag IDs that refer to this Container.'),
      ),
      tagManagerUrl: v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
      taggingServerUrls: v.pipe(
        v.array(v.string()),
        v.description(
          'List of server-side container URLs for the Container. If multiple URLs are provided, all URL paths must match. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
        ),
      ),
      usageContext: v.pipe(
        v.array(
          v.picklist([
            'usageContextUnspecified',
            'web',
            'android',
            'ios',
            'androidSdk5',
            'iosSdk5',
            'amp',
            'server',
          ]),
        ),
        v.description(
          'List of Usage Contexts for the Container. Valid values include: web, android, or ios. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a Google Tag Manager Container, which specifies the platform tags will run on, manages workspaces, and retains container versions.',
  ),
)

export type Container = v.InferOutput<typeof ContainerSchema>

export const ContainerAccessSchema = v.pipe(
  v.partial(
    v.object({
      containerId: v.pipe(
        v.string(),
        v.description(
          'GTM Container ID. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
        ),
      ),
      permission: v.pipe(
        v.picklist([
          'containerPermissionUnspecified',
          'noAccess',
          'read',
          'edit',
          'approve',
          'publish',
        ]),
        v.description(
          'List of Container permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
        ),
      ),
    }),
  ),
  v.description('Defines the Google Tag Manager Container access permissions.'),
)

export type ContainerAccess = v.InferOutput<typeof ContainerAccessSchema>

export const GalleryReferenceSchema = v.pipe(
  v.partial(
    v.object({
      host: v.pipe(
        v.string(),
        v.description('The name of the host for the community gallery template.'),
      ),
      isModified: v.pipe(
        v.boolean(),
        v.description('If a user has manually edited the community gallery template.'),
      ),
      owner: v.pipe(
        v.string(),
        v.description('The name of the owner for the community gallery template.'),
      ),
      repository: v.pipe(
        v.string(),
        v.description('The name of the repository for the community gallery template.'),
      ),
      signature: v.pipe(
        v.string(),
        v.description(
          'The signature of the community gallery template as computed at import time. This value is recomputed whenever the template is updated from the gallery.',
        ),
      ),
      version: v.pipe(v.string(), v.description('The version of the community gallery template.')),
    }),
  ),
  v.description(
    'Represents the link between a custom template and an entry on the Community Template Gallery site.',
  ),
)

export type GalleryReference = v.InferOutput<typeof GalleryReferenceSchema>

export const CustomTemplateSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('GTM Account ID.')),
      containerId: v.pipe(v.string(), v.description('GTM Container ID.')),
      fingerprint: v.pipe(
        v.string(),
        v.description(
          'The fingerprint of the GTM Custom Template as computed at storage time. This value is recomputed whenever the template is modified.',
        ),
      ),
      galleryReference: v.pipe(
        GalleryReferenceSchema,
        v.description('A reference to the Community Template Gallery entry.'),
      ),
      name: v.pipe(v.string(), v.description('Custom Template display name.')),
      path: v.pipe(v.string(), v.description("GTM Custom Template's API relative path.")),
      tagManagerUrl: v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
      templateData: v.pipe(v.string(), v.description('The custom template in text format.')),
      templateId: v.pipe(
        v.string(),
        v.description('The Custom Template ID uniquely identifies the GTM custom template.'),
      ),
      workspaceId: v.pipe(v.string(), v.description('GTM Workspace ID.')),
    }),
  ),
  v.description("Represents a Google Tag Manager Custom Template's contents."),
)

export type CustomTemplate = v.InferOutput<typeof CustomTemplateSchema>

export const FolderSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('GTM Account ID.')),
      containerId: v.pipe(v.string(), v.description('GTM Container ID.')),
      fingerprint: v.pipe(
        v.string(),
        v.description(
          'The fingerprint of the GTM Folder as computed at storage time. This value is recomputed whenever the folder is modified.',
        ),
      ),
      folderId: v.pipe(
        v.string(),
        v.description('The Folder ID uniquely identifies the GTM Folder.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Folder display name. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
        ),
      ),
      notes: v.pipe(
        v.string(),
        v.description(
          'User notes on how to apply this folder in the container. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
        ),
      ),
      path: v.pipe(v.string(), v.description("GTM Folder's API relative path.")),
      tagManagerUrl: v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
      workspaceId: v.pipe(v.string(), v.description('GTM Workspace ID.')),
    }),
  ),
  v.description('Represents a Google Tag Manager Folder.'),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const GtagConfigSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('Google tag account ID.')),
      containerId: v.pipe(v.string(), v.description('Google tag container ID.')),
      fingerprint: v.pipe(
        v.string(),
        v.description(
          'The fingerprint of the Google tag config as computed at storage time. This value is recomputed whenever the config is modified.',
        ),
      ),
      gtagConfigId: v.pipe(
        v.string(),
        v.description('The ID uniquely identifies the Google tag config.'),
      ),
      parameter: v.pipe(
        v.array(ParameterSchema),
        v.description(
          "The Google tag config's parameters. @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update",
        ),
      ),
      path: v.pipe(v.string(), v.description("Google tag config's API relative path.")),
      tagManagerUrl: v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
      type: v.pipe(
        v.string(),
        v.description(
          'Google tag config type. @required tagmanager.accounts.containers.workspaces.gtag_config.create @required tagmanager.accounts.containers.workspaces.gtag_config.update @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update',
        ),
      ),
      workspaceId: v.pipe(
        v.string(),
        v.description('Google tag workspace ID. Only used by GTM containers. Set to 0 otherwise.'),
      ),
    }),
  ),
  v.description('Represents a Google tag configuration.'),
)

export type GtagConfig = v.InferOutput<typeof GtagConfigSchema>

export const TagConsentSettingSchema = v.partial(
  v.object({
    consentStatus: v.pipe(
      v.picklist(['notSet', 'notNeeded', 'needed']),
      v.description(
        "The tag's consent status. If set to NEEDED, the runtime will check that the consent types specified by the consent_type field have been granted.",
      ),
    ),
    consentType: v.pipe(
      ParameterSchema,
      v.description(
        'The type of consents to check for during tag firing if in the consent NEEDED state. This parameter must be of type LIST where each list item is of type STRING.',
      ),
    ),
  }),
)

export type TagConsentSetting = v.InferOutput<typeof TagConsentSettingSchema>

export const SetupTagSchema = v.pipe(
  v.partial(
    v.object({
      stopOnSetupFailure: v.pipe(
        v.boolean(),
        v.description(
          'If true, fire the main tag if and only if the setup tag fires successfully. If false, fire the main tag regardless of setup tag firing status.',
        ),
      ),
      tagName: v.pipe(v.string(), v.description('The name of the setup tag.')),
    }),
  ),
  v.description(
    'Represents a reference to atag that fires before another tag in order to set up dependencies.',
  ),
)

export type SetupTag = v.InferOutput<typeof SetupTagSchema>

export const TeardownTagSchema = v.pipe(
  v.partial(
    v.object({
      stopTeardownOnFailure: v.pipe(
        v.boolean(),
        v.description(
          'If true, fire the teardown tag if and only if the main tag fires successfully. If false, fire the teardown tag regardless of main tag firing status.',
        ),
      ),
      tagName: v.pipe(v.string(), v.description('The name of the teardown tag.')),
    }),
  ),
  v.description(
    'Represents a tag that fires after another tag in order to tear down dependencies.',
  ),
)

export type TeardownTag = v.InferOutput<typeof TeardownTagSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('GTM Account ID.')),
      blockingRuleId: v.pipe(
        v.array(v.string()),
        v.description(
          'Blocking rule IDs. If any of the listed rules evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
      blockingTriggerId: v.pipe(
        v.array(v.string()),
        v.description(
          'Blocking trigger IDs. If any of the listed triggers evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
      consentSettings: v.pipe(
        TagConsentSettingSchema,
        v.description(
          'Consent settings of a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
      containerId: v.pipe(v.string(), v.description('GTM Container ID.')),
      fingerprint: v.pipe(
        v.string(),
        v.description(
          'The fingerprint of the GTM Tag as computed at storage time. This value is recomputed whenever the tag is modified.',
        ),
      ),
      firingRuleId: v.pipe(
        v.array(v.string()),
        v.description(
          'Firing rule IDs. A tag will fire when any of the listed rules are true and all of its blockingRuleIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
      firingTriggerId: v.pipe(
        v.array(v.string()),
        v.description(
          'Firing trigger IDs. A tag will fire when any of the listed triggers are true and all of its blockingTriggerIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
      liveOnly: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, this tag will only fire in the live environment (e.g. not in preview or debug mode). @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
      monitoringMetadata: v.pipe(
        ParameterSchema,
        v.description(
          'A map of key-value pairs of tag metadata to be included in the event data for tag monitoring. Notes: - This parameter must be type MAP. - Each parameter in the map are type TEMPLATE, however cannot contain variable references. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
      monitoringMetadataTagNameKey: v.pipe(
        v.string(),
        v.description(
          'If non-empty, then the tag display name will be included in the monitoring metadata map using the key specified. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Tag display name. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
      notes: v.pipe(
        v.string(),
        v.description(
          'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
      parameter: v.pipe(
        v.array(ParameterSchema),
        v.description(
          "The tag's parameters. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
        ),
      ),
      parentFolderId: v.pipe(v.string(), v.description('Parent folder id.')),
      path: v.pipe(v.string(), v.description("GTM Tag's API relative path.")),
      paused: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the tag is paused, which prevents the tag from firing. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
      priority: v.pipe(
        ParameterSchema,
        v.description(
          "User defined numeric priority of the tag. Tags are fired asynchronously in order of priority. Tags with higher numeric value fire first. A tag's priority can be a positive or negative value. The default value is 0. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
        ),
      ),
      scheduleEndMs: v.pipe(
        v.string(),
        v.description(
          'The end timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
      scheduleStartMs: v.pipe(
        v.string(),
        v.description(
          'The start timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
      setupTag: v.pipe(
        v.array(SetupTagSchema),
        v.description('The list of setup tags. Currently we only allow one.'),
      ),
      tagFiringOption: v.pipe(
        v.picklist(['tagFiringOptionUnspecified', 'unlimited', 'oncePerEvent', 'oncePerLoad']),
        v.description('Option to fire this tag.'),
      ),
      tagId: v.pipe(v.string(), v.description('The Tag ID uniquely identifies the GTM Tag.')),
      tagManagerUrl: v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
      teardownTag: v.pipe(
        v.array(TeardownTagSchema),
        v.description('The list of teardown tags. Currently we only allow one.'),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'GTM Tag Type. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
      ),
      workspaceId: v.pipe(v.string(), v.description('GTM Workspace ID.')),
    }),
  ),
  v.description('Represents a Google Tag Manager Tag.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TriggerSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('GTM Account ID.')),
      autoEventFilter: v.pipe(
        v.array(ConditionSchema),
        v.description(
          'Used in the case of auto event tracking. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      checkValidation: v.pipe(
        ParameterSchema,
        v.description(
          'Whether or not we should only fire tags if the form submit or link click event is not cancelled by some other event handler (e.g. because of validation). Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      containerId: v.pipe(v.string(), v.description('GTM Container ID.')),
      continuousTimeMinMilliseconds: v.pipe(
        ParameterSchema,
        v.description(
          'A visibility trigger minimum continuous visible time (in milliseconds). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      customEventFilter: v.pipe(
        v.array(ConditionSchema),
        v.description(
          'Used in the case of custom event, which is fired iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      eventName: v.pipe(
        ParameterSchema,
        v.description(
          'Name of the GTM event that is fired. Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      filter: v.pipe(
        v.array(ConditionSchema),
        v.description(
          'The trigger will only fire iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      fingerprint: v.pipe(
        v.string(),
        v.description(
          'The fingerprint of the GTM Trigger as computed at storage time. This value is recomputed whenever the trigger is modified.',
        ),
      ),
      horizontalScrollPercentageList: v.pipe(
        ParameterSchema,
        v.description(
          'List of integer percentage values for scroll triggers. The trigger will fire when each percentage is reached when the view is scrolled horizontally. Only valid for AMP scroll triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      interval: v.pipe(
        ParameterSchema,
        v.description(
          'Time between triggering recurring Timer Events (in milliseconds). Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      intervalSeconds: v.pipe(
        ParameterSchema,
        v.description(
          'Time between Timer Events to fire (in seconds). Only valid for AMP Timer trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      limit: v.pipe(
        ParameterSchema,
        v.description(
          'Limit of the number of GTM events this Timer Trigger will fire. If no limit is set, we will continue to fire GTM events until the user leaves the page. Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      maxTimerLengthSeconds: v.pipe(
        ParameterSchema,
        v.description(
          'Max time to fire Timer Events (in seconds). Only valid for AMP Timer trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Trigger display name. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      notes: v.pipe(
        v.string(),
        v.description(
          'User notes on how to apply this trigger in the container. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      parameter: v.pipe(
        v.array(ParameterSchema),
        v.description(
          'Additional parameters. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      parentFolderId: v.pipe(v.string(), v.description('Parent folder id.')),
      path: v.pipe(v.string(), v.description("GTM Trigger's API relative path.")),
      selector: v.pipe(
        ParameterSchema,
        v.description(
          'A click trigger CSS selector (i.e. "a", "button" etc.). Only valid for AMP Click trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      tagManagerUrl: v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
      totalTimeMinMilliseconds: v.pipe(
        ParameterSchema,
        v.description(
          'A visibility trigger minimum total visible time (in milliseconds). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      triggerId: v.pipe(
        v.string(),
        v.description('The Trigger ID uniquely identifies the GTM Trigger.'),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Defines the data layer event that causes this trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      uniqueTriggerId: v.pipe(
        ParameterSchema,
        v.description(
          "Globally unique id of the trigger that auto-generates this (a Form Submit, Link Click or Timer listener) if any. Used to make incompatible auto-events work together with trigger filtering based on trigger ids. This value is populated during output generation since the tags implied by triggers don't exist until then. Only valid for Form Submit, Link Click and Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
        ),
      ),
      verticalScrollPercentageList: v.pipe(
        ParameterSchema,
        v.description(
          'List of integer percentage values for scroll triggers. The trigger will fire when each percentage is reached when the view is scrolled vertically. Only valid for AMP scroll triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      visibilitySelector: v.pipe(
        ParameterSchema,
        v.description(
          'A visibility trigger CSS selector (i.e. "#id"). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      visiblePercentageMax: v.pipe(
        ParameterSchema,
        v.description(
          'A visibility trigger maximum percent visibility. Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      visiblePercentageMin: v.pipe(
        ParameterSchema,
        v.description(
          'A visibility trigger minimum percent visibility. Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      waitForTags: v.pipe(
        ParameterSchema,
        v.description(
          'Whether or not we should delay the form submissions or link opening until all of the tags have fired (by preventing the default action and later simulating the default action). Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
      ),
      waitForTagsTimeout: v.pipe(
        ParameterSchema,
        v.description(
          "How long to wait (in milliseconds) for tags to fire when 'waits_for_tags' above evaluates to true. Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
        ),
      ),
      workspaceId: v.pipe(v.string(), v.description('GTM Workspace ID.')),
    }),
  ),
  v.description('Represents a Google Tag Manager Trigger'),
)

export type Trigger = v.InferOutput<typeof TriggerSchema>

export const VariableFormatValueSchema = v.partial(
  v.object({
    caseConversionType: v.pipe(
      v.picklist(['none', 'lowercase', 'uppercase']),
      v.description(
        'The option to convert a string-type variable value to either lowercase or uppercase.',
      ),
    ),
    convertFalseToValue: v.pipe(
      ParameterSchema,
      v.description('The value to convert if a variable value is false.'),
    ),
    convertNullToValue: v.pipe(
      ParameterSchema,
      v.description('The value to convert if a variable value is null.'),
    ),
    convertTrueToValue: v.pipe(
      ParameterSchema,
      v.description('The value to convert if a variable value is true.'),
    ),
    convertUndefinedToValue: v.pipe(
      ParameterSchema,
      v.description('The value to convert if a variable value is undefined.'),
    ),
  }),
)

export type VariableFormatValue = v.InferOutput<typeof VariableFormatValueSchema>

export const VariableSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('GTM Account ID.')),
      containerId: v.pipe(v.string(), v.description('GTM Container ID.')),
      disablingTriggerId: v.pipe(
        v.array(v.string()),
        v.description(
          'For mobile containers only: A list of trigger IDs for disabling conditional variables; the variable is enabled if one of the enabling trigger is true while all the disabling trigger are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
        ),
      ),
      enablingTriggerId: v.pipe(
        v.array(v.string()),
        v.description(
          'For mobile containers only: A list of trigger IDs for enabling conditional variables; the variable is enabled if one of the enabling triggers is true while all the disabling triggers are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
        ),
      ),
      fingerprint: v.pipe(
        v.string(),
        v.description(
          'The fingerprint of the GTM Variable as computed at storage time. This value is recomputed whenever the variable is modified.',
        ),
      ),
      formatValue: v.pipe(
        VariableFormatValueSchema,
        v.description('Option to convert a variable value to other value.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Variable display name. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
        ),
      ),
      notes: v.pipe(
        v.string(),
        v.description(
          'User notes on how to apply this variable in the container. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
        ),
      ),
      parameter: v.pipe(
        v.array(ParameterSchema),
        v.description(
          "The variable's parameters. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update",
        ),
      ),
      parentFolderId: v.pipe(v.string(), v.description('Parent folder id.')),
      path: v.pipe(v.string(), v.description("GTM Variable's API relative path.")),
      scheduleEndMs: v.pipe(
        v.string(),
        v.description(
          'The end timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
        ),
      ),
      scheduleStartMs: v.pipe(
        v.string(),
        v.description(
          'The start timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
        ),
      ),
      tagManagerUrl: v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
      type: v.pipe(
        v.string(),
        v.description(
          'GTM Variable Type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
        ),
      ),
      variableId: v.pipe(
        v.string(),
        v.description('The Variable ID uniquely identifies the GTM Variable.'),
      ),
      workspaceId: v.pipe(v.string(), v.description('GTM Workspace ID.')),
    }),
  ),
  v.description('Represents a Google Tag Manager Variable.'),
)

export type Variable = v.InferOutput<typeof VariableSchema>

export const ZoneBoundarySchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        v.array(ConditionSchema),
        v.description('The conditions that, when conjoined, make up the boundary.'),
      ),
      customEvaluationTriggerId: v.pipe(
        v.array(v.string()),
        v.description(
          'Custom evaluation trigger IDs. A zone will evaluate its boundary conditions when any of the listed triggers are true.',
        ),
      ),
    }),
  ),
  v.description("Represents a Zone's boundaries."),
)

export type ZoneBoundary = v.InferOutput<typeof ZoneBoundarySchema>

export const ZoneChildContainerSchema = v.pipe(
  v.partial(
    v.object({
      nickname: v.pipe(v.string(), v.description("The zone's nickname for the child container.")),
      publicId: v.pipe(v.string(), v.description("The child container's public id.")),
    }),
  ),
  v.description('Represents a child container of a Zone.'),
)

export type ZoneChildContainer = v.InferOutput<typeof ZoneChildContainerSchema>

export const ZoneTypeRestrictionSchema = v.pipe(
  v.partial(
    v.object({
      enable: v.pipe(
        v.boolean(),
        v.description('True if type restrictions have been enabled for this Zone.'),
      ),
      whitelistedTypeId: v.pipe(
        v.array(v.string()),
        v.description('List of type public ids that have been whitelisted for use in this Zone.'),
      ),
    }),
  ),
  v.description("Represents a Zone's type restrictions."),
)

export type ZoneTypeRestriction = v.InferOutput<typeof ZoneTypeRestrictionSchema>

export const ZoneSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('GTM Account ID.')),
      boundary: v.pipe(ZoneBoundarySchema, v.description("This Zone's boundary.")),
      childContainer: v.pipe(
        v.array(ZoneChildContainerSchema),
        v.description('Containers that are children of this Zone.'),
      ),
      containerId: v.pipe(v.string(), v.description('GTM Container ID.')),
      fingerprint: v.pipe(
        v.string(),
        v.description(
          'The fingerprint of the GTM Zone as computed at storage time. This value is recomputed whenever the zone is modified.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Zone display name.')),
      notes: v.pipe(
        v.string(),
        v.description('User notes on how to apply this zone in the container.'),
      ),
      path: v.pipe(v.string(), v.description("GTM Zone's API relative path.")),
      tagManagerUrl: v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
      typeRestriction: v.pipe(
        ZoneTypeRestrictionSchema,
        v.description("This Zone's type restrictions."),
      ),
      workspaceId: v.pipe(v.string(), v.description('GTM Workspace ID.')),
      zoneId: v.pipe(v.string(), v.description('The Zone ID uniquely identifies the GTM Zone.')),
    }),
  ),
  v.description("Represents a Google Tag Manager Zone's contents."),
)

export type Zone = v.InferOutput<typeof ZoneSchema>

export const ContainerVersionSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('GTM Account ID.')),
      builtInVariable: v.pipe(
        v.array(BuiltInVariableSchema),
        v.description('The built-in variables in the container that this version was taken from.'),
      ),
      client: v.pipe(
        v.array(ClientSchema),
        v.description('The clients in the container that this version was taken from.'),
      ),
      container: v.pipe(
        ContainerSchema,
        v.description('The container that this version was taken from.'),
      ),
      containerId: v.pipe(v.string(), v.description('GTM Container ID.')),
      containerVersionId: v.pipe(
        v.string(),
        v.description('The Container Version ID uniquely identifies the GTM Container Version.'),
      ),
      customTemplate: v.pipe(
        v.array(CustomTemplateSchema),
        v.description('The custom templates in the container that this version was taken from.'),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('A value of true indicates this container version has been deleted.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Container version description. @mutable tagmanager.accounts.containers.versions.update',
        ),
      ),
      fingerprint: v.pipe(
        v.string(),
        v.description(
          'The fingerprint of the GTM Container Version as computed at storage time. This value is recomputed whenever the container version is modified.',
        ),
      ),
      folder: v.pipe(
        v.array(FolderSchema),
        v.description('The folders in the container that this version was taken from.'),
      ),
      gtagConfig: v.pipe(
        v.array(GtagConfigSchema),
        v.description('The Google tag configs in the container that this version was taken from.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Container version display name. @mutable tagmanager.accounts.containers.versions.update',
        ),
      ),
      path: v.pipe(v.string(), v.description("GTM Container Version's API relative path.")),
      tag: v.pipe(
        v.array(TagSchema),
        v.description('The tags in the container that this version was taken from.'),
      ),
      tagManagerUrl: v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
      trigger: v.pipe(
        v.array(TriggerSchema),
        v.description('The triggers in the container that this version was taken from.'),
      ),
      variable: v.pipe(
        v.array(VariableSchema),
        v.description('The variables in the container that this version was taken from.'),
      ),
      zone: v.pipe(
        v.array(ZoneSchema),
        v.description('The zones in the container that this version was taken from.'),
      ),
    }),
  ),
  v.description('Represents a Google Tag Manager Container Version.'),
)

export type ContainerVersion = v.InferOutput<typeof ContainerVersionSchema>

export const ContainerVersionHeaderSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('GTM Account ID.')),
      containerId: v.pipe(v.string(), v.description('GTM Container ID.')),
      containerVersionId: v.pipe(
        v.string(),
        v.description('The Container Version ID uniquely identifies the GTM Container Version.'),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('A value of true indicates this container version has been deleted.'),
      ),
      name: v.pipe(v.string(), v.description('Container version display name.')),
      numClients: v.pipe(v.string(), v.description('Number of clients in the container version.')),
      numCustomTemplates: v.pipe(
        v.string(),
        v.description('Number of custom templates in the container version.'),
      ),
      numGtagConfigs: v.pipe(
        v.string(),
        v.description('Number of Google tag configs in the container version.'),
      ),
      numMacros: v.pipe(v.string(), v.description('Number of macros in the container version.')),
      numRules: v.pipe(v.string(), v.description('Number of rules in the container version.')),
      numTags: v.pipe(v.string(), v.description('Number of tags in the container version.')),
      numTransformations: v.pipe(
        v.string(),
        v.description('Number of transformations in the container version.'),
      ),
      numTriggers: v.pipe(
        v.string(),
        v.description('Number of triggers in the container version.'),
      ),
      numVariables: v.pipe(
        v.string(),
        v.description('Number of variables in the container version.'),
      ),
      numZones: v.pipe(v.string(), v.description('Number of zones in the container version.')),
      path: v.pipe(v.string(), v.description("GTM Container Version's API relative path.")),
    }),
  ),
  v.description('Represents a Google Tag Manager Container Version Header.'),
)

export type ContainerVersionHeader = v.InferOutput<typeof ContainerVersionHeaderSchema>

export const CreateBuiltInVariableResponseSchema = v.partial(
  v.object({
    builtInVariable: v.pipe(
      v.array(BuiltInVariableSchema),
      v.description('List of created built-in variables.'),
    ),
  }),
)

export type CreateBuiltInVariableResponse = v.InferOutput<
  typeof CreateBuiltInVariableResponseSchema
>

export const CreateContainerVersionRequestVersionOptionsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the container version to be created.')),
      notes: v.pipe(v.string(), v.description('The notes of the container version to be created.')),
    }),
  ),
  v.description('Options for new container versions.'),
)

export type CreateContainerVersionRequestVersionOptions = v.InferOutput<
  typeof CreateContainerVersionRequestVersionOptionsSchema
>

export const SyncStatusSchema = v.pipe(
  v.partial(
    v.object({
      mergeConflict: v.pipe(
        v.boolean(),
        v.description('Synchornization operation detected a merge conflict.'),
      ),
      syncError: v.pipe(
        v.boolean(),
        v.description('An error occurred during the synchronization operation.'),
      ),
    }),
  ),
  v.description('The status of a workspace after synchronization.'),
)

export type SyncStatus = v.InferOutput<typeof SyncStatusSchema>

export const CreateContainerVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      compilerError: v.pipe(v.boolean(), v.description('Compiler errors or not.')),
      containerVersion: v.pipe(
        ContainerVersionSchema,
        v.description('The container version created.'),
      ),
      newWorkspacePath: v.pipe(
        v.string(),
        v.description(
          'Auto generated workspace path created as a result of version creation. This field should only be populated if the created version was not a quick preview.',
        ),
      ),
      syncStatus: v.pipe(
        SyncStatusSchema,
        v.description(
          'Whether version creation failed when syncing the workspace to the latest container version.',
        ),
      ),
    }),
  ),
  v.description('Create container versions response.'),
)

export type CreateContainerVersionResponse = v.InferOutput<
  typeof CreateContainerVersionResponseSchema
>

export const DestinationSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('GTM Account ID.')),
      containerId: v.pipe(v.string(), v.description('GTM Container ID.')),
      destinationId: v.pipe(v.string(), v.description('Destination ID.')),
      destinationLinkId: v.pipe(
        v.string(),
        v.description('The Destination link ID uniquely identifies the Destination.'),
      ),
      fingerprint: v.pipe(
        v.string(),
        v.description(
          'The fingerprint of the Google Tag Destination as computed at storage time. This value is recomputed whenever the destination is modified.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Destination display name.')),
      path: v.pipe(v.string(), v.description("Destination's API relative path.")),
      tagManagerUrl: v.pipe(
        v.string(),
        v.description('Auto generated link to the tag manager UI.'),
      ),
    }),
  ),
  v.description('Represents a Google Tag Destination.'),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const EntitySchema = v.pipe(
  v.partial(
    v.object({
      changeStatus: v.pipe(
        v.picklist(['changeStatusUnspecified', 'none', 'added', 'deleted', 'updated']),
        v.description('Represents how the entity has been changed in the workspace.'),
      ),
      client: v.pipe(ClientSchema, v.description('The client being represented by the entity.')),
      folder: v.pipe(FolderSchema, v.description('The folder being represented by the entity.')),
      tag: v.pipe(TagSchema, v.description('The tag being represented by the entity.')),
      trigger: v.pipe(TriggerSchema, v.description('The trigger being represented by the entity.')),
      variable: v.pipe(
        VariableSchema,
        v.description('The variable being represented by the entity.'),
      ),
    }),
  ),
  v.description(
    'A workspace entity that may represent a tag, trigger, variable, or folder in addition to its status in the workspace.',
  ),
)

export type Entity = v.InferOutput<typeof EntitySchema>

export const EnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('GTM Account ID.')),
      authorizationCode: v.pipe(v.string(), v.description('The environment authorization code.')),
      authorizationTimestamp: v.pipe(
        v.string(),
        v.description('The last update time-stamp for the authorization code.'),
      ),
      containerId: v.pipe(v.string(), v.description('GTM Container ID.')),
      containerVersionId: v.pipe(
        v.string(),
        v.description('Represents a link to a container version.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The environment description. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
        ),
      ),
      enableDebug: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not to enable debug by default for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
        ),
      ),
      environmentId: v.pipe(
        v.string(),
        v.description('GTM Environment ID uniquely identifies the GTM Environment.'),
      ),
      fingerprint: v.pipe(
        v.string(),
        v.description(
          'The fingerprint of the GTM environment as computed at storage time. This value is recomputed whenever the environment is modified.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The environment display name. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
        ),
      ),
      path: v.pipe(v.string(), v.description("GTM Environment's API relative path.")),
      tagManagerUrl: v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
      type: v.pipe(
        v.picklist(['user', 'live', 'latest', 'workspace']),
        v.description('The type of this environment.'),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'Default preview page url for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
        ),
      ),
      workspaceId: v.pipe(
        v.string(),
        v.description('Represents a link to a quick preview of a workspace.'),
      ),
    }),
  ),
  v.description(
    'Represents a Google Tag Manager Environment. Note that a user can create, delete and update environments of type USER, but can only update the enable_debug and url fields of environments of other types.',
  ),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const FolderEntitiesSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('Continuation token for fetching the next page of results.'),
      ),
      tag: v.pipe(v.array(TagSchema), v.description('The list of tags inside the folder.')),
      trigger: v.pipe(
        v.array(TriggerSchema),
        v.description('The list of triggers inside the folder.'),
      ),
      variable: v.pipe(
        v.array(VariableSchema),
        v.description('The list of variables inside the folder.'),
      ),
    }),
  ),
  v.description("Represents a Google Tag Manager Folder's contents."),
)

export type FolderEntities = v.InferOutput<typeof FolderEntitiesSchema>

export const GetContainerSnippetResponseSchema = v.partial(
  v.object({ snippet: v.pipe(v.string(), v.description('Tagging snippet for a Container.')) }),
)

export type GetContainerSnippetResponse = v.InferOutput<typeof GetContainerSnippetResponseSchema>

export const MergeConflictSchema = v.pipe(
  v.partial(
    v.object({
      entityInBaseVersion: v.pipe(
        EntitySchema,
        v.description(
          'The base version entity (since the latest sync operation) that has conflicting changes compared to the workspace. If this field is missing, it means the workspace entity is deleted from the base version.',
        ),
      ),
      entityInWorkspace: v.pipe(
        EntitySchema,
        v.description(
          'The workspace entity that has conflicting changes compared to the base version. If an entity is deleted in a workspace, it will still appear with a deleted change status.',
        ),
      ),
    }),
  ),
  v.description('Represents a merge conflict.'),
)

export type MergeConflict = v.InferOutput<typeof MergeConflictSchema>

export const GetWorkspaceStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      mergeConflict: v.pipe(
        v.array(MergeConflictSchema),
        v.description('The merge conflict after sync.'),
      ),
      workspaceChange: v.pipe(
        v.array(EntitySchema),
        v.description('Entities that have been changed in the workspace.'),
      ),
    }),
  ),
  v.description(
    'The changes that have occurred in the workspace since the base container version.',
  ),
)

export type GetWorkspaceStatusResponse = v.InferOutput<typeof GetWorkspaceStatusResponseSchema>

export const ListAccountsResponseSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(
        v.array(AccountSchema),
        v.description('List of GTM Accounts that a user has access to.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Continuation token for fetching the next page of results.'),
      ),
    }),
  ),
  v.description('List Accounts Response.'),
)

export type ListAccountsResponse = v.InferOutput<typeof ListAccountsResponseSchema>

export const ListClientsResponseSchema = v.partial(
  v.object({
    client: v.pipe(v.array(ClientSchema), v.description('All GTM Clients of a GTM Container.')),
    nextPageToken: v.pipe(
      v.string(),
      v.description('Continuation token for fetching the next page of results.'),
    ),
  }),
)

export type ListClientsResponse = v.InferOutput<typeof ListClientsResponseSchema>

export const ListContainerVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      containerVersionHeader: v.pipe(
        v.array(ContainerVersionHeaderSchema),
        v.description('All container version headers of a GTM Container.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Continuation token for fetching the next page of results.'),
      ),
    }),
  ),
  v.description('List container versions response.'),
)

export type ListContainerVersionsResponse = v.InferOutput<
  typeof ListContainerVersionsResponseSchema
>

export const ListContainersResponseSchema = v.pipe(
  v.partial(
    v.object({
      container: v.pipe(
        v.array(ContainerSchema),
        v.description('All Containers of a GTM Account.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Continuation token for fetching the next page of results.'),
      ),
    }),
  ),
  v.description('List Containers Response.'),
)

export type ListContainersResponse = v.InferOutput<typeof ListContainersResponseSchema>

export const ListDestinationsResponseSchema = v.partial(
  v.object({
    destination: v.pipe(
      v.array(DestinationSchema),
      v.description('All Destinations linked to a GTM Container.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('Continuation token for fetching the next page of results.'),
    ),
  }),
)

export type ListDestinationsResponse = v.InferOutput<typeof ListDestinationsResponseSchema>

export const ListEnabledBuiltInVariablesResponseSchema = v.pipe(
  v.partial(
    v.object({
      builtInVariable: v.pipe(
        v.array(BuiltInVariableSchema),
        v.description('All GTM BuiltInVariables of a GTM container.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Continuation token for fetching the next page of results.'),
      ),
    }),
  ),
  v.description('A list of enabled built-in variables.'),
)

export type ListEnabledBuiltInVariablesResponse = v.InferOutput<
  typeof ListEnabledBuiltInVariablesResponseSchema
>

export const ListEnvironmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      environment: v.pipe(
        v.array(EnvironmentSchema),
        v.description('All Environments of a GTM Container.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Continuation token for fetching the next page of results.'),
      ),
    }),
  ),
  v.description('List Environments Response.'),
)

export type ListEnvironmentsResponse = v.InferOutput<typeof ListEnvironmentsResponseSchema>

export const ListFoldersResponseSchema = v.pipe(
  v.partial(
    v.object({
      folder: v.pipe(v.array(FolderSchema), v.description('All GTM Folders of a GTM Container.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Continuation token for fetching the next page of results.'),
      ),
    }),
  ),
  v.description('List Folders Response.'),
)

export type ListFoldersResponse = v.InferOutput<typeof ListFoldersResponseSchema>

export const ListGtagConfigResponseSchema = v.partial(
  v.object({
    gtagConfig: v.pipe(
      v.array(GtagConfigSchema),
      v.description('All Google tag configs in a Container.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('Continuation token for fetching the next page of results.'),
    ),
  }),
)

export type ListGtagConfigResponse = v.InferOutput<typeof ListGtagConfigResponseSchema>

export const ListTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('Continuation token for fetching the next page of results.'),
      ),
      tag: v.pipe(v.array(TagSchema), v.description('All GTM Tags of a GTM Container.')),
    }),
  ),
  v.description('List Tags Response.'),
)

export type ListTagsResponse = v.InferOutput<typeof ListTagsResponseSchema>

export const ListTemplatesResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description('Continuation token for fetching the next page of results.'),
    ),
    template: v.pipe(
      v.array(CustomTemplateSchema),
      v.description('All GTM Custom Templates of a GTM Container.'),
    ),
  }),
)

export type ListTemplatesResponse = v.InferOutput<typeof ListTemplatesResponseSchema>

export const ListTriggersResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('Continuation token for fetching the next page of results.'),
      ),
      trigger: v.pipe(
        v.array(TriggerSchema),
        v.description('All GTM Triggers of a GTM Container.'),
      ),
    }),
  ),
  v.description('List triggers response.'),
)

export type ListTriggersResponse = v.InferOutput<typeof ListTriggersResponseSchema>

export const UserPermissionSchema = v.pipe(
  v.partial(
    v.object({
      accountAccess: v.pipe(
        AccountAccessSchema,
        v.description(
          'GTM Account access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
        ),
      ),
      accountId: v.pipe(
        v.string(),
        v.description('The Account ID uniquely identifies the GTM Account.'),
      ),
      containerAccess: v.pipe(
        v.array(ContainerAccessSchema),
        v.description(
          'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
        ),
      ),
      emailAddress: v.pipe(
        v.string(),
        v.description("User's email address. @mutable tagmanager.accounts.permissions.create"),
      ),
      path: v.pipe(v.string(), v.description("GTM UserPermission's API relative path.")),
    }),
  ),
  v.description("Represents a user's permissions to an account and its container."),
)

export type UserPermission = v.InferOutput<typeof UserPermissionSchema>

export const ListUserPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('Continuation token for fetching the next page of results.'),
      ),
      userPermission: v.pipe(
        v.array(UserPermissionSchema),
        v.description('All GTM UserPermissions of a GTM Account.'),
      ),
    }),
  ),
  v.description('List user permissions response.'),
)

export type ListUserPermissionsResponse = v.InferOutput<typeof ListUserPermissionsResponseSchema>

export const ListVariablesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('Continuation token for fetching the next page of results.'),
      ),
      variable: v.pipe(
        v.array(VariableSchema),
        v.description('All GTM Variables of a GTM Container.'),
      ),
    }),
  ),
  v.description('List Variables Response.'),
)

export type ListVariablesResponse = v.InferOutput<typeof ListVariablesResponseSchema>

export const WorkspaceSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('GTM Account ID.')),
      containerId: v.pipe(v.string(), v.description('GTM Container ID.')),
      description: v.pipe(
        v.string(),
        v.description(
          'Workspace description. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
        ),
      ),
      fingerprint: v.pipe(
        v.string(),
        v.description(
          'The fingerprint of the GTM Workspace as computed at storage time. This value is recomputed whenever the workspace is modified.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Workspace display name. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
        ),
      ),
      path: v.pipe(v.string(), v.description("GTM Workspace's API relative path.")),
      tagManagerUrl: v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
      workspaceId: v.pipe(
        v.string(),
        v.description('The Workspace ID uniquely identifies the GTM Workspace.'),
      ),
    }),
  ),
  v.description('Represents a Google Tag Manager Container Workspace.'),
)

export type Workspace = v.InferOutput<typeof WorkspaceSchema>

export const ListWorkspacesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('Continuation token for fetching the next page of results.'),
      ),
      workspace: v.pipe(
        v.array(WorkspaceSchema),
        v.description('All Workspaces of a GTM Container.'),
      ),
    }),
  ),
  v.description('A list of workspaces in a container.'),
)

export type ListWorkspacesResponse = v.InferOutput<typeof ListWorkspacesResponseSchema>

export const ListZonesResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description('Continuation token for fetching the next page of results.'),
    ),
    zone: v.pipe(v.array(ZoneSchema), v.description('All GTM Zones of a GTM Container.')),
  }),
)

export type ListZonesResponse = v.InferOutput<typeof ListZonesResponseSchema>

export const PublishContainerVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      compilerError: v.pipe(v.boolean(), v.description('Compiler errors or not.')),
      containerVersion: v.pipe(
        ContainerVersionSchema,
        v.description('The container version created.'),
      ),
    }),
  ),
  v.description('Publish container version response.'),
)

export type PublishContainerVersionResponse = v.InferOutput<
  typeof PublishContainerVersionResponseSchema
>

export const QuickPreviewResponseSchema = v.pipe(
  v.partial(
    v.object({
      compilerError: v.pipe(v.boolean(), v.description('Were there compiler errors or not.')),
      containerVersion: v.pipe(
        ContainerVersionSchema,
        v.description('The quick previewed container version.'),
      ),
      syncStatus: v.pipe(
        SyncStatusSchema,
        v.description(
          'Whether quick previewing failed when syncing the workspace to the latest container version.',
        ),
      ),
    }),
  ),
  v.description('Response to quick previewing a workspace.'),
)

export type QuickPreviewResponse = v.InferOutput<typeof QuickPreviewResponseSchema>

export const RevertBuiltInVariableResponseSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether the built-in variable is enabled after reversion.'),
      ),
    }),
  ),
  v.description('The result of reverting a built-in variable in a workspace.'),
)

export type RevertBuiltInVariableResponse = v.InferOutput<
  typeof RevertBuiltInVariableResponseSchema
>

export const RevertClientResponseSchema = v.pipe(
  v.partial(
    v.object({
      client: v.pipe(
        ClientSchema,
        v.description(
          'Client as it appears in the latest container version since the last workspace synchronization operation. If no client is present, that means the client was deleted in the latest container version.',
        ),
      ),
    }),
  ),
  v.description('The result of reverting a client in a workspace.'),
)

export type RevertClientResponse = v.InferOutput<typeof RevertClientResponseSchema>

export const RevertFolderResponseSchema = v.pipe(
  v.partial(
    v.object({
      folder: v.pipe(
        FolderSchema,
        v.description(
          'Folder as it appears in the latest container version since the last workspace synchronization operation. If no folder is present, that means the folder was deleted in the latest container version.',
        ),
      ),
    }),
  ),
  v.description('The result of reverting folder changes in a workspace.'),
)

export type RevertFolderResponse = v.InferOutput<typeof RevertFolderResponseSchema>

export const RevertTagResponseSchema = v.pipe(
  v.partial(
    v.object({
      tag: v.pipe(
        TagSchema,
        v.description(
          'Tag as it appears in the latest container version since the last workspace synchronization operation. If no tag is present, that means the tag was deleted in the latest container version.',
        ),
      ),
    }),
  ),
  v.description('The result of reverting a tag in a workspace.'),
)

export type RevertTagResponse = v.InferOutput<typeof RevertTagResponseSchema>

export const RevertTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      template: v.pipe(
        CustomTemplateSchema,
        v.description(
          'Template as it appears in the latest container version since the last workspace synchronization operation. If no template is present, that means the template was deleted in the latest container version.',
        ),
      ),
    }),
  ),
  v.description('The result of reverting a template in a workspace.'),
)

export type RevertTemplateResponse = v.InferOutput<typeof RevertTemplateResponseSchema>

export const RevertTriggerResponseSchema = v.pipe(
  v.partial(
    v.object({
      trigger: v.pipe(
        TriggerSchema,
        v.description(
          'Trigger as it appears in the latest container version since the last workspace synchronization operation. If no trigger is present, that means the trigger was deleted in the latest container version.',
        ),
      ),
    }),
  ),
  v.description('The result of reverting a trigger in a workspace.'),
)

export type RevertTriggerResponse = v.InferOutput<typeof RevertTriggerResponseSchema>

export const RevertVariableResponseSchema = v.pipe(
  v.partial(
    v.object({
      variable: v.pipe(
        VariableSchema,
        v.description(
          'Variable as it appears in the latest container version since the last workspace synchronization operation. If no variable is present, that means the variable was deleted in the latest container version.',
        ),
      ),
    }),
  ),
  v.description('The result of reverting a variable in a workspace.'),
)

export type RevertVariableResponse = v.InferOutput<typeof RevertVariableResponseSchema>

export const RevertZoneResponseSchema = v.pipe(
  v.partial(
    v.object({
      zone: v.pipe(
        ZoneSchema,
        v.description(
          'Zone as it appears in the latest container version since the last workspace synchronization operation. If no zone is present, that means the zone was deleted in the latest container version.',
        ),
      ),
    }),
  ),
  v.description('The result of reverting a zone in a workspace.'),
)

export type RevertZoneResponse = v.InferOutput<typeof RevertZoneResponseSchema>

export const SyncWorkspaceResponseSchema = v.pipe(
  v.partial(
    v.object({
      mergeConflict: v.pipe(
        v.array(MergeConflictSchema),
        v.description(
          'The merge conflict after sync. If this field is not empty, the sync is still treated as successful. But a version cannot be created until all conflicts are resolved.',
        ),
      ),
      syncStatus: v.pipe(
        SyncStatusSchema,
        v.description('Indicates whether synchronization caused a merge conflict or sync error.'),
      ),
    }),
  ),
  v.description('A response after synchronizing the workspace to the latest container version.'),
)

export type SyncWorkspaceResponse = v.InferOutput<typeof SyncWorkspaceResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      includeGoogleTags: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAccountsResponseSchema,
})

export const getTagmanagerV2AccountsContainersLookupHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      destinationId: v.string(),
    }),
  ),
  response: ContainerSchema,
})

export const getTagmanagerV2ParentBuiltInVariablesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: ListEnabledBuiltInVariablesResponseSchema,
})

export const postTagmanagerV2ParentBuiltInVariablesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      type: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    }),
  ),
  response: CreateBuiltInVariableResponseSchema,
})

export const getTagmanagerV2ParentClientsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: ListClientsResponseSchema,
})

export const postTagmanagerV2ParentClientsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ClientSchema,
  response: ClientSchema,
})

export const getTagmanagerV2ParentContainersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: ListContainersResponseSchema,
})

export const postTagmanagerV2ParentContainersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ContainerSchema,
  response: ContainerSchema,
})

export const getTagmanagerV2ParentDestinationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListDestinationsResponseSchema,
})

export const postTagmanagerV2ParentDestinationsLinkHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      allowUserPermissionFeatureUpdate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      destinationId: v.string(),
    }),
  ),
  response: DestinationSchema,
})

export const getTagmanagerV2ParentEnvironmentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: ListEnvironmentsResponseSchema,
})

export const postTagmanagerV2ParentEnvironmentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EnvironmentSchema,
  response: EnvironmentSchema,
})

export const getTagmanagerV2ParentFoldersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: ListFoldersResponseSchema,
})

export const postTagmanagerV2ParentFoldersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FolderSchema,
  response: FolderSchema,
})

export const getTagmanagerV2ParentGtagConfigHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: ListGtagConfigResponseSchema,
})

export const postTagmanagerV2ParentGtagConfigHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GtagConfigSchema,
  response: GtagConfigSchema,
})

export const getTagmanagerV2ParentTagsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: ListTagsResponseSchema,
})

export const postTagmanagerV2ParentTagsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TagSchema,
  response: TagSchema,
})

export const getTagmanagerV2ParentTemplatesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: ListTemplatesResponseSchema,
})

export const postTagmanagerV2ParentTemplatesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CustomTemplateSchema,
  response: CustomTemplateSchema,
})

export const getTagmanagerV2ParentTriggersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: ListTriggersResponseSchema,
})

export const postTagmanagerV2ParentTriggersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TriggerSchema,
  response: TriggerSchema,
})

export const getTagmanagerV2ParentUserPermissionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: ListUserPermissionsResponseSchema,
})

export const postTagmanagerV2ParentUserPermissionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UserPermissionSchema,
  response: UserPermissionSchema,
})

export const getTagmanagerV2ParentVariablesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: ListVariablesResponseSchema,
})

export const postTagmanagerV2ParentVariablesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: VariableSchema,
  response: VariableSchema,
})

export const getTagmanagerV2ParentVersionHeadersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      includeDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListContainerVersionsResponseSchema,
})

export const getTagmanagerV2ParentVersionHeadersLatestHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ContainerVersionHeaderSchema,
})

export const getTagmanagerV2ParentVersionsLiveHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ContainerVersionSchema,
})

export const getTagmanagerV2ParentWorkspacesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: ListWorkspacesResponseSchema,
})

export const postTagmanagerV2ParentWorkspacesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: WorkspaceSchema,
  response: WorkspaceSchema,
})

export const getTagmanagerV2ParentZonesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: ListZonesResponseSchema,
})

export const postTagmanagerV2ParentZonesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ZoneSchema,
  response: ZoneSchema,
})

export const getTagmanagerV2PathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      containerVersionId: v.string(),
    }),
  ),
  response: UserPermissionSchema,
})

export const putTagmanagerV2PathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      fingerprint: v.string(),
    }),
  ),
  json: UserPermissionSchema,
  response: UserPermissionSchema,
})

export const deleteTagmanagerV2PathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      type: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    }),
  ),
})

export const postTagmanagerV2PathBuiltInVariablesRevertHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      type: v.picklist([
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
    }),
  ),
  response: RevertBuiltInVariableResponseSchema,
})

export const getTagmanagerV2PathStatusHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GetWorkspaceStatusResponseSchema,
})

export const postTagmanagerV2PathCombineHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      allowUserPermissionFeatureUpdate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      containerId: v.string(),
      settingSource: v.picklist(['settingSourceUnspecified', 'current', 'other']),
    }),
  ),
  response: ContainerSchema,
})

export const postTagmanagerV2PathCreateVersionHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreateContainerVersionRequestVersionOptionsSchema,
  response: CreateContainerVersionResponseSchema,
})

export const postTagmanagerV2PathEntitiesHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: FolderEntitiesSchema,
})

export const postTagmanagerV2PathMoveEntitiesToFolderHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      tagId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      triggerId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      variableId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: FolderSchema,
})

export const postTagmanagerV2PathMoveTagIdHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      allowUserPermissionFeatureUpdate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      copySettings: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      copyTermsOfService: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      copyUsers: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      tagId: v.string(),
      tagName: v.string(),
    }),
  ),
  response: ContainerSchema,
})

export const postTagmanagerV2PathPublishHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      fingerprint: v.string(),
    }),
  ),
  response: PublishContainerVersionResponseSchema,
})

export const postTagmanagerV2PathQuickPreviewHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: QuickPreviewResponseSchema,
})

export const postTagmanagerV2PathReauthorizeHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EnvironmentSchema,
  response: EnvironmentSchema,
})

export const postTagmanagerV2PathResolveConflictHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      fingerprint: v.string(),
    }),
  ),
  json: EntitySchema,
})

export const postTagmanagerV2PathRevertHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      fingerprint: v.string(),
    }),
  ),
  response: RevertZoneResponseSchema,
})

export const postTagmanagerV2PathSetLatestHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ContainerVersionSchema,
})

export const getTagmanagerV2PathSnippetHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GetContainerSnippetResponseSchema,
})

export const postTagmanagerV2PathSyncHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SyncWorkspaceResponseSchema,
})

export const postTagmanagerV2PathUndeleteHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ContainerVersionSchema,
})
