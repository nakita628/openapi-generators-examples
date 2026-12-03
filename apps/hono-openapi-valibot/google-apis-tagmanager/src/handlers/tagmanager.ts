import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClientSchema,
  ContainerSchema,
  ContainerVersionSchema,
  ContainerVersionHeaderSchema,
  CreateBuiltInVariableResponseSchema,
  CreateContainerVersionRequestVersionOptionsSchema,
  CreateContainerVersionResponseSchema,
  CustomTemplateSchema,
  DestinationSchema,
  EntitySchema,
  EnvironmentSchema,
  FolderSchema,
  FolderEntitiesSchema,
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
  PublishContainerVersionResponseSchema,
  QuickPreviewResponseSchema,
  RevertBuiltInVariableResponseSchema,
  RevertZoneResponseSchema,
  SyncWorkspaceResponseSchema,
  TagSchema,
  TriggerSchema,
  UserPermissionSchema,
  VariableSchema,
  WorkspaceSchema,
  ZoneSchema,
} from '../components'

export const tagmanagerHandler = new Hono()
  .get(
    '/tagmanager/v2/accounts',
    describeRoute({
      description: 'Lists all GTM Accounts that a user has access to.',
      operationId: 'tagmanager.accounts.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListAccountsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.manage.accounts'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.manage.accounts'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/accounts/containers:lookup',
    describeRoute({
      description: 'Looks up a Container by destination ID.',
      operationId: 'tagmanager.accounts.containers.lookup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContainerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/built_in_variables',
    describeRoute({
      description: 'Lists all the enabled Built-In Variables of a GTM Container.',
      operationId: 'tagmanager.accounts.containers.workspaces.built_in_variables.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListEnabledBuiltInVariablesResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:parent/built_in_variables',
    describeRoute({
      description: 'Creates one or more GTM Built-In Variables.',
      operationId: 'tagmanager.accounts.containers.workspaces.built_in_variables.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CreateBuiltInVariableResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/clients',
    describeRoute({
      description: 'Lists all GTM Clients of a GTM container workspace.',
      operationId: 'tagmanager.accounts.containers.workspaces.clients.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListClientsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:parent/clients',
    describeRoute({
      description: 'Creates a GTM Client.',
      operationId: 'tagmanager.accounts.containers.workspaces.clients.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClientSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', ClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/containers',
    describeRoute({
      description: 'Lists all Containers that belongs to a GTM Account.',
      operationId: 'tagmanager.accounts.containers.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListContainersResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:parent/containers',
    describeRoute({
      description: 'Creates a Container.',
      operationId: 'tagmanager.accounts.containers.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContainerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', ContainerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/destinations',
    describeRoute({
      description: 'Lists all Destinations linked to a GTM Container.',
      operationId: 'tagmanager.accounts.containers.destinations.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListDestinationsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:parent/destinations:link',
    describeRoute({
      description:
        'Adds a Destination to this Container and removes it from the Container to which it is currently linked.',
      operationId: 'tagmanager.accounts.containers.destinations.link',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DestinationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/environments',
    describeRoute({
      description: 'Lists all GTM Environments of a GTM Container.',
      operationId: 'tagmanager.accounts.containers.environments.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListEnvironmentsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:parent/environments',
    describeRoute({
      description: 'Creates a GTM Environment.',
      operationId: 'tagmanager.accounts.containers.environments.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnvironmentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', EnvironmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/folders',
    describeRoute({
      description: 'Lists all GTM Folders of a Container.',
      operationId: 'tagmanager.accounts.containers.workspaces.folders.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListFoldersResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:parent/folders',
    describeRoute({
      description: 'Creates a GTM Folder.',
      operationId: 'tagmanager.accounts.containers.workspaces.folders.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FolderSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', FolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/gtag_config',
    describeRoute({
      description: 'Lists all Google tag configs in a Container.',
      operationId: 'tagmanager.accounts.containers.workspaces.gtag_config.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListGtagConfigResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:parent/gtag_config',
    describeRoute({
      description: 'Creates a Google tag config.',
      operationId: 'tagmanager.accounts.containers.workspaces.gtag_config.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GtagConfigSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', GtagConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/tags',
    describeRoute({
      description: 'Lists all GTM Tags of a Container.',
      operationId: 'tagmanager.accounts.containers.workspaces.tags.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListTagsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:parent/tags',
    describeRoute({
      description: 'Creates a GTM Tag.',
      operationId: 'tagmanager.accounts.containers.workspaces.tags.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/templates',
    describeRoute({
      description: 'Lists all GTM Templates of a GTM container workspace.',
      operationId: 'tagmanager.accounts.containers.workspaces.templates.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListTemplatesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:parent/templates',
    describeRoute({
      description: 'Creates a GTM Custom Template.',
      operationId: 'tagmanager.accounts.containers.workspaces.templates.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomTemplateSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', CustomTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/triggers',
    describeRoute({
      description: 'Lists all GTM Triggers of a Container.',
      operationId: 'tagmanager.accounts.containers.workspaces.triggers.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListTriggersResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:parent/triggers',
    describeRoute({
      description: 'Creates a GTM Trigger.',
      operationId: 'tagmanager.accounts.containers.workspaces.triggers.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TriggerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', TriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/user_permissions',
    describeRoute({
      description:
        'List all users that have access to the account along with Account and Container user access granted to each of them.',
      operationId: 'tagmanager.accounts.user_permissions.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListUserPermissionsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:parent/user_permissions',
    describeRoute({
      description: "Creates a user's Account & Container access.",
      operationId: 'tagmanager.accounts.user_permissions.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserPermissionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', UserPermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/variables',
    describeRoute({
      description: 'Lists all GTM Variables of a Container.',
      operationId: 'tagmanager.accounts.containers.workspaces.variables.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListVariablesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:parent/variables',
    describeRoute({
      description: 'Creates a GTM Variable.',
      operationId: 'tagmanager.accounts.containers.workspaces.variables.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VariableSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/version_headers',
    describeRoute({
      description: 'Lists all Container Versions of a GTM Container.',
      operationId: 'tagmanager.accounts.containers.version_headers.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListContainerVersionsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containerversions'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containerversions'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/version_headers:latest',
    describeRoute({
      description: 'Gets the latest container version header',
      operationId: 'tagmanager.accounts.containers.version_headers.latest',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContainerVersionHeaderSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/versions:live',
    describeRoute({
      description: 'Gets the live (i.e. published) container version',
      operationId: 'tagmanager.accounts.containers.versions.live',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContainerVersionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/workspaces',
    describeRoute({
      description: 'Lists all Workspaces that belong to a GTM Container.',
      operationId: 'tagmanager.accounts.containers.workspaces.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListWorkspacesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:parent/workspaces',
    describeRoute({
      description: 'Creates a Workspace.',
      operationId: 'tagmanager.accounts.containers.workspaces.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WorkspaceSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', WorkspaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:parent/zones',
    describeRoute({
      description: 'Lists all GTM Zones of a GTM container workspace.',
      operationId: 'tagmanager.accounts.containers.workspaces.zones.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListZonesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:parent/zones',
    describeRoute({
      description: 'Creates a GTM Zone.',
      operationId: 'tagmanager.accounts.containers.workspaces.zones.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ZoneSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', ZoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:path',
    describeRoute({
      description: "Gets a user's Account & Container access.",
      operationId: 'tagmanager.accounts.user_permissions.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserPermissionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tagmanager/v2/:path',
    describeRoute({
      description: "Updates a user's Account & Container access.",
      operationId: 'tagmanager.accounts.user_permissions.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserPermissionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', UserPermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tagmanager/v2/:path',
    describeRoute({
      description:
        'Removes a user from the account, revoking access to it and all of its containers.',
      operationId: 'tagmanager.accounts.user_permissions.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:path/built_in_variables:revert',
    describeRoute({
      description: 'Reverts changes to a GTM Built-In Variables in a GTM Workspace.',
      operationId: 'tagmanager.accounts.containers.workspaces.built_in_variables.revert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(RevertBuiltInVariableResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:path/status',
    describeRoute({
      description: 'Finds conflicting and modified entities in the workspace.',
      operationId: 'tagmanager.accounts.containers.workspaces.getStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetWorkspaceStatusResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:path:combine',
    describeRoute({
      description: 'Combines Containers.',
      operationId: 'tagmanager.accounts.containers.combine',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContainerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:path:create_version',
    describeRoute({
      description:
        'Creates a Container Version from the entities present in the workspace, deletes the workspace, and sets the base container version to the newly created version.',
      operationId: 'tagmanager.accounts.containers.workspaces.create_version',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CreateContainerVersionResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containerversions'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containerversions'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', CreateContainerVersionRequestVersionOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:path:entities',
    describeRoute({
      description: 'List all entities in a GTM Folder.',
      operationId: 'tagmanager.accounts.containers.workspaces.folders.entities',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FolderEntitiesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:path:move_entities_to_folder',
    describeRoute({
      description: 'Moves entities to a GTM Folder.',
      operationId: 'tagmanager.accounts.containers.workspaces.folders.move_entities_to_folder',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', FolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:path:move_tag_id',
    describeRoute({
      description: 'Move Tag ID out of a Container.',
      operationId: 'tagmanager.accounts.containers.move_tag_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContainerSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:path:publish',
    describeRoute({
      description: 'Publishes a Container Version.',
      operationId: 'tagmanager.accounts.containers.versions.publish',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PublishContainerVersionResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.publish'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.publish'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:path:quick_preview',
    describeRoute({
      description:
        'Quick previews a workspace by creating a fake container version from all entities in the provided workspace.',
      operationId: 'tagmanager.accounts.containers.workspaces.quick_preview',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QuickPreviewResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containerversions'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containerversions'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:path:reauthorize',
    describeRoute({
      description: 'Re-generates the authorization code for a GTM Environment.',
      operationId: 'tagmanager.accounts.containers.environments.reauthorize',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnvironmentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.publish'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.publish'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', EnvironmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:path:resolve_conflict',
    describeRoute({
      description:
        'Resolves a merge conflict for a workspace entity by updating it to the resolved entity passed in the request.',
      operationId: 'tagmanager.accounts.containers.workspaces.resolve_conflict',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', EntitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:path:revert',
    describeRoute({
      description: 'Reverts changes to a GTM Zone in a GTM Workspace.',
      operationId: 'tagmanager.accounts.containers.workspaces.zones.revert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RevertZoneResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:path:set_latest',
    describeRoute({
      description:
        'Sets the latest version used for synchronization of workspaces when detecting conflicts and errors.',
      operationId: 'tagmanager.accounts.containers.versions.set_latest',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContainerVersionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tagmanager/v2/:path:snippet',
    describeRoute({
      description: 'Gets the tagging snippet for a Container.',
      operationId: 'tagmanager.accounts.containers.snippet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetContainerSnippetResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:path:sync',
    describeRoute({
      description:
        'Syncs a workspace to the latest container version by updating all unmodified workspace entities and displaying conflicts for modified entities.',
      operationId: 'tagmanager.accounts.containers.workspaces.sync',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SyncWorkspaceResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tagmanager/v2/:path:undelete',
    describeRoute({
      description: 'Undeletes a Container Version.',
      operationId: 'tagmanager.accounts.containers.versions.undelete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContainerVersionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containerversions'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containerversions'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
