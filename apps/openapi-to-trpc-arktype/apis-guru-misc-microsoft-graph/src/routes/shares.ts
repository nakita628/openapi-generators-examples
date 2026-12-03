import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphColumnDefinitionCollectionResponseSchema,
  MicrosoftGraphColumnDefinitionSchema,
  MicrosoftGraphColumnLinkCollectionResponseSchema,
  MicrosoftGraphColumnLinkSchema,
  MicrosoftGraphContentTypeCollectionResponseSchema,
  MicrosoftGraphContentTypeSchema,
  MicrosoftGraphDocumentSetVersionCollectionResponseSchema,
  MicrosoftGraphDocumentSetVersionSchema,
  MicrosoftGraphDriveItemCollectionResponseSchema,
  MicrosoftGraphDriveItemSchema,
  MicrosoftGraphDriveRecipientSchema,
  MicrosoftGraphDriveSchema,
  MicrosoftGraphFieldValueSetSchema,
  MicrosoftGraphItemActivityStatSchema,
  MicrosoftGraphItemAnalyticsSchema,
  MicrosoftGraphItemReferenceSchema,
  MicrosoftGraphListItemCollectionResponseSchema,
  MicrosoftGraphListItemSchema,
  MicrosoftGraphListItemVersionCollectionResponseSchema,
  MicrosoftGraphListItemVersionSchema,
  MicrosoftGraphListSchema,
  MicrosoftGraphPermissionSchema,
  MicrosoftGraphRichLongRunningOperationCollectionResponseSchema,
  MicrosoftGraphRichLongRunningOperationSchema,
  MicrosoftGraphSharedDriveItemCollectionResponseSchema,
  MicrosoftGraphSharedDriveItemSchema,
  MicrosoftGraphSiteSchema,
  MicrosoftGraphSubscriptionCollectionResponseSchema,
  MicrosoftGraphSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const sharesRouter = t.router({
  getShares: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'eTag',
            'eTag desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'name',
            'name desc',
            'parentReference',
            'parentReference desc',
            'webUrl',
            'webUrl desc',
            'owner',
            'owner desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'createdBy',
            'createdDateTime',
            'description',
            'eTag',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'name',
            'parentReference',
            'webUrl',
            'owner',
            'createdByUser',
            'lastModifiedByUser',
            'driveItem',
            'items',
            'list',
            'listItem',
            'permission',
            'root',
            'site',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdByUser' | 'lastModifiedByUser' | 'driveItem' | 'items' | 'list' | 'listItem' | 'permission' | 'root' | 'site'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSharedDriveItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShares: t.procedure
    .input(MicrosoftGraphSharedDriveItemSchema)
    .output(MicrosoftGraphSharedDriveItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdBy',
            'createdDateTime',
            'description',
            'eTag',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'name',
            'parentReference',
            'webUrl',
            'owner',
            'createdByUser',
            'lastModifiedByUser',
            'driveItem',
            'items',
            'list',
            'listItem',
            'permission',
            'root',
            'site',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdByUser' | 'lastModifiedByUser' | 'driveItem' | 'items' | 'list' | 'listItem' | 'permission' | 'root' | 'site'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSharedDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemId: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemId: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', body: MicrosoftGraphSharedDriveItemSchema }))
    .output(MicrosoftGraphSharedDriveItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdDriveItem: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdBy',
            'createdDateTime',
            'description',
            'eTag',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'name',
            'parentReference',
            'webUrl',
            'audio',
            'bundle',
            'content',
            'cTag',
            'deleted',
            'file',
            'fileSystemInfo',
            'folder',
            'image',
            'location',
            'malware',
            'package',
            'pendingOperations',
            'photo',
            'publication',
            'remoteItem',
            'root',
            'searchResult',
            'shared',
            'sharepointIds',
            'size',
            'specialFolder',
            'video',
            'webDavUrl',
            'createdByUser',
            'lastModifiedByUser',
            'workbook',
            'analytics',
            'children',
            'listItem',
            'permissions',
            'subscriptions',
            'thumbnails',
            'versions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdByUser' | 'lastModifiedByUser' | 'workbook' | 'analytics' | 'children' | 'listItem' | 'permissions' | 'subscriptions' | 'thumbnails' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdDriveItemContent: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdDriveItemContent: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdItems: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'eTag',
            'eTag desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'name',
            'name desc',
            'parentReference',
            'parentReference desc',
            'webUrl',
            'webUrl desc',
            'audio',
            'audio desc',
            'bundle',
            'bundle desc',
            'content',
            'content desc',
            'cTag',
            'cTag desc',
            'deleted',
            'deleted desc',
            'file',
            'file desc',
            'fileSystemInfo',
            'fileSystemInfo desc',
            'folder',
            'folder desc',
            'image',
            'image desc',
            'location',
            'location desc',
            'malware',
            'malware desc',
            'package',
            'package desc',
            'pendingOperations',
            'pendingOperations desc',
            'photo',
            'photo desc',
            'publication',
            'publication desc',
            'remoteItem',
            'remoteItem desc',
            'root',
            'root desc',
            'searchResult',
            'searchResult desc',
            'shared',
            'shared desc',
            'sharepointIds',
            'sharepointIds desc',
            'size',
            'size desc',
            'specialFolder',
            'specialFolder desc',
            'video',
            'video desc',
            'webDavUrl',
            'webDavUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'createdBy',
            'createdDateTime',
            'description',
            'eTag',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'name',
            'parentReference',
            'webUrl',
            'audio',
            'bundle',
            'content',
            'cTag',
            'deleted',
            'file',
            'fileSystemInfo',
            'folder',
            'image',
            'location',
            'malware',
            'package',
            'pendingOperations',
            'photo',
            'publication',
            'remoteItem',
            'root',
            'searchResult',
            'shared',
            'sharepointIds',
            'size',
            'specialFolder',
            'video',
            'webDavUrl',
            'createdByUser',
            'lastModifiedByUser',
            'workbook',
            'analytics',
            'children',
            'listItem',
            'permissions',
            'subscriptions',
            'thumbnails',
            'versions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdByUser' | 'lastModifiedByUser' | 'workbook' | 'analytics' | 'children' | 'listItem' | 'permissions' | 'subscriptions' | 'thumbnails' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDriveItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdItemsCount: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdItemsDriveItemId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'driveItem-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdBy',
            'createdDateTime',
            'description',
            'eTag',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'name',
            'parentReference',
            'webUrl',
            'audio',
            'bundle',
            'content',
            'cTag',
            'deleted',
            'file',
            'fileSystemInfo',
            'folder',
            'image',
            'location',
            'malware',
            'package',
            'pendingOperations',
            'photo',
            'publication',
            'remoteItem',
            'root',
            'searchResult',
            'shared',
            'sharepointIds',
            'size',
            'specialFolder',
            'video',
            'webDavUrl',
            'createdByUser',
            'lastModifiedByUser',
            'workbook',
            'analytics',
            'children',
            'listItem',
            'permissions',
            'subscriptions',
            'thumbnails',
            'versions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdByUser' | 'lastModifiedByUser' | 'workbook' | 'analytics' | 'children' | 'listItem' | 'permissions' | 'subscriptions' | 'thumbnails' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdItemsDriveItemIdContent: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'driveItem-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdItemsDriveItemIdContent: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'driveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdList: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdBy',
            'createdDateTime',
            'description',
            'eTag',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'name',
            'parentReference',
            'webUrl',
            'displayName',
            'list',
            'sharepointIds',
            'system',
            'createdByUser',
            'lastModifiedByUser',
            'columns',
            'contentTypes',
            'drive',
            'items',
            'operations',
            'subscriptions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdByUser' | 'lastModifiedByUser' | 'columns' | 'contentTypes' | 'drive' | 'items' | 'operations' | 'subscriptions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemIdList: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdList: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', body: MicrosoftGraphListSchema }))
    .output(MicrosoftGraphListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumns: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'boolean',
            'boolean desc',
            'calculated',
            'calculated desc',
            'choice',
            'choice desc',
            'columnGroup',
            'columnGroup desc',
            'contentApprovalStatus',
            'contentApprovalStatus desc',
            'currency',
            'currency desc',
            'dateTime',
            'dateTime desc',
            'defaultValue',
            'defaultValue desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'enforceUniqueValues',
            'enforceUniqueValues desc',
            'geolocation',
            'geolocation desc',
            'hidden',
            'hidden desc',
            'hyperlinkOrPicture',
            'hyperlinkOrPicture desc',
            'indexed',
            'indexed desc',
            'isDeletable',
            'isDeletable desc',
            'isReorderable',
            'isReorderable desc',
            'isSealed',
            'isSealed desc',
            'lookup',
            'lookup desc',
            'name',
            'name desc',
            'number',
            'number desc',
            'personOrGroup',
            'personOrGroup desc',
            'propagateChanges',
            'propagateChanges desc',
            'readOnly',
            'readOnly desc',
            'required',
            'required desc',
            'sourceContentType',
            'sourceContentType desc',
            'term',
            'term desc',
            'text',
            'text desc',
            'thumbnail',
            'thumbnail desc',
            'type',
            'type desc',
            'validation',
            'validation desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'boolean',
            'calculated',
            'choice',
            'columnGroup',
            'contentApprovalStatus',
            'currency',
            'dateTime',
            'defaultValue',
            'description',
            'displayName',
            'enforceUniqueValues',
            'geolocation',
            'hidden',
            'hyperlinkOrPicture',
            'indexed',
            'isDeletable',
            'isReorderable',
            'isSealed',
            'lookup',
            'name',
            'number',
            'personOrGroup',
            'propagateChanges',
            'readOnly',
            'required',
            'sourceContentType',
            'term',
            'text',
            'thumbnail',
            'type',
            'validation',
            'sourceColumn',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'sourceColumn'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListColumns: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', body: MicrosoftGraphColumnDefinitionSchema }))
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumnsCount: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumnsColumnDefinitionId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'columnDefinition-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'boolean',
            'calculated',
            'choice',
            'columnGroup',
            'contentApprovalStatus',
            'currency',
            'dateTime',
            'defaultValue',
            'description',
            'displayName',
            'enforceUniqueValues',
            'geolocation',
            'hidden',
            'hyperlinkOrPicture',
            'indexed',
            'isDeletable',
            'isReorderable',
            'isSealed',
            'lookup',
            'name',
            'number',
            'personOrGroup',
            'propagateChanges',
            'readOnly',
            'required',
            'sourceContentType',
            'term',
            'text',
            'thumbnail',
            'type',
            'validation',
            'sourceColumn',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'sourceColumn'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemIdListColumnsColumnDefinitionId: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'columnDefinition-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListColumnsColumnDefinitionId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'columnDefinition-id': 'string',
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListColumnsColumnDefinitionIdSourceColumn: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'columnDefinition-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'boolean',
            'calculated',
            'choice',
            'columnGroup',
            'contentApprovalStatus',
            'currency',
            'dateTime',
            'defaultValue',
            'description',
            'displayName',
            'enforceUniqueValues',
            'geolocation',
            'hidden',
            'hyperlinkOrPicture',
            'indexed',
            'isDeletable',
            'isReorderable',
            'isSealed',
            'lookup',
            'name',
            'number',
            'personOrGroup',
            'propagateChanges',
            'readOnly',
            'required',
            'sourceContentType',
            'term',
            'text',
            'thumbnail',
            'type',
            'validation',
            'sourceColumn',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'sourceColumn'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypes: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'associatedHubsUrls',
            'associatedHubsUrls desc',
            'description',
            'description desc',
            'documentSet',
            'documentSet desc',
            'documentTemplate',
            'documentTemplate desc',
            'group',
            'group desc',
            'hidden',
            'hidden desc',
            'inheritedFrom',
            'inheritedFrom desc',
            'isBuiltIn',
            'isBuiltIn desc',
            'name',
            'name desc',
            'order',
            'order desc',
            'parentId',
            'parentId desc',
            'propagateChanges',
            'propagateChanges desc',
            'readOnly',
            'readOnly desc',
            'sealed',
            'sealed desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'associatedHubsUrls',
            'description',
            'documentSet',
            'documentTemplate',
            'group',
            'hidden',
            'inheritedFrom',
            'isBuiltIn',
            'name',
            'order',
            'parentId',
            'propagateChanges',
            'readOnly',
            'sealed',
            'base',
            'baseTypes',
            'columnLinks',
            'columnPositions',
            'columns',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'base' | 'baseTypes' | 'columnLinks' | 'columnPositions' | 'columns'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphContentTypeCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypes: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', body: MicrosoftGraphContentTypeSchema }))
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesCount: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesMicrosoftGraphAddCopy: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'contentType?': 'string' }))
    .output(type(MicrosoftGraphContentTypeSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesMicrosoftGraphAddCopyFromContentTypeHub: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'contentTypeId?': 'string' }))
    .output(type(MicrosoftGraphContentTypeSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesMicrosoftGraphGetCompatibleHubContentTypes: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          type.enumerated(
            'id',
            'associatedHubsUrls',
            'description',
            'documentSet',
            'documentTemplate',
            'group',
            'hidden',
            'inheritedFrom',
            'isBuiltIn',
            'name',
            'order',
            'parentId',
            'propagateChanges',
            'readOnly',
            'sealed',
            'base',
            'baseTypes',
            'columnLinks',
            'columnPositions',
            'columns',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'associatedHubsUrls',
            'associatedHubsUrls desc',
            'description',
            'description desc',
            'documentSet',
            'documentSet desc',
            'documentTemplate',
            'documentTemplate desc',
            'group',
            'group desc',
            'hidden',
            'hidden desc',
            'inheritedFrom',
            'inheritedFrom desc',
            'isBuiltIn',
            'isBuiltIn desc',
            'name',
            'name desc',
            'order',
            'order desc',
            'parentId',
            'parentId desc',
            'propagateChanges',
            'propagateChanges desc',
            'readOnly',
            'readOnly desc',
            'sealed',
            'sealed desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphContentTypeSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'associatedHubsUrls',
            'description',
            'documentSet',
            'documentTemplate',
            'group',
            'hidden',
            'inheritedFrom',
            'isBuiltIn',
            'name',
            'order',
            'parentId',
            'propagateChanges',
            'readOnly',
            'sealed',
            'base',
            'baseTypes',
            'columnLinks',
            'columnPositions',
            'columns',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'base' | 'baseTypes' | 'columnLinks' | 'columnPositions' | 'columns'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemIdListContentTypesContentTypeId: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'contentType-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListContentTypesContentTypeId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        body: MicrosoftGraphContentTypeSchema,
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBase: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'associatedHubsUrls',
            'description',
            'documentSet',
            'documentTemplate',
            'group',
            'hidden',
            'inheritedFrom',
            'isBuiltIn',
            'name',
            'order',
            'parentId',
            'propagateChanges',
            'readOnly',
            'sealed',
            'base',
            'baseTypes',
            'columnLinks',
            'columnPositions',
            'columns',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'base' | 'baseTypes' | 'columnLinks' | 'columnPositions' | 'columns'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBaseTypes: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'associatedHubsUrls',
            'associatedHubsUrls desc',
            'description',
            'description desc',
            'documentSet',
            'documentSet desc',
            'documentTemplate',
            'documentTemplate desc',
            'group',
            'group desc',
            'hidden',
            'hidden desc',
            'inheritedFrom',
            'inheritedFrom desc',
            'isBuiltIn',
            'isBuiltIn desc',
            'name',
            'name desc',
            'order',
            'order desc',
            'parentId',
            'parentId desc',
            'propagateChanges',
            'propagateChanges desc',
            'readOnly',
            'readOnly desc',
            'sealed',
            'sealed desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'associatedHubsUrls',
            'description',
            'documentSet',
            'documentTemplate',
            'group',
            'hidden',
            'inheritedFrom',
            'isBuiltIn',
            'name',
            'order',
            'parentId',
            'propagateChanges',
            'readOnly',
            'sealed',
            'base',
            'baseTypes',
            'columnLinks',
            'columnPositions',
            'columns',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'base' | 'baseTypes' | 'columnLinks' | 'columnPositions' | 'columns'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphContentTypeCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBaseTypesCount: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdBaseTypesContentTypeId1: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        'contentType-id1': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'associatedHubsUrls',
            'description',
            'documentSet',
            'documentTemplate',
            'group',
            'hidden',
            'inheritedFrom',
            'isBuiltIn',
            'name',
            'order',
            'parentId',
            'propagateChanges',
            'readOnly',
            'sealed',
            'base',
            'baseTypes',
            'columnLinks',
            'columnPositions',
            'columns',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'base' | 'baseTypes' | 'columnLinks' | 'columnPositions' | 'columns'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'name' | 'name desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'name'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphColumnLinkCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksCount: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        'columnLink-id': 'string',
        '$select?': type("'id' | 'name'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        'columnLink-id': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        'columnLink-id': 'string',
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnPositions: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'boolean',
            'boolean desc',
            'calculated',
            'calculated desc',
            'choice',
            'choice desc',
            'columnGroup',
            'columnGroup desc',
            'contentApprovalStatus',
            'contentApprovalStatus desc',
            'currency',
            'currency desc',
            'dateTime',
            'dateTime desc',
            'defaultValue',
            'defaultValue desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'enforceUniqueValues',
            'enforceUniqueValues desc',
            'geolocation',
            'geolocation desc',
            'hidden',
            'hidden desc',
            'hyperlinkOrPicture',
            'hyperlinkOrPicture desc',
            'indexed',
            'indexed desc',
            'isDeletable',
            'isDeletable desc',
            'isReorderable',
            'isReorderable desc',
            'isSealed',
            'isSealed desc',
            'lookup',
            'lookup desc',
            'name',
            'name desc',
            'number',
            'number desc',
            'personOrGroup',
            'personOrGroup desc',
            'propagateChanges',
            'propagateChanges desc',
            'readOnly',
            'readOnly desc',
            'required',
            'required desc',
            'sourceContentType',
            'sourceContentType desc',
            'term',
            'term desc',
            'text',
            'text desc',
            'thumbnail',
            'thumbnail desc',
            'type',
            'type desc',
            'validation',
            'validation desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'boolean',
            'calculated',
            'choice',
            'columnGroup',
            'contentApprovalStatus',
            'currency',
            'dateTime',
            'defaultValue',
            'description',
            'displayName',
            'enforceUniqueValues',
            'geolocation',
            'hidden',
            'hyperlinkOrPicture',
            'indexed',
            'isDeletable',
            'isReorderable',
            'isSealed',
            'lookup',
            'name',
            'number',
            'personOrGroup',
            'propagateChanges',
            'readOnly',
            'required',
            'sourceContentType',
            'term',
            'text',
            'thumbnail',
            'type',
            'validation',
            'sourceColumn',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'sourceColumn'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnPositionsCount: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnPositionsColumnDefinitionId:
    t.procedure
      .input(
        type({
          'sharedDriveItem-id': 'string',
          'contentType-id': 'string',
          'columnDefinition-id': 'string',
          '$select?': type(
            type.enumerated(
              'id',
              'boolean',
              'calculated',
              'choice',
              'columnGroup',
              'contentApprovalStatus',
              'currency',
              'dateTime',
              'defaultValue',
              'description',
              'displayName',
              'enforceUniqueValues',
              'geolocation',
              'hidden',
              'hyperlinkOrPicture',
              'indexed',
              'isDeletable',
              'isReorderable',
              'isSealed',
              'lookup',
              'name',
              'number',
              'personOrGroup',
              'propagateChanges',
              'readOnly',
              'required',
              'sourceContentType',
              'term',
              'text',
              'thumbnail',
              'type',
              'validation',
              'sourceColumn',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'sourceColumn'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphColumnDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'boolean',
            'boolean desc',
            'calculated',
            'calculated desc',
            'choice',
            'choice desc',
            'columnGroup',
            'columnGroup desc',
            'contentApprovalStatus',
            'contentApprovalStatus desc',
            'currency',
            'currency desc',
            'dateTime',
            'dateTime desc',
            'defaultValue',
            'defaultValue desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'enforceUniqueValues',
            'enforceUniqueValues desc',
            'geolocation',
            'geolocation desc',
            'hidden',
            'hidden desc',
            'hyperlinkOrPicture',
            'hyperlinkOrPicture desc',
            'indexed',
            'indexed desc',
            'isDeletable',
            'isDeletable desc',
            'isReorderable',
            'isReorderable desc',
            'isSealed',
            'isSealed desc',
            'lookup',
            'lookup desc',
            'name',
            'name desc',
            'number',
            'number desc',
            'personOrGroup',
            'personOrGroup desc',
            'propagateChanges',
            'propagateChanges desc',
            'readOnly',
            'readOnly desc',
            'required',
            'required desc',
            'sourceContentType',
            'sourceContentType desc',
            'term',
            'term desc',
            'text',
            'text desc',
            'thumbnail',
            'thumbnail desc',
            'type',
            'type desc',
            'validation',
            'validation desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'boolean',
            'calculated',
            'choice',
            'columnGroup',
            'contentApprovalStatus',
            'currency',
            'dateTime',
            'defaultValue',
            'description',
            'displayName',
            'enforceUniqueValues',
            'geolocation',
            'hidden',
            'hyperlinkOrPicture',
            'indexed',
            'isDeletable',
            'isReorderable',
            'isSealed',
            'lookup',
            'name',
            'number',
            'personOrGroup',
            'propagateChanges',
            'readOnly',
            'required',
            'sourceContentType',
            'term',
            'text',
            'thumbnail',
            'type',
            'validation',
            'sourceColumn',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'sourceColumn'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsCount: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        'columnDefinition-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'boolean',
            'calculated',
            'choice',
            'columnGroup',
            'contentApprovalStatus',
            'currency',
            'dateTime',
            'defaultValue',
            'description',
            'displayName',
            'enforceUniqueValues',
            'geolocation',
            'hidden',
            'hyperlinkOrPicture',
            'indexed',
            'isDeletable',
            'isReorderable',
            'isSealed',
            'lookup',
            'name',
            'number',
            'personOrGroup',
            'propagateChanges',
            'readOnly',
            'required',
            'sourceContentType',
            'term',
            'text',
            'thumbnail',
            'type',
            'validation',
            'sourceColumn',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'sourceColumn'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        'columnDefinition-id': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'contentType-id': 'string',
        'columnDefinition-id': 'string',
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdColumnsColumnDefinitionIdSourceColumn:
    t.procedure
      .input(
        type({
          'sharedDriveItem-id': 'string',
          'contentType-id': 'string',
          'columnDefinition-id': 'string',
          '$select?': type(
            type.enumerated(
              'id',
              'boolean',
              'calculated',
              'choice',
              'columnGroup',
              'contentApprovalStatus',
              'currency',
              'dateTime',
              'defaultValue',
              'description',
              'displayName',
              'enforceUniqueValues',
              'geolocation',
              'hidden',
              'hyperlinkOrPicture',
              'indexed',
              'isDeletable',
              'isReorderable',
              'isSealed',
              'lookup',
              'name',
              'number',
              'personOrGroup',
              'propagateChanges',
              'readOnly',
              'required',
              'sourceContentType',
              'term',
              'text',
              'thumbnail',
              'type',
              'validation',
              'sourceColumn',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'sourceColumn'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphColumnDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphAssociateWithHubSites:
    t.procedure
      .input(
        type({
          'sharedDriveItem-id': 'string',
          'contentType-id': 'string',
          'hubSiteUrls?': 'string[]',
          'propagateToExistingLists?': 'boolean | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphCopyToDefaultContentLocation:
    t.procedure
      .input(
        type({
          'sharedDriveItem-id': 'string',
          'contentType-id': 'string',
          'destinationFileName?': 'string | null',
          'sourceFile?': MicrosoftGraphItemReferenceSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphIsPublished: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'contentType-id': 'string' }))
    .output(type({ 'value?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphPublish: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'contentType-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListContentTypesContentTypeIdMicrosoftGraphUnpublish: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'contentType-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListDrive: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdBy',
            'createdDateTime',
            'description',
            'eTag',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'name',
            'parentReference',
            'webUrl',
            'driveType',
            'owner',
            'quota',
            'sharePointIds',
            'system',
            'createdByUser',
            'lastModifiedByUser',
            'bundles',
            'following',
            'items',
            'list',
            'root',
            'special',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdByUser' | 'lastModifiedByUser' | 'bundles' | 'following' | 'items' | 'list' | 'root' | 'special'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDriveSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItems: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'eTag',
            'eTag desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'name',
            'name desc',
            'parentReference',
            'parentReference desc',
            'webUrl',
            'webUrl desc',
            'contentType',
            'contentType desc',
            'sharepointIds',
            'sharepointIds desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'createdBy',
            'createdDateTime',
            'description',
            'eTag',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'name',
            'parentReference',
            'webUrl',
            'contentType',
            'sharepointIds',
            'createdByUser',
            'lastModifiedByUser',
            'analytics',
            'documentSetVersions',
            'driveItem',
            'fields',
            'versions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdByUser' | 'lastModifiedByUser' | 'analytics' | 'documentSetVersions' | 'driveItem' | 'fields' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphListItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListItems: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', body: MicrosoftGraphListItemSchema }))
    .output(MicrosoftGraphListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsCount: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdBy',
            'createdDateTime',
            'description',
            'eTag',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'name',
            'parentReference',
            'webUrl',
            'contentType',
            'sharepointIds',
            'createdByUser',
            'lastModifiedByUser',
            'analytics',
            'documentSetVersions',
            'driveItem',
            'fields',
            'versions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdByUser' | 'lastModifiedByUser' | 'analytics' | 'documentSetVersions' | 'driveItem' | 'fields' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemIdListItemsListItemId: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'listItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        body: MicrosoftGraphListItemSchema,
      }),
    )
    .output(MicrosoftGraphListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdAnalytics: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        '$select?': type("'id' | 'allTime' | 'itemActivityStats' | 'lastSevenDays'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'allTime' | 'itemActivityStats' | 'lastSevenDays'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphItemAnalyticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'publication',
            'publication desc',
            'comment',
            'comment desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'items',
            'items desc',
            'shouldCaptureMinorVersion',
            'shouldCaptureMinorVersion desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'publication' | 'comment' | 'createdBy' | 'createdDateTime' | 'items' | 'shouldCaptureMinorVersion' | 'fields'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'fields'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        body: MicrosoftGraphDocumentSetVersionSchema,
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsCount: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        'documentSetVersion-id': 'string',
        '$select?': type(
          "'id' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'publication' | 'comment' | 'createdBy' | 'createdDateTime' | 'items' | 'shouldCaptureMinorVersion' | 'fields'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'fields'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId:
    t.procedure
      .input(
        type({
          'sharedDriveItem-id': 'string',
          'listItem-id': 'string',
          'documentSetVersion-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId:
    t.procedure
      .input(
        type({
          'sharedDriveItem-id': 'string',
          'listItem-id': 'string',
          'documentSetVersion-id': 'string',
          body: MicrosoftGraphDocumentSetVersionSchema,
        }),
      )
      .output(MicrosoftGraphDocumentSetVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSharesSharedDriveItemIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionIdMicrosoftGraphRestore:
    t.procedure
      .input(
        type({
          'sharedDriveItem-id': 'string',
          'listItem-id': 'string',
          'documentSetVersion-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSharesSharedDriveItemIdListItemsListItemIdDriveItem: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdBy',
            'createdDateTime',
            'description',
            'eTag',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'name',
            'parentReference',
            'webUrl',
            'audio',
            'bundle',
            'content',
            'cTag',
            'deleted',
            'file',
            'fileSystemInfo',
            'folder',
            'image',
            'location',
            'malware',
            'package',
            'pendingOperations',
            'photo',
            'publication',
            'remoteItem',
            'root',
            'searchResult',
            'shared',
            'sharepointIds',
            'size',
            'specialFolder',
            'video',
            'webDavUrl',
            'createdByUser',
            'lastModifiedByUser',
            'workbook',
            'analytics',
            'children',
            'listItem',
            'permissions',
            'subscriptions',
            'thumbnails',
            'versions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdByUser' | 'lastModifiedByUser' | 'workbook' | 'analytics' | 'children' | 'listItem' | 'permissions' | 'subscriptions' | 'thumbnails' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdDriveItemContent: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'listItem-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdListItemsListItemIdDriveItemContent: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'listItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdFields: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        '$select?': type("'id'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemIdListItemsListItemIdFields: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'listItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemIdFields: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        body: MicrosoftGraphFieldValueSetSchema,
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdMicrosoftGraphGetActivitiesByInterval: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          "'id' | 'access' | 'create' | 'delete' | 'edit' | 'endDateTime' | 'incompleteData' | 'isTrending' | 'move' | 'startDateTime' | 'activities'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'access',
            'access desc',
            'create',
            'create desc',
            'delete',
            'delete desc',
            'edit',
            'edit desc',
            'endDateTime',
            'endDateTime desc',
            'incompleteData',
            'incompleteData desc',
            'isTrending',
            'isTrending desc',
            'move',
            'move desc',
            'startDateTime',
            'startDateTime desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphItemActivityStatSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdMicrosoftGraphGetActivitiesByIntervalStartDateTimeStartDateTimeEndDateTimeEndDateTimeIntervalInterval:
    t.procedure
      .input(
        type({
          'sharedDriveItem-id': 'string',
          'listItem-id': 'string',
          startDateTime: 'string | null',
          endDateTime: 'string | null',
          interval: 'string | null',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'access' | 'create' | 'delete' | 'edit' | 'endDateTime' | 'incompleteData' | 'isTrending' | 'move' | 'startDateTime' | 'activities'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'access',
              'access desc',
              'create',
              'create desc',
              'delete',
              'delete desc',
              'edit',
              'edit desc',
              'endDateTime',
              'endDateTime desc',
              'incompleteData',
              'incompleteData desc',
              'isTrending',
              'isTrending desc',
              'move',
              'move desc',
              'startDateTime',
              'startDateTime desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphItemActivityStatSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSharesSharedDriveItemIdListItemsListItemIdVersions: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'lastModifiedBy' | 'lastModifiedBy desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'publication' | 'publication desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'publication' | 'fields'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'fields'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphListItemVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListItemsListItemIdVersions: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        body: MicrosoftGraphListItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdVersionsCount: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        'listItemVersion-id': 'string',
        '$select?': type(
          "'id' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'publication' | 'fields'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'fields'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        'listItemVersion-id': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        'listItemVersion-id': 'string',
        body: MicrosoftGraphListItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        'listItemVersion-id': 'string',
        '$select?': type("'id'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        'listItemVersion-id': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'listItem-id': 'string',
        'listItemVersion-id': 'string',
        body: MicrosoftGraphFieldValueSetSchema,
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListItemsListItemIdVersionsListItemVersionIdMicrosoftGraphRestoreVersion:
    t.procedure
      .input(
        type({
          'sharedDriveItem-id': 'string',
          'listItem-id': 'string',
          'listItemVersion-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSharesSharedDriveItemIdListOperations: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdDateTime',
            'createdDateTime desc',
            'lastActionDateTime',
            'lastActionDateTime desc',
            'resourceLocation',
            'resourceLocation desc',
            'status',
            'status desc',
            'statusDetail',
            'statusDetail desc',
            'error',
            'error desc',
            'percentageComplete',
            'percentageComplete desc',
            'resourceId',
            'resourceId desc',
            'type',
            'type desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastActionDateTime' | 'resourceLocation' | 'status' | 'statusDetail' | 'error' | 'percentageComplete' | 'resourceId' | 'type'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListOperations: t.procedure
    .input(
      type({ 'sharedDriveItem-id': 'string', body: MicrosoftGraphRichLongRunningOperationSchema }),
    )
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListOperationsCount: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'richLongRunningOperation-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'lastActionDateTime' | 'resourceLocation' | 'status' | 'statusDetail' | 'error' | 'percentageComplete' | 'resourceId' | 'type'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemIdListOperationsRichLongRunningOperationId: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'richLongRunningOperation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'richLongRunningOperation-id': 'string',
        body: MicrosoftGraphRichLongRunningOperationSchema,
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListSubscriptions: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'applicationId',
            'applicationId desc',
            'changeType',
            'changeType desc',
            'clientState',
            'clientState desc',
            'creatorId',
            'creatorId desc',
            'encryptionCertificate',
            'encryptionCertificate desc',
            'encryptionCertificateId',
            'encryptionCertificateId desc',
            'expirationDateTime',
            'expirationDateTime desc',
            'includeResourceData',
            'includeResourceData desc',
            'latestSupportedTlsVersion',
            'latestSupportedTlsVersion desc',
            'lifecycleNotificationUrl',
            'lifecycleNotificationUrl desc',
            'notificationQueryOptions',
            'notificationQueryOptions desc',
            'notificationUrl',
            'notificationUrl desc',
            'notificationUrlAppId',
            'notificationUrlAppId desc',
            'resource',
            'resource desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'applicationId' | 'changeType' | 'clientState' | 'creatorId' | 'encryptionCertificate' | 'encryptionCertificateId' | 'expirationDateTime' | 'includeResourceData' | 'latestSupportedTlsVersion' | 'lifecycleNotificationUrl' | 'notificationQueryOptions' | 'notificationUrl' | 'notificationUrlAppId' | 'resource'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSubscriptionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListSubscriptions: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', body: MicrosoftGraphSubscriptionSchema }))
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListSubscriptionsCount: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'subscription-id': 'string',
        '$select?': type(
          "'id' | 'applicationId' | 'changeType' | 'clientState' | 'creatorId' | 'encryptionCertificate' | 'encryptionCertificateId' | 'expirationDateTime' | 'includeResourceData' | 'latestSupportedTlsVersion' | 'lifecycleNotificationUrl' | 'notificationQueryOptions' | 'notificationUrl' | 'notificationUrlAppId' | 'resource'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemIdListSubscriptionsSubscriptionId: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'subscription-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'subscription-id': 'string',
        body: MicrosoftGraphSubscriptionSchema,
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdListSubscriptionsSubscriptionIdMicrosoftGraphReauthorize: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', 'subscription-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdListItem: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdBy',
            'createdDateTime',
            'description',
            'eTag',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'name',
            'parentReference',
            'webUrl',
            'contentType',
            'sharepointIds',
            'createdByUser',
            'lastModifiedByUser',
            'analytics',
            'documentSetVersions',
            'driveItem',
            'fields',
            'versions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdByUser' | 'lastModifiedByUser' | 'analytics' | 'documentSetVersions' | 'driveItem' | 'fields' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdPermission: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        '$select?': type(
          "'id' | 'expirationDateTime' | 'grantedTo' | 'grantedToIdentities' | 'grantedToIdentitiesV2' | 'grantedToV2' | 'hasPassword' | 'inheritedFrom' | 'invitation' | 'link' | 'roles' | 'shareId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharesSharedDriveItemIdPermission: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharesSharedDriveItemIdPermission: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string', body: MicrosoftGraphPermissionSchema }))
    .output(MicrosoftGraphPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesSharedDriveItemIdPermissionMicrosoftGraphGrant: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        'recipients?': type(
          type(MicrosoftGraphDriveRecipientSchema).or(type(type({})).or('null')),
        ).array(),
        'roles?': type('string | null').array(),
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphPermissionSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdRoot: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdBy',
            'createdDateTime',
            'description',
            'eTag',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'name',
            'parentReference',
            'webUrl',
            'audio',
            'bundle',
            'content',
            'cTag',
            'deleted',
            'file',
            'fileSystemInfo',
            'folder',
            'image',
            'location',
            'malware',
            'package',
            'pendingOperations',
            'photo',
            'publication',
            'remoteItem',
            'root',
            'searchResult',
            'shared',
            'sharepointIds',
            'size',
            'specialFolder',
            'video',
            'webDavUrl',
            'createdByUser',
            'lastModifiedByUser',
            'workbook',
            'analytics',
            'children',
            'listItem',
            'permissions',
            'subscriptions',
            'thumbnails',
            'versions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdByUser' | 'lastModifiedByUser' | 'workbook' | 'analytics' | 'children' | 'listItem' | 'permissions' | 'subscriptions' | 'thumbnails' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdRootContent: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharesSharedDriveItemIdRootContent: t.procedure
    .input(type({ 'sharedDriveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesSharedDriveItemIdSite: t.procedure
    .input(
      type({
        'sharedDriveItem-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'createdBy',
            'createdDateTime',
            'description',
            'eTag',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'name',
            'parentReference',
            'webUrl',
            'displayName',
            'error',
            'root',
            'sharepointIds',
            'siteCollection',
            'createdByUser',
            'lastModifiedByUser',
            'analytics',
            'columns',
            'contentTypes',
            'drive',
            'drives',
            'externalColumns',
            'items',
            'lists',
            'operations',
            'permissions',
            'sites',
            'termStore',
            'termStores',
            'onenote',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          type.enumerated(
            '*',
            'createdByUser',
            'lastModifiedByUser',
            'analytics',
            'columns',
            'contentTypes',
            'drive',
            'drives',
            'externalColumns',
            'items',
            'lists',
            'operations',
            'permissions',
            'sites',
            'termStore',
            'termStores',
            'onenote',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
