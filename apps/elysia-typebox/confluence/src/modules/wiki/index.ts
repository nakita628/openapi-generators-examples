import { Elysia, t } from 'elysia'
import {
  AccountIdSchema,
  AccountIdEmailRecordSchema,
  AccountIdEmailRecordArraySchema,
  AffectedObjectSchema,
  AsyncContentBodySchema,
  AsyncContentBodyArraySchema,
  AsyncIdSchema,
  AsyncIdArraySchema,
  AttachmentPropertiesUpdateBodySchema,
  AuditRecordSchema,
  AuditRecordArraySchema,
  AuditRecordCreateSchema,
  AvailableContentStatesSchema,
  BlueprintTemplateSchema,
  BlueprintTemplateArraySchema,
  BreadcrumbSchema,
  BulkContentBodyConversionInputSchema,
  BulkUserLookupSchema,
  BulkUserLookupArraySchema,
  ButtonLookAndFeelSchema,
  ChangedValueSchema,
  ContainerSchema,
  ContainerLookAndFeelSchema,
  ContainerSummarySchema,
  ContentSchema,
  ContentArraySchema,
  ContentBlueprintDraftSchema,
  ContentBodySchema,
  ContentBodyConversionInputSchema,
  ContentBodyCreateSchema,
  ContentChildTypeSchema,
  ContentChildrenSchema,
  ContentHistorySchema,
  ContentIdSchema,
  ContentLookAndFeelSchema,
  ContentMetadataSchema,
  ContentPermissionRequestSchema,
  ContentRestrictionSchema,
  ContentRestrictionAddOrUpdateArraySchema,
  ContentRestrictionArraySchema,
  ContentRestrictionGroupInputSchema,
  ContentRestrictionUpdateSchema,
  ContentRestrictionUserInputSchema,
  ContentStateSchema,
  ContentStateResponseSchema,
  ContentStateRestInputSchema,
  ContentStateSettingsSchema,
  ContentTemplateSchema,
  ContentTemplateArraySchema,
  ContentTemplateBodySchema,
  ContentTemplateBodyCreateSchema,
  ContentTemplateCreateSchema,
  ContentTemplateUpdateSchema,
  CopyPageHierarchyRequestSchema,
  CopyPageHierarchyTitleOptionsSchema,
  CopyPageRequestSchema,
  CopyPageRequestDestinationSchema,
  EmbeddableSchema,
  EmbeddedContentSchema,
  GenericAccountIdSchema,
  GenericLinksSchema,
  GenericUserKeySchema,
  GenericUserNameSchema,
  GroupSchema,
  GroupArraySchema,
  GroupArrayWithLinksSchema,
  GroupCreateSchema,
  GroupNameSchema,
  HeaderLookAndFeelSchema,
  HorizontalHeaderLookAndFeelSchema,
  IconSchema,
  LabelSchema,
  LabelArraySchema,
  LabelCreateSchema,
  LabelCreateArraySchema,
  LabelDetailsSchema,
  LabeledContentSchema,
  LabeledContentPageResponseSchema,
  LabeledContentTypeSchema,
  LongTaskSchema,
  LongTaskStatusSchema,
  LongTaskStatusArraySchema,
  LongTaskStatusWithLinksSchema,
  LookAndFeelSchema,
  LookAndFeelSelectionSchema,
  LookAndFeelSettingsSchema,
  LookAndFeelWithLinksSchema,
  MacroInstanceSchema,
  MenusLookAndFeelSchema,
  MessageSchema,
  NavigationLookAndFeelSchema,
  OperationCheckResultSchema,
  PermissionCheckResponseSchema,
  PermissionSubjectSchema,
  PermissionSubjectWithGroupIdSchema,
  RelationSchema,
  RelationArraySchema,
  RelationDataSchema,
  RetentionPeriodSchema,
  ScreenLookAndFeelSchema,
  SearchFieldLookAndFeelSchema,
  SearchPageResponseSearchResultSchema,
  SearchResultSchema,
  SpaceSchema,
  SpaceCreateSchema,
  SpaceDescriptionSchema,
  SpaceDescriptionCreateSchema,
  SpacePermissionSchema,
  SpacePermissionCreateSchema,
  SpacePermissionCustomContentSchema,
  SpacePermissionRequestSchema,
  SpacePermissionV2Schema,
  SpaceSettingsSchema,
  SpaceSettingsUpdateSchema,
  SpaceUpdateSchema,
  SpaceWatchSchema,
  SpaceWatchArraySchema,
  SuperBatchWebResourcesSchema,
  SystemInfoEntitySchema,
  ThemeSchema,
  ThemeArraySchema,
  ThemeNoLinksSchema,
  ThemeUpdateSchema,
  TopNavigationLookAndFeelSchema,
  UserSchema,
  UserAnonymousSchema,
  UserArraySchema,
  UserDetailsSchema,
  UserPropertySchema,
  UserPropertyCreateSchema,
  UserPropertyKeyArraySchema,
  UserPropertyUpdateSchema,
  UserWatchSchema,
  UsersUserKeysSchema,
  VersionSchema,
  VersionRestoreSchema,
  WatchSchema,
  WatchArraySchema,
  WatchUserSchema,
  WebResourceDependenciesSchema,
} from '../../components/schemas'
import { WikiModel } from './model'

export const wiki = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AccountIdEmailRecord: AccountIdEmailRecordSchema,
    AccountIdEmailRecordArray: AccountIdEmailRecordArraySchema,
    AffectedObject: AffectedObjectSchema,
    AsyncContentBody: AsyncContentBodySchema,
    AsyncContentBodyArray: AsyncContentBodyArraySchema,
    AsyncId: AsyncIdSchema,
    AsyncIdArray: AsyncIdArraySchema,
    AttachmentPropertiesUpdateBody: AttachmentPropertiesUpdateBodySchema,
    AuditRecord: AuditRecordSchema,
    AuditRecordArray: AuditRecordArraySchema,
    AuditRecordCreate: AuditRecordCreateSchema,
    AvailableContentStates: AvailableContentStatesSchema,
    BlueprintTemplate: BlueprintTemplateSchema,
    BlueprintTemplateArray: BlueprintTemplateArraySchema,
    Breadcrumb: BreadcrumbSchema,
    BulkContentBodyConversionInput: BulkContentBodyConversionInputSchema,
    BulkUserLookup: BulkUserLookupSchema,
    BulkUserLookupArray: BulkUserLookupArraySchema,
    ButtonLookAndFeel: ButtonLookAndFeelSchema,
    ChangedValue: ChangedValueSchema,
    Container: ContainerSchema,
    ContainerLookAndFeel: ContainerLookAndFeelSchema,
    ContainerSummary: ContainerSummarySchema,
    Content: ContentSchema,
    ContentArray: ContentArraySchema,
    ContentBlueprintDraft: ContentBlueprintDraftSchema,
    ContentBody: ContentBodySchema,
    ContentBodyConversionInput: ContentBodyConversionInputSchema,
    ContentBodyCreate: ContentBodyCreateSchema,
    ContentChildType: ContentChildTypeSchema,
    ContentChildren: ContentChildrenSchema,
    ContentHistory: ContentHistorySchema,
    ContentId: ContentIdSchema,
    ContentLookAndFeel: ContentLookAndFeelSchema,
    ContentMetadata: ContentMetadataSchema,
    ContentPermissionRequest: ContentPermissionRequestSchema,
    ContentRestriction: ContentRestrictionSchema,
    ContentRestrictionAddOrUpdateArray: ContentRestrictionAddOrUpdateArraySchema,
    ContentRestrictionArray: ContentRestrictionArraySchema,
    ContentRestrictionGroupInput: ContentRestrictionGroupInputSchema,
    ContentRestrictionUpdate: ContentRestrictionUpdateSchema,
    ContentRestrictionUserInput: ContentRestrictionUserInputSchema,
    ContentState: ContentStateSchema,
    ContentStateResponse: ContentStateResponseSchema,
    ContentStateRestInput: ContentStateRestInputSchema,
    ContentStateSettings: ContentStateSettingsSchema,
    ContentTemplate: ContentTemplateSchema,
    ContentTemplateArray: ContentTemplateArraySchema,
    ContentTemplateBody: ContentTemplateBodySchema,
    ContentTemplateBodyCreate: ContentTemplateBodyCreateSchema,
    ContentTemplateCreate: ContentTemplateCreateSchema,
    ContentTemplateUpdate: ContentTemplateUpdateSchema,
    CopyPageHierarchyRequest: CopyPageHierarchyRequestSchema,
    CopyPageHierarchyTitleOptions: CopyPageHierarchyTitleOptionsSchema,
    CopyPageRequest: CopyPageRequestSchema,
    CopyPageRequestDestination: CopyPageRequestDestinationSchema,
    Embeddable: EmbeddableSchema,
    EmbeddedContent: EmbeddedContentSchema,
    GenericAccountId: GenericAccountIdSchema,
    GenericLinks: GenericLinksSchema,
    GenericUserKey: GenericUserKeySchema,
    GenericUserName: GenericUserNameSchema,
    Group: GroupSchema,
    GroupArray: GroupArraySchema,
    GroupArrayWithLinks: GroupArrayWithLinksSchema,
    GroupCreate: GroupCreateSchema,
    GroupName: GroupNameSchema,
    HeaderLookAndFeel: HeaderLookAndFeelSchema,
    HorizontalHeaderLookAndFeel: HorizontalHeaderLookAndFeelSchema,
    Icon: IconSchema,
    Label: LabelSchema,
    LabelArray: LabelArraySchema,
    LabelCreate: LabelCreateSchema,
    LabelCreateArray: LabelCreateArraySchema,
    LabelDetails: LabelDetailsSchema,
    LabeledContent: LabeledContentSchema,
    LabeledContentPageResponse: LabeledContentPageResponseSchema,
    LabeledContentType: LabeledContentTypeSchema,
    LongTask: LongTaskSchema,
    LongTaskStatus: LongTaskStatusSchema,
    LongTaskStatusArray: LongTaskStatusArraySchema,
    LongTaskStatusWithLinks: LongTaskStatusWithLinksSchema,
    LookAndFeel: LookAndFeelSchema,
    LookAndFeelSelection: LookAndFeelSelectionSchema,
    LookAndFeelSettings: LookAndFeelSettingsSchema,
    LookAndFeelWithLinks: LookAndFeelWithLinksSchema,
    MacroInstance: MacroInstanceSchema,
    MenusLookAndFeel: MenusLookAndFeelSchema,
    Message: MessageSchema,
    NavigationLookAndFeel: NavigationLookAndFeelSchema,
    OperationCheckResult: OperationCheckResultSchema,
    PermissionCheckResponse: PermissionCheckResponseSchema,
    PermissionSubject: PermissionSubjectSchema,
    PermissionSubjectWithGroupId: PermissionSubjectWithGroupIdSchema,
    Relation: RelationSchema,
    RelationArray: RelationArraySchema,
    RelationData: RelationDataSchema,
    RetentionPeriod: RetentionPeriodSchema,
    ScreenLookAndFeel: ScreenLookAndFeelSchema,
    SearchFieldLookAndFeel: SearchFieldLookAndFeelSchema,
    SearchPageResponseSearchResult: SearchPageResponseSearchResultSchema,
    SearchResult: SearchResultSchema,
    Space: SpaceSchema,
    SpaceCreate: SpaceCreateSchema,
    SpaceDescription: SpaceDescriptionSchema,
    SpaceDescriptionCreate: SpaceDescriptionCreateSchema,
    SpacePermission: SpacePermissionSchema,
    SpacePermissionCreate: SpacePermissionCreateSchema,
    SpacePermissionCustomContent: SpacePermissionCustomContentSchema,
    SpacePermissionRequest: SpacePermissionRequestSchema,
    SpacePermissionV2: SpacePermissionV2Schema,
    SpaceSettings: SpaceSettingsSchema,
    SpaceSettingsUpdate: SpaceSettingsUpdateSchema,
    SpaceUpdate: SpaceUpdateSchema,
    SpaceWatch: SpaceWatchSchema,
    SpaceWatchArray: SpaceWatchArraySchema,
    SuperBatchWebResources: SuperBatchWebResourcesSchema,
    SystemInfoEntity: SystemInfoEntitySchema,
    Theme: ThemeSchema,
    ThemeArray: ThemeArraySchema,
    ThemeNoLinks: ThemeNoLinksSchema,
    ThemeUpdate: ThemeUpdateSchema,
    TopNavigationLookAndFeel: TopNavigationLookAndFeelSchema,
    User: UserSchema,
    UserAnonymous: UserAnonymousSchema,
    UserArray: UserArraySchema,
    UserDetails: UserDetailsSchema,
    UserProperty: UserPropertySchema,
    UserPropertyCreate: UserPropertyCreateSchema,
    UserPropertyKeyArray: UserPropertyKeyArraySchema,
    UserPropertyUpdate: UserPropertyUpdateSchema,
    UserWatch: UserWatchSchema,
    UsersUserKeys: UsersUserKeysSchema,
    Version: VersionSchema,
    VersionRestore: VersionRestoreSchema,
    Watch: WatchSchema,
    WatchArray: WatchArraySchema,
    WatchUser: WatchUserSchema,
    WebResourceDependencies: WebResourceDependenciesSchema,
  })
  .get('/wiki/rest/api/audit', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getAuditRecordsQuery,
    response: { 200: 'AuditRecordArray', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Audit'],
      summary: 'Get audit records',
      description:
        "Returns all records in the audit log, optionally for a certain date range.\nThis contains information about events like space exports, group membership\nchanges, app installations, etc. For more information, see\n[Audit log](https://confluence.atlassian.com/confcloud/audit-log-802164269.html)\nin the Confluence administrator's guide.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
      operationId: 'getAuditRecords',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:audit-log:confluence'] }],
    },
  })
  .post('/wiki/rest/api/audit', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuditRecordCreate',
    response: { 200: 'AuditRecord', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Audit'],
      summary: 'Create audit record',
      description:
        "Creates a record in the audit log.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
      operationId: 'createAuditRecord',
      security: [
        { basicAuth: [] },
        { oAuthDefinitions: ['read:audit-log:confluence', 'write:audit-log:confluence'] },
      ],
    },
  })
  .get('/wiki/rest/api/audit/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.exportAuditRecordsQuery,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Audit'],
      summary: 'Export audit records',
      description:
        "Exports audit records as a CSV file or ZIP file.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
      operationId: 'exportAuditRecords',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:audit-log:confluence'] }],
    },
  })
  .get('/wiki/rest/api/audit/retention', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RetentionPeriod', 403: t.Void() },
    detail: {
      tags: ['Audit'],
      summary: 'Get retention period',
      description:
        "Returns the retention period for records in the audit log. The retention\nperiod is how long an audit record is kept for, from creation date until\nit is deleted.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
      operationId: 'getRetentionPeriod',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:audit-log:confluence'] }],
    },
  })
  .put('/wiki/rest/api/audit/retention', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RetentionPeriod',
    response: { 200: 'RetentionPeriod', 403: t.Void() },
    detail: {
      tags: ['Audit'],
      summary: 'Set retention period',
      description:
        "Sets the retention period for records in the audit log. The retention period\ncan be set to a maximum of 1 year.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
      operationId: 'setRetentionPeriod',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:audit-log:confluence'] }],
    },
  })
  .get('/wiki/rest/api/audit/since', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getAuditRecordsForTimePeriodQuery,
    response: { 200: 'AuditRecordArray', 403: t.Void() },
    detail: {
      tags: ['Audit'],
      summary: 'Get audit records for time period',
      description:
        "Returns records from the audit log, for a time period back from the current\ndate. For example, you can use this method to get the last 3 months of records.\n\nThis contains information about events like space exports, group membership\nchanges, app installations, etc. For more information, see\n[Audit log](https://confluence.atlassian.com/confcloud/audit-log-802164269.html)\nin the Confluence administrator's guide.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission.",
      operationId: 'getAuditRecordsForTimePeriod',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:audit-log:confluence'] }],
    },
  })
  .post('/wiki/rest/api/content/archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: WikiModel.archivePagesBody,
    response: { 202: 'LongTask', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Content'],
      summary: 'Archive pages',
      description:
        "Archives a list of pages. The pages to be archived are specified as a list of content IDs.\nThis API accepts the archival request and returns a task ID.\nThe archival process happens asynchronously.\nUse the /longtask/<taskId> REST API to get the copy task status.\n\nEach content ID needs to resolve to page objects that are not already in an archived state.\nThe content IDs need not belong to the same space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Archive' permission for each of the pages in the corresponding space it belongs to.",
      operationId: 'archivePages',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .put('/wiki/rest/api/content/blueprint/instance/:draftId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.publishSharedDraftParams,
    query: WikiModel.publishSharedDraftQuery,
    body: 'ContentBlueprintDraft',
    response: { 200: 'Content', 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Content'],
      summary: 'Publish shared draft',
      description:
        "Publishes a shared draft of a page created from a blueprint.\n\nBy default, the following objects are expanded: `body.storage`, `history`, `space`, `version`, `ancestors`.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the draft and 'Add' permission for the space that\nthe content will be created in.",
      operationId: 'publishSharedDraft',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .post('/wiki/rest/api/content/blueprint/instance/:draftId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.publishLegacyDraftParams,
    query: WikiModel.publishLegacyDraftQuery,
    body: 'ContentBlueprintDraft',
    response: { 200: 'Content', 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Content'],
      summary: 'Publish legacy draft',
      description:
        "Publishes a legacy draft of a page created from a blueprint. Legacy drafts\nwill eventually be removed in favor of shared drafts. For now, this method\nworks the same as [Publish shared draft](#api-content-blueprint-instance-draftId-put).\n\nBy default, the following objects are expanded: `body.storage`, `history`, `space`, `version`, `ancestors`.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the draft and 'Add' permission for the space that\nthe content will be created in.",
      operationId: 'publishLegacyDraft',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .get('/wiki/rest/api/content/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.searchContentByCQLQuery,
    response: { 200: 'ContentArray', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Content'],
      summary: 'Search content by CQL',
      description:
        'Returns the list of content that matches a Confluence Query Language\n(CQL) query. For information on CQL, see:\n[Advanced searching using CQL](https://developer.atlassian.com/cloud/confluence/advanced-searching-using-cql/).\n\nExample initial call:\n```\n/wiki/rest/api/content/search?cql=type=page&limit=25\n```\n\nExample response:\n```\n{\n  "results": [\n    { ... },\n    { ... },\n    ...\n    { ... }\n  ],\n  "limit": 25,\n  "size": 25,\n  ...\n  "_links": {\n    "base": "<url>",\n    "context": "<url>",\n    "next": "/rest/api/content/search?cql=type=page&limit=25&cursor=raNDoMsTRiNg",\n    "self": "<url>"\n  }\n}\n```\n\nWhen additional results are available, returns `next` and `prev` URLs to retrieve them in subsequent calls. The URLs each contain a cursor that points to the appropriate set of results. Use `limit` to specify the number of results returned in each call.\nExample subsequent call (taken from example response):\n```\n/wiki/rest/api/content/search?cql=type=page&limit=25&cursor=raNDoMsTRiNg\n```\nThe response to this will have a `prev` URL similar to the `next` in the example response.\n\nIf the expand query parameter is used with the `body.export_view` and/or `body.styled_view` properties, then the query limit parameter will be restricted to a maximum value of 25.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site (\'Can use\' global permission).\nOnly content that the user has permission to view will be returned.',
      operationId: 'searchContentByCQL',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['search:confluence'] }],
    },
  })
  .delete('/wiki/rest/api/content/:pageId/pageTree', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.deletePageTreeParams,
    response: { 202: 'LongTask', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Experimental'],
      summary: 'Delete page tree',
      description:
        'Moves a pagetree rooted at a page to the space\'s trash:\n\n- If the content\'s type is `page` and its status is `current`, it will be trashed including\nall its descendants.\n- For every other combination of content type and status, this API is not supported.\n\nThis API accepts the pageTree delete request and returns a task ID.\nThe delete process happens asynchronously.\n\n Response example:\n <pre><code>\n {\n      "id" : "1180606",\n      "links" : {\n           "status" : "/rest/api/longtask/1180606"\n      }\n }\n </code></pre>\n Use the `/longtask/<taskId>` REST API to get the copy task status.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n\'Delete\' permission for the space that the content is in.',
      operationId: 'deletePageTree',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .put('/wiki/rest/api/content/:pageId/move/:position/:targetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.movePageParams,
    response: { 200: WikiModel.movePageResponse200, 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content - children and descendants'],
      summary: 'Move a page to a new location relative to a target page',
      description:
        'Move a page to a new location relative to a target page:\n\n* `before` - move the page under the same parent as the target, before the target in the list of children\n* `after` - move the page under the same parent as the target, after the target in the list of children\n* `append` - move the page to be a child of the target\n\nCaution: This API can move pages to the top level of a space. Top-level pages are difficult to find in the UI\nbecause they do not show up in the page tree display. To avoid this, never use `before` or `after` positions\nwhen the `targetId` is a top-level page.',
      operationId: 'movePage',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .put('/wiki/rest/api/content/:pageId/child/attachment', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.createOrUpdateAttachmentsParams,
    query: WikiModel.createOrUpdateAttachmentsQuery,
    body: WikiModel.createOrUpdateAttachmentsBody,
    response: { 200: 'ContentArray', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content - attachments'],
      summary: 'Create or update attachment',
      description:
        "Adds an attachment to a piece of content. If the attachment already exists\nfor the content, then the attachment is updated (i.e. a new version of the\nattachment is created).\n\nNote, you must set a `X-Atlassian-Token: nocheck` header on the request\nfor this method, otherwise it will be blocked. This protects against XSRF\nattacks, which is necessary as this method accepts multipart/form-data.\n\nThe media type 'multipart/form-data' is defined in [RFC 7578](https://www.ietf.org/rfc/rfc7578.txt).\nMost client libraries have classes that make it easier to implement\nmultipart posts, like the [MultipartEntityBuilder](https://hc.apache.org/httpcomponents-client-5.1.x/current/httpclient5/apidocs/)\nJava class provided by Apache HTTP Components.\n\nNote, according to [RFC 7578](https://tools.ietf.org/html/rfc7578#section-4.5),\nin the case where the form data is text,\nthe charset parameter for the \"text/plain\" Content-Type may be used to\nindicate the character encoding used in that part. In the case of this\nAPI endpoint, the `comment` body parameter should be sent with `type=text/plain`\nand `charset=utf-8` values. This will force the charset to be UTF-8.\n\nExample: This curl command attaches a file ('example.txt') to a piece of\ncontent (id='123') with a comment and `minorEdits`=true. If the 'example.txt'\nfile already exists, it will update it with a new version of the attachment.\n\n``` bash\ncurl -D- \\\n  -u admin:admin \\\n  -X PUT \\\n  -H 'X-Atlassian-Token: nocheck' \\\n  -F 'file=@\"example.txt\"' \\\n  -F 'minorEdit=\"true\"' \\\n  -F 'comment=\"Example attachment comment\"; type=text/plain; charset=utf-8' \\\n  http://myhost/rest/api/content/123/child/attachment\n```\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.",
      operationId: 'createOrUpdateAttachments',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-file'] }],
    },
  })
  .post('/wiki/rest/api/content/:pageId/child/attachment', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.createAttachmentParams,
    query: WikiModel.createAttachmentQuery,
    body: WikiModel.createAttachmentBody,
    response: { 200: 'ContentArray', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content - attachments'],
      summary: 'Create attachment',
      description:
        "Adds an attachment to a piece of content. This method only adds a new\nattachment. If you want to update an existing attachment, use\n[Create or update attachments](#api-content-id-child-attachment-put).\n\nNote, you must set a `X-Atlassian-Token: nocheck` header on the request\nfor this method, otherwise it will be blocked. This protects against XSRF\nattacks, which is necessary as this method accepts multipart/form-data.\n\nThe media type 'multipart/form-data' is defined in [RFC 7578](https://www.ietf.org/rfc/rfc7578.txt).\nMost client libraries have classes that make it easier to implement\nmultipart posts, like the [MultipartEntityBuilder](https://hc.apache.org/httpcomponents-client-5.1.x/current/httpclient5/apidocs/)\nJava class provided by Apache HTTP Components.\n\nNote, according to [RFC 7578](https://tools.ietf.org/html/rfc7578#section-4.5),\nin the case where the form data is text,\nthe charset parameter for the \"text/plain\" Content-Type may be used to\nindicate the character encoding used in that part. In the case of this\nAPI endpoint, the `comment` body parameter should be sent with `type=text/plain`\nand `charset=utf-8` values. This will force the charset to be UTF-8.\n\nExample: This curl command attaches a file ('example.txt') to a container\n(id='123') with a comment and `minorEdits`=true.\n\n``` bash\ncurl -D- \\\n  -u admin:admin \\\n  -X POST \\\n  -H 'X-Atlassian-Token: nocheck' \\\n  -F 'file=@\"example.txt\"' \\\n  -F 'minorEdit=\"true\"' \\\n  -F 'comment=\"Example attachment comment\"; type=text/plain; charset=utf-8' \\\n  https://myhost/wiki/rest/api/content/123/child/attachment\n```\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.",
      operationId: 'createAttachment',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-file'] }],
    },
  })
  .put('/wiki/rest/api/content/:pageId/child/attachment/:attachmentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.updateAttachmentPropertiesParams,
    body: 'AttachmentPropertiesUpdateBody',
    response: { 200: 'Content', 400: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Content - attachments'],
      summary: 'Update attachment properties',
      description:
        'Updates the attachment properties, i.e. the non-binary data of an attachment\nlike the filename, media-type, comment, and parent container.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
      operationId: 'updateAttachmentProperties',
      security: [
        { basicAuth: [] },
        { oAuthDefinitions: ['write:confluence-file', 'write:confluence-props'] },
      ],
    },
  })
  .post(
    '/wiki/rest/api/content/:pageId/child/attachment/:attachmentId/data',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.updateAttachmentDataParams,
      body: WikiModel.updateAttachmentDataBody,
      response: { 200: 'Content', 400: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Content - attachments'],
        summary: 'Update attachment data',
        description:
          "Updates the binary data of an attachment, given the attachment ID, and\noptionally the comment and the minor edit field.\n\nThis method is essentially the same as [Create or update attachments](#api-content-id-child-attachment-put),\nexcept that it matches the attachment ID rather than the name.\n\nNote, you must set a `X-Atlassian-Token: nocheck` header on the request\nfor this method, otherwise it will be blocked. This protects against XSRF\nattacks, which is necessary as this method accepts multipart/form-data.\n\nThe media type 'multipart/form-data' is defined in [RFC 7578](https://www.ietf.org/rfc/rfc7578.txt).\nMost client libraries have classes that make it easier to implement\nmultipart posts, like the [MultipartEntityBuilder](https://hc.apache.org/httpcomponents-client-5.1.x/current/httpclient5/apidocs/)\nJava class provided by Apache HTTP Components.\n\nNote, according to [RFC 7578](https://tools.ietf.org/html/rfc7578#section-4.5),\nin the case where the form data is text,\nthe charset parameter for the \"text/plain\" Content-Type may be used to\nindicate the character encoding used in that part. In the case of this\nAPI endpoint, the `comment` body parameter should be sent with `type=text/plain`\nand `charset=utf-8` values. This will force the charset to be UTF-8.\n\nExample: This curl command updates an attachment (id='att456') that is attached\nto a piece of content (id='123') with a comment and `minorEdits`=true.\n\n``` bash\ncurl -D- \\\n  -u admin:admin \\\n  -X POST \\\n  -H 'X-Atlassian-Token: nocheck' \\\n  -F 'file=@\"example.txt\"' \\\n  -F 'minorEdit=\"true\"' \\\n  -F 'comment=\"Example attachment comment\"; type=text/plain; charset=utf-8' \\\n  http://myhost/rest/api/content/123/child/attachment/att456/data\n```\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.",
        operationId: 'updateAttachmentData',
        security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-file'] }],
      },
    },
  )
  .get(
    '/wiki/rest/api/content/:pageId/child/attachment/:attachmentId/download',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.downloadAttatchmentParams,
      query: WikiModel.downloadAttatchmentQuery,
      response: { 302: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Content - attachments'],
        summary: 'Get URI to download attachment',
        description: "Redirects the client to a URL that serves an attachment's binary data.",
        operationId: 'downloadAttatchment',
        security: [
          { basicAuth: [] },
          { oAuthDefinitions: ['readonly:content.attachment:confluence'] },
        ],
      },
    },
  )
  .get('/wiki/rest/api/content/:pageId/descendant', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getContentDescendantsParams,
    query: WikiModel.getContentDescendantsQuery,
    response: { 200: 'ContentChildren', 404: t.Void() },
    detail: {
      tags: ['Content - children and descendants'],
      summary: 'Get content descendants',
      description:
        "Returns a map of the descendants of a piece of content. This is similar\nto [Get content children](#api-content-id-child-get), except that this\nmethod returns child pages at all levels, rather than just the direct\nchild pages.\n\nA piece of content has different types of descendants, depending on its type:\n\n- `page`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `whiteboard`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `database`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `embed`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `folder`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `blogpost`: descendant is `comment`, `attachment`\n- `attachment`: descendant is `comment`\n- `comment`: descendant is `attachment`\n\nThe map will always include all descendant types that are valid for the content.\nHowever, if the content has no instances of a descendant type, the map will\ncontain an empty array for that descendant type.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space, and permission to view the content if it\nis a page.",
      operationId: 'getContentDescendants',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    },
  })
  .get('/wiki/rest/api/content/:pageId/descendant/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getDescendantsOfTypeParams,
    query: WikiModel.getDescendantsOfTypeQuery,
    response: { 200: 'ContentArray', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content - children and descendants'],
      summary: 'Get content descendants by type',
      description:
        "Returns all descendants of a given type, for a piece of content. This is\nsimilar to [Get content children by type](#api-content-id-child-type-get),\nexcept that this method returns child pages at all levels, rather than just\nthe direct child pages.\n\nA piece of content has different types of descendants, depending on its type:\n\n- `page`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `whiteboard`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `database`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `embed`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `folder`: descendant is `page`, `whiteboard`, `database`, `embed`, `folder`, `comment`, `attachment`\n- `blogpost`: descendant is `comment`, `attachment`\n- `attachment`: descendant is `comment`\n- `comment`: descendant is `attachment`\n\nCustom content types that are provided by apps can also be returned.\n\nIf the expand query parameter is used with the `body.export_view` and/or `body.styled_view` properties, then the query limit parameter will be restricted to a maximum value of 25.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space, and permission to view the content if it\nis a page.",
      operationId: 'getDescendantsOfType',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    },
  })
  .get('/wiki/rest/api/content/:pageId/history/:version/macro/id/:macroId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getMacroBodyByMacroIdParams,
    response: { 200: 'MacroInstance', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content - macro body'],
      summary: 'Get macro body by macro ID',
      description:
        'Returns the body of a macro in storage format, for the given macro ID.\nThis includes information like the name of the macro, the body of the macro,\nand any macro parameters. This method is mainly used by Cloud apps.\n\nAbout the macro ID: When a macro is created in a new version of content,\nConfluence will generate a random ID for it, unless an ID is specified\n(by an app). The macro ID will look similar to this: \'50884bd9-0cb8-41d5-98be-f80943c14f96\'.\nThe ID is then persisted as new versions of content are created, and is\nonly modified by Confluence if there are conflicting IDs.\n\nFor Forge macros, the value for macro ID is the "local ID" of that particular ADF node.\nThis value can be retrieved either client-side by calling view.getContext() and accessing "localId"\non the resulting object, or server-side by examining the "local-id" parameter node inside the "parameters" node.\n\nNote that there are other attributes named "local-id", but only this particular one is used to store the macro ID.\n\nExample:\n<ac:adf-node type="extension">\n  <ac:adf-attribute key="extension-type">com.atlassian.ecosystem</ac:adf-attribute>\n  <ac:adf-attribute key="parameters">\n      <ac:adf-parameter key="local-id">e9c4aa10-73fa-417c-888d-48c719ae4165</ac:adf-parameter>\n  </ac:adf-parameter>\n</ac:adf-node>\n\nNote, to preserve backwards compatibility this resource will also match on\nthe hash of the macro body, even if a macro ID is found. This check will\neventually become redundant, as macro IDs are generated for pages and\ntransparently propagate out to all instances.\n\nThis backwards compatibility logic does not apply to Forge macros; those\ncan only be retrieved by their ID.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content that the macro is in.',
      operationId: 'getMacroBodyByMacroId',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    },
  })
  .get(
    '/wiki/rest/api/content/:pageId/history/:version/macro/id/:macroId/convert/:to',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.getAndConvertMacroBodyByMacroIdParams,
      query: WikiModel.getAndConvertMacroBodyByMacroIdQuery,
      response: { 200: 'ContentBody', 400: t.Void(), 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Content - macro body'],
        summary: 'Get macro body by macro ID and convert the representation synchronously',
        description:
          'Returns the body of a macro in format specified in path, for the given macro ID.\nThis includes information like the name of the macro, the body of the macro,\nand any macro parameters.\n\nAbout the macro ID: When a macro is created in a new version of content,\nConfluence will generate a random ID for it, unless an ID is specified\n(by an app). The macro ID will look similar to this: \'50884bd9-0cb8-41d5-98be-f80943c14f96\'.\nThe ID is then persisted as new versions of content are created, and is\nonly modified by Confluence if there are conflicting IDs.\n\nFor Forge macros, the value for macro ID is the "local ID" of that particular ADF node.\nThis value can be retrieved either client-side by calling view.getContext() and accessing "localId"\non the resulting object, or server-side by examining the "local-id" parameter node inside the "parameters" node.\n\nNote that there are other attributes named "local-id", but only this particular one is used to store the macro ID.\n\nExample:\n<ac:adf-node type="extension">\n  <ac:adf-attribute key="extension-type">com.atlassian.ecosystem</ac:adf-attribute>\n  <ac:adf-attribute key="parameters">\n      <ac:adf-parameter key="local-id">e9c4aa10-73fa-417c-888d-48c719ae4165</ac:adf-parameter>\n  </ac:adf-parameter>\n</ac:adf-node>\n\nNote, to preserve backwards compatibility this resource will also match on\nthe hash of the macro body, even if a macro ID is found. This check will\neventually become redundant, as macro IDs are generated for pages and\ntransparently propagate out to all instances.\n\nThis backwards compatibility logic does not apply to Forge macros; those\ncan only be retrieved by their ID.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content that the macro is in.',
        operationId: 'getAndConvertMacroBodyByMacroId',
        security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
      },
    },
  )
  .get(
    '/wiki/rest/api/content/:pageId/history/:version/macro/id/:macroId/convert/async/:to',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.getAndAsyncConvertMacroBodyByMacroIdParams,
      query: WikiModel.getAndAsyncConvertMacroBodyByMacroIdQuery,
      response: { 200: 'AsyncId', 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Content - macro body'],
        summary: 'Get macro body by macro ID and convert representation Asynchronously',
        description:
          'Returns Async Id of the conversion task which will convert the macro into a content body of the desired format.\nThe result will be available for 5 minutes after completion of the conversion.\n\nAbout the macro ID: When a macro is created in a new version of content,\nConfluence will generate a random ID for it, unless an ID is specified\n(by an app). The macro ID will look similar to this: \'884bd9-0cb8-41d5-98be-f80943c14f96\'.\nThe ID is then persisted as new versions of content are created, and is\nonly modified by Confluence if there are conflicting IDs.\n\nFor Forge macros, the value for macro ID is the "local ID" of that particular ADF node.\nThis value can be retrieved either client-side by calling view.getContext() and accessing "localId"\non the resulting object, or server-side by examining the "local-id" parameter node inside the "parameters" node.\n\nNote that there are other attributes named "local-id", but only this particular one is used to store the macro ID.\n\nExample:\n<ac:adf-node type="extension">\n  <ac:adf-attribute key="extension-type">com.atlassian.ecosystem</ac:adf-attribute>\n  <ac:adf-attribute key="parameters">\n      <ac:adf-parameter key="local-id">e9c4aa10-73fa-417c-888d-48c719ae4165</ac:adf-parameter>\n  </ac:adf-parameter>\n</ac:adf-node>\n\nNote, to preserve backwards compatibility this resource will also match on\nthe hash of the macro body, even if a macro ID is found. This check will\neventually become redundant, as macro IDs are generated for pages and\ntransparently propagate out to all instances.\n\nThis backwards compatibility logic does not apply to Forge macros; those\ncan only be retrieved by their ID.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content that the macro is in.',
        operationId: 'getAndAsyncConvertMacroBodyByMacroId',
        security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
      },
    },
  )
  .post('/wiki/rest/api/content/:pageId/label', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.addLabelsToContentParams,
    body: WikiModel.addLabelsToContentBody,
    response: { 200: 'LabelArray', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content labels'],
      summary: 'Add labels to content',
      description:
        'Adds labels to a piece of content. Does not modify the existing labels.\n\nNotes:\n\n- Labels can also be added when creating content ([Create content](#api-content-post)).\n- Labels can be updated when updating content ([Update content](#api-content-id-put)).\nThis will delete the existing labels and replace them with the labels in\nthe request.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
      operationId: 'addLabelsToContent',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .delete('/wiki/rest/api/content/:pageId/label', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.removeLabelFromContentUsingQueryParameterParams,
    query: WikiModel.removeLabelFromContentUsingQueryParameterQuery,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content labels'],
      summary: 'Remove label from content using query parameter',
      description:
        'Removes a label from a piece of content. Labels can\'t be deleted from archived content.\nThis is similar to [Remove label from content](#api-content-id-label-label-delete)\nexcept that the label name is specified via a query parameter.\n\nUse this method if the label name has "/" characters, as\n[Remove label from content using query parameter](#api-content-id-label-delete)\ndoes not accept "/" characters for the label name.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
      operationId: 'removeLabelFromContentUsingQueryParameter',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .delete('/wiki/rest/api/content/:pageId/label/:label', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.removeLabelFromContentParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content labels'],
      summary: 'Remove label from content',
      description:
        'Removes a label from a piece of content. Labels can\'t be deleted from archived content.\nThis is similar to [Remove label from content using query parameter](#api-content-id-label-delete)\nexcept that the label name is specified via a path parameter.\n\nUse this method if the label name does not have "/" characters, as the path\nparameter does not accept "/" characters for security reasons. Otherwise,\nuse [Remove label from content using query parameter](#api-content-id-label-delete).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
      operationId: 'removeLabelFromContent',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .get('/wiki/rest/api/content/:pageId/notification/child-created', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getWatchesForPageParams,
    query: WikiModel.getWatchesForPageQuery,
    response: { 200: 'WatchArray', 401: t.Void() },
    detail: {
      tags: ['Content watches'],
      summary: 'Get watches for page',
      description:
        "Returns the watches for a page. A user that watches a page will receive\nreceive notifications when the page is updated.\n\nIf you want to manage watches for a page, use the following `user` methods:\n\n- [Get content watch status for user](#api-user-watch-content-contentId-get)\n- [Add content watch](#api-user-watch-content-contentId-post)\n- [Remove content watch](#api-user-watch-content-contentId-delete)\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getWatchesForPage',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    },
  })
  .get('/wiki/rest/api/content/:pageId/notification/created', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getWatchesForSpaceParams,
    query: WikiModel.getWatchesForSpaceQuery,
    response: { 200: 'SpaceWatchArray', 401: t.Void() },
    detail: {
      tags: ['Content watches'],
      summary: 'Get watches for space',
      description:
        "Returns all space watches for the space that the content is in. A user that\nwatches a space will receive receive notifications when any content in the\nspace is updated.\n\nIf you want to manage watches for a space, use the following `user` methods:\n\n- [Get space watch status for user](#api-user-watch-space-spaceKey-get)\n- [Add space watch](#api-user-watch-space-spaceKey-post)\n- [Remove space watch](#api-user-watch-space-spaceKey-delete)\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getWatchesForSpace',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    },
  })
  .post('/wiki/rest/api/content/:pageId/pagehierarchy/copy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.copyPageHierarchyParams,
    body: 'CopyPageHierarchyRequest',
    response: { 202: 'LongTask', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content - children and descendants'],
      summary: 'Copy page hierarchy',
      description:
        'Copy page hierarchy allows the copying of an entire hierarchy of pages and their associated properties, permissions and attachments.\n The id path parameter refers to the content id of the page to copy, and the new parent of this copied page is defined using the destinationPageId in the request body.\n The titleOptions object defines the rules of renaming page titles during the copy;\n for example, search and replace can be used in conjunction to rewrite the copied page titles.\n\n Response example:\n <pre><code>\n {\n      "id" : "1180606",\n      "links" : {\n           "status" : "/rest/api/longtask/1180606"\n      }\n }\n </code></pre>\n Use the /longtask/<taskId> REST API to get the copy task status.',
      operationId: 'copyPageHierarchy',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .post('/wiki/rest/api/content/:pageId/copy', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.copyPageParams,
    query: WikiModel.copyPageQuery,
    body: 'CopyPageRequest',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content - children and descendants'],
      summary: 'Copy single page',
      description:
        "Copies a single page and its associated properties, permissions, attachments, and custom contents.\n The `id` path parameter refers to the content ID of the page to copy. The target of the page to be copied\n is defined using the `destination` in the request body and can be one of the following types.\n\n  - `space`: page will be copied to the specified space as a root page on the space\n  - `parent_page`: page will be copied as a child of the specified parent page\n  - `parent_content`: page will be copied as a child of the specified parent content\n  - `existing_page`: page will be copied and replace the specified page\n\nBy default, the following objects are expanded: `space`, `history`, `version`.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Add' permission for the space that the content will be copied in and permission to update the content if copying to an `existing_page`.",
      operationId: 'copyPage',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .post('/wiki/rest/api/content/:pageId/permission/check', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.checkContentPermissionParams,
    body: 'ContentPermissionRequest',
    response: {
      200: 'PermissionCheckResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Content permissions'],
      summary: 'Check content permissions',
      description:
        "Check if a user or a group can perform an operation to the specified content. The `operation` to check\nmust be provided. The user’s account ID or the ID of the group can be provided in the `subject` to check\npermissions against a specified user or group. The following permission checks are done to make sure that the\nuser or group has the proper access:\n\n- site permissions\n- space permissions\n- content restrictions\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission) if checking permission for self,\notherwise 'Confluence Administrator' global permission is required.",
      operationId: 'checkContentPermission',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.permission'] }],
    },
  })
  .get('/wiki/rest/api/content/:pageId/restriction', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getRestrictionsParams,
    query: WikiModel.getRestrictionsQuery,
    response: { 200: 'ContentRestrictionArray', 404: t.Void() },
    detail: {
      tags: ['Content restrictions'],
      summary: 'Get restrictions',
      description:
        'Returns the restrictions on a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
      operationId: 'getRestrictions',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    },
  })
  .put('/wiki/rest/api/content/:pageId/restriction', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.updateRestrictionsParams,
    query: WikiModel.updateRestrictionsQuery,
    body: 'ContentRestrictionAddOrUpdateArray',
    response: { 200: 'ContentRestrictionArray', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content restrictions'],
      summary: 'Update restrictions',
      description:
        'Updates restrictions for a piece of content. For each operation in the request,\nthe supplied `user` and `group` lists replace the corresponding existing lists.\nOmitted operations and omitted user or group lists are preserved. An explicitly\nempty list (`{"results": []}` or `[]`) clears that list.\n\nUse `read` for viewing restrictions and `update` for editing restrictions.\nWhile content remains view restricted, an editor must also be able to view it.\nRemoving an editor\'s `read` restriction while retaining their `update` restriction\nreturns `400`. Remove their `update` restriction too, or clear all `read`\nrestrictions to remove direct viewing restrictions. Restrictions inherited\nfrom ancestors still apply.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
      operationId: 'updateRestrictions',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .post('/wiki/rest/api/content/:pageId/restriction', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.addRestrictionsParams,
    query: WikiModel.addRestrictionsQuery,
    body: 'ContentRestrictionAddOrUpdateArray',
    response: { 200: 'ContentRestrictionArray', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content restrictions'],
      summary: 'Add restrictions',
      description:
        "Adds the supplied users and groups to the content's restrictions, preserving\nexisting restrictions. Use `read` for viewing restrictions and `update` for\nediting restrictions. Omitted or empty user and group lists add no restrictions.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.",
      operationId: 'addRestrictions',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .delete('/wiki/rest/api/content/:pageId/restriction', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.deleteRestrictionsParams,
    query: WikiModel.deleteRestrictionsQuery,
    response: { 200: 'ContentRestrictionArray', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content restrictions'],
      summary: 'Delete restrictions',
      description:
        'Removes all restrictions (read and update) on a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
      operationId: 'deleteRestrictions',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .get('/wiki/rest/api/content/:pageId/restriction/byOperation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getRestrictionsByOperationParams,
    query: WikiModel.getRestrictionsByOperationQuery,
    response: { 200: WikiModel.getRestrictionsByOperationResponse200 },
    detail: {
      tags: ['Content restrictions'],
      summary: 'Get restrictions by operation',
      description:
        'Returns restrictions on a piece of content by operation. This method is\nsimilar to [Get restrictions](#api-content-id-restriction-get) except that\nthe operations are properties of the return object, rather than items in\na results array.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
      operationId: 'getRestrictionsByOperation',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    },
  })
  .get(
    '/wiki/rest/api/content/:pageId/restriction/byOperation/:operationKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.getRestrictionsForOperationParams,
      query: WikiModel.getRestrictionsForOperationQuery,
      response: { 200: 'ContentRestriction' },
      detail: {
        tags: ['Content restrictions'],
        summary: 'Get restrictions for operation',
        description:
          'Returns the restictions on a piece of content for a given operation (read\nor update).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
        operationId: 'getRestrictionsForOperation',
        security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
      },
    },
  )
  .get(
    '/wiki/rest/api/content/:pageId/restriction/byOperation/:operationKey/byGroupId/:groupId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.getIndividualGroupRestrictionStatusByGroupIdParams,
      response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Content restrictions'],
        summary: 'Get content restriction status for group',
        description:
          'Returns whether the specified content restriction applies to a group.\nFor example, if a page with `id=123` has a `read` restriction for the `123456` group id,\nthe following request will return `true`:\n\n`/wiki/rest/api/content/123/restriction/byOperation/read/byGroupId/123456`\n\nNote that a response of `true` does not guarantee that the group can view the page, as it does not account for\naccount-inherited restrictions, space permissions, or even product access. For more\ninformation, see [Confluence permissions](https://confluence.atlassian.com/x/_AozKw).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
        operationId: 'getIndividualGroupRestrictionStatusByGroupId',
        security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
      },
    },
  )
  .put(
    '/wiki/rest/api/content/:pageId/restriction/byOperation/:operationKey/byGroupId/:groupId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.addGroupToContentRestrictionByGroupIdParams,
      response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Content restrictions'],
        summary: 'Add group to content restriction',
        description:
          'Adds a group to a content restriction by Group Id. That is, grant read or update\npermission to the group for a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
        operationId: 'addGroupToContentRestrictionByGroupId',
        security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
      },
    },
  )
  .delete(
    '/wiki/rest/api/content/:pageId/restriction/byOperation/:operationKey/byGroupId/:groupId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.removeGroupFromContentRestrictionParams,
      response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Content restrictions'],
        summary: 'Remove group from content restriction',
        description:
          'Removes a group from a content restriction. That is, remove read or update\npermission for the group for a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
        operationId: 'removeGroupFromContentRestriction',
        security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
      },
    },
  )
  .get(
    '/wiki/rest/api/content/:pageId/restriction/byOperation/:operationKey/user',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.getContentRestrictionStatusForUserParams,
      query: WikiModel.getContentRestrictionStatusForUserQuery,
      response: { 200: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Content restrictions'],
        summary: 'Get content restriction status for user',
        description:
          'Returns whether the specified content restriction applies to a user.\nFor example, if a page with `id=123` has a `read` restriction for a user with an account ID of\n`384093:32b4d9w0-f6a5-3535-11a3-9c8c88d10192`, the following request will return `true`:\n\n`/wiki/rest/api/content/123/restriction/byOperation/read/user?accountId=384093:32b4d9w0-f6a5-3535-11a3-9c8c88d10192`\n\nNote that a response of `true` does not guarantee that the user can view the page, as it does not account for\naccount-inherited restrictions, space permissions, or even product access. For more\ninformation, see [Confluence permissions](https://confluence.atlassian.com/x/_AozKw).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
        operationId: 'getContentRestrictionStatusForUser',
        security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
      },
    },
  )
  .put(
    '/wiki/rest/api/content/:pageId/restriction/byOperation/:operationKey/user',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.addUserToContentRestrictionParams,
      query: WikiModel.addUserToContentRestrictionQuery,
      response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Content restrictions'],
        summary: 'Add user to content restriction',
        description:
          'Adds a user to a content restriction. That is, grant read or update\npermission to the user for a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
        operationId: 'addUserToContentRestriction',
        security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
      },
    },
  )
  .delete(
    '/wiki/rest/api/content/:pageId/restriction/byOperation/:operationKey/user',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.removeUserFromContentRestrictionParams,
      query: WikiModel.removeUserFromContentRestrictionQuery,
      response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Content restrictions'],
        summary: 'Remove user from content restriction',
        description:
          'Removes a user from a content restriction. That is, remove read or update\npermission for the user for a piece of content.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
        operationId: 'removeUserFromContentRestriction',
        security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
      },
    },
  )
  .get('/wiki/rest/api/content/:pageId/state', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getContentStateParams,
    query: WikiModel.getContentStateQuery,
    response: { 200: 'ContentStateResponse', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content states'],
      summary: 'Get content state',
      description:
        'Gets the current content state of the draft or current version of content. To specify the draft version, set\nthe parameter status to draft, otherwise archived or current will get the relevant published state.\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the content.',
      operationId: 'getContentState',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    },
  })
  .put('/wiki/rest/api/content/:pageId/state', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.setContentStateParams,
    query: WikiModel.setContentStateQuery,
    body: 'ContentStateRestInput',
    response: {
      200: 'ContentStateResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Content states'],
      summary: 'Set the content state of a content and publishes a new version of the content.',
      description:
        "Sets the content state of the content specified and creates a new version\n(publishes the content without changing the body) of the content with the new state.\n\nYou may pass in either an id of a state, or the name and color of a desired new state.\nIf all 3 are passed in, id will be used.\nIf the name and color passed in already exist under the current user's existing custom states, the existing state will be reused.\nIf custom states are disabled in the space of the content (which can be determined by getting the content state space settings of the content's space)\nthen this set will fail.\n\nYou may not remove a content state via this PUT request. You must use the DELETE method. A specified state is required in the body of this request.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.",
      operationId: 'setContentState',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .delete('/wiki/rest/api/content/:pageId/state', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.removeContentStateParams,
    query: WikiModel.removeContentStateQuery,
    response: { 200: 'ContentStateResponse', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content states'],
      summary: 'Removes the content state of a content and publishes a new version.',
      description:
        'Removes the content state of the content specified and creates a new version\n(publishes the content without changing the body) of the content with the new status.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
      operationId: 'removeContentState',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .get('/wiki/rest/api/content/:pageId/state/available', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getAvailableContentStatesParams,
    response: {
      200: 'AvailableContentStates',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Content states'],
      summary: 'Gets available content states for content.',
      description:
        'Gets content states that are available for the content to be set as.\nWill return all enabled Space Content States.\nWill only return most the 3 most recently published custom content states to match UI editor list.\nTo get all custom content states, use the /content-states endpoint.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to edit the content.',
      operationId: 'getAvailableContentStates',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .post('/wiki/rest/api/content/:pageId/version', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.restoreContentVersionParams,
    query: WikiModel.restoreContentVersionQuery,
    body: 'VersionRestore',
    response: { 200: 'Version', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Content versions'],
      summary: 'Restore content version',
      description:
        'Restores a historical version to be the latest version. That is, a new version\nis created with the content of the historical version.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
      operationId: 'restoreContentVersion',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .delete('/wiki/rest/api/content/:pageId/version/:versionNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.deleteContentVersionParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Content versions'],
      summary: 'Delete content version',
      description:
        'Delete a historical version. This does not delete the changes made to the\ncontent in that version, rather the changes for the deleted version are\nrolled up into the next version. Note, you cannot delete the current version.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
      operationId: 'deleteContentVersion',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .get('/wiki/rest/api/content-states', () => { throw new Error('Not implemented') }, {
    response: { 200: WikiModel.getCustomContentStatesResponse200, 401: t.Void() },
    detail: {
      tags: ['Content states'],
      summary: 'Get Custom Content States',
      description:
        'Get custom content states that authenticated user has created.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**\nMust have user authentication.',
      operationId: 'getCustomContentStates',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:user.property:confluence'] }],
    },
  })
  .post('/wiki/rest/api/contentbody/convert/async/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.asyncConvertContentBodyRequestParams,
    query: WikiModel.asyncConvertContentBodyRequestQuery,
    body: 'ContentBodyCreate',
    response: { 200: 'AsyncId', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content body'],
      summary: 'Asynchronously convert content body',
      description:
        "Converts a content body from one format to another format asynchronously.\nReturns the asyncId for the asynchronous task.\n\nSupported conversions:\n\n- atlas_doc_format: editor, export_view, storage, styled_view, view\n- storage: atlas_doc_format, editor, export_view, styled_view, view\n- editor: storage\n\nNo other conversions are supported at the moment.\nOnce a conversion is completed, it will be available for 5 minutes at the result endpoint.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nIf request specifies 'contentIdContext', 'View' permission for the space, and permission to view the content.",
      operationId: 'asyncConvertContentBodyRequest',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    },
  })
  .get('/wiki/rest/api/contentbody/convert/async/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.asyncConvertContentBodyResponseParams,
    response: {
      200: 'AsyncContentBody',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Content body'],
      summary:
        'Get asynchronously converted content body from the id or the current status of the task.',
      description:
        "Returns the content body for the corresponding `asyncId` of a completed conversion task. If\nthe task is not completed, the task status is returned instead.\n\nOnce a conversion task is completed, the result can be obtained for up to 5 minutes, or\nuntil an identical conversion request is made again with the `allowCache` parameter set to\nfalse.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nIf request specifies 'contentIdContext', 'View' permission for the space, and permission to view the content.",
      operationId: 'asyncConvertContentBodyResponse',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    },
  })
  .get('/wiki/rest/api/contentbody/convert/async/bulk/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.bulkAsyncConvertContentBodyResponseQuery,
    response: { 200: 'AsyncContentBodyArray', 400: t.Void() },
    detail: {
      tags: ['Content body'],
      summary: 'Get asynchronous content body conversion task result in bulk',
      description:
        "Returns the content body for the corresponding `asyncId` of a completed conversion task. If\nthe task is not completed, the task status is returned instead.\n\nOnce a conversion task is completed, the result can be obtained for up to 5 minutes, or\nuntil an identical conversion request is made again with the `allowCache` parameter set to\nfalse.\n\nNote that there is a maximum limit of 50 task results per request to this endpoint.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'bulkAsyncConvertContentBodyResponse',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    },
  })
  .post('/wiki/rest/api/contentbody/convert/async/bulk/tasks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkContentBodyConversionInput',
    response: { 200: 'AsyncIdArray', 400: t.Void() },
    detail: {
      tags: ['Content body'],
      summary: 'Create asynchronous content body conversion tasks in bulk',
      description:
        "Asynchronously converts content bodies from one format to another format in bulk. Use the Content body\nREST API to get the status of conversion tasks. Note that there is a maximum limit of 10 conversions per\nrequest to this endpoint.\n\nSupported conversions:\n\n- storage: editor, export_view, styled_view, view\n- editor: storage\n\nOnce a conversion task is completed, it is available for polling for up to 5 minutes.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space, and permission to view the content if the `spaceKeyContext` or\n`contentIdContext` are present.",
      operationId: 'bulkAsyncConvertContentBodyRequest',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.all'] }],
    },
  })
  .get('/wiki/rest/api/label', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getAllLabelContentQuery,
    response: { 200: 'LabelDetails', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Label info'],
      summary: 'Get label information',
      description:
        "Returns label information and a list of contents associated with the label.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission). Only contents\nthat the user is permitted to view is returned.",
      operationId: 'getAllLabelContent',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    },
  })
  .get('/wiki/rest/api/group', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getGroupsQuery,
    response: { 200: 'GroupArrayWithLinks', 403: t.Void() },
    detail: {
      tags: ['Group'],
      summary: 'Get groups',
      description:
        "Returns all user groups. The returned groups are ordered alphabetically in\nascending order by group name.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getGroups',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-groups'] }],
    },
  })
  .post('/wiki/rest/api/group', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupName',
    response: { 201: 'Group', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Group'],
      summary: 'Create new user group',
      description:
        'Creates a new user group.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nUser must be a site admin.',
      operationId: 'createGroup',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-groups'] }],
    },
  })
  .get('/wiki/rest/api/group/by-id', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getGroupByGroupIdQuery,
    response: { 200: 'Group', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Group'],
      summary: 'Get group',
      description:
        "Returns a user group for a given group id.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getGroupByGroupId',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-groups'] }],
    },
  })
  .delete('/wiki/rest/api/group/by-id', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.removeGroupByIdQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Group'],
      summary: 'Delete user group',
      description:
        'Delete user group.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nUser must be a site admin.',
      operationId: 'removeGroupById',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-groups'] }],
    },
  })
  .get('/wiki/rest/api/group/picker', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.searchGroupsQuery,
    response: { 200: 'GroupArrayWithLinks', 403: t.Void() },
    detail: {
      tags: ['Group'],
      summary: 'Search groups by partial query',
      description: 'Get search results of groups by partial query provided.',
      operationId: 'searchGroups',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-groups'] }],
    },
  })
  .get('/wiki/rest/api/group/:groupId/membersByGroupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getGroupMembersByGroupIdParams,
    query: WikiModel.getGroupMembersByGroupIdQuery,
    response: { 200: 'UserArray', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Group'],
      summary: 'Get group members',
      description:
        "Returns the users that are members of a group.\n\nUse updated Get group API\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getGroupMembersByGroupId',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-groups'] }],
    },
  })
  .post('/wiki/rest/api/group/userByGroupId', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WikiModel.addUserToGroupByGroupIdQuery,
    body: 'AccountId',
    response: { 201: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Group'],
      summary: 'Add member to group by groupId',
      description:
        'Adds a user as a member in a group represented by its groupId\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nUser must be a site admin.',
      operationId: 'addUserToGroupByGroupId',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-groups'] }],
    },
  })
  .delete('/wiki/rest/api/group/userByGroupId', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.removeMemberFromGroupByGroupIdQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Group'],
      summary: 'Remove member from group using group id',
      description:
        'Remove user as a member from a group.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nUser must be a site admin.',
      operationId: 'removeMemberFromGroupByGroupId',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-groups'] }],
    },
  })
  .get('/wiki/rest/api/longtask', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getTasksQuery,
    response: { 200: 'LongTaskStatusArray', 401: t.Void() },
    detail: {
      tags: ['Long-running task'],
      summary: 'Get long-running tasks',
      description:
        "Returns information about all active long-running tasks (e.g. space export),\nsuch as how long each task has been running and the percentage of each task\nthat has completed.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getTasks',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:content.metadata:confluence'] }],
    },
  })
  .get('/wiki/rest/api/longtask/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getTaskParams,
    response: { 200: 'LongTaskStatusWithLinks', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Long-running task'],
      summary: 'Get long-running task',
      description:
        "Returns information about an active long-running task (e.g. space export),\nsuch as how long it has been running and the percentage of the task that\nhas completed.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getTask',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-space.summary'] }],
    },
  })
  .get(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.findTargetFromSourceParams,
      query: WikiModel.findTargetFromSourceQuery,
      response: { 200: 'RelationArray', 400: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Relation'],
        summary: 'Find target entities related to a source entity',
        description:
          "Returns all target entities that have a particular relationship to the\nsource entity. Note, relationships are one way.\n\nFor example, the following method finds all content that the current user\nhas an 'ignore' relationship with:\n`GET /wiki/rest/api/relation/ignore/from/user/current/to/content`\nNote, 'ignore' is an example custom relationship type.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view both the target entity and source entity.",
        operationId: 'findTargetFromSource',
        security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
      },
    },
  )
  .get(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.getRelationshipParams,
      query: WikiModel.getRelationshipQuery,
      response: { 200: 'Relation', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Relation'],
        summary: 'Find relationship from source to target',
        description:
          "Find whether a particular type of relationship exists from a source\nentity to a target entity. Note, relationships are one way.\n\nFor example, you can use this method to find whether the current user has\nselected a particular page as a favorite (i.e. 'save for later'):\n`GET /wiki/rest/api/relation/favourite/from/user/current/to/content/123`\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view both the target entity and source entity.",
        operationId: 'getRelationship',
        security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
      },
    },
  )
  .put(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.createRelationshipParams,
      query: WikiModel.createRelationshipQuery,
      response: { 200: 'Relation', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Relation'],
        summary: 'Create relationship',
        description:
          "Creates a relationship between two entities (user, space, content). The\n'favourite' relationship is supported by default, but you can use this method\nto create any type of relationship between two entities.\n\nFor example, the following method creates a 'sibling' relationship between\ntwo pieces of content:\n`PUT /wiki/rest/api/relation/sibling/from/content/123/to/content/456`\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
        operationId: 'createRelationship',
        security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
      },
    },
  )
  .delete(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.deleteRelationshipParams,
      query: WikiModel.deleteRelationshipQuery,
      response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Relation'],
        summary: 'Delete relationship',
        description:
          "Deletes a relationship between two entities (user, space, content).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).\nFor favourite relationships, the current user can only delete their own\nfavourite relationships. A space administrator can delete favourite\nrelationships for any user.",
        operationId: 'deleteRelationship',
        security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
      },
    },
  )
  .get(
    '/wiki/rest/api/relation/:relationName/to/:targetType/:targetKey/from/:sourceType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WikiModel.findSourcesForTargetParams,
      query: WikiModel.findSourcesForTargetQuery,
      response: { 200: 'RelationArray', 400: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Relation'],
        summary: 'Find source entities related to a target entity',
        description:
          "Returns all target entities that have a particular relationship to the\nsource entity. Note, relationships are one way.\n\nFor example, the following method finds all users that have a 'collaborator'\nrelationship to a piece of content with an ID of '1234':\n`GET /wiki/rest/api/relation/collaborator/to/content/1234/from/user`\nNote, 'collaborator' is an example custom relationship type.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view both the target entity and source entity.",
        operationId: 'findSourcesForTarget',
        security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
      },
    },
  )
  .get('/wiki/rest/api/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.searchByCQLQuery,
    response: { 200: 'SearchPageResponseSearchResult', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search content',
      description:
        'Searches for content using the\n[Confluence Query Language (CQL)](https://developer.atlassian.com/cloud/confluence/advanced-searching-using-cql/).\n\n**Note that CQL input queries submitted through the `/wiki/rest/api/search` endpoint no longer support user-specific fields like `user`, `user.fullname`, `user.accountid`, and `user.userkey`.** \nSee this [deprecation notice](https://developer.atlassian.com/cloud/confluence/deprecation-notice-search-api/) for more details.\n\nExample initial call:\n```\n/wiki/rest/api/search?cql=type=page&limit=25\n```\n\nExample response:\n```\n{\n  "results": [\n    { ... },\n    { ... },\n    ...\n    { ... }\n  ],\n  "limit": 25,\n  "size": 25,\n  ...\n  "_links": {\n    "base": "<url>",\n    "context": "<url>",\n    "next": "/rest/api/search?cql=type=page&limit=25&cursor=raNDoMsTRiNg",\n    "self": "<url>"\n  }\n}\n```\n\nWhen additional results are available, returns `next` and `prev` URLs to retrieve them in subsequent calls. The URLs each contain a cursor that points to the appropriate set of results. Use `limit` to specify the number of results returned in each call.\n\nExample subsequent call (taken from example response):\n```\n/wiki/rest/api/search?cql=type=page&limit=25&cursor=raNDoMsTRiNg\n```\nThe response to this will have a `prev` URL similar to the `next` in the example response.\n\nIf the expand query parameter is used with the `body.export_view` and/or `body.styled_view` properties, then the query limit parameter will be restricted to a maximum value of 25.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to view the entities. Note, only entities that the user has\npermission to view will be returned.',
      operationId: 'searchByCQL',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['search:confluence'] }],
    },
  })
  .get('/wiki/rest/api/search/user', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.searchUserQuery,
    response: { 200: 'SearchPageResponseSearchResult', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search users',
      description:
        "Searches for users using user-specific queries from the\n[Confluence Query Language (CQL)](https://developer.atlassian.com/cloud/confluence/advanced-searching-using-cql/).\n\nNote that CQL input queries submitted through the `/wiki/rest/api/search/user` endpoint only support user-specific fields like `user`, `user.fullname`, `user.accountid`, and `user.userkey`.\n\nNote that some user fields may be set to null depending on the user's privacy settings.\nThese are: email, profilePicture, displayName, and timeZone.",
      operationId: 'searchUser',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:content-details:confluence'] }],
    },
  })
  .get('/wiki/rest/api/settings/lookandfeel', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getLookAndFeelSettingsQuery,
    response: { 200: 'LookAndFeelSettings', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Settings'],
      summary: 'Get look and feel settings',
      description:
        'Returns the look and feel settings for the site or a single space. This\nincludes attributes such as the color scheme, padding, and border radius.\n\nThe look and feel settings for a space can be inherited from the global\nlook and feel settings or provided by a theme.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nNone',
      operationId: 'getLookAndFeelSettings',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    },
  })
  .put('/wiki/rest/api/settings/lookandfeel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LookAndFeelSelection',
    response: {
      200: 'LookAndFeelSelection',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Settings'],
      summary: 'Select look and feel settings',
      description:
        "Sets the look and feel settings to the default (global) settings, the\ncustom settings, or the current theme's settings for a space.\nThe custom and theme settings can only be selected if there is already\na theme set for a space. Note, the default space settings are inherited\nfrom the current global settings.\n\n**[Permissions](https://support.atlassian.com/confluence-cloud/docs/what-are-confluences-roles/) required**:\n[`manage/look-and-feel`](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) permission for the space.\n\n**Note:** To find the display name for each permission ID, call the [Get available space permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) API.",
      operationId: 'updateLookAndFeel',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    },
  })
  .post('/wiki/rest/api/settings/lookandfeel/custom', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WikiModel.updateLookAndFeelSettingsQuery,
    body: 'LookAndFeel',
    response: { 200: 'LookAndFeelWithLinks', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Settings'],
      summary: 'Update look and feel settings',
      description:
        "Updates the look and feel settings for the site or for a single space.\nIf custom settings exist, they are updated. If no custom settings exist,\nthen a set of custom settings is created.\n\nNote, if a theme is selected for a space, the space look and feel settings\nare provided by the theme and cannot be overridden.\n\n**[Permissions](https://support.atlassian.com/confluence-cloud/docs/what-are-confluences-roles/) required**:\n\n- If `spaceKey` is specified, [`manage/look-and-feel`](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) permission for the space.\n- If `spaceKey` is omitted, 'Confluence Administrator' global permission.\n\n**Note:** To find the display name for each permission ID, call the [Get available space permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) API.",
      operationId: 'updateLookAndFeelSettings',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    },
  })
  .delete('/wiki/rest/api/settings/lookandfeel/custom', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.resetLookAndFeelSettingsQuery,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Settings'],
      summary: 'Reset look and feel settings',
      description:
        "Resets the custom look and feel settings for the site or a single space.\nThis changes the values of the custom settings to be the same as the\ndefault settings. It does not change which settings (default or custom)\nare selected. Note, the default space settings are inherited from the\ncurrent global settings.\n\n**[Permissions](https://support.atlassian.com/confluence-cloud/docs/what-are-confluences-roles/) required**:\n\n- If `spaceKey` is specified, [`manage/look-and-feel`](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) permission for the space.\n- If `spaceKey` is omitted, 'Confluence Administrator' global permission.\n\n**Note:** To find the display name for each permission ID, call the [Get available space permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) API.",
      operationId: 'resetLookAndFeelSettings',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    },
  })
  .get('/wiki/rest/api/settings/systemInfo', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemInfoEntity', 403: t.Void() },
    detail: {
      tags: ['Settings'],
      summary: 'Get system info',
      description:
        "Returns the system information for the Confluence Cloud tenant. This\ninformation is used by Atlassian.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getSystemInfo',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    },
  })
  .get('/wiki/rest/api/settings/theme', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getThemesQuery,
    response: { 200: 'ThemeArray' },
    detail: {
      tags: ['Themes'],
      summary: 'Get themes',
      description:
        'Returns all themes, not including the default theme.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: None',
      operationId: 'getThemes',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    },
  })
  .get('/wiki/rest/api/settings/theme/selected', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Theme', 404: t.Void() },
    detail: {
      tags: ['Themes'],
      summary: 'Get global theme',
      description:
        'Returns the globally assigned theme.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: None',
      operationId: 'getGlobalTheme',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    },
  })
  .get('/wiki/rest/api/settings/theme/:themeKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getThemeParams,
    response: { 200: 'Theme', 404: t.Void() },
    detail: {
      tags: ['Themes'],
      summary: 'Get theme',
      description:
        'Returns a theme. This includes information about the theme name,\ndescription, and icon.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: None',
      operationId: 'getTheme',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['manage:confluence-configuration'] }],
    },
  })
  .post('/wiki/rest/api/space', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SpaceCreate',
    response: { 200: 'Space', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Space'],
      summary: 'Create space',
      description:
        "Creates a new space. Note, currently you cannot set space labels when\ncreating a space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Create Space(s)' global permission.",
      operationId: 'createSpace',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    },
  })
  .post('/wiki/rest/api/space/_private', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SpaceCreate',
    response: { 200: 'Space', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Space'],
      summary: 'Create private space',
      description:
        "Creates a new space that is only visible to the creator. This method is\nthe same as the [Create space](#api-space-post) method with permissions\nset to the current user only. Note, currently you cannot set space\nlabels when creating a space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Create Space(s)' global permission.",
      operationId: 'createPrivateSpace',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    },
  })
  .put('/wiki/rest/api/space/:spaceKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.updateSpaceParams,
    body: 'SpaceUpdate',
    response: { 200: 'Space', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Space'],
      summary: 'Update space',
      description:
        "Updates the name, description, or homepage of a space.\n\n-   For security reasons, permissions cannot be updated via the API and\nmust be changed via the user interface instead.\n-   Currently you cannot set space labels when updating a space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'updateSpace',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    },
  })
  .delete('/wiki/rest/api/space/:spaceKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.deleteSpaceParams,
    response: { 202: 'LongTask', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Space'],
      summary: 'Delete space',
      description:
        "Permanently deletes a space without sending it to the trash. Note, the space will be deleted in a long running task.\nTherefore, the space may not be deleted yet when this method has\nreturned. Clients should poll the status link that is returned in the\nresponse until the task completes.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'deleteSpace',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    },
  })
  .post('/wiki/rest/api/space/:spaceKey/permission', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.addPermissionToSpaceParams,
    body: 'SpacePermissionRequest',
    response: {
      200: 'SpacePermissionV2',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Space permissions'],
      summary: 'Add new permission to space',
      description:
        "Adds new permission to space.\n\nIf the permission to be added is a group permission, the group can be identified\nby its group name or group id.\n\nNote: Apps cannot access this REST resource - including when utilizing user impersonation.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'addPermissionToSpace',
      security: [
        { basicAuth: [] },
        {
          oAuthDefinitions: [
            'read:space.permission:confluence',
            'write:space.permission:confluence',
          ],
        },
      ],
    },
  })
  .post('/wiki/rest/api/space/:spaceKey/permission/custom-content', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.addCustomContentPermissionsParams,
    body: 'SpacePermissionCustomContent',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Space permissions'],
      summary: 'Add new custom content permission to space',
      description:
        "Adds new custom content permission to space.\n\nIf the permission to be added is a group permission, the group can be identified\nby its group name or group id.\n\nNote: Only apps can access this REST resource and only make changes to the respective app permissions.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'addCustomContentPermissions',
      security: [
        { basicAuth: [] },
        {
          oAuthDefinitions: [
            'read:space.permission:confluence',
            'write:space.permission:confluence',
          ],
        },
      ],
    },
  })
  .delete('/wiki/rest/api/space/:spaceKey/permission/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.removePermissionParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Space permissions'],
      summary: 'Remove a space permission',
      description:
        "Removes a space permission. Note that removing Read Space permission for a user or group will remove all\nthe space permissions for that user or group.\n\nNote: Apps cannot access this REST resource - including when utilizing user impersonation.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'removePermission',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:space.permission:confluence'] }],
    },
  })
  .get('/wiki/rest/api/space/:spaceKey/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getSpaceSettingsParams,
    response: { 200: 'SpaceSettings', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Space settings'],
      summary: 'Get space settings',
      description:
        "Returns the settings of a space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space.",
      operationId: 'getSpaceSettings',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-space.summary'] }],
    },
  })
  .put('/wiki/rest/api/space/:spaceKey/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.updateSpaceSettingsParams,
    body: 'SpaceSettingsUpdate',
    response: { 200: 'SpaceSettings', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Space settings'],
      summary: 'Update space settings',
      description:
        'Updates the settings for a space.\n\n**[Permissions](https://support.atlassian.com/confluence-cloud/docs/what-are-confluences-roles/) required**:\n[`manage/space`](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) permission for the space.\n\n**Note:** To find the display name for each permission ID, call the [Get available space permissions](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space-permissions/#api-space-permissions-get) API.',
      operationId: 'updateSpaceSettings',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    },
  })
  .get('/wiki/rest/api/space/:spaceKey/state', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getSpaceContentStatesParams,
    response: {
      200: WikiModel.getSpaceContentStatesResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Content states'],
      summary: 'Get space suggested content states',
      description:
        "Get content states that are suggested in the space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space.",
      operationId: 'getSpaceContentStates',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-space.summary'] }],
    },
  })
  .get('/wiki/rest/api/space/:spaceKey/state/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getContentStateSettingsParams,
    response: { 200: 'ContentStateSettings', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content states'],
      summary: 'Get content state settings for space',
      description:
        "Get object describing whether content states are allowed at all, if custom content states or space content states\nare restricted, and a list of space content states allowed for the space if they are not restricted.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'getContentStateSettings',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-space.summary'] }],
    },
  })
  .get('/wiki/rest/api/space/:spaceKey/state/content', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getContentsWithStateParams,
    query: WikiModel.getContentsWithStateQuery,
    response: { 200: 'ContentArray', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content states'],
      summary: 'Get content in space with given content state',
      description:
        "Returns all content that has the provided content state in a space.\n\nIf the expand query parameter is used with the `body.export_view` and/or `body.styled_view` properties, then the query limit parameter will be restricted to a maximum value of 25.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space.",
      operationId: 'getContentsWithState',
      security: [{ oAuthDefinitions: ['read:confluence-content.all'] }, { basicAuth: [] }],
    },
  })
  .get('/wiki/rest/api/space/:spaceKey/theme', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getSpaceThemeParams,
    response: { 200: 'Theme', 404: t.Void() },
    detail: {
      tags: ['Themes'],
      summary: 'Get space theme',
      description:
        'Returns the theme selected for a space, if one is set. If no space\ntheme is set, this means that the space is inheriting the global look\nand feel settings.\n\n**[Permissions required](https://confluence.atlassian.com/x/_AozKw)**: ‘View’ permission for the space.',
      operationId: 'getSpaceTheme',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-space.summary'] }],
    },
  })
  .put('/wiki/rest/api/space/:spaceKey/theme', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.setSpaceThemeParams,
    body: 'ThemeUpdate',
    response: { 200: 'Theme', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Themes'],
      summary: 'Set space theme',
      description:
        "Sets the theme for a space. Note, if you want to reset the space theme to\nthe default Confluence theme, use the 'Reset space theme' method instead\nof this method.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'setSpaceTheme',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    },
  })
  .delete('/wiki/rest/api/space/:spaceKey/theme', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.resetSpaceThemeParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Themes'],
      summary: 'Reset space theme',
      description:
        "Resets the space theme. This means that the space will inherit the\nglobal look and feel settings\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space.",
      operationId: 'resetSpaceTheme',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    },
  })
  .get('/wiki/rest/api/space/:spaceKey/watch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getWatchersForSpaceParams,
    query: WikiModel.getWatchersForSpaceQuery,
    response: { 200: 'SpaceWatchArray', 404: t.Void() },
    detail: {
      tags: ['Content watches'],
      summary: 'Get space watchers',
      description: 'Returns a list of watchers of a space',
      operationId: 'getWatchersForSpace',
      security: [
        { basicAuth: [] },
        { oAuthDefinitions: ['read:watcher:confluence', 'read:user:confluence'] },
      ],
    },
  })
  .get('/wiki/rest/api/space/:spaceKey/label', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getLabelsForSpaceParams,
    query: WikiModel.getLabelsForSpaceQuery,
    response: { 200: 'LabelArray', 404: t.Void() },
    detail: {
      tags: ['Experimental'],
      summary: 'Get Space Labels',
      description:
        'Returns a list of labels associated with a space. Can provide a prefix as well as other filters to\nselect different types of labels.',
      operationId: 'getLabelsForSpace',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-space.summary'] }],
    },
  })
  .post('/wiki/rest/api/space/:spaceKey/label', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.addLabelsToSpaceParams,
    body: WikiModel.addLabelsToSpaceBody,
    response: { 200: 'LabelArray', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Experimental'],
      summary: 'Add labels to a space',
      description:
        'Adds labels to a piece of content. Does not modify the existing labels.\n\nNotes:\n\n- Labels can also be added when creating content ([Create content](#api-content-post)).\n- Labels can be updated when updating content ([Update content](#api-content-id-put)).\nThis will delete the existing labels and replace them with the labels in\nthe request.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to update the content.',
      operationId: 'addLabelsToSpace',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    },
  })
  .delete('/wiki/rest/api/space/:spaceKey/label', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.deleteLabelFromSpaceParams,
    query: WikiModel.deleteLabelFromSpaceQuery,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Experimental'],
      summary: 'Remove label from a space',
      operationId: 'deleteLabelFromSpace',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-space'] }],
    },
  })
  .put('/wiki/rest/api/template', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentTemplateUpdate',
    response: { 200: 'ContentTemplate', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Template'],
      summary: 'Update content template',
      description:
        "Updates a content template. Note, blueprint templates cannot be updated\nvia the REST API.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space to update a space template or 'Confluence Administrator'\nglobal permission to update a global template.",
      operationId: 'updateContentTemplate',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .post('/wiki/rest/api/template', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentTemplateCreate',
    response: { 200: 'ContentTemplate', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Template'],
      summary: 'Create content template',
      description:
        "Creates a new content template. Note, blueprint templates cannot be created via the REST API.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Admin' permission for the space to create a space template or 'Confluence Administrator'\nglobal permission to create a global template.",
      operationId: 'createContentTemplate',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .get('/wiki/rest/api/template/blueprint', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getBlueprintTemplatesQuery,
    response: { 200: 'BlueprintTemplateArray', 403: t.Void() },
    detail: {
      tags: ['Template'],
      summary: 'Get blueprint templates',
      description:
        "Returns all templates provided by blueprints. Use this method to retrieve\nall global blueprint templates or all blueprint templates in a space.\n\nNote, all global blueprints are inherited by each space. Space blueprints\ncan be customised without affecting the global blueprints.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space to view blueprints for the space and permission\nto access the Confluence site ('Can use' global permission) to view global blueprints.",
      operationId: 'getBlueprintTemplates',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    },
  })
  .get('/wiki/rest/api/template/page', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getContentTemplatesQuery,
    response: { 200: 'ContentTemplateArray', 403: t.Void() },
    detail: {
      tags: ['Template'],
      summary: 'Get content templates',
      description:
        "Returns all content templates. Use this method to retrieve all global\ncontent templates or all content templates in a space.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space to view space templates and permission to\naccess the Confluence site ('Can use' global permission) to view global templates.",
      operationId: 'getContentTemplates',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    },
  })
  .get('/wiki/rest/api/template/:contentTemplateId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getContentTemplateParams,
    query: WikiModel.getContentTemplateQuery,
    response: { 200: 'ContentTemplate', 403: t.Void() },
    detail: {
      tags: ['Template'],
      summary: 'Get content template',
      description:
        "Returns a content template. This includes information about template,\nlike the name, the space or blueprint that the template is in, the body\nof the template, and more.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'View' permission for the space to view space templates and permission to\naccess the Confluence site ('Can use' global permission) to view global templates.",
      operationId: 'getContentTemplate',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    },
  })
  .delete('/wiki/rest/api/template/:contentTemplateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.removeTemplateParams,
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Template'],
      summary: 'Remove template',
      description:
        "Deletes a template. This results in different actions depending on the\ntype of template:\n\n- If the template is a content template, it is deleted.\n- If the template is a modified space-level blueprint template, it reverts\nto the template inherited from the global-level blueprint template.\n- If the template is a modified global-level blueprint template, it reverts\nto the default global-level blueprint template.\n\n Note, unmodified blueprint templates cannot be deleted.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n        'Admin' permission for the space to delete a space template or 'Confluence Administrator'\n        global permission to delete a global template.",
      operationId: 'removeTemplate',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .get('/wiki/rest/api/user', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getUserQuery,
    response: { 200: 'User', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get user',
      description:
        "Returns a user. This includes information about the user, such as the\ndisplay name, account ID, profile picture, and more. The information returned may be\nrestricted by the user's profile visibility settings.\n\n**Note:** to add, edit, or delete users in your organization, see the\n[user management REST API](/cloud/admin/user-management/about/).\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getUser',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-user'] }],
    },
  })
  .get('/wiki/rest/api/user/anonymous', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getAnonymousUserQuery,
    response: { 200: 'UserAnonymous', 403: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get anonymous user',
      description:
        "Returns information about how anonymous users are represented, like the\nprofile picture and display name.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getAnonymousUser',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-user'] }],
    },
  })
  .get('/wiki/rest/api/user/current', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getCurrentUserQuery,
    response: { 200: 'User', 403: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get current user',
      description:
        "Returns the currently logged-in user. This includes information about\nthe user, like the display name, userKey, account ID, profile picture,\nand more.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getCurrentUser',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-user'] }],
    },
  })
  .get('/wiki/rest/api/user/memberof', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getGroupMembershipsForUserQuery,
    response: { 200: 'GroupArrayWithLinks', 403: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get group memberships for user',
      description:
        "Returns the groups that a user is a member of.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getGroupMembershipsForUser',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-user'] }],
    },
  })
  .get('/wiki/rest/api/user/bulk', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getBulkUserLookupQuery,
    response: { 200: 'BulkUserLookupArray', 403: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get multiple users using ids',
      description:
        "Returns user details for the ids provided in the request.\nCurrently this API returns a maximum of 100 results.\nIf more than 100 account ids are passed in, then the first 100 will be returned.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getBulkUserLookup',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-user'] }],
    },
  })
  .get('/wiki/rest/api/user/watch/content/:contentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getContentWatchStatusParams,
    query: WikiModel.getContentWatchStatusQuery,
    response: { 200: 'UserWatch', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content watches'],
      summary: 'Get content watch status',
      description:
        "Returns whether a user is watching a piece of content. Choose the user by\ndoing one of the following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getContentWatchStatus',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    },
  })
  .post('/wiki/rest/api/user/watch/content/:contentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.addContentWatcherParams,
    query: WikiModel.addContentWatcherQuery,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content watches'],
      summary: 'Add content watcher',
      description:
        "Adds a user as a watcher to a piece of content. Choose the user by doing\none of the following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\nNote, you must add the `X-Atlassian-Token: no-check` header when making a\nrequest, as this operation has XSRF protection.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'addContentWatcher',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .delete('/wiki/rest/api/user/watch/content/:contentId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: WikiModel.removeContentWatcherParams,
    query: WikiModel.removeContentWatcherQuery,
    headers: WikiModel.removeContentWatcherHeaders,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content watches'],
      summary: 'Remove content watcher',
      description:
        "Removes a user as a watcher from a piece of content. Choose the user by\ndoing one of the following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'removeContentWatcher',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .get('/wiki/rest/api/user/watch/label/:labelName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.isWatchingLabelParams,
    query: WikiModel.isWatchingLabelQuery,
    response: { 200: 'UserWatch', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content watches'],
      summary: 'Get label watch status',
      description:
        "Returns whether a user is watching a label. Choose the user by doing one\nof the following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'isWatchingLabel',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    },
  })
  .post('/wiki/rest/api/user/watch/label/:labelName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: WikiModel.addLabelWatcherParams,
    query: WikiModel.addLabelWatcherQuery,
    headers: WikiModel.addLabelWatcherHeaders,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content watches'],
      summary: 'Add label watcher',
      description:
        "Adds a user as a watcher to a label. Choose the user by doing one of the\nfollowing:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\nNote, you must add the `X-Atlassian-Token: no-check` header when making a\nrequest, as this operation has XSRF protection.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'addLabelWatcher',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .delete('/wiki/rest/api/user/watch/label/:labelName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.removeLabelWatcherParams,
    query: WikiModel.removeLabelWatcherQuery,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content watches'],
      summary: 'Remove label watcher',
      description:
        "Removes a user as a watcher from a label. Choose the user by doing one of\nthe following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'removeLabelWatcher',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .get('/wiki/rest/api/user/watch/space/:spaceKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.isWatchingSpaceParams,
    query: WikiModel.isWatchingSpaceQuery,
    response: { 200: 'UserWatch', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content watches'],
      summary: 'Get space watch status',
      description:
        "Returns whether a user is watching a space. Choose the user by\ndoing one of the following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'isWatchingSpace',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    },
  })
  .post('/wiki/rest/api/user/watch/space/:spaceKey', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: WikiModel.addSpaceWatcherParams,
    query: WikiModel.addSpaceWatcherQuery,
    headers: WikiModel.addSpaceWatcherHeaders,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content watches'],
      summary: 'Add space watcher',
      description:
        "Adds a user as a watcher to a space. Choose the user by doing one of the\nfollowing:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\nNote, you must add the `X-Atlassian-Token: no-check` header when making a\nrequest, as this operation has XSRF protection.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'addSpaceWatcher',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .delete('/wiki/rest/api/user/watch/space/:spaceKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.removeSpaceWatchParams,
    query: WikiModel.removeSpaceWatchQuery,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Content watches'],
      summary: 'Remove space watch',
      description:
        "Removes a user as a watcher from a space. Choose the user by doing one of\nthe following:\n\n- Specify a user via a query parameter: Use the `accountId` to identify the user.\n- Do not specify a user: The currently logged-in user will be used.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\n'Confluence Administrator' global permission or 'Space Administrator' permission for the relevant space if specifying a user, otherwise\npermission to access the Confluence site ('Can use' global permission).",
      operationId: 'removeSpaceWatch',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:confluence-content'] }],
    },
  })
  .get('/wiki/rest/api/user/email', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getPrivacyUnsafeUserEmailQuery,
    response: {
      200: 'AccountIdEmailRecord',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      501: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Get user email address',
      description:
        "Returns a user's email address regardless of the user’s profile visibility settings. For Connect apps, this API is only available to apps approved by\nAtlassian, according to these [guidelines](https://community.developer.atlassian.com/t/guidelines-for-requesting-access-to-email-address/27603).\nFor Forge apps, this API only supports access via asApp() requests.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getPrivacyUnsafeUserEmail',
    },
  })
  .get('/wiki/rest/api/user/email/bulk', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.getPrivacyUnsafeUserEmailBulkQuery,
    response: { 200: 'AccountIdEmailRecordArray', 400: t.Void(), 401: t.Void(), 501: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get user email addresses in batch',
      description:
        "Returns a user's email address regardless of the user’s profile visibility settings. For Connect apps, this API is only available to apps approved by\nAtlassian, according to these [guidelines](https://community.developer.atlassian.com/t/guidelines-for-requesting-access-to-email-address/27603).\nFor Forge apps, this API only supports access via asApp() requests.\n\nAny accounts which are not available will not be included in the result.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getPrivacyUnsafeUserEmailBulk',
    },
  })
  .get('/wiki/rest/atlassian-connect/1/app/module/dynamic', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Dynamic modules'],
      summary: 'Get modules',
      description:
        'Returns all modules registered dynamically by the calling app.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
      operationId: 'getModules',
    },
  })
  .post('/wiki/rest/atlassian-connect/1/app/module/dynamic', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Dynamic modules'],
      summary: 'Register modules',
      description:
        'Registers a list of modules. For the list of modules that support dynamic registration, see [Dynamic modules](https://developer.atlassian.com/cloud/confluence/dynamic-modules/).\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
      operationId: 'registerModules',
    },
  })
  .delete('/wiki/rest/atlassian-connect/1/app/module/dynamic', ({ query }) => { throw new Error('Not implemented') }, {
    query: WikiModel.removeModulesQuery,
    response: { 204: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Dynamic modules'],
      summary: 'Remove modules',
      description:
        'Remove all or a list of modules registered by the calling app.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
      operationId: 'removeModules',
    },
  })
  .get('/wiki/rest/api/analytics/content/:contentId/views', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getViewsParams,
    query: WikiModel.getViewsQuery,
    response: {
      200: WikiModel.getViewsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get views',
      description: 'Get the total number of views a piece of content has.',
      operationId: 'getViews',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    },
  })
  .get('/wiki/rest/api/analytics/content/:contentId/viewers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getViewersParams,
    query: WikiModel.getViewersQuery,
    response: {
      200: WikiModel.getViewersResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Analytics'],
      summary: 'Get viewers',
      description: 'Get the total number of distinct viewers a piece of content has.',
      operationId: 'getViewers',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:confluence-content.summary'] }],
    },
  })
  .get('/wiki/rest/api/user/:userId/property', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getUserPropertiesParams,
    query: WikiModel.getUserPropertiesQuery,
    response: {
      200: 'UserPropertyKeyArray',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['User properties'],
      summary: 'Get user properties',
      description:
        "Returns the properties for a user as list of property keys. For more information\nabout user properties, see [Confluence entity properties](https://developer.atlassian.com/cloud/confluence/confluence-entity-properties/).\n`Note`, these properties stored against a user are on a Confluence site level and not space/content level.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getUserProperties',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:user.property:confluence'] }],
    },
  })
  .get('/wiki/rest/api/user/:userId/property/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.getUserPropertyParams,
    response: { 200: 'UserProperty', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['User properties'],
      summary: 'Get user property',
      description:
        "Returns the property corresponding to `key` for a user. For more information\nabout user properties, see [Confluence entity properties](https://developer.atlassian.com/cloud/confluence/confluence-entity-properties/).\n`Note`, these properties stored against a user are on a Confluence site level and not space/content level.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'getUserProperty',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['read:user.property:confluence'] }],
    },
  })
  .put('/wiki/rest/api/user/:userId/property/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.updateUserPropertyParams,
    body: 'UserPropertyUpdate',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['User properties'],
      summary: 'Update user property',
      description:
        "Updates a property for the given user. Note, you cannot update the key of a user property, only the value.\nFor more information about user properties, see\n[Confluence entity properties](https://developer.atlassian.com/cloud/confluence/confluence-entity-properties/).\n`Note`, these properties stored against a user are on a Confluence site level and not space/content level.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'updateUserProperty',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:user.property:confluence'] }],
    },
  })
  .post('/wiki/rest/api/user/:userId/property/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WikiModel.createUserPropertyParams,
    body: 'UserPropertyCreate',
    response: {
      201: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['User properties'],
      summary: 'Create user property by key',
      description:
        "Creates a property for a user. For more information  about user properties, see [Confluence entity properties]\n(https://developer.atlassian.com/cloud/confluence/confluence-entity-properties/).\n`Note`, these properties stored against a user are on a Confluence site level and not space/content level.\n\n`Note:` the number of properties which could be created per app in a tenant for each user might be\nrestricted by fixed system limits.\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'createUserProperty',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:user.property:confluence'] }],
    },
  })
  .delete('/wiki/rest/api/user/:userId/property/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: WikiModel.deleteUserPropertyParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['User properties'],
      summary: 'Delete user property',
      description:
        "Deletes a property for the given user.\nFor more information about user properties, see\n[Confluence entity properties](https://developer.atlassian.com/cloud/confluence/confluence-entity-properties/).\n`Note`, these properties stored against a user are on a Confluence site level and not space/content level.\n\n**[Permissions](https://confluence.atlassian.com/x/_AozKw) required**:\nPermission to access the Confluence site ('Can use' global permission).",
      operationId: 'deleteUserProperty',
      security: [{ basicAuth: [] }, { oAuthDefinitions: ['write:user.property:confluence'] }],
    },
  })
