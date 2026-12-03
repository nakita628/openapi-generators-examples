import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountFeaturesSchema = z.object({
  supportMultipleContainers: z
    .boolean()
    .meta({ description: 'Whether this Account supports multiple Containers.' })
    .exactOptional(),
  supportUserPermissions: z
    .boolean()
    .meta({ description: 'Whether this Account supports user permissions managed by GTM.' })
    .exactOptional(),
})

export type AccountFeatures = z.infer<typeof AccountFeaturesSchema>

export const AccountSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'The Account ID uniquely identifies the GTM Account.' })
      .exactOptional(),
    features: AccountFeaturesSchema.meta({
      description: 'Read-only Account feature set',
    }).exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description:
          'The fingerprint of the GTM Account as computed at storage time. This value is recomputed whenever the account is modified.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Account display name. @mutable tagmanager.accounts.create @mutable tagmanager.accounts.update',
      })
      .exactOptional(),
    path: z.string().meta({ description: "GTM Account's API relative path." }).exactOptional(),
    shareData: z
      .boolean()
      .meta({
        description:
          'Whether the account shares data anonymously with Google and others. This flag enables benchmarking by sharing your data in an anonymous form. Google will remove all identifiable information about your website, combine the data with hundreds of other anonymous sites and report aggregate trends in the benchmarking service. @mutable tagmanager.accounts.create @mutable tagmanager.accounts.update',
      })
      .exactOptional(),
    tagManagerUrl: z
      .string()
      .meta({ description: 'Auto generated link to the tag manager UI' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Google Tag Manager Account.' })

export type Account = z.infer<typeof AccountSchema>

export const AccountAccessSchema = z
  .object({
    permission: z
      .enum(['accountPermissionUnspecified', 'noAccess', 'user', 'admin'])
      .meta({
        description:
          'Whether the user has no access, user access, or admin access to an account. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the Google Tag Manager Account access permissions.' })

export type AccountAccess = z.infer<typeof AccountAccessSchema>

export const BuiltInVariableSchema = z
  .object({
    accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
    containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Name of the built-in variable to be used to refer to the built-in variable.',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: "GTM BuiltInVariable's API relative path." })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'Type of built-in variable. @required.tagmanager.accounts.containers.workspaces.built_in_variable.update @mutable tagmanager.accounts.containers.workspaces.built_in_variable.update',
      })
      .exactOptional(),
    workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
  })
  .meta({
    description:
      'Built-in variables are a special category of variables that are pre-created and non-customizable. They provide common functionality like accessing properties of the gtm data layer, monitoring clicks, or accessing elements of a page URL.',
  })

export type BuiltInVariable = z.infer<typeof BuiltInVariableSchema>

type ParameterType = {
  key?: string
  list?: ParameterType[]
  map?: ParameterType[]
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

export const ParameterSchema: z.ZodType<ParameterType> = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'The named key that uniquely identifies a parameter. Required for top-level parameters, as well as map values. Ignored for list values. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      })
      .exactOptional(),
    list: z
      .array(z.lazy(() => ParameterSchema))
      .meta({
        description:
          "This list parameter's parameters (keys will be ignored). @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
      })
      .exactOptional(),
    map: z
      .array(z.lazy(() => ParameterSchema))
      .meta({
        description:
          "This map parameter's parameters (must have keys; keys must be unique). @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
      })
      .exactOptional(),
    type: z
      .enum([
        'typeUnspecified',
        'template',
        'integer',
        'boolean',
        'list',
        'map',
        'triggerReference',
        'tagReference',
      ])
      .meta({
        description:
          "The parameter type. Valid values are: - boolean: The value represents a boolean, represented as 'true' or 'false' - integer: The value represents a 64-bit signed integer value, in base 10 - list: A list of parameters should be specified - map: A map of parameters should be specified - template: The value represents any text; this can include variable references (even variable references that might return non-string types) - trigger_reference: The value represents a trigger, represented as the trigger id - tag_reference: The value represents a tag, represented as the tag name @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'A parameter\'s value (may contain variable references such as "{{myVariable}}") as appropriate to the specified type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Google Tag Manager Parameter.' })

export type Parameter = z.infer<typeof ParameterSchema>

export const ClientSchema = z.object({
  accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
  clientId: z
    .string()
    .meta({ description: 'The Client ID uniquely identifies the GTM client.' })
    .exactOptional(),
  containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
  fingerprint: z
    .string()
    .meta({
      description:
        'The fingerprint of the GTM Client as computed at storage time. This value is recomputed whenever the client is modified.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Client display name. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
    })
    .exactOptional(),
  notes: z
    .string()
    .meta({
      description:
        'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    })
    .exactOptional(),
  parameter: z
    .array(ParameterSchema)
    .meta({
      description:
        "The client's parameters. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update",
    })
    .exactOptional(),
  parentFolderId: z.string().meta({ description: 'Parent folder id.' }).exactOptional(),
  path: z.string().meta({ description: "GTM client's API relative path." }).exactOptional(),
  priority: z
    .int32()
    .meta({
      description:
        'Priority determines relative firing order. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
    })
    .exactOptional(),
  tagManagerUrl: z
    .string()
    .meta({ description: 'Auto generated link to the tag manager UI' })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Client type. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
    })
    .exactOptional(),
  workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
})

export type Client = z.infer<typeof ClientSchema>

export const ConditionSchema = z
  .object({
    parameter: z
      .array(ParameterSchema)
      .meta({
        description:
          "A list of named parameters (key/value), depending on the condition's type. Notes: - For binary operators, include parameters named arg0 and arg1 for specifying the left and right operands, respectively. - At this time, the left operand (arg0) must be a reference to a variable. - For case-insensitive Regex matching, include a boolean parameter named ignore_case that is set to true. If not specified or set to any other value, the matching will be case sensitive. - To negate an operator, include a boolean parameter named negate boolean parameter that is set to true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of operator for this condition. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a predicate.' })

export type Condition = z.infer<typeof ConditionSchema>

export const ContainerFeaturesSchema = z.object({
  supportBuiltInVariables: z
    .boolean()
    .meta({ description: 'Whether this Container supports built-in variables' })
    .exactOptional(),
  supportClients: z
    .boolean()
    .meta({ description: 'Whether this Container supports clients.' })
    .exactOptional(),
  supportEnvironments: z
    .boolean()
    .meta({ description: 'Whether this Container supports environments.' })
    .exactOptional(),
  supportFolders: z
    .boolean()
    .meta({ description: 'Whether this Container supports folders.' })
    .exactOptional(),
  supportGtagConfigs: z
    .boolean()
    .meta({ description: 'Whether this Container supports Google tag config.' })
    .exactOptional(),
  supportTags: z
    .boolean()
    .meta({ description: 'Whether this Container supports tags.' })
    .exactOptional(),
  supportTemplates: z
    .boolean()
    .meta({ description: 'Whether this Container supports templates.' })
    .exactOptional(),
  supportTriggers: z
    .boolean()
    .meta({ description: 'Whether this Container supports triggers.' })
    .exactOptional(),
  supportUserPermissions: z
    .boolean()
    .meta({ description: 'Whether this Container supports user permissions managed by GTM.' })
    .exactOptional(),
  supportVariables: z
    .boolean()
    .meta({ description: 'Whether this Container supports variables.' })
    .exactOptional(),
  supportVersions: z
    .boolean()
    .meta({ description: 'Whether this Container supports Container versions.' })
    .exactOptional(),
  supportWorkspaces: z
    .boolean()
    .meta({ description: 'Whether this Container supports workspaces.' })
    .exactOptional(),
  supportZones: z
    .boolean()
    .meta({ description: 'Whether this Container supports zones.' })
    .exactOptional(),
})

export type ContainerFeatures = z.infer<typeof ContainerFeaturesSchema>

export const ContainerSchema = z
  .object({
    accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
    containerId: z
      .string()
      .meta({ description: 'The Container ID uniquely identifies the GTM Container.' })
      .exactOptional(),
    domainName: z
      .array(z.string())
      .meta({
        description:
          'List of domain names associated with the Container. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
      })
      .exactOptional(),
    features: ContainerFeaturesSchema.meta({
      description: 'Read-only Container feature set.',
    }).exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description:
          'The fingerprint of the GTM Container as computed at storage time. This value is recomputed whenever the account is modified.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Container display name. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
      })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description:
          'Container Notes. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
      })
      .exactOptional(),
    path: z.string().meta({ description: "GTM Container's API relative path." }).exactOptional(),
    publicId: z.string().meta({ description: 'Container Public ID.' }).exactOptional(),
    tagIds: z
      .array(z.string())
      .meta({ description: 'All Tag IDs that refer to this Container.' })
      .exactOptional(),
    tagManagerUrl: z
      .string()
      .meta({ description: 'Auto generated link to the tag manager UI' })
      .exactOptional(),
    taggingServerUrls: z
      .array(z.string())
      .meta({
        description:
          'List of server-side container URLs for the Container. If multiple URLs are provided, all URL paths must match. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
      })
      .exactOptional(),
    usageContext: z
      .array(
        z.enum([
          'usageContextUnspecified',
          'web',
          'android',
          'ios',
          'androidSdk5',
          'iosSdk5',
          'amp',
          'server',
        ]),
      )
      .meta({
        description:
          'List of Usage Contexts for the Container. Valid values include: web, android, or ios. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a Google Tag Manager Container, which specifies the platform tags will run on, manages workspaces, and retains container versions.',
  })

export type Container = z.infer<typeof ContainerSchema>

export const ContainerAccessSchema = z
  .object({
    containerId: z
      .string()
      .meta({
        description:
          'GTM Container ID. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
      })
      .exactOptional(),
    permission: z
      .enum(['containerPermissionUnspecified', 'noAccess', 'read', 'edit', 'approve', 'publish'])
      .meta({
        description:
          'List of Container permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the Google Tag Manager Container access permissions.' })

export type ContainerAccess = z.infer<typeof ContainerAccessSchema>

export const GalleryReferenceSchema = z
  .object({
    host: z
      .string()
      .meta({ description: 'The name of the host for the community gallery template.' })
      .exactOptional(),
    isModified: z
      .boolean()
      .meta({ description: 'If a user has manually edited the community gallery template.' })
      .exactOptional(),
    owner: z
      .string()
      .meta({ description: 'The name of the owner for the community gallery template.' })
      .exactOptional(),
    repository: z
      .string()
      .meta({ description: 'The name of the repository for the community gallery template.' })
      .exactOptional(),
    signature: z
      .string()
      .meta({
        description:
          'The signature of the community gallery template as computed at import time. This value is recomputed whenever the template is updated from the gallery.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'The version of the community gallery template.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the link between a custom template and an entry on the Community Template Gallery site.',
  })

export type GalleryReference = z.infer<typeof GalleryReferenceSchema>

export const CustomTemplateSchema = z
  .object({
    accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
    containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description:
          'The fingerprint of the GTM Custom Template as computed at storage time. This value is recomputed whenever the template is modified.',
      })
      .exactOptional(),
    galleryReference: GalleryReferenceSchema.meta({
      description: 'A reference to the Community Template Gallery entry.',
    }).exactOptional(),
    name: z.string().meta({ description: 'Custom Template display name.' }).exactOptional(),
    path: z
      .string()
      .meta({ description: "GTM Custom Template's API relative path." })
      .exactOptional(),
    tagManagerUrl: z
      .string()
      .meta({ description: 'Auto generated link to the tag manager UI' })
      .exactOptional(),
    templateData: z
      .string()
      .meta({ description: 'The custom template in text format.' })
      .exactOptional(),
    templateId: z
      .string()
      .meta({ description: 'The Custom Template ID uniquely identifies the GTM custom template.' })
      .exactOptional(),
    workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
  })
  .meta({ description: "Represents a Google Tag Manager Custom Template's contents." })

export type CustomTemplate = z.infer<typeof CustomTemplateSchema>

export const FolderSchema = z
  .object({
    accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
    containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description:
          'The fingerprint of the GTM Folder as computed at storage time. This value is recomputed whenever the folder is modified.',
      })
      .exactOptional(),
    folderId: z
      .string()
      .meta({ description: 'The Folder ID uniquely identifies the GTM Folder.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Folder display name. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
      })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description:
          'User notes on how to apply this folder in the container. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
      })
      .exactOptional(),
    path: z.string().meta({ description: "GTM Folder's API relative path." }).exactOptional(),
    tagManagerUrl: z
      .string()
      .meta({ description: 'Auto generated link to the tag manager UI' })
      .exactOptional(),
    workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
  })
  .meta({ description: 'Represents a Google Tag Manager Folder.' })

export type Folder = z.infer<typeof FolderSchema>

export const GtagConfigSchema = z
  .object({
    accountId: z.string().meta({ description: 'Google tag account ID.' }).exactOptional(),
    containerId: z.string().meta({ description: 'Google tag container ID.' }).exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description:
          'The fingerprint of the Google tag config as computed at storage time. This value is recomputed whenever the config is modified.',
      })
      .exactOptional(),
    gtagConfigId: z
      .string()
      .meta({ description: 'The ID uniquely identifies the Google tag config.' })
      .exactOptional(),
    parameter: z
      .array(ParameterSchema)
      .meta({
        description:
          "The Google tag config's parameters. @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update",
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: "Google tag config's API relative path." })
      .exactOptional(),
    tagManagerUrl: z
      .string()
      .meta({ description: 'Auto generated link to the tag manager UI' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Google tag config type. @required tagmanager.accounts.containers.workspaces.gtag_config.create @required tagmanager.accounts.containers.workspaces.gtag_config.update @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update',
      })
      .exactOptional(),
    workspaceId: z
      .string()
      .meta({
        description: 'Google tag workspace ID. Only used by GTM containers. Set to 0 otherwise.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Google tag configuration.' })

export type GtagConfig = z.infer<typeof GtagConfigSchema>

export const TagConsentSettingSchema = z.object({
  consentStatus: z
    .enum(['notSet', 'notNeeded', 'needed'])
    .meta({
      description:
        "The tag's consent status. If set to NEEDED, the runtime will check that the consent types specified by the consent_type field have been granted.",
    })
    .exactOptional(),
  consentType: ParameterSchema.meta({
    description:
      'The type of consents to check for during tag firing if in the consent NEEDED state. This parameter must be of type LIST where each list item is of type STRING.',
  }).exactOptional(),
})

export type TagConsentSetting = z.infer<typeof TagConsentSettingSchema>

export const SetupTagSchema = z
  .object({
    stopOnSetupFailure: z
      .boolean()
      .meta({
        description:
          'If true, fire the main tag if and only if the setup tag fires successfully. If false, fire the main tag regardless of setup tag firing status.',
      })
      .exactOptional(),
    tagName: z.string().meta({ description: 'The name of the setup tag.' }).exactOptional(),
  })
  .meta({
    description:
      'Represents a reference to atag that fires before another tag in order to set up dependencies.',
  })

export type SetupTag = z.infer<typeof SetupTagSchema>

export const TeardownTagSchema = z
  .object({
    stopTeardownOnFailure: z
      .boolean()
      .meta({
        description:
          'If true, fire the teardown tag if and only if the main tag fires successfully. If false, fire the teardown tag regardless of main tag firing status.',
      })
      .exactOptional(),
    tagName: z.string().meta({ description: 'The name of the teardown tag.' }).exactOptional(),
  })
  .meta({
    description:
      'Represents a tag that fires after another tag in order to tear down dependencies.',
  })

export type TeardownTag = z.infer<typeof TeardownTagSchema>

export const TagSchema = z
  .object({
    accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
    blockingRuleId: z
      .array(z.string())
      .meta({
        description:
          'Blocking rule IDs. If any of the listed rules evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      })
      .exactOptional(),
    blockingTriggerId: z
      .array(z.string())
      .meta({
        description:
          'Blocking trigger IDs. If any of the listed triggers evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      })
      .exactOptional(),
    consentSettings: TagConsentSettingSchema.meta({
      description:
        'Consent settings of a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }).exactOptional(),
    containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description:
          'The fingerprint of the GTM Tag as computed at storage time. This value is recomputed whenever the tag is modified.',
      })
      .exactOptional(),
    firingRuleId: z
      .array(z.string())
      .meta({
        description:
          'Firing rule IDs. A tag will fire when any of the listed rules are true and all of its blockingRuleIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      })
      .exactOptional(),
    firingTriggerId: z
      .array(z.string())
      .meta({
        description:
          'Firing trigger IDs. A tag will fire when any of the listed triggers are true and all of its blockingTriggerIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      })
      .exactOptional(),
    liveOnly: z
      .boolean()
      .meta({
        description:
          'If set to true, this tag will only fire in the live environment (e.g. not in preview or debug mode). @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      })
      .exactOptional(),
    monitoringMetadata: ParameterSchema.meta({
      description:
        'A map of key-value pairs of tag metadata to be included in the event data for tag monitoring. Notes: - This parameter must be type MAP. - Each parameter in the map are type TEMPLATE, however cannot contain variable references. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
    }).exactOptional(),
    monitoringMetadataTagNameKey: z
      .string()
      .meta({
        description:
          'If non-empty, then the tag display name will be included in the monitoring metadata map using the key specified. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Tag display name. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description:
          'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      })
      .exactOptional(),
    parameter: z
      .array(ParameterSchema)
      .meta({
        description:
          "The tag's parameters. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
      })
      .exactOptional(),
    parentFolderId: z.string().meta({ description: 'Parent folder id.' }).exactOptional(),
    path: z.string().meta({ description: "GTM Tag's API relative path." }).exactOptional(),
    paused: z
      .boolean()
      .meta({
        description:
          'Indicates whether the tag is paused, which prevents the tag from firing. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      })
      .exactOptional(),
    priority: ParameterSchema.meta({
      description:
        "User defined numeric priority of the tag. Tags are fired asynchronously in order of priority. Tags with higher numeric value fire first. A tag's priority can be a positive or negative value. The default value is 0. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
    }).exactOptional(),
    scheduleEndMs: z
      .string()
      .meta({
        description:
          'The end timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      })
      .exactOptional(),
    scheduleStartMs: z
      .string()
      .meta({
        description:
          'The start timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      })
      .exactOptional(),
    setupTag: z
      .array(SetupTagSchema)
      .meta({ description: 'The list of setup tags. Currently we only allow one.' })
      .exactOptional(),
    tagFiringOption: z
      .enum(['tagFiringOptionUnspecified', 'unlimited', 'oncePerEvent', 'oncePerLoad'])
      .meta({ description: 'Option to fire this tag.' })
      .exactOptional(),
    tagId: z
      .string()
      .meta({ description: 'The Tag ID uniquely identifies the GTM Tag.' })
      .exactOptional(),
    tagManagerUrl: z
      .string()
      .meta({ description: 'Auto generated link to the tag manager UI' })
      .exactOptional(),
    teardownTag: z
      .array(TeardownTagSchema)
      .meta({ description: 'The list of teardown tags. Currently we only allow one.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'GTM Tag Type. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
      })
      .exactOptional(),
    workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
  })
  .meta({ description: 'Represents a Google Tag Manager Tag.' })

export type Tag = z.infer<typeof TagSchema>

export const TriggerSchema = z
  .object({
    accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
    autoEventFilter: z
      .array(ConditionSchema)
      .meta({
        description:
          'Used in the case of auto event tracking. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      })
      .exactOptional(),
    checkValidation: ParameterSchema.meta({
      description:
        'Whether or not we should only fire tags if the form submit or link click event is not cancelled by some other event handler (e.g. because of validation). Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }).exactOptional(),
    containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
    continuousTimeMinMilliseconds: ParameterSchema.meta({
      description:
        'A visibility trigger minimum continuous visible time (in milliseconds). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }).exactOptional(),
    customEventFilter: z
      .array(ConditionSchema)
      .meta({
        description:
          'Used in the case of custom event, which is fired iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      })
      .exactOptional(),
    eventName: ParameterSchema.meta({
      description:
        'Name of the GTM event that is fired. Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }).exactOptional(),
    filter: z
      .array(ConditionSchema)
      .meta({
        description:
          'The trigger will only fire iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      })
      .exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description:
          'The fingerprint of the GTM Trigger as computed at storage time. This value is recomputed whenever the trigger is modified.',
      })
      .exactOptional(),
    horizontalScrollPercentageList: ParameterSchema.meta({
      description:
        'List of integer percentage values for scroll triggers. The trigger will fire when each percentage is reached when the view is scrolled horizontally. Only valid for AMP scroll triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }).exactOptional(),
    interval: ParameterSchema.meta({
      description:
        'Time between triggering recurring Timer Events (in milliseconds). Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }).exactOptional(),
    intervalSeconds: ParameterSchema.meta({
      description:
        'Time between Timer Events to fire (in seconds). Only valid for AMP Timer trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }).exactOptional(),
    limit: ParameterSchema.meta({
      description:
        'Limit of the number of GTM events this Timer Trigger will fire. If no limit is set, we will continue to fire GTM events until the user leaves the page. Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }).exactOptional(),
    maxTimerLengthSeconds: ParameterSchema.meta({
      description:
        'Max time to fire Timer Events (in seconds). Only valid for AMP Timer trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Trigger display name. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description:
          'User notes on how to apply this trigger in the container. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      })
      .exactOptional(),
    parameter: z
      .array(ParameterSchema)
      .meta({
        description:
          'Additional parameters. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      })
      .exactOptional(),
    parentFolderId: z.string().meta({ description: 'Parent folder id.' }).exactOptional(),
    path: z.string().meta({ description: "GTM Trigger's API relative path." }).exactOptional(),
    selector: ParameterSchema.meta({
      description:
        'A click trigger CSS selector (i.e. "a", "button" etc.). Only valid for AMP Click trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }).exactOptional(),
    tagManagerUrl: z
      .string()
      .meta({ description: 'Auto generated link to the tag manager UI' })
      .exactOptional(),
    totalTimeMinMilliseconds: ParameterSchema.meta({
      description:
        'A visibility trigger minimum total visible time (in milliseconds). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }).exactOptional(),
    triggerId: z
      .string()
      .meta({ description: 'The Trigger ID uniquely identifies the GTM Trigger.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'Defines the data layer event that causes this trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
      })
      .exactOptional(),
    uniqueTriggerId: ParameterSchema.meta({
      description:
        "Globally unique id of the trigger that auto-generates this (a Form Submit, Link Click or Timer listener) if any. Used to make incompatible auto-events work together with trigger filtering based on trigger ids. This value is populated during output generation since the tags implied by triggers don't exist until then. Only valid for Form Submit, Link Click and Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
    }).exactOptional(),
    verticalScrollPercentageList: ParameterSchema.meta({
      description:
        'List of integer percentage values for scroll triggers. The trigger will fire when each percentage is reached when the view is scrolled vertically. Only valid for AMP scroll triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }).exactOptional(),
    visibilitySelector: ParameterSchema.meta({
      description:
        'A visibility trigger CSS selector (i.e. "#id"). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }).exactOptional(),
    visiblePercentageMax: ParameterSchema.meta({
      description:
        'A visibility trigger maximum percent visibility. Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }).exactOptional(),
    visiblePercentageMin: ParameterSchema.meta({
      description:
        'A visibility trigger minimum percent visibility. Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }).exactOptional(),
    waitForTags: ParameterSchema.meta({
      description:
        'Whether or not we should delay the form submissions or link opening until all of the tags have fired (by preventing the default action and later simulating the default action). Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
    }).exactOptional(),
    waitForTagsTimeout: ParameterSchema.meta({
      description:
        "How long to wait (in milliseconds) for tags to fire when 'waits_for_tags' above evaluates to true. Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
    }).exactOptional(),
    workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
  })
  .meta({ description: 'Represents a Google Tag Manager Trigger' })

export type Trigger = z.infer<typeof TriggerSchema>

export const VariableFormatValueSchema = z.object({
  caseConversionType: z
    .enum(['none', 'lowercase', 'uppercase'])
    .meta({
      description:
        'The option to convert a string-type variable value to either lowercase or uppercase.',
    })
    .exactOptional(),
  convertFalseToValue: ParameterSchema.meta({
    description: 'The value to convert if a variable value is false.',
  }).exactOptional(),
  convertNullToValue: ParameterSchema.meta({
    description: 'The value to convert if a variable value is null.',
  }).exactOptional(),
  convertTrueToValue: ParameterSchema.meta({
    description: 'The value to convert if a variable value is true.',
  }).exactOptional(),
  convertUndefinedToValue: ParameterSchema.meta({
    description: 'The value to convert if a variable value is undefined.',
  }).exactOptional(),
})

export type VariableFormatValue = z.infer<typeof VariableFormatValueSchema>

export const VariableSchema = z
  .object({
    accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
    containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
    disablingTriggerId: z
      .array(z.string())
      .meta({
        description:
          'For mobile containers only: A list of trigger IDs for disabling conditional variables; the variable is enabled if one of the enabling trigger is true while all the disabling trigger are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      })
      .exactOptional(),
    enablingTriggerId: z
      .array(z.string())
      .meta({
        description:
          'For mobile containers only: A list of trigger IDs for enabling conditional variables; the variable is enabled if one of the enabling triggers is true while all the disabling triggers are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      })
      .exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description:
          'The fingerprint of the GTM Variable as computed at storage time. This value is recomputed whenever the variable is modified.',
      })
      .exactOptional(),
    formatValue: VariableFormatValueSchema.meta({
      description: 'Option to convert a variable value to other value.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Variable display name. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description:
          'User notes on how to apply this variable in the container. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      })
      .exactOptional(),
    parameter: z
      .array(ParameterSchema)
      .meta({
        description:
          "The variable's parameters. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update",
      })
      .exactOptional(),
    parentFolderId: z.string().meta({ description: 'Parent folder id.' }).exactOptional(),
    path: z.string().meta({ description: "GTM Variable's API relative path." }).exactOptional(),
    scheduleEndMs: z
      .string()
      .meta({
        description:
          'The end timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      })
      .exactOptional(),
    scheduleStartMs: z
      .string()
      .meta({
        description:
          'The start timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      })
      .exactOptional(),
    tagManagerUrl: z
      .string()
      .meta({ description: 'Auto generated link to the tag manager UI' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'GTM Variable Type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
      })
      .exactOptional(),
    variableId: z
      .string()
      .meta({ description: 'The Variable ID uniquely identifies the GTM Variable.' })
      .exactOptional(),
    workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
  })
  .meta({ description: 'Represents a Google Tag Manager Variable.' })

export type Variable = z.infer<typeof VariableSchema>

export const ZoneBoundarySchema = z
  .object({
    condition: z
      .array(ConditionSchema)
      .meta({ description: 'The conditions that, when conjoined, make up the boundary.' })
      .exactOptional(),
    customEvaluationTriggerId: z
      .array(z.string())
      .meta({
        description:
          'Custom evaluation trigger IDs. A zone will evaluate its boundary conditions when any of the listed triggers are true.',
      })
      .exactOptional(),
  })
  .meta({ description: "Represents a Zone's boundaries." })

export type ZoneBoundary = z.infer<typeof ZoneBoundarySchema>

export const ZoneChildContainerSchema = z
  .object({
    nickname: z
      .string()
      .meta({ description: "The zone's nickname for the child container." })
      .exactOptional(),
    publicId: z.string().meta({ description: "The child container's public id." }).exactOptional(),
  })
  .meta({ description: 'Represents a child container of a Zone.' })

export type ZoneChildContainer = z.infer<typeof ZoneChildContainerSchema>

export const ZoneTypeRestrictionSchema = z
  .object({
    enable: z
      .boolean()
      .meta({ description: 'True if type restrictions have been enabled for this Zone.' })
      .exactOptional(),
    whitelistedTypeId: z
      .array(z.string())
      .meta({
        description: 'List of type public ids that have been whitelisted for use in this Zone.',
      })
      .exactOptional(),
  })
  .meta({ description: "Represents a Zone's type restrictions." })

export type ZoneTypeRestriction = z.infer<typeof ZoneTypeRestrictionSchema>

export const ZoneSchema = z
  .object({
    accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
    boundary: ZoneBoundarySchema.meta({ description: "This Zone's boundary." }).exactOptional(),
    childContainer: z
      .array(ZoneChildContainerSchema)
      .meta({ description: 'Containers that are children of this Zone.' })
      .exactOptional(),
    containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description:
          'The fingerprint of the GTM Zone as computed at storage time. This value is recomputed whenever the zone is modified.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Zone display name.' }).exactOptional(),
    notes: z
      .string()
      .meta({ description: 'User notes on how to apply this zone in the container.' })
      .exactOptional(),
    path: z.string().meta({ description: "GTM Zone's API relative path." }).exactOptional(),
    tagManagerUrl: z
      .string()
      .meta({ description: 'Auto generated link to the tag manager UI' })
      .exactOptional(),
    typeRestriction: ZoneTypeRestrictionSchema.meta({
      description: "This Zone's type restrictions.",
    }).exactOptional(),
    workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
    zoneId: z
      .string()
      .meta({ description: 'The Zone ID uniquely identifies the GTM Zone.' })
      .exactOptional(),
  })
  .meta({ description: "Represents a Google Tag Manager Zone's contents." })

export type Zone = z.infer<typeof ZoneSchema>

export const ContainerVersionSchema = z
  .object({
    accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
    builtInVariable: z
      .array(BuiltInVariableSchema)
      .meta({
        description: 'The built-in variables in the container that this version was taken from.',
      })
      .exactOptional(),
    client: z
      .array(ClientSchema)
      .meta({ description: 'The clients in the container that this version was taken from.' })
      .exactOptional(),
    container: ContainerSchema.meta({
      description: 'The container that this version was taken from.',
    }).exactOptional(),
    containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
    containerVersionId: z
      .string()
      .meta({
        description: 'The Container Version ID uniquely identifies the GTM Container Version.',
      })
      .exactOptional(),
    customTemplate: z
      .array(CustomTemplateSchema)
      .meta({
        description: 'The custom templates in the container that this version was taken from.',
      })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({ description: 'A value of true indicates this container version has been deleted.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Container version description. @mutable tagmanager.accounts.containers.versions.update',
      })
      .exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description:
          'The fingerprint of the GTM Container Version as computed at storage time. This value is recomputed whenever the container version is modified.',
      })
      .exactOptional(),
    folder: z
      .array(FolderSchema)
      .meta({ description: 'The folders in the container that this version was taken from.' })
      .exactOptional(),
    gtagConfig: z
      .array(GtagConfigSchema)
      .meta({
        description: 'The Google tag configs in the container that this version was taken from.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Container version display name. @mutable tagmanager.accounts.containers.versions.update',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: "GTM Container Version's API relative path." })
      .exactOptional(),
    tag: z
      .array(TagSchema)
      .meta({ description: 'The tags in the container that this version was taken from.' })
      .exactOptional(),
    tagManagerUrl: z
      .string()
      .meta({ description: 'Auto generated link to the tag manager UI' })
      .exactOptional(),
    trigger: z
      .array(TriggerSchema)
      .meta({ description: 'The triggers in the container that this version was taken from.' })
      .exactOptional(),
    variable: z
      .array(VariableSchema)
      .meta({ description: 'The variables in the container that this version was taken from.' })
      .exactOptional(),
    zone: z
      .array(ZoneSchema)
      .meta({ description: 'The zones in the container that this version was taken from.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Google Tag Manager Container Version.' })

export type ContainerVersion = z.infer<typeof ContainerVersionSchema>

export const ContainerVersionHeaderSchema = z
  .object({
    accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
    containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
    containerVersionId: z
      .string()
      .meta({
        description: 'The Container Version ID uniquely identifies the GTM Container Version.',
      })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({ description: 'A value of true indicates this container version has been deleted.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Container version display name.' }).exactOptional(),
    numClients: z
      .string()
      .meta({ description: 'Number of clients in the container version.' })
      .exactOptional(),
    numCustomTemplates: z
      .string()
      .meta({ description: 'Number of custom templates in the container version.' })
      .exactOptional(),
    numGtagConfigs: z
      .string()
      .meta({ description: 'Number of Google tag configs in the container version.' })
      .exactOptional(),
    numMacros: z
      .string()
      .meta({ description: 'Number of macros in the container version.' })
      .exactOptional(),
    numRules: z
      .string()
      .meta({ description: 'Number of rules in the container version.' })
      .exactOptional(),
    numTags: z
      .string()
      .meta({ description: 'Number of tags in the container version.' })
      .exactOptional(),
    numTransformations: z
      .string()
      .meta({ description: 'Number of transformations in the container version.' })
      .exactOptional(),
    numTriggers: z
      .string()
      .meta({ description: 'Number of triggers in the container version.' })
      .exactOptional(),
    numVariables: z
      .string()
      .meta({ description: 'Number of variables in the container version.' })
      .exactOptional(),
    numZones: z
      .string()
      .meta({ description: 'Number of zones in the container version.' })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: "GTM Container Version's API relative path." })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Google Tag Manager Container Version Header.' })

export type ContainerVersionHeader = z.infer<typeof ContainerVersionHeaderSchema>

export const CreateBuiltInVariableResponseSchema = z.object({
  builtInVariable: z
    .array(BuiltInVariableSchema)
    .meta({ description: 'List of created built-in variables.' })
    .exactOptional(),
})

export type CreateBuiltInVariableResponse = z.infer<typeof CreateBuiltInVariableResponseSchema>

export const CreateContainerVersionRequestVersionOptionsSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the container version to be created.' })
      .exactOptional(),
    notes: z
      .string()
      .meta({ description: 'The notes of the container version to be created.' })
      .exactOptional(),
  })
  .meta({ description: 'Options for new container versions.' })

export type CreateContainerVersionRequestVersionOptions = z.infer<
  typeof CreateContainerVersionRequestVersionOptionsSchema
>

export const SyncStatusSchema = z
  .object({
    mergeConflict: z
      .boolean()
      .meta({ description: 'Synchornization operation detected a merge conflict.' })
      .exactOptional(),
    syncError: z
      .boolean()
      .meta({ description: 'An error occurred during the synchronization operation.' })
      .exactOptional(),
  })
  .meta({ description: 'The status of a workspace after synchronization.' })

export type SyncStatus = z.infer<typeof SyncStatusSchema>

export const CreateContainerVersionResponseSchema = z
  .object({
    compilerError: z.boolean().meta({ description: 'Compiler errors or not.' }).exactOptional(),
    containerVersion: ContainerVersionSchema.meta({
      description: 'The container version created.',
    }).exactOptional(),
    newWorkspacePath: z
      .string()
      .meta({
        description:
          'Auto generated workspace path created as a result of version creation. This field should only be populated if the created version was not a quick preview.',
      })
      .exactOptional(),
    syncStatus: SyncStatusSchema.meta({
      description:
        'Whether version creation failed when syncing the workspace to the latest container version.',
    }).exactOptional(),
  })
  .meta({ description: 'Create container versions response.' })

export type CreateContainerVersionResponse = z.infer<typeof CreateContainerVersionResponseSchema>

export const DestinationSchema = z
  .object({
    accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
    containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
    destinationId: z.string().meta({ description: 'Destination ID.' }).exactOptional(),
    destinationLinkId: z
      .string()
      .meta({ description: 'The Destination link ID uniquely identifies the Destination.' })
      .exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description:
          'The fingerprint of the Google Tag Destination as computed at storage time. This value is recomputed whenever the destination is modified.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Destination display name.' }).exactOptional(),
    path: z.string().meta({ description: "Destination's API relative path." }).exactOptional(),
    tagManagerUrl: z
      .string()
      .meta({ description: 'Auto generated link to the tag manager UI.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Google Tag Destination.' })

export type Destination = z.infer<typeof DestinationSchema>

export const EntitySchema = z
  .object({
    changeStatus: z
      .enum(['changeStatusUnspecified', 'none', 'added', 'deleted', 'updated'])
      .meta({ description: 'Represents how the entity has been changed in the workspace.' })
      .exactOptional(),
    client: ClientSchema.meta({
      description: 'The client being represented by the entity.',
    }).exactOptional(),
    folder: FolderSchema.meta({
      description: 'The folder being represented by the entity.',
    }).exactOptional(),
    tag: TagSchema.meta({
      description: 'The tag being represented by the entity.',
    }).exactOptional(),
    trigger: TriggerSchema.meta({
      description: 'The trigger being represented by the entity.',
    }).exactOptional(),
    variable: VariableSchema.meta({
      description: 'The variable being represented by the entity.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A workspace entity that may represent a tag, trigger, variable, or folder in addition to its status in the workspace.',
  })

export type Entity = z.infer<typeof EntitySchema>

export const EnvironmentSchema = z
  .object({
    accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
    authorizationCode: z
      .string()
      .meta({ description: 'The environment authorization code.' })
      .exactOptional(),
    authorizationTimestamp: z
      .string()
      .meta({ description: 'The last update time-stamp for the authorization code.' })
      .exactOptional(),
    containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
    containerVersionId: z
      .string()
      .meta({ description: 'Represents a link to a container version.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The environment description. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
      })
      .exactOptional(),
    enableDebug: z
      .boolean()
      .meta({
        description:
          'Whether or not to enable debug by default for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
      })
      .exactOptional(),
    environmentId: z
      .string()
      .meta({ description: 'GTM Environment ID uniquely identifies the GTM Environment.' })
      .exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description:
          'The fingerprint of the GTM environment as computed at storage time. This value is recomputed whenever the environment is modified.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The environment display name. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
      })
      .exactOptional(),
    path: z.string().meta({ description: "GTM Environment's API relative path." }).exactOptional(),
    tagManagerUrl: z
      .string()
      .meta({ description: 'Auto generated link to the tag manager UI' })
      .exactOptional(),
    type: z
      .enum(['user', 'live', 'latest', 'workspace'])
      .meta({ description: 'The type of this environment.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Default preview page url for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
      })
      .exactOptional(),
    workspaceId: z
      .string()
      .meta({ description: 'Represents a link to a quick preview of a workspace.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a Google Tag Manager Environment. Note that a user can create, delete and update environments of type USER, but can only update the enable_debug and url fields of environments of other types.',
  })

export type Environment = z.infer<typeof EnvironmentSchema>

export const FolderEntitiesSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Continuation token for fetching the next page of results.' })
      .exactOptional(),
    tag: z
      .array(TagSchema)
      .meta({ description: 'The list of tags inside the folder.' })
      .exactOptional(),
    trigger: z
      .array(TriggerSchema)
      .meta({ description: 'The list of triggers inside the folder.' })
      .exactOptional(),
    variable: z
      .array(VariableSchema)
      .meta({ description: 'The list of variables inside the folder.' })
      .exactOptional(),
  })
  .meta({ description: "Represents a Google Tag Manager Folder's contents." })

export type FolderEntities = z.infer<typeof FolderEntitiesSchema>

export const GetContainerSnippetResponseSchema = z.object({
  snippet: z.string().meta({ description: 'Tagging snippet for a Container.' }).exactOptional(),
})

export type GetContainerSnippetResponse = z.infer<typeof GetContainerSnippetResponseSchema>

export const MergeConflictSchema = z
  .object({
    entityInBaseVersion: EntitySchema.meta({
      description:
        'The base version entity (since the latest sync operation) that has conflicting changes compared to the workspace. If this field is missing, it means the workspace entity is deleted from the base version.',
    }).exactOptional(),
    entityInWorkspace: EntitySchema.meta({
      description:
        'The workspace entity that has conflicting changes compared to the base version. If an entity is deleted in a workspace, it will still appear with a deleted change status.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a merge conflict.' })

export type MergeConflict = z.infer<typeof MergeConflictSchema>

export const GetWorkspaceStatusResponseSchema = z
  .object({
    mergeConflict: z
      .array(MergeConflictSchema)
      .meta({ description: 'The merge conflict after sync.' })
      .exactOptional(),
    workspaceChange: z
      .array(EntitySchema)
      .meta({ description: 'Entities that have been changed in the workspace.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The changes that have occurred in the workspace since the base container version.',
  })

export type GetWorkspaceStatusResponse = z.infer<typeof GetWorkspaceStatusResponseSchema>

export const ListAccountsResponseSchema = z
  .object({
    account: z
      .array(AccountSchema)
      .meta({ description: 'List of GTM Accounts that a user has access to.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Continuation token for fetching the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'List Accounts Response.' })

export type ListAccountsResponse = z.infer<typeof ListAccountsResponseSchema>

export const ListClientsResponseSchema = z.object({
  client: z
    .array(ClientSchema)
    .meta({ description: 'All GTM Clients of a GTM Container.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Continuation token for fetching the next page of results.' })
    .exactOptional(),
})

export type ListClientsResponse = z.infer<typeof ListClientsResponseSchema>

export const ListContainerVersionsResponseSchema = z
  .object({
    containerVersionHeader: z
      .array(ContainerVersionHeaderSchema)
      .meta({ description: 'All container version headers of a GTM Container.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Continuation token for fetching the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'List container versions response.' })

export type ListContainerVersionsResponse = z.infer<typeof ListContainerVersionsResponseSchema>

export const ListContainersResponseSchema = z
  .object({
    container: z
      .array(ContainerSchema)
      .meta({ description: 'All Containers of a GTM Account.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Continuation token for fetching the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'List Containers Response.' })

export type ListContainersResponse = z.infer<typeof ListContainersResponseSchema>

export const ListDestinationsResponseSchema = z.object({
  destination: z
    .array(DestinationSchema)
    .meta({ description: 'All Destinations linked to a GTM Container.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Continuation token for fetching the next page of results.' })
    .exactOptional(),
})

export type ListDestinationsResponse = z.infer<typeof ListDestinationsResponseSchema>

export const ListEnabledBuiltInVariablesResponseSchema = z
  .object({
    builtInVariable: z
      .array(BuiltInVariableSchema)
      .meta({ description: 'All GTM BuiltInVariables of a GTM container.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Continuation token for fetching the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of enabled built-in variables.' })

export type ListEnabledBuiltInVariablesResponse = z.infer<
  typeof ListEnabledBuiltInVariablesResponseSchema
>

export const ListEnvironmentsResponseSchema = z
  .object({
    environment: z
      .array(EnvironmentSchema)
      .meta({ description: 'All Environments of a GTM Container.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Continuation token for fetching the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'List Environments Response.' })

export type ListEnvironmentsResponse = z.infer<typeof ListEnvironmentsResponseSchema>

export const ListFoldersResponseSchema = z
  .object({
    folder: z
      .array(FolderSchema)
      .meta({ description: 'All GTM Folders of a GTM Container.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Continuation token for fetching the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'List Folders Response.' })

export type ListFoldersResponse = z.infer<typeof ListFoldersResponseSchema>

export const ListGtagConfigResponseSchema = z.object({
  gtagConfig: z
    .array(GtagConfigSchema)
    .meta({ description: 'All Google tag configs in a Container.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Continuation token for fetching the next page of results.' })
    .exactOptional(),
})

export type ListGtagConfigResponse = z.infer<typeof ListGtagConfigResponseSchema>

export const ListTagsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Continuation token for fetching the next page of results.' })
      .exactOptional(),
    tag: z
      .array(TagSchema)
      .meta({ description: 'All GTM Tags of a GTM Container.' })
      .exactOptional(),
  })
  .meta({ description: 'List Tags Response.' })

export type ListTagsResponse = z.infer<typeof ListTagsResponseSchema>

export const ListTemplatesResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({ description: 'Continuation token for fetching the next page of results.' })
    .exactOptional(),
  template: z
    .array(CustomTemplateSchema)
    .meta({ description: 'All GTM Custom Templates of a GTM Container.' })
    .exactOptional(),
})

export type ListTemplatesResponse = z.infer<typeof ListTemplatesResponseSchema>

export const ListTriggersResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Continuation token for fetching the next page of results.' })
      .exactOptional(),
    trigger: z
      .array(TriggerSchema)
      .meta({ description: 'All GTM Triggers of a GTM Container.' })
      .exactOptional(),
  })
  .meta({ description: 'List triggers response.' })

export type ListTriggersResponse = z.infer<typeof ListTriggersResponseSchema>

export const UserPermissionSchema = z
  .object({
    accountAccess: AccountAccessSchema.meta({
      description:
        'GTM Account access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
    }).exactOptional(),
    accountId: z
      .string()
      .meta({ description: 'The Account ID uniquely identifies the GTM Account.' })
      .exactOptional(),
    containerAccess: z
      .array(ContainerAccessSchema)
      .meta({
        description:
          'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
      })
      .exactOptional(),
    emailAddress: z
      .string()
      .meta({
        description: "User's email address. @mutable tagmanager.accounts.permissions.create",
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: "GTM UserPermission's API relative path." })
      .exactOptional(),
  })
  .meta({ description: "Represents a user's permissions to an account and its container." })

export type UserPermission = z.infer<typeof UserPermissionSchema>

export const ListUserPermissionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Continuation token for fetching the next page of results.' })
      .exactOptional(),
    userPermission: z
      .array(UserPermissionSchema)
      .meta({ description: 'All GTM UserPermissions of a GTM Account.' })
      .exactOptional(),
  })
  .meta({ description: 'List user permissions response.' })

export type ListUserPermissionsResponse = z.infer<typeof ListUserPermissionsResponseSchema>

export const ListVariablesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Continuation token for fetching the next page of results.' })
      .exactOptional(),
    variable: z
      .array(VariableSchema)
      .meta({ description: 'All GTM Variables of a GTM Container.' })
      .exactOptional(),
  })
  .meta({ description: 'List Variables Response.' })

export type ListVariablesResponse = z.infer<typeof ListVariablesResponseSchema>

export const WorkspaceSchema = z
  .object({
    accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
    containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Workspace description. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
      })
      .exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description:
          'The fingerprint of the GTM Workspace as computed at storage time. This value is recomputed whenever the workspace is modified.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Workspace display name. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
      })
      .exactOptional(),
    path: z.string().meta({ description: "GTM Workspace's API relative path." }).exactOptional(),
    tagManagerUrl: z
      .string()
      .meta({ description: 'Auto generated link to the tag manager UI' })
      .exactOptional(),
    workspaceId: z
      .string()
      .meta({ description: 'The Workspace ID uniquely identifies the GTM Workspace.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Google Tag Manager Container Workspace.' })

export type Workspace = z.infer<typeof WorkspaceSchema>

export const ListWorkspacesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Continuation token for fetching the next page of results.' })
      .exactOptional(),
    workspace: z
      .array(WorkspaceSchema)
      .meta({ description: 'All Workspaces of a GTM Container.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of workspaces in a container.' })

export type ListWorkspacesResponse = z.infer<typeof ListWorkspacesResponseSchema>

export const ListZonesResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({ description: 'Continuation token for fetching the next page of results.' })
    .exactOptional(),
  zone: z
    .array(ZoneSchema)
    .meta({ description: 'All GTM Zones of a GTM Container.' })
    .exactOptional(),
})

export type ListZonesResponse = z.infer<typeof ListZonesResponseSchema>

export const PublishContainerVersionResponseSchema = z
  .object({
    compilerError: z.boolean().meta({ description: 'Compiler errors or not.' }).exactOptional(),
    containerVersion: ContainerVersionSchema.meta({
      description: 'The container version created.',
    }).exactOptional(),
  })
  .meta({ description: 'Publish container version response.' })

export type PublishContainerVersionResponse = z.infer<typeof PublishContainerVersionResponseSchema>

export const QuickPreviewResponseSchema = z
  .object({
    compilerError: z
      .boolean()
      .meta({ description: 'Were there compiler errors or not.' })
      .exactOptional(),
    containerVersion: ContainerVersionSchema.meta({
      description: 'The quick previewed container version.',
    }).exactOptional(),
    syncStatus: SyncStatusSchema.meta({
      description:
        'Whether quick previewing failed when syncing the workspace to the latest container version.',
    }).exactOptional(),
  })
  .meta({ description: 'Response to quick previewing a workspace.' })

export type QuickPreviewResponse = z.infer<typeof QuickPreviewResponseSchema>

export const RevertBuiltInVariableResponseSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether the built-in variable is enabled after reversion.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of reverting a built-in variable in a workspace.' })

export type RevertBuiltInVariableResponse = z.infer<typeof RevertBuiltInVariableResponseSchema>

export const RevertClientResponseSchema = z
  .object({
    client: ClientSchema.meta({
      description:
        'Client as it appears in the latest container version since the last workspace synchronization operation. If no client is present, that means the client was deleted in the latest container version.',
    }).exactOptional(),
  })
  .meta({ description: 'The result of reverting a client in a workspace.' })

export type RevertClientResponse = z.infer<typeof RevertClientResponseSchema>

export const RevertFolderResponseSchema = z
  .object({
    folder: FolderSchema.meta({
      description:
        'Folder as it appears in the latest container version since the last workspace synchronization operation. If no folder is present, that means the folder was deleted in the latest container version.',
    }).exactOptional(),
  })
  .meta({ description: 'The result of reverting folder changes in a workspace.' })

export type RevertFolderResponse = z.infer<typeof RevertFolderResponseSchema>

export const RevertTagResponseSchema = z
  .object({
    tag: TagSchema.meta({
      description:
        'Tag as it appears in the latest container version since the last workspace synchronization operation. If no tag is present, that means the tag was deleted in the latest container version.',
    }).exactOptional(),
  })
  .meta({ description: 'The result of reverting a tag in a workspace.' })

export type RevertTagResponse = z.infer<typeof RevertTagResponseSchema>

export const RevertTemplateResponseSchema = z
  .object({
    template: CustomTemplateSchema.meta({
      description:
        'Template as it appears in the latest container version since the last workspace synchronization operation. If no template is present, that means the template was deleted in the latest container version.',
    }).exactOptional(),
  })
  .meta({ description: 'The result of reverting a template in a workspace.' })

export type RevertTemplateResponse = z.infer<typeof RevertTemplateResponseSchema>

export const RevertTriggerResponseSchema = z
  .object({
    trigger: TriggerSchema.meta({
      description:
        'Trigger as it appears in the latest container version since the last workspace synchronization operation. If no trigger is present, that means the trigger was deleted in the latest container version.',
    }).exactOptional(),
  })
  .meta({ description: 'The result of reverting a trigger in a workspace.' })

export type RevertTriggerResponse = z.infer<typeof RevertTriggerResponseSchema>

export const RevertVariableResponseSchema = z
  .object({
    variable: VariableSchema.meta({
      description:
        'Variable as it appears in the latest container version since the last workspace synchronization operation. If no variable is present, that means the variable was deleted in the latest container version.',
    }).exactOptional(),
  })
  .meta({ description: 'The result of reverting a variable in a workspace.' })

export type RevertVariableResponse = z.infer<typeof RevertVariableResponseSchema>

export const RevertZoneResponseSchema = z
  .object({
    zone: ZoneSchema.meta({
      description:
        'Zone as it appears in the latest container version since the last workspace synchronization operation. If no zone is present, that means the zone was deleted in the latest container version.',
    }).exactOptional(),
  })
  .meta({ description: 'The result of reverting a zone in a workspace.' })

export type RevertZoneResponse = z.infer<typeof RevertZoneResponseSchema>

export const SyncWorkspaceResponseSchema = z
  .object({
    mergeConflict: z
      .array(MergeConflictSchema)
      .meta({
        description:
          'The merge conflict after sync. If this field is not empty, the sync is still treated as successful. But a version cannot be created until all conflicts are resolved.',
      })
      .exactOptional(),
    syncStatus: SyncStatusSchema.meta({
      description: 'Indicates whether synchronization caused a merge conflict or sync error.',
    }).exactOptional(),
  })
  .meta({
    description: 'A response after synchronizing the workspace to the latest container version.',
  })

export type SyncWorkspaceResponse = z.infer<typeof SyncWorkspaceResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    includeGoogleTags: z.stringbool().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAccountsResponseSchema,
})

export const getTagmanagerV2AccountsContainersLookupHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    destinationId: z.string().exactOptional(),
  }),
  response: ContainerSchema,
})

export const getTagmanagerV2ParentBuiltInVariablesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListEnabledBuiltInVariablesResponseSchema,
})

export const postTagmanagerV2ParentBuiltInVariablesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: CreateBuiltInVariableResponseSchema,
})

export const getTagmanagerV2ParentClientsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListClientsResponseSchema,
})

export const postTagmanagerV2ParentClientsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ClientSchema,
  response: ClientSchema,
})

export const getTagmanagerV2ParentContainersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListContainersResponseSchema,
})

export const postTagmanagerV2ParentContainersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ContainerSchema,
  response: ContainerSchema,
})

export const getTagmanagerV2ParentDestinationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListDestinationsResponseSchema,
})

export const postTagmanagerV2ParentDestinationsLinkHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    allowUserPermissionFeatureUpdate: z.stringbool().exactOptional(),
    destinationId: z.string().exactOptional(),
  }),
  response: DestinationSchema,
})

export const getTagmanagerV2ParentEnvironmentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListEnvironmentsResponseSchema,
})

export const postTagmanagerV2ParentEnvironmentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EnvironmentSchema,
  response: EnvironmentSchema,
})

export const getTagmanagerV2ParentFoldersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListFoldersResponseSchema,
})

export const postTagmanagerV2ParentFoldersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: FolderSchema,
  response: FolderSchema,
})

export const getTagmanagerV2ParentGtagConfigHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListGtagConfigResponseSchema,
})

export const postTagmanagerV2ParentGtagConfigHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GtagConfigSchema,
  response: GtagConfigSchema,
})

export const getTagmanagerV2ParentTagsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTagsResponseSchema,
})

export const postTagmanagerV2ParentTagsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TagSchema,
  response: TagSchema,
})

export const getTagmanagerV2ParentTemplatesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTemplatesResponseSchema,
})

export const postTagmanagerV2ParentTemplatesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CustomTemplateSchema,
  response: CustomTemplateSchema,
})

export const getTagmanagerV2ParentTriggersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTriggersResponseSchema,
})

export const postTagmanagerV2ParentTriggersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TriggerSchema,
  response: TriggerSchema,
})

export const getTagmanagerV2ParentUserPermissionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListUserPermissionsResponseSchema,
})

export const postTagmanagerV2ParentUserPermissionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UserPermissionSchema,
  response: UserPermissionSchema,
})

export const getTagmanagerV2ParentVariablesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListVariablesResponseSchema,
})

export const postTagmanagerV2ParentVariablesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: VariableSchema,
  response: VariableSchema,
})

export const getTagmanagerV2ParentVersionHeadersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    includeDeleted: z.stringbool().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListContainerVersionsResponseSchema,
})

export const getTagmanagerV2ParentVersionHeadersLatestHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ContainerVersionHeaderSchema,
})

export const getTagmanagerV2ParentVersionsLiveHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ContainerVersionSchema,
})

export const getTagmanagerV2ParentWorkspacesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListWorkspacesResponseSchema,
})

export const postTagmanagerV2ParentWorkspacesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: WorkspaceSchema,
  response: WorkspaceSchema,
})

export const getTagmanagerV2ParentZonesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListZonesResponseSchema,
})

export const postTagmanagerV2ParentZonesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ZoneSchema,
  response: ZoneSchema,
})

export const getTagmanagerV2PathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    containerVersionId: z.string().exactOptional(),
  }),
  response: UserPermissionSchema,
})

export const putTagmanagerV2PathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    fingerprint: z.string().exactOptional(),
  }),
  json: UserPermissionSchema,
  response: UserPermissionSchema,
})

export const deleteTagmanagerV2PathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
})

export const postTagmanagerV2PathBuiltInVariablesRevertHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    type: z
      .enum([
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
      ])
      .exactOptional(),
  }),
  response: RevertBuiltInVariableResponseSchema,
})

export const getTagmanagerV2PathStatusHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GetWorkspaceStatusResponseSchema,
})

export const postTagmanagerV2PathCombineHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    allowUserPermissionFeatureUpdate: z.stringbool().exactOptional(),
    containerId: z.string().exactOptional(),
    settingSource: z.enum(['settingSourceUnspecified', 'current', 'other']).exactOptional(),
  }),
  response: ContainerSchema,
})

export const postTagmanagerV2PathCreateVersionHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreateContainerVersionRequestVersionOptionsSchema,
  response: CreateContainerVersionResponseSchema,
})

export const postTagmanagerV2PathEntitiesHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: FolderEntitiesSchema,
})

export const postTagmanagerV2PathMoveEntitiesToFolderHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    tagId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    triggerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    variableId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: FolderSchema,
})

export const postTagmanagerV2PathMoveTagIdHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    allowUserPermissionFeatureUpdate: z.stringbool().exactOptional(),
    copySettings: z.stringbool().exactOptional(),
    copyTermsOfService: z.stringbool().exactOptional(),
    copyUsers: z.stringbool().exactOptional(),
    tagId: z.string().exactOptional(),
    tagName: z.string().exactOptional(),
  }),
  response: ContainerSchema,
})

export const postTagmanagerV2PathPublishHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    fingerprint: z.string().exactOptional(),
  }),
  response: PublishContainerVersionResponseSchema,
})

export const postTagmanagerV2PathQuickPreviewHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: QuickPreviewResponseSchema,
})

export const postTagmanagerV2PathReauthorizeHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EnvironmentSchema,
  response: EnvironmentSchema,
})

export const postTagmanagerV2PathResolveConflictHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    fingerprint: z.string().exactOptional(),
  }),
  json: EntitySchema,
})

export const postTagmanagerV2PathRevertHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    fingerprint: z.string().exactOptional(),
  }),
  response: RevertZoneResponseSchema,
})

export const postTagmanagerV2PathSetLatestHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ContainerVersionSchema,
})

export const getTagmanagerV2PathSnippetHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GetContainerSnippetResponseSchema,
})

export const postTagmanagerV2PathSyncHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SyncWorkspaceResponseSchema,
})

export const postTagmanagerV2PathUndeleteHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ContainerVersionSchema,
})
