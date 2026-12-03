import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountAccessSchema,
  ClientSchema,
  ConditionSchema,
  ContainerAccessSchema,
  ContainerFeaturesSchema,
  ContainerSchema,
  ContainerVersionHeaderSchema,
  ContainerVersionSchema,
  CreateBuiltInVariableResponseSchema,
  CreateContainerVersionResponseSchema,
  CustomTemplateSchema,
  DestinationSchema,
  EnvironmentSchema,
  FolderEntitiesSchema,
  FolderSchema,
  GalleryReferenceSchema,
  GetContainerSnippetResponseSchema,
  GetWorkspaceStatusResponseSchema,
  GtagConfigSchema,
  ListAccountsResponseSchema,
  ListClientsResponseSchema,
  ListContainerVersionsResponseSchema,
  ListContainersResponseSchema,
  ListDestinationsResponseSchema,
  ListEnabledBuiltInVariablesResponseSchema,
  ListEnvironmentsResponseSchema,
  ListFoldersResponseSchema,
  ListGtagConfigResponseSchema,
  ListTagsResponseSchema,
  ListTemplatesResponseSchema,
  ListTriggersResponseSchema,
  ListUserPermissionsResponseSchema,
  ListVariablesResponseSchema,
  ListWorkspacesResponseSchema,
  ListZonesResponseSchema,
  ParameterSchema,
  PublishContainerVersionResponseSchema,
  QuickPreviewResponseSchema,
  RevertBuiltInVariableResponseSchema,
  RevertZoneResponseSchema,
  SetupTagSchema,
  SyncWorkspaceResponseSchema,
  TagConsentSettingSchema,
  TagSchema,
  TeardownTagSchema,
  TriggerSchema,
  UserPermissionSchema,
  VariableFormatValueSchema,
  VariableSchema,
  WorkspaceSchema,
  ZoneBoundarySchema,
  ZoneChildContainerSchema,
  ZoneSchema,
  ZoneTypeRestrictionSchema,
} from '../components'

const t = initTRPC.create()

export const tagmanagerRouter = t.router({
  getTagmanagerV2Accounts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'includeGoogleTags?': 'boolean',
        'pageToken?': 'string',
      }),
    )
    .output(ListAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2AccountsContainersLookup: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'destinationId?': 'string',
      }),
    )
    .output(ContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentBuiltInVariables: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ListEnabledBuiltInVariablesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentBuiltInVariables: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'type?': type(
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
      }),
    )
    .output(CreateBuiltInVariableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentClients: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ListClientsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentClients: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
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
      }),
    )
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentContainers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ListContainersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentContainers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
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
      }),
    )
    .output(ContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentDestinations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
      }),
    )
    .output(ListDestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentDestinationsLink: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'allowUserPermissionFeatureUpdate?': 'boolean',
        'destinationId?': 'string',
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentEnvironments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ListEnvironmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentEnvironments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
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
        'workspaceId?': type('string').describe(
          'Represents a link to a quick preview of a workspace.',
        ),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentFolders: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ListFoldersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentFolders: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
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
      }),
    )
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentGtagConfig: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ListGtagConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentGtagConfig: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'accountId?': type('string').describe('Google tag account ID.'),
        'containerId?': type('string').describe('Google tag container ID.'),
        'fingerprint?': type('string').describe(
          'The fingerprint of the Google tag config as computed at storage time. This value is recomputed whenever the config is modified.',
        ),
        'gtagConfigId?': type('string').describe(
          'The ID uniquely identifies the Google tag config.',
        ),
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
      }),
    )
    .output(GtagConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentTags: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ListTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentTags: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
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
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentTemplates: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ListTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentTemplates: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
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
      }),
    )
    .output(CustomTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentTriggers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ListTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentTriggers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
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
        'triggerId?': type('string').describe(
          'The Trigger ID uniquely identifies the GTM Trigger.',
        ),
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
      }),
    )
    .output(TriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentUserPermissions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ListUserPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentUserPermissions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'accountAccess?': AccountAccessSchema.describe(
          'GTM Account access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
        ),
        'accountId?': type('string').describe(
          'The Account ID uniquely identifies the GTM Account.',
        ),
        'containerAccess?': type(ContainerAccessSchema)
          .array()
          .describe(
            'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
          ),
        'emailAddress?': type('string').describe(
          "User's email address. @mutable tagmanager.accounts.permissions.create",
        ),
        'path?': type('string').describe("GTM UserPermission's API relative path."),
      }),
    )
    .output(UserPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVariables: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ListVariablesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentVariables: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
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
        'variableId?': type('string').describe(
          'The Variable ID uniquely identifies the GTM Variable.',
        ),
        'workspaceId?': type('string').describe('GTM Workspace ID.'),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVersionHeaders: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'includeDeleted?': 'boolean',
        'pageToken?': 'string',
      }),
    )
    .output(ListContainerVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVersionHeadersLatest: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
      }),
    )
    .output(ContainerVersionHeaderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVersionsLive: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
      }),
    )
    .output(ContainerVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentWorkspaces: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ListWorkspacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentWorkspaces: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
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
      }),
    )
    .output(WorkspaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentZones: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ListZonesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentZones: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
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
      }),
    )
    .output(ZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2Path: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
        'containerVersionId?': 'string',
      }),
    )
    .output(UserPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTagmanagerV2Path: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
        'fingerprint?': 'string',
        'accountAccess?': AccountAccessSchema.describe(
          'GTM Account access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
        ),
        'accountId?': type('string').describe(
          'The Account ID uniquely identifies the GTM Account.',
        ),
        'containerAccess?': type(ContainerAccessSchema)
          .array()
          .describe(
            'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
          ),
        'emailAddress?': type('string').describe(
          "User's email address. @mutable tagmanager.accounts.permissions.create",
        ),
      }),
    )
    .output(UserPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagmanagerV2Path: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
        'type?': type(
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathBuiltInVariablesRevert: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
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
      }),
    )
    .output(RevertBuiltInVariableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2PathStatus: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
      }),
    )
    .output(GetWorkspaceStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathCombine: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
        'allowUserPermissionFeatureUpdate?': 'boolean',
        'containerId?': 'string',
        'settingSource?': "'settingSourceUnspecified' | 'current' | 'other'",
      }),
    )
    .output(ContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathCreateVersion: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
        'name?': type('string').describe('The name of the container version to be created.'),
        'notes?': type('string').describe('The notes of the container version to be created.'),
      }),
    )
    .output(CreateContainerVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathEntities: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
        'pageToken?': 'string',
      }),
    )
    .output(FolderEntitiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathMoveEntitiesToFolder: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
        'tagId?': 'string[]',
        'triggerId?': 'string[]',
        'variableId?': 'string[]',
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
        'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
        'workspaceId?': type('string').describe('GTM Workspace ID.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathMoveTagId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
        'allowUserPermissionFeatureUpdate?': 'boolean',
        'copySettings?': 'boolean',
        'copyTermsOfService?': 'boolean',
        'copyUsers?': 'boolean',
        'tagId?': 'string',
        'tagName?': 'string',
      }),
    )
    .output(ContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathPublish: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
        'fingerprint?': 'string',
      }),
    )
    .output(PublishContainerVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathQuickPreview: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
      }),
    )
    .output(QuickPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathReauthorize: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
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
        'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
        'type?': type("'user' | 'live' | 'latest' | 'workspace'").describe(
          'The type of this environment.',
        ),
        'url?': type('string').describe(
          'Default preview page url for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
        ),
        'workspaceId?': type('string').describe(
          'Represents a link to a quick preview of a workspace.',
        ),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathResolveConflict: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
        'fingerprint?': 'string',
        'changeStatus?': type(
          "'changeStatusUnspecified' | 'none' | 'added' | 'deleted' | 'updated'",
        ).describe('Represents how the entity has been changed in the workspace.'),
        'client?': ClientSchema.describe('The client being represented by the entity.'),
        'folder?': FolderSchema.describe('The folder being represented by the entity.'),
        'tag?': TagSchema.describe('The tag being represented by the entity.'),
        'trigger?': TriggerSchema.describe('The trigger being represented by the entity.'),
        'variable?': VariableSchema.describe('The variable being represented by the entity.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathRevert: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
        'fingerprint?': 'string',
      }),
    )
    .output(RevertZoneResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathSetLatest: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
      }),
    )
    .output(ContainerVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2PathSnippet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
      }),
    )
    .output(GetContainerSnippetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathSync: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
      }),
    )
    .output(SyncWorkspaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathUndelete: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        path: 'string',
      }),
    )
    .output(ContainerVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
