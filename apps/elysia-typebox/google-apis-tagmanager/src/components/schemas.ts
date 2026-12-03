import { t } from 'elysia'

export const AccountFeaturesSchema = t.Object({
  supportMultipleContainers: t.Optional(
    t.Boolean({ description: 'Whether this Account supports multiple Containers.' }),
  ),
  supportUserPermissions: t.Optional(
    t.Boolean({ description: 'Whether this Account supports user permissions managed by GTM.' }),
  ),
})

export const AccountSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ description: 'The Account ID uniquely identifies the GTM Account.' }),
    ),
    features: t.Optional(AccountFeaturesSchema),
    fingerprint: t.Optional(
      t.String({
        description:
          'The fingerprint of the GTM Account as computed at storage time. This value is recomputed whenever the account is modified.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Account display name. @mutable tagmanager.accounts.create @mutable tagmanager.accounts.update',
      }),
    ),
    path: t.Optional(t.String({ description: "GTM Account's API relative path." })),
    shareData: t.Optional(
      t.Boolean({
        description:
          'Whether the account shares data anonymously with Google and others. This flag enables benchmarking by sharing your data in an anonymous form. Google will remove all identifiable information about your website, combine the data with hundreds of other anonymous sites and report aggregate trends in the benchmarking service. @mutable tagmanager.accounts.create @mutable tagmanager.accounts.update',
      }),
    ),
    tagManagerUrl: t.Optional(
      t.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
  },
  { description: 'Represents a Google Tag Manager Account.' },
)

export const AccountAccessSchema = t.Object(
  {
    permission: t.Optional(
      t.UnionEnum(['accountPermissionUnspecified', 'noAccess', 'user', 'admin'], {
        description:
          'Whether the user has no access, user access, or admin access to an account. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
        default: undefined,
      }),
    ),
  },
  { description: 'Defines the Google Tag Manager Account access permissions.' },
)

export const BuiltInVariableSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'GTM Account ID.' })),
    containerId: t.Optional(t.String({ description: 'GTM Container ID.' })),
    name: t.Optional(
      t.String({
        description: 'Name of the built-in variable to be used to refer to the built-in variable.',
      }),
    ),
    path: t.Optional(t.String({ description: "GTM BuiltInVariable's API relative path." })),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Type of built-in variable. @required.tagmanager.accounts.containers.workspaces.built_in_variable.update @mutable tagmanager.accounts.containers.workspaces.built_in_variable.update',
          default: undefined,
        },
      ),
    ),
    workspaceId: t.Optional(t.String({ description: 'GTM Workspace ID.' })),
  },
  {
    description:
      'Built-in variables are a special category of variables that are pre-created and non-customizable. They provide common functionality like accessing properties of the gtm data layer, monitoring clicks, or accessing elements of a page URL.',
  },
)

export const ParameterSchema = t.Recursive((Self) =>
  t.Object(
    {
      key: t.Optional(
        t.String({
          description:
            'The named key that uniquely identifies a parameter. Required for top-level parameters, as well as map values. Ignored for list values. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        }),
      ),
      list: t.Optional(
        t.Array(Self, {
          description:
            "This list parameter's parameters (keys will be ignored). @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
        }),
      ),
      map: t.Optional(
        t.Array(Self, {
          description:
            "This map parameter's parameters (must have keys; keys must be unique). @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
        }),
      ),
      type: t.Optional(
        t.UnionEnum(
          [
            'typeUnspecified',
            'template',
            'integer',
            'boolean',
            'list',
            'map',
            'triggerReference',
            'tagReference',
          ],
          {
            description:
              "The parameter type. Valid values are: - boolean: The value represents a boolean, represented as 'true' or 'false' - integer: The value represents a 64-bit signed integer value, in base 10 - list: A list of parameters should be specified - map: A map of parameters should be specified - template: The value represents any text; this can include variable references (even variable references that might return non-string types) - trigger_reference: The value represents a trigger, represented as the trigger id - tag_reference: The value represents a tag, represented as the tag name @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
            default: undefined,
          },
        ),
      ),
      value: t.Optional(
        t.String({
          description:
            'A parameter\'s value (may contain variable references such as "{{myVariable}}") as appropriate to the specified type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        }),
      ),
    },
    { description: 'Represents a Google Tag Manager Parameter.' },
  ),
)

export const ClientSchema = t.Object({
  accountId: t.Optional(t.String({ description: 'GTM Account ID.' })),
  clientId: t.Optional(
    t.String({ description: 'The Client ID uniquely identifies the GTM client.' }),
  ),
  containerId: t.Optional(t.String({ description: 'GTM Container ID.' })),
  fingerprint: t.Optional(
    t.String({
      description:
        'The fingerprint of the GTM Client as computed at storage time. This value is recomputed whenever the client is modified.',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Client display name. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
    }),
  ),
  notes: t.Optional(
    t.String({
      description:
        'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }),
  ),
  parameter: t.Optional(
    t.Array(ParameterSchema, {
      description:
        "The client's parameters. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update",
    }),
  ),
  parentFolderId: t.Optional(t.String({ description: 'Parent folder id.' })),
  path: t.Optional(t.String({ description: "GTM client's API relative path." })),
  priority: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Priority determines relative firing order. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
    }),
  ),
  tagManagerUrl: t.Optional(t.String({ description: 'Auto generated link to the tag manager UI' })),
  type: t.Optional(
    t.String({
      description:
        'Client type. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
    }),
  ),
  workspaceId: t.Optional(t.String({ description: 'GTM Workspace ID.' })),
})

export const ConditionSchema = t.Object(
  {
    parameter: t.Optional(
      t.Array(ParameterSchema, {
        description:
          "A list of named parameters (key/value), depending on the condition's type. Notes: - For binary operators, include parameters named arg0 and arg1 for specifying the left and right operands, respectively. - At this time, the left operand (arg0) must be a reference to a variable. - For case-insensitive Regex matching, include a boolean parameter named ignore_case that is set to true. If not specified or set to any other value, the matching will be case sensitive. - To negate an operator, include a boolean parameter named negate boolean parameter that is set to true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The type of operator for this condition. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Represents a predicate.' },
)

export const ContainerFeaturesSchema = t.Object({
  supportBuiltInVariables: t.Optional(
    t.Boolean({ description: 'Whether this Container supports built-in variables' }),
  ),
  supportClients: t.Optional(
    t.Boolean({ description: 'Whether this Container supports clients.' }),
  ),
  supportEnvironments: t.Optional(
    t.Boolean({ description: 'Whether this Container supports environments.' }),
  ),
  supportFolders: t.Optional(
    t.Boolean({ description: 'Whether this Container supports folders.' }),
  ),
  supportGtagConfigs: t.Optional(
    t.Boolean({ description: 'Whether this Container supports Google tag config.' }),
  ),
  supportTags: t.Optional(t.Boolean({ description: 'Whether this Container supports tags.' })),
  supportTemplates: t.Optional(
    t.Boolean({ description: 'Whether this Container supports templates.' }),
  ),
  supportTriggers: t.Optional(
    t.Boolean({ description: 'Whether this Container supports triggers.' }),
  ),
  supportUserPermissions: t.Optional(
    t.Boolean({ description: 'Whether this Container supports user permissions managed by GTM.' }),
  ),
  supportVariables: t.Optional(
    t.Boolean({ description: 'Whether this Container supports variables.' }),
  ),
  supportVersions: t.Optional(
    t.Boolean({ description: 'Whether this Container supports Container versions.' }),
  ),
  supportWorkspaces: t.Optional(
    t.Boolean({ description: 'Whether this Container supports workspaces.' }),
  ),
  supportZones: t.Optional(t.Boolean({ description: 'Whether this Container supports zones.' })),
})

export const ContainerSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'GTM Account ID.' })),
    containerId: t.Optional(
      t.String({ description: 'The Container ID uniquely identifies the GTM Container.' }),
    ),
    domainName: t.Optional(
      t.Array(t.String(), {
        description:
          'List of domain names associated with the Container. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
      }),
    ),
    features: t.Optional(ContainerFeaturesSchema),
    fingerprint: t.Optional(
      t.String({
        description:
          'The fingerprint of the GTM Container as computed at storage time. This value is recomputed whenever the account is modified.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Container display name. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
      }),
    ),
    notes: t.Optional(
      t.String({
        description:
          'Container Notes. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
      }),
    ),
    path: t.Optional(t.String({ description: "GTM Container's API relative path." })),
    publicId: t.Optional(t.String({ description: 'Container Public ID.' })),
    tagIds: t.Optional(
      t.Array(t.String(), { description: 'All Tag IDs that refer to this Container.' }),
    ),
    tagManagerUrl: t.Optional(
      t.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    taggingServerUrls: t.Optional(
      t.Array(t.String(), {
        description:
          'List of server-side container URLs for the Container. If multiple URLs are provided, all URL paths must match. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
      }),
    ),
    usageContext: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'usageContextUnspecified',
            'web',
            'android',
            'ios',
            'androidSdk5',
            'iosSdk5',
            'amp',
            'server',
          ],
          { default: undefined },
        ),
        {
          description:
            'List of Usage Contexts for the Container. Valid values include: web, android, or ios. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
        },
      ),
    ),
  },
  {
    description:
      'Represents a Google Tag Manager Container, which specifies the platform tags will run on, manages workspaces, and retains container versions.',
  },
)

export const ContainerAccessSchema = t.Object(
  {
    containerId: t.Optional(
      t.String({
        description:
          'GTM Container ID. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
      }),
    ),
    permission: t.Optional(
      t.UnionEnum(
        ['containerPermissionUnspecified', 'noAccess', 'read', 'edit', 'approve', 'publish'],
        {
          description:
            'List of Container permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Defines the Google Tag Manager Container access permissions.' },
)

export const GalleryReferenceSchema = t.Object(
  {
    host: t.Optional(
      t.String({ description: 'The name of the host for the community gallery template.' }),
    ),
    isModified: t.Optional(
      t.Boolean({ description: 'If a user has manually edited the community gallery template.' }),
    ),
    owner: t.Optional(
      t.String({ description: 'The name of the owner for the community gallery template.' }),
    ),
    repository: t.Optional(
      t.String({ description: 'The name of the repository for the community gallery template.' }),
    ),
    signature: t.Optional(
      t.String({
        description:
          'The signature of the community gallery template as computed at import time. This value is recomputed whenever the template is updated from the gallery.',
      }),
    ),
    version: t.Optional(
      t.String({ description: 'The version of the community gallery template.' }),
    ),
  },
  {
    description:
      'Represents the link between a custom template and an entry on the Community Template Gallery site.',
  },
)

export const CustomTemplateSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'GTM Account ID.' })),
    containerId: t.Optional(t.String({ description: 'GTM Container ID.' })),
    fingerprint: t.Optional(
      t.String({
        description:
          'The fingerprint of the GTM Custom Template as computed at storage time. This value is recomputed whenever the template is modified.',
      }),
    ),
    galleryReference: t.Optional(GalleryReferenceSchema),
    name: t.Optional(t.String({ description: 'Custom Template display name.' })),
    path: t.Optional(t.String({ description: "GTM Custom Template's API relative path." })),
    tagManagerUrl: t.Optional(
      t.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    templateData: t.Optional(t.String({ description: 'The custom template in text format.' })),
    templateId: t.Optional(
      t.String({
        description: 'The Custom Template ID uniquely identifies the GTM custom template.',
      }),
    ),
    workspaceId: t.Optional(t.String({ description: 'GTM Workspace ID.' })),
  },
  { description: "Represents a Google Tag Manager Custom Template's contents." },
)

export const FolderSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'GTM Account ID.' })),
    containerId: t.Optional(t.String({ description: 'GTM Container ID.' })),
    fingerprint: t.Optional(
      t.String({
        description:
          'The fingerprint of the GTM Folder as computed at storage time. This value is recomputed whenever the folder is modified.',
      }),
    ),
    folderId: t.Optional(
      t.String({ description: 'The Folder ID uniquely identifies the GTM Folder.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Folder display name. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
      }),
    ),
    notes: t.Optional(
      t.String({
        description:
          'User notes on how to apply this folder in the container. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
      }),
    ),
    path: t.Optional(t.String({ description: "GTM Folder's API relative path." })),
    tagManagerUrl: t.Optional(
      t.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    workspaceId: t.Optional(t.String({ description: 'GTM Workspace ID.' })),
  },
  { description: 'Represents a Google Tag Manager Folder.' },
)

export const GtagConfigSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Google tag account ID.' })),
    containerId: t.Optional(t.String({ description: 'Google tag container ID.' })),
    fingerprint: t.Optional(
      t.String({
        description:
          'The fingerprint of the Google tag config as computed at storage time. This value is recomputed whenever the config is modified.',
      }),
    ),
    gtagConfigId: t.Optional(
      t.String({ description: 'The ID uniquely identifies the Google tag config.' }),
    ),
    parameter: t.Optional(
      t.Array(ParameterSchema, {
        description:
          "The Google tag config's parameters. @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update",
      }),
    ),
    path: t.Optional(t.String({ description: "Google tag config's API relative path." })),
    tagManagerUrl: t.Optional(
      t.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Google tag config type. @required tagmanager.accounts.containers.workspaces.gtag_config.create @required tagmanager.accounts.containers.workspaces.gtag_config.update @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update',
      }),
    ),
    workspaceId: t.Optional(
      t.String({
        description: 'Google tag workspace ID. Only used by GTM containers. Set to 0 otherwise.',
      }),
    ),
  },
  { description: 'Represents a Google tag configuration.' },
)

export const TagConsentSettingSchema = t.Object({
  consentStatus: t.Optional(
    t.UnionEnum(['notSet', 'notNeeded', 'needed'], {
      description:
        "The tag's consent status. If set to NEEDED, the runtime will check that the consent types specified by the consent_type field have been granted.",
      default: undefined,
    }),
  ),
  consentType: t.Optional(ParameterSchema),
})

export const SetupTagSchema = t.Object(
  {
    stopOnSetupFailure: t.Optional(
      t.Boolean({
        description:
          'If true, fire the main tag if and only if the setup tag fires successfully. If false, fire the main tag regardless of setup tag firing status.',
      }),
    ),
    tagName: t.Optional(t.String({ description: 'The name of the setup tag.' })),
  },
  {
    description:
      'Represents a reference to atag that fires before another tag in order to set up dependencies.',
  },
)

export const TeardownTagSchema = t.Object(
  {
    stopTeardownOnFailure: t.Optional(
      t.Boolean({
        description:
          'If true, fire the teardown tag if and only if the main tag fires successfully. If false, fire the teardown tag regardless of main tag firing status.',
      }),
    ),
    tagName: t.Optional(t.String({ description: 'The name of the teardown tag.' })),
  },
  {
    description:
      'Represents a tag that fires after another tag in order to tear down dependencies.',
  },
)

export const TagSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'GTM Account ID.' })),
    blockingRuleId: t.Optional(
      t.Array(t.String(), {
        description:
          'Blocking rule IDs. If any of the listed rules evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    blockingTriggerId: t.Optional(
      t.Array(t.String(), {
        description:
          'Blocking trigger IDs. If any of the listed triggers evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    consentSettings: t.Optional(TagConsentSettingSchema),
    containerId: t.Optional(t.String({ description: 'GTM Container ID.' })),
    fingerprint: t.Optional(
      t.String({
        description:
          'The fingerprint of the GTM Tag as computed at storage time. This value is recomputed whenever the tag is modified.',
      }),
    ),
    firingRuleId: t.Optional(
      t.Array(t.String(), {
        description:
          'Firing rule IDs. A tag will fire when any of the listed rules are true and all of its blockingRuleIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    firingTriggerId: t.Optional(
      t.Array(t.String(), {
        description:
          'Firing trigger IDs. A tag will fire when any of the listed triggers are true and all of its blockingTriggerIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    liveOnly: t.Optional(
      t.Boolean({
        description:
          'If set to true, this tag will only fire in the live environment (e.g. not in preview or debug mode). @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    monitoringMetadata: t.Optional(ParameterSchema),
    monitoringMetadataTagNameKey: t.Optional(
      t.String({
        description:
          'If non-empty, then the tag display name will be included in the monitoring metadata map using the key specified. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Tag display name. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    notes: t.Optional(
      t.String({
        description:
          'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    parameter: t.Optional(
      t.Array(ParameterSchema, {
        description:
          "The tag's parameters. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
      }),
    ),
    parentFolderId: t.Optional(t.String({ description: 'Parent folder id.' })),
    path: t.Optional(t.String({ description: "GTM Tag's API relative path." })),
    paused: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the tag is paused, which prevents the tag from firing. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    priority: t.Optional(ParameterSchema),
    scheduleEndMs: t.Optional(
      t.String({
        description:
          'The end timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    scheduleStartMs: t.Optional(
      t.String({
        description:
          'The start timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    setupTag: t.Optional(
      t.Array(SetupTagSchema, {
        description: 'The list of setup tags. Currently we only allow one.',
      }),
    ),
    tagFiringOption: t.Optional(
      t.UnionEnum(['tagFiringOptionUnspecified', 'unlimited', 'oncePerEvent', 'oncePerLoad'], {
        description: 'Option to fire this tag.',
        default: undefined,
      }),
    ),
    tagId: t.Optional(t.String({ description: 'The Tag ID uniquely identifies the GTM Tag.' })),
    tagManagerUrl: t.Optional(
      t.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    teardownTag: t.Optional(
      t.Array(TeardownTagSchema, {
        description: 'The list of teardown tags. Currently we only allow one.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'GTM Tag Type. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      }),
    ),
    workspaceId: t.Optional(t.String({ description: 'GTM Workspace ID.' })),
  },
  { description: 'Represents a Google Tag Manager Tag.' },
)

export const TriggerSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'GTM Account ID.' })),
    autoEventFilter: t.Optional(
      t.Array(ConditionSchema, {
        description:
          'Used in the case of auto event tracking. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      }),
    ),
    checkValidation: t.Optional(ParameterSchema),
    containerId: t.Optional(t.String({ description: 'GTM Container ID.' })),
    continuousTimeMinMilliseconds: t.Optional(ParameterSchema),
    customEventFilter: t.Optional(
      t.Array(ConditionSchema, {
        description:
          'Used in the case of custom event, which is fired iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      }),
    ),
    eventName: t.Optional(ParameterSchema),
    filter: t.Optional(
      t.Array(ConditionSchema, {
        description:
          'The trigger will only fire iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      }),
    ),
    fingerprint: t.Optional(
      t.String({
        description:
          'The fingerprint of the GTM Trigger as computed at storage time. This value is recomputed whenever the trigger is modified.',
      }),
    ),
    horizontalScrollPercentageList: t.Optional(ParameterSchema),
    interval: t.Optional(ParameterSchema),
    intervalSeconds: t.Optional(ParameterSchema),
    limit: t.Optional(ParameterSchema),
    maxTimerLengthSeconds: t.Optional(ParameterSchema),
    name: t.Optional(
      t.String({
        description:
          'Trigger display name. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      }),
    ),
    notes: t.Optional(
      t.String({
        description:
          'User notes on how to apply this trigger in the container. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      }),
    ),
    parameter: t.Optional(
      t.Array(ParameterSchema, {
        description:
          'Additional parameters. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      }),
    ),
    parentFolderId: t.Optional(t.String({ description: 'Parent folder id.' })),
    path: t.Optional(t.String({ description: "GTM Trigger's API relative path." })),
    selector: t.Optional(ParameterSchema),
    tagManagerUrl: t.Optional(
      t.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    totalTimeMinMilliseconds: t.Optional(ParameterSchema),
    triggerId: t.Optional(
      t.String({ description: 'The Trigger ID uniquely identifies the GTM Trigger.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Defines the data layer event that causes this trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          default: undefined,
        },
      ),
    ),
    uniqueTriggerId: t.Optional(ParameterSchema),
    verticalScrollPercentageList: t.Optional(ParameterSchema),
    visibilitySelector: t.Optional(ParameterSchema),
    visiblePercentageMax: t.Optional(ParameterSchema),
    visiblePercentageMin: t.Optional(ParameterSchema),
    waitForTags: t.Optional(ParameterSchema),
    waitForTagsTimeout: t.Optional(ParameterSchema),
    workspaceId: t.Optional(t.String({ description: 'GTM Workspace ID.' })),
  },
  { description: 'Represents a Google Tag Manager Trigger' },
)

export const VariableFormatValueSchema = t.Object({
  caseConversionType: t.Optional(
    t.UnionEnum(['none', 'lowercase', 'uppercase'], {
      description:
        'The option to convert a string-type variable value to either lowercase or uppercase.',
      default: undefined,
    }),
  ),
  convertFalseToValue: t.Optional(ParameterSchema),
  convertNullToValue: t.Optional(ParameterSchema),
  convertTrueToValue: t.Optional(ParameterSchema),
  convertUndefinedToValue: t.Optional(ParameterSchema),
})

export const VariableSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'GTM Account ID.' })),
    containerId: t.Optional(t.String({ description: 'GTM Container ID.' })),
    disablingTriggerId: t.Optional(
      t.Array(t.String(), {
        description:
          'For mobile containers only: A list of trigger IDs for disabling conditional variables; the variable is enabled if one of the enabling trigger is true while all the disabling trigger are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      }),
    ),
    enablingTriggerId: t.Optional(
      t.Array(t.String(), {
        description:
          'For mobile containers only: A list of trigger IDs for enabling conditional variables; the variable is enabled if one of the enabling triggers is true while all the disabling triggers are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      }),
    ),
    fingerprint: t.Optional(
      t.String({
        description:
          'The fingerprint of the GTM Variable as computed at storage time. This value is recomputed whenever the variable is modified.',
      }),
    ),
    formatValue: t.Optional(VariableFormatValueSchema),
    name: t.Optional(
      t.String({
        description:
          'Variable display name. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      }),
    ),
    notes: t.Optional(
      t.String({
        description:
          'User notes on how to apply this variable in the container. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      }),
    ),
    parameter: t.Optional(
      t.Array(ParameterSchema, {
        description:
          "The variable's parameters. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update",
      }),
    ),
    parentFolderId: t.Optional(t.String({ description: 'Parent folder id.' })),
    path: t.Optional(t.String({ description: "GTM Variable's API relative path." })),
    scheduleEndMs: t.Optional(
      t.String({
        description:
          'The end timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      }),
    ),
    scheduleStartMs: t.Optional(
      t.String({
        description:
          'The start timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      }),
    ),
    tagManagerUrl: t.Optional(
      t.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'GTM Variable Type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      }),
    ),
    variableId: t.Optional(
      t.String({ description: 'The Variable ID uniquely identifies the GTM Variable.' }),
    ),
    workspaceId: t.Optional(t.String({ description: 'GTM Workspace ID.' })),
  },
  { description: 'Represents a Google Tag Manager Variable.' },
)

export const ZoneBoundarySchema = t.Object(
  {
    condition: t.Optional(
      t.Array(ConditionSchema, {
        description: 'The conditions that, when conjoined, make up the boundary.',
      }),
    ),
    customEvaluationTriggerId: t.Optional(
      t.Array(t.String(), {
        description:
          'Custom evaluation trigger IDs. A zone will evaluate its boundary conditions when any of the listed triggers are true.',
      }),
    ),
  },
  { description: "Represents a Zone's boundaries." },
)

export const ZoneChildContainerSchema = t.Object(
  {
    nickname: t.Optional(t.String({ description: "The zone's nickname for the child container." })),
    publicId: t.Optional(t.String({ description: "The child container's public id." })),
  },
  { description: 'Represents a child container of a Zone.' },
)

export const ZoneTypeRestrictionSchema = t.Object(
  {
    enable: t.Optional(
      t.Boolean({ description: 'True if type restrictions have been enabled for this Zone.' }),
    ),
    whitelistedTypeId: t.Optional(
      t.Array(t.String(), {
        description: 'List of type public ids that have been whitelisted for use in this Zone.',
      }),
    ),
  },
  { description: "Represents a Zone's type restrictions." },
)

export const ZoneSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'GTM Account ID.' })),
    boundary: t.Optional(ZoneBoundarySchema),
    childContainer: t.Optional(
      t.Array(ZoneChildContainerSchema, {
        description: 'Containers that are children of this Zone.',
      }),
    ),
    containerId: t.Optional(t.String({ description: 'GTM Container ID.' })),
    fingerprint: t.Optional(
      t.String({
        description:
          'The fingerprint of the GTM Zone as computed at storage time. This value is recomputed whenever the zone is modified.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Zone display name.' })),
    notes: t.Optional(
      t.String({ description: 'User notes on how to apply this zone in the container.' }),
    ),
    path: t.Optional(t.String({ description: "GTM Zone's API relative path." })),
    tagManagerUrl: t.Optional(
      t.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    typeRestriction: t.Optional(ZoneTypeRestrictionSchema),
    workspaceId: t.Optional(t.String({ description: 'GTM Workspace ID.' })),
    zoneId: t.Optional(t.String({ description: 'The Zone ID uniquely identifies the GTM Zone.' })),
  },
  { description: "Represents a Google Tag Manager Zone's contents." },
)

export const ContainerVersionSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'GTM Account ID.' })),
    builtInVariable: t.Optional(
      t.Array(BuiltInVariableSchema, {
        description: 'The built-in variables in the container that this version was taken from.',
      }),
    ),
    client: t.Optional(
      t.Array(ClientSchema, {
        description: 'The clients in the container that this version was taken from.',
      }),
    ),
    container: t.Optional(ContainerSchema),
    containerId: t.Optional(t.String({ description: 'GTM Container ID.' })),
    containerVersionId: t.Optional(
      t.String({
        description: 'The Container Version ID uniquely identifies the GTM Container Version.',
      }),
    ),
    customTemplate: t.Optional(
      t.Array(CustomTemplateSchema, {
        description: 'The custom templates in the container that this version was taken from.',
      }),
    ),
    deleted: t.Optional(
      t.Boolean({
        description: 'A value of true indicates this container version has been deleted.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Container version description. @mutable tagmanager.accounts.containers.versions.update',
      }),
    ),
    fingerprint: t.Optional(
      t.String({
        description:
          'The fingerprint of the GTM Container Version as computed at storage time. This value is recomputed whenever the container version is modified.',
      }),
    ),
    folder: t.Optional(
      t.Array(FolderSchema, {
        description: 'The folders in the container that this version was taken from.',
      }),
    ),
    gtagConfig: t.Optional(
      t.Array(GtagConfigSchema, {
        description: 'The Google tag configs in the container that this version was taken from.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Container version display name. @mutable tagmanager.accounts.containers.versions.update',
      }),
    ),
    path: t.Optional(t.String({ description: "GTM Container Version's API relative path." })),
    tag: t.Optional(
      t.Array(TagSchema, {
        description: 'The tags in the container that this version was taken from.',
      }),
    ),
    tagManagerUrl: t.Optional(
      t.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    trigger: t.Optional(
      t.Array(TriggerSchema, {
        description: 'The triggers in the container that this version was taken from.',
      }),
    ),
    variable: t.Optional(
      t.Array(VariableSchema, {
        description: 'The variables in the container that this version was taken from.',
      }),
    ),
    zone: t.Optional(
      t.Array(ZoneSchema, {
        description: 'The zones in the container that this version was taken from.',
      }),
    ),
  },
  { description: 'Represents a Google Tag Manager Container Version.' },
)

export const ContainerVersionHeaderSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'GTM Account ID.' })),
    containerId: t.Optional(t.String({ description: 'GTM Container ID.' })),
    containerVersionId: t.Optional(
      t.String({
        description: 'The Container Version ID uniquely identifies the GTM Container Version.',
      }),
    ),
    deleted: t.Optional(
      t.Boolean({
        description: 'A value of true indicates this container version has been deleted.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Container version display name.' })),
    numClients: t.Optional(
      t.String({ description: 'Number of clients in the container version.' }),
    ),
    numCustomTemplates: t.Optional(
      t.String({ description: 'Number of custom templates in the container version.' }),
    ),
    numGtagConfigs: t.Optional(
      t.String({ description: 'Number of Google tag configs in the container version.' }),
    ),
    numMacros: t.Optional(t.String({ description: 'Number of macros in the container version.' })),
    numRules: t.Optional(t.String({ description: 'Number of rules in the container version.' })),
    numTags: t.Optional(t.String({ description: 'Number of tags in the container version.' })),
    numTransformations: t.Optional(
      t.String({ description: 'Number of transformations in the container version.' }),
    ),
    numTriggers: t.Optional(
      t.String({ description: 'Number of triggers in the container version.' }),
    ),
    numVariables: t.Optional(
      t.String({ description: 'Number of variables in the container version.' }),
    ),
    numZones: t.Optional(t.String({ description: 'Number of zones in the container version.' })),
    path: t.Optional(t.String({ description: "GTM Container Version's API relative path." })),
  },
  { description: 'Represents a Google Tag Manager Container Version Header.' },
)

export const CreateBuiltInVariableResponseSchema = t.Object({
  builtInVariable: t.Optional(
    t.Array(BuiltInVariableSchema, { description: 'List of created built-in variables.' }),
  ),
})

export const CreateContainerVersionRequestVersionOptionsSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the container version to be created.' })),
    notes: t.Optional(
      t.String({ description: 'The notes of the container version to be created.' }),
    ),
  },
  { description: 'Options for new container versions.' },
)

export const SyncStatusSchema = t.Object(
  {
    mergeConflict: t.Optional(
      t.Boolean({ description: 'Synchornization operation detected a merge conflict.' }),
    ),
    syncError: t.Optional(
      t.Boolean({ description: 'An error occurred during the synchronization operation.' }),
    ),
  },
  { description: 'The status of a workspace after synchronization.' },
)

export const CreateContainerVersionResponseSchema = t.Object(
  {
    compilerError: t.Optional(t.Boolean({ description: 'Compiler errors or not.' })),
    containerVersion: t.Optional(ContainerVersionSchema),
    newWorkspacePath: t.Optional(
      t.String({
        description:
          'Auto generated workspace path created as a result of version creation. This field should only be populated if the created version was not a quick preview.',
      }),
    ),
    syncStatus: t.Optional(SyncStatusSchema),
  },
  { description: 'Create container versions response.' },
)

export const DestinationSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'GTM Account ID.' })),
    containerId: t.Optional(t.String({ description: 'GTM Container ID.' })),
    destinationId: t.Optional(t.String({ description: 'Destination ID.' })),
    destinationLinkId: t.Optional(
      t.String({ description: 'The Destination link ID uniquely identifies the Destination.' }),
    ),
    fingerprint: t.Optional(
      t.String({
        description:
          'The fingerprint of the Google Tag Destination as computed at storage time. This value is recomputed whenever the destination is modified.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Destination display name.' })),
    path: t.Optional(t.String({ description: "Destination's API relative path." })),
    tagManagerUrl: t.Optional(
      t.String({ description: 'Auto generated link to the tag manager UI.' }),
    ),
  },
  { description: 'Represents a Google Tag Destination.' },
)

export const EntitySchema = t.Object(
  {
    changeStatus: t.Optional(
      t.UnionEnum(['changeStatusUnspecified', 'none', 'added', 'deleted', 'updated'], {
        description: 'Represents how the entity has been changed in the workspace.',
        default: undefined,
      }),
    ),
    client: t.Optional(ClientSchema),
    folder: t.Optional(FolderSchema),
    tag: t.Optional(TagSchema),
    trigger: t.Optional(TriggerSchema),
    variable: t.Optional(VariableSchema),
  },
  {
    description:
      'A workspace entity that may represent a tag, trigger, variable, or folder in addition to its status in the workspace.',
  },
)

export const EnvironmentSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'GTM Account ID.' })),
    authorizationCode: t.Optional(t.String({ description: 'The environment authorization code.' })),
    authorizationTimestamp: t.Optional(
      t.String({ description: 'The last update time-stamp for the authorization code.' }),
    ),
    containerId: t.Optional(t.String({ description: 'GTM Container ID.' })),
    containerVersionId: t.Optional(
      t.String({ description: 'Represents a link to a container version.' }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The environment description. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
      }),
    ),
    enableDebug: t.Optional(
      t.Boolean({
        description:
          'Whether or not to enable debug by default for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
      }),
    ),
    environmentId: t.Optional(
      t.String({ description: 'GTM Environment ID uniquely identifies the GTM Environment.' }),
    ),
    fingerprint: t.Optional(
      t.String({
        description:
          'The fingerprint of the GTM environment as computed at storage time. This value is recomputed whenever the environment is modified.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The environment display name. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
      }),
    ),
    path: t.Optional(t.String({ description: "GTM Environment's API relative path." })),
    tagManagerUrl: t.Optional(
      t.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    type: t.Optional(
      t.UnionEnum(['user', 'live', 'latest', 'workspace'], {
        description: 'The type of this environment.',
        default: undefined,
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          'Default preview page url for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
      }),
    ),
    workspaceId: t.Optional(
      t.String({ description: 'Represents a link to a quick preview of a workspace.' }),
    ),
  },
  {
    description:
      'Represents a Google Tag Manager Environment. Note that a user can create, delete and update environments of type USER, but can only update the enable_debug and url fields of environments of other types.',
  },
)

export const FolderEntitiesSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    tag: t.Optional(t.Array(TagSchema, { description: 'The list of tags inside the folder.' })),
    trigger: t.Optional(
      t.Array(TriggerSchema, { description: 'The list of triggers inside the folder.' }),
    ),
    variable: t.Optional(
      t.Array(VariableSchema, { description: 'The list of variables inside the folder.' }),
    ),
  },
  { description: "Represents a Google Tag Manager Folder's contents." },
)

export const GetContainerSnippetResponseSchema = t.Object({
  snippet: t.Optional(t.String({ description: 'Tagging snippet for a Container.' })),
})

export const MergeConflictSchema = t.Object(
  { entityInBaseVersion: t.Optional(EntitySchema), entityInWorkspace: t.Optional(EntitySchema) },
  { description: 'Represents a merge conflict.' },
)

export const GetWorkspaceStatusResponseSchema = t.Object(
  {
    mergeConflict: t.Optional(
      t.Array(MergeConflictSchema, { description: 'The merge conflict after sync.' }),
    ),
    workspaceChange: t.Optional(
      t.Array(EntitySchema, { description: 'Entities that have been changed in the workspace.' }),
    ),
  },
  {
    description:
      'The changes that have occurred in the workspace since the base container version.',
  },
)

export const ListAccountsResponseSchema = t.Object(
  {
    account: t.Optional(
      t.Array(AccountSchema, { description: 'List of GTM Accounts that a user has access to.' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
  },
  { description: 'List Accounts Response.' },
)

export const ListClientsResponseSchema = t.Object({
  client: t.Optional(t.Array(ClientSchema, { description: 'All GTM Clients of a GTM Container.' })),
  nextPageToken: t.Optional(
    t.String({ description: 'Continuation token for fetching the next page of results.' }),
  ),
})

export const ListContainerVersionsResponseSchema = t.Object(
  {
    containerVersionHeader: t.Optional(
      t.Array(ContainerVersionHeaderSchema, {
        description: 'All container version headers of a GTM Container.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
  },
  { description: 'List container versions response.' },
)

export const ListContainersResponseSchema = t.Object(
  {
    container: t.Optional(
      t.Array(ContainerSchema, { description: 'All Containers of a GTM Account.' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
  },
  { description: 'List Containers Response.' },
)

export const ListDestinationsResponseSchema = t.Object({
  destination: t.Optional(
    t.Array(DestinationSchema, { description: 'All Destinations linked to a GTM Container.' }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'Continuation token for fetching the next page of results.' }),
  ),
})

export const ListEnabledBuiltInVariablesResponseSchema = t.Object(
  {
    builtInVariable: t.Optional(
      t.Array(BuiltInVariableSchema, {
        description: 'All GTM BuiltInVariables of a GTM container.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
  },
  { description: 'A list of enabled built-in variables.' },
)

export const ListEnvironmentsResponseSchema = t.Object(
  {
    environment: t.Optional(
      t.Array(EnvironmentSchema, { description: 'All Environments of a GTM Container.' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
  },
  { description: 'List Environments Response.' },
)

export const ListFoldersResponseSchema = t.Object(
  {
    folder: t.Optional(
      t.Array(FolderSchema, { description: 'All GTM Folders of a GTM Container.' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
  },
  { description: 'List Folders Response.' },
)

export const ListGtagConfigResponseSchema = t.Object({
  gtagConfig: t.Optional(
    t.Array(GtagConfigSchema, { description: 'All Google tag configs in a Container.' }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'Continuation token for fetching the next page of results.' }),
  ),
})

export const ListTagsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    tag: t.Optional(t.Array(TagSchema, { description: 'All GTM Tags of a GTM Container.' })),
  },
  { description: 'List Tags Response.' },
)

export const ListTemplatesResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({ description: 'Continuation token for fetching the next page of results.' }),
  ),
  template: t.Optional(
    t.Array(CustomTemplateSchema, { description: 'All GTM Custom Templates of a GTM Container.' }),
  ),
})

export const ListTriggersResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    trigger: t.Optional(
      t.Array(TriggerSchema, { description: 'All GTM Triggers of a GTM Container.' }),
    ),
  },
  { description: 'List triggers response.' },
)

export const UserPermissionSchema = t.Object(
  {
    accountAccess: t.Optional(AccountAccessSchema),
    accountId: t.Optional(
      t.String({ description: 'The Account ID uniquely identifies the GTM Account.' }),
    ),
    containerAccess: t.Optional(
      t.Array(ContainerAccessSchema, {
        description:
          'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
      }),
    ),
    emailAddress: t.Optional(
      t.String({
        description: "User's email address. @mutable tagmanager.accounts.permissions.create",
      }),
    ),
    path: t.Optional(t.String({ description: "GTM UserPermission's API relative path." })),
  },
  { description: "Represents a user's permissions to an account and its container." },
)

export const ListUserPermissionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    userPermission: t.Optional(
      t.Array(UserPermissionSchema, { description: 'All GTM UserPermissions of a GTM Account.' }),
    ),
  },
  { description: 'List user permissions response.' },
)

export const ListVariablesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    variable: t.Optional(
      t.Array(VariableSchema, { description: 'All GTM Variables of a GTM Container.' }),
    ),
  },
  { description: 'List Variables Response.' },
)

export const WorkspaceSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'GTM Account ID.' })),
    containerId: t.Optional(t.String({ description: 'GTM Container ID.' })),
    description: t.Optional(
      t.String({
        description:
          'Workspace description. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
      }),
    ),
    fingerprint: t.Optional(
      t.String({
        description:
          'The fingerprint of the GTM Workspace as computed at storage time. This value is recomputed whenever the workspace is modified.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Workspace display name. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
      }),
    ),
    path: t.Optional(t.String({ description: "GTM Workspace's API relative path." })),
    tagManagerUrl: t.Optional(
      t.String({ description: 'Auto generated link to the tag manager UI' }),
    ),
    workspaceId: t.Optional(
      t.String({ description: 'The Workspace ID uniquely identifies the GTM Workspace.' }),
    ),
  },
  { description: 'Represents a Google Tag Manager Container Workspace.' },
)

export const ListWorkspacesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Continuation token for fetching the next page of results.' }),
    ),
    workspace: t.Optional(
      t.Array(WorkspaceSchema, { description: 'All Workspaces of a GTM Container.' }),
    ),
  },
  { description: 'A list of workspaces in a container.' },
)

export const ListZonesResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({ description: 'Continuation token for fetching the next page of results.' }),
  ),
  zone: t.Optional(t.Array(ZoneSchema, { description: 'All GTM Zones of a GTM Container.' })),
})

export const PublishContainerVersionResponseSchema = t.Object(
  {
    compilerError: t.Optional(t.Boolean({ description: 'Compiler errors or not.' })),
    containerVersion: t.Optional(ContainerVersionSchema),
  },
  { description: 'Publish container version response.' },
)

export const QuickPreviewResponseSchema = t.Object(
  {
    compilerError: t.Optional(t.Boolean({ description: 'Were there compiler errors or not.' })),
    containerVersion: t.Optional(ContainerVersionSchema),
    syncStatus: t.Optional(SyncStatusSchema),
  },
  { description: 'Response to quick previewing a workspace.' },
)

export const RevertBuiltInVariableResponseSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Whether the built-in variable is enabled after reversion.' }),
    ),
  },
  { description: 'The result of reverting a built-in variable in a workspace.' },
)

export const RevertClientResponseSchema = t.Object(
  { client: t.Optional(ClientSchema) },
  { description: 'The result of reverting a client in a workspace.' },
)

export const RevertFolderResponseSchema = t.Object(
  { folder: t.Optional(FolderSchema) },
  { description: 'The result of reverting folder changes in a workspace.' },
)

export const RevertTagResponseSchema = t.Object(
  { tag: t.Optional(TagSchema) },
  { description: 'The result of reverting a tag in a workspace.' },
)

export const RevertTemplateResponseSchema = t.Object(
  { template: t.Optional(CustomTemplateSchema) },
  { description: 'The result of reverting a template in a workspace.' },
)

export const RevertTriggerResponseSchema = t.Object(
  { trigger: t.Optional(TriggerSchema) },
  { description: 'The result of reverting a trigger in a workspace.' },
)

export const RevertVariableResponseSchema = t.Object(
  { variable: t.Optional(VariableSchema) },
  { description: 'The result of reverting a variable in a workspace.' },
)

export const RevertZoneResponseSchema = t.Object(
  { zone: t.Optional(ZoneSchema) },
  { description: 'The result of reverting a zone in a workspace.' },
)

export const SyncWorkspaceResponseSchema = t.Object(
  {
    mergeConflict: t.Optional(
      t.Array(MergeConflictSchema, {
        description:
          'The merge conflict after sync. If this field is not empty, the sync is still treated as successful. But a version cannot be created until all conflicts are resolved.',
      }),
    ),
    syncStatus: t.Optional(SyncStatusSchema),
  },
  { description: 'A response after synchronizing the workspace to the latest container version.' },
)
