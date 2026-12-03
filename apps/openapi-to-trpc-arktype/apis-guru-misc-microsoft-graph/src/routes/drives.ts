import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphColumnDefinitionCollectionResponseSchema,
  MicrosoftGraphColumnDefinitionSchema,
  MicrosoftGraphColumnLinkCollectionResponseSchema,
  MicrosoftGraphColumnLinkSchema,
  MicrosoftGraphContentTypeCollectionResponseSchema,
  MicrosoftGraphContentTypeSchema,
  MicrosoftGraphDocumentSetVersionCollectionResponseSchema,
  MicrosoftGraphDocumentSetVersionSchema,
  MicrosoftGraphDriveCollectionResponseSchema,
  MicrosoftGraphDriveItemCollectionResponseSchema,
  MicrosoftGraphDriveItemSchema,
  MicrosoftGraphDriveItemUploadablePropertiesSchema,
  MicrosoftGraphDriveItemVersionCollectionResponseSchema,
  MicrosoftGraphDriveItemVersionSchema,
  MicrosoftGraphDriveRecipientSchema,
  MicrosoftGraphDriveSchema,
  MicrosoftGraphFieldValueSetSchema,
  MicrosoftGraphItemActivityCollectionResponseSchema,
  MicrosoftGraphItemActivitySchema,
  MicrosoftGraphItemActivityStatCollectionResponseSchema,
  MicrosoftGraphItemActivityStatSchema,
  MicrosoftGraphItemAnalyticsSchema,
  MicrosoftGraphItemPreviewInfoSchema,
  MicrosoftGraphItemReferenceSchema,
  MicrosoftGraphJsonSchema,
  MicrosoftGraphListItemCollectionResponseSchema,
  MicrosoftGraphListItemSchema,
  MicrosoftGraphListItemVersionCollectionResponseSchema,
  MicrosoftGraphListItemVersionSchema,
  MicrosoftGraphListSchema,
  MicrosoftGraphPermissionCollectionResponseSchema,
  MicrosoftGraphPermissionSchema,
  MicrosoftGraphRichLongRunningOperationCollectionResponseSchema,
  MicrosoftGraphRichLongRunningOperationSchema,
  MicrosoftGraphSubscriptionCollectionResponseSchema,
  MicrosoftGraphSubscriptionSchema,
  MicrosoftGraphThumbnailSetCollectionResponseSchema,
  MicrosoftGraphThumbnailSetSchema,
  MicrosoftGraphUploadSessionSchema,
  MicrosoftGraphWorkbookApplicationSchema,
  MicrosoftGraphWorkbookChartAreaFormatSchema,
  MicrosoftGraphWorkbookChartAxesSchema,
  MicrosoftGraphWorkbookChartAxisFormatSchema,
  MicrosoftGraphWorkbookChartAxisSchema,
  MicrosoftGraphWorkbookChartAxisTitleFormatSchema,
  MicrosoftGraphWorkbookChartAxisTitleSchema,
  MicrosoftGraphWorkbookChartCollectionResponseSchema,
  MicrosoftGraphWorkbookChartDataLabelFormatSchema,
  MicrosoftGraphWorkbookChartDataLabelsSchema,
  MicrosoftGraphWorkbookChartFillSchema,
  MicrosoftGraphWorkbookChartFontSchema,
  MicrosoftGraphWorkbookChartGridlinesFormatSchema,
  MicrosoftGraphWorkbookChartGridlinesSchema,
  MicrosoftGraphWorkbookChartLegendFormatSchema,
  MicrosoftGraphWorkbookChartLegendSchema,
  MicrosoftGraphWorkbookChartLineFormatSchema,
  MicrosoftGraphWorkbookChartPointCollectionResponseSchema,
  MicrosoftGraphWorkbookChartPointFormatSchema,
  MicrosoftGraphWorkbookChartPointSchema,
  MicrosoftGraphWorkbookChartSchema,
  MicrosoftGraphWorkbookChartSeriesCollectionResponseSchema,
  MicrosoftGraphWorkbookChartSeriesFormatSchema,
  MicrosoftGraphWorkbookChartSeriesSchema,
  MicrosoftGraphWorkbookChartTitleFormatSchema,
  MicrosoftGraphWorkbookChartTitleSchema,
  MicrosoftGraphWorkbookCommentCollectionResponseSchema,
  MicrosoftGraphWorkbookCommentReplyCollectionResponseSchema,
  MicrosoftGraphWorkbookCommentReplySchema,
  MicrosoftGraphWorkbookCommentSchema,
  MicrosoftGraphWorkbookFilterCriteriaSchema,
  MicrosoftGraphWorkbookFilterSchema,
  MicrosoftGraphWorkbookFunctionResultSchema,
  MicrosoftGraphWorkbookFunctionsSchema,
  MicrosoftGraphWorkbookIconSchema,
  MicrosoftGraphWorkbookNamedItemCollectionResponseSchema,
  MicrosoftGraphWorkbookNamedItemSchema,
  MicrosoftGraphWorkbookOperationCollectionResponseSchema,
  MicrosoftGraphWorkbookOperationSchema,
  MicrosoftGraphWorkbookPivotTableCollectionResponseSchema,
  MicrosoftGraphWorkbookPivotTableSchema,
  MicrosoftGraphWorkbookRangeSchema,
  MicrosoftGraphWorkbookSchema,
  MicrosoftGraphWorkbookSessionInfoSchema,
  MicrosoftGraphWorkbookSortFieldSchema,
  MicrosoftGraphWorkbookTableCollectionResponseSchema,
  MicrosoftGraphWorkbookTableColumnCollectionResponseSchema,
  MicrosoftGraphWorkbookTableColumnSchema,
  MicrosoftGraphWorkbookTableRowCollectionResponseSchema,
  MicrosoftGraphWorkbookTableRowSchema,
  MicrosoftGraphWorkbookTableSchema,
  MicrosoftGraphWorkbookTableSortSchema,
  MicrosoftGraphWorkbookWorksheetCollectionResponseSchema,
  MicrosoftGraphWorkbookWorksheetProtectionOptionsSchema,
  MicrosoftGraphWorkbookWorksheetProtectionSchema,
  MicrosoftGraphWorkbookWorksheetSchema,
  ReferenceNumericSchema,
} from '../components'

const t = initTRPC.create()

export const drivesRouter = t.router({
  getDrives: t.procedure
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
            'driveType',
            'driveType desc',
            'owner',
            'owner desc',
            'quota',
            'quota desc',
            'sharePointIds',
            'sharePointIds desc',
            'system',
            'system desc',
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
    .output(MicrosoftGraphDriveCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrives: t.procedure
    .input(MicrosoftGraphDriveSchema)
    .output(MicrosoftGraphDriveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveId: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  deleteDrivesDriveId: t.procedure.input(type({ 'drive-id': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDrivesDriveId: t.procedure
    .input(type({ 'drive-id': 'string', body: MicrosoftGraphDriveSchema }))
    .output(MicrosoftGraphDriveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdBundles: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdBundlesCount: t.procedure
    .input(type({ 'drive-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdBundlesDriveItemId: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdBundlesDriveItemIdContent: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdBundlesDriveItemIdContent: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdFollowing: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdFollowingCount: t.procedure
    .input(type({ 'drive-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdFollowingDriveItemId: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdFollowingDriveItemIdContent: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdFollowingDriveItemIdContent: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItems: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  postDrivesDriveIdItems: t.procedure
    .input(type({ 'drive-id': 'string', body: MicrosoftGraphDriveItemSchema }))
    .output(MicrosoftGraphDriveItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsCount: t.procedure
    .input(type({ 'drive-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemId: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  deleteDrivesDriveIdItemsDriveItemId: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemId: t.procedure
    .input(
      type({ 'drive-id': 'string', 'driveItem-id': 'string', body: MicrosoftGraphDriveItemSchema }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalytics: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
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
  deleteDrivesDriveIdItemsDriveItemIdAnalytics: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdAnalytics: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        body: MicrosoftGraphItemAnalyticsSchema,
      }),
    )
    .output(MicrosoftGraphItemAnalyticsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsAllTime: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$select?': type(
          "'id' | 'access' | 'create' | 'delete' | 'edit' | 'endDateTime' | 'incompleteData' | 'isTrending' | 'move' | 'startDateTime' | 'activities'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'activities'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphItemActivityStatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStats: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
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
        '$select?': type(
          "'id' | 'access' | 'create' | 'delete' | 'edit' | 'endDateTime' | 'incompleteData' | 'isTrending' | 'move' | 'startDateTime' | 'activities'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'activities'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphItemActivityStatCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStats: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        body: MicrosoftGraphItemActivityStatSchema,
      }),
    )
    .output(MicrosoftGraphItemActivityStatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'itemActivityStat-id': 'string',
        '$select?': type(
          "'id' | 'access' | 'create' | 'delete' | 'edit' | 'endDateTime' | 'incompleteData' | 'isTrending' | 'move' | 'startDateTime' | 'activities'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'activities'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphItemActivityStatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatId: t.procedure
    .input(
      type({ 'drive-id': 'string', 'driveItem-id': 'string', 'itemActivityStat-id': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'itemActivityStat-id': 'string',
        body: MicrosoftGraphItemActivityStatSchema,
      }),
    )
    .output(MicrosoftGraphItemActivityStatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivities:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'itemActivityStat-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'access' | 'access desc' | 'activityDateTime' | 'activityDateTime desc' | 'actor' | 'actor desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'access' | 'activityDateTime' | 'actor' | 'driveItem'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'driveItem'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphItemActivityCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivities:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'itemActivityStat-id': 'string',
          body: MicrosoftGraphItemActivitySchema,
        }),
      )
      .output(MicrosoftGraphItemActivitySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesCount:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'itemActivityStat-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'itemActivityStat-id': 'string',
          'itemActivity-id': 'string',
          '$select?': type("'id' | 'access' | 'activityDateTime' | 'actor' | 'driveItem'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'driveItem'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphItemActivitySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'itemActivityStat-id': 'string',
          'itemActivity-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'itemActivityStat-id': 'string',
          'itemActivity-id': 'string',
          body: MicrosoftGraphItemActivitySchema,
        }),
      )
      .output(MicrosoftGraphItemActivitySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityIdDriveItem:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'itemActivityStat-id': 'string',
          'itemActivity-id': 'string',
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
  getDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityIdDriveItemContent:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'itemActivityStat-id': 'string',
          'itemActivity-id': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putDrivesDriveIdItemsDriveItemIdAnalyticsItemActivityStatsItemActivityStatIdActivitiesItemActivityIdDriveItemContent:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'itemActivityStat-id': 'string',
          'itemActivity-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdAnalyticsLastSevenDays: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$select?': type(
          "'id' | 'access' | 'create' | 'delete' | 'edit' | 'endDateTime' | 'incompleteData' | 'isTrending' | 'move' | 'startDateTime' | 'activities'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'activities'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphItemActivityStatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdChildren: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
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
  postDrivesDriveIdItemsDriveItemIdChildren: t.procedure
    .input(
      type({ 'drive-id': 'string', 'driveItem-id': 'string', body: MicrosoftGraphDriveItemSchema }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdChildrenCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdChildrenDriveItemId1: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'driveItem-id1': 'string',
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
  getDrivesDriveIdItemsDriveItemIdChildrenDriveItemId1Content: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'driveItem-id1': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdItemsDriveItemIdChildrenDriveItemId1Content: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'driveItem-id1': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdContent: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdItemsDriveItemIdContent: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdListItem: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCheckin: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'checkInAs?': 'string | null',
        'comment?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCheckout: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCopy: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'name?': 'string | null',
        'parentReference?': type(MicrosoftGraphItemReferenceSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphDriveItemSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCreateLink: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'expirationDateTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).and(
            /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
          ),
        ).or('null'),
        'message?': 'string | null',
        'password?': 'string | null',
        'retainInheritedPermissions?': 'boolean | null',
        'scope?': 'string | null',
        'type?': 'string',
      }),
    )
    .output(type(MicrosoftGraphPermissionSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphCreateUploadSession: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'item?': type(MicrosoftGraphDriveItemUploadablePropertiesSchema).or(
          type(type({})).or('null'),
        ),
      }),
    )
    .output(type(MicrosoftGraphUploadSessionSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphDelta: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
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
      }),
    )
    .output(
      type(BaseDeltaFunctionResponseSchema).and(
        type({
          'value?': type(type(MicrosoftGraphDriveItemSchema).or(type(type({})).or('null'))).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphDeltaTokenToken: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        token: 'string | null',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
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
      }),
    )
    .output(
      type(BaseDeltaFunctionResponseSchema).and(
        type({
          'value?': type(type(MicrosoftGraphDriveItemSchema).or(type(type({})).or('null'))).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphFollow: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .output(type(MicrosoftGraphDriveItemSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphGetActivitiesByInterval: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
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
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphGetActivitiesByIntervalStartDateTimeStartDateTimeEndDateTimeEndDateTimeIntervalInterval:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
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
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphInvite: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'expirationDateTime?': 'string | null',
        'message?': 'string | null',
        'password?': 'string | null',
        'recipients?': type(MicrosoftGraphDriveRecipientSchema).array(),
        'requireSignIn?': 'boolean | null',
        'retainInheritedPermissions?': 'boolean | null',
        'roles?': type('string | null').array(),
        'sendInvitation?': 'boolean | null',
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
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphPreview: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'page?': 'string | null',
        'zoom?': type(type(type('number').or('string')).or(ReferenceNumericSchema)).or('null'),
      }),
    )
    .output(type(MicrosoftGraphItemPreviewInfoSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphRestore: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'name?': 'string | null',
        'parentReference?': type(MicrosoftGraphItemReferenceSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphDriveItemSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdMicrosoftGraphSearchQQ: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        q: 'string | null',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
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
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(type(MicrosoftGraphDriveItemSchema).or(type(type({})).or('null'))).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphUnfollow: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdMicrosoftGraphValidatePermission: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'challengeToken?': 'string | null',
        'password?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdPermissions: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'expirationDateTime',
            'expirationDateTime desc',
            'grantedTo',
            'grantedTo desc',
            'grantedToIdentities',
            'grantedToIdentities desc',
            'grantedToIdentitiesV2',
            'grantedToIdentitiesV2 desc',
            'grantedToV2',
            'grantedToV2 desc',
            'hasPassword',
            'hasPassword desc',
            'inheritedFrom',
            'inheritedFrom desc',
            'invitation',
            'invitation desc',
            'link',
            'link desc',
            'roles',
            'roles desc',
            'shareId',
            'shareId desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
    .output(MicrosoftGraphPermissionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdPermissions: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        body: MicrosoftGraphPermissionSchema,
      }),
    )
    .output(MicrosoftGraphPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdPermissionsCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdPermissionsPermissionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'permission-id': 'string',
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
  deleteDrivesDriveIdItemsDriveItemIdPermissionsPermissionId: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'permission-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdPermissionsPermissionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'permission-id': 'string',
        body: MicrosoftGraphPermissionSchema,
      }),
    )
    .output(MicrosoftGraphPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdPermissionsPermissionIdMicrosoftGraphGrant: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'permission-id': 'string',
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
  getDrivesDriveIdItemsDriveItemIdSubscriptions: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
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
  postDrivesDriveIdItemsDriveItemIdSubscriptions: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        body: MicrosoftGraphSubscriptionSchema,
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdSubscriptionsCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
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
  deleteDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionId: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'subscription-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'subscription-id': 'string',
        body: MicrosoftGraphSubscriptionSchema,
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdSubscriptionsSubscriptionIdMicrosoftGraphReauthorize: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'subscription-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdThumbnails: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'large' | 'large desc' | 'medium' | 'medium desc' | 'small' | 'small desc' | 'source' | 'source desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'large' | 'medium' | 'small' | 'source'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphThumbnailSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdThumbnails: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        body: MicrosoftGraphThumbnailSetSchema,
      }),
    )
    .output(MicrosoftGraphThumbnailSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdThumbnailsCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdThumbnailsThumbnailSetId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'thumbnailSet-id': 'string',
        '$select?': type("'id' | 'large' | 'medium' | 'small' | 'source'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphThumbnailSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdThumbnailsThumbnailSetId: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'thumbnailSet-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdThumbnailsThumbnailSetId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'thumbnailSet-id': 'string',
        body: MicrosoftGraphThumbnailSetSchema,
      }),
    )
    .output(MicrosoftGraphThumbnailSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersions: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'lastModifiedBy' | 'lastModifiedBy desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'publication' | 'publication desc' | 'content' | 'content desc' | 'size' | 'size desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'publication' | 'content' | 'size'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdVersions: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        body: MicrosoftGraphDriveItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphDriveItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersionsCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'driveItemVersion-id': 'string',
        '$select?': type(
          "'id' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'publication' | 'content' | 'size'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionId: t.procedure
    .input(
      type({ 'drive-id': 'string', 'driveItem-id': 'string', 'driveItemVersion-id': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'driveItemVersion-id': 'string',
        body: MicrosoftGraphDriveItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphDriveItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionIdContent: t.procedure
    .input(
      type({ 'drive-id': 'string', 'driveItem-id': 'string', 'driveItemVersion-id': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionIdContent: t.procedure
    .input(
      type({ 'drive-id': 'string', 'driveItem-id': 'string', 'driveItemVersion-id': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdVersionsDriveItemVersionIdMicrosoftGraphRestoreVersion:
    t.procedure
      .input(
        type({ 'drive-id': 'string', 'driveItem-id': 'string', 'driveItemVersion-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbook: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$select?': type(
          "'id' | 'application' | 'comments' | 'functions' | 'names' | 'operations' | 'tables' | 'worksheets'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'application' | 'comments' | 'functions' | 'names' | 'operations' | 'tables' | 'worksheets'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbook: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbook: t.procedure
    .input(
      type({ 'drive-id': 'string', 'driveItem-id': 'string', body: MicrosoftGraphWorkbookSchema }),
    )
    .output(MicrosoftGraphWorkbookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookApplication: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$select?': type("'id' | 'calculationMode'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookApplication: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookApplication: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        body: MicrosoftGraphWorkbookApplicationSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookApplicationMicrosoftGraphCalculate: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'calculationType?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookComments: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'content' | 'content desc' | 'contentType' | 'contentType desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'content' | 'contentType' | 'replies'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'replies'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookCommentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookComments: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        body: MicrosoftGraphWorkbookCommentSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookComment-id': 'string',
        '$select?': type("'id' | 'content' | 'contentType' | 'replies'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'replies'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentId: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookComment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookComment-id': 'string',
        body: MicrosoftGraphWorkbookCommentSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdReplies: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookComment-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'content' | 'content desc' | 'contentType' | 'contentType desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'content' | 'contentType'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookCommentReplyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdReplies: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookComment-id': 'string',
        body: MicrosoftGraphWorkbookCommentReplySchema,
      }),
    )
    .output(MicrosoftGraphWorkbookCommentReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookComment-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesWorkbookCommentReplyId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookComment-id': 'string',
          'workbookCommentReply-id': 'string',
          '$select?': type("'id' | 'content' | 'contentType'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookCommentReplySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesWorkbookCommentReplyId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookComment-id': 'string',
          'workbookCommentReply-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookCommentsWorkbookCommentIdRepliesWorkbookCommentReplyId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookComment-id': 'string',
          'workbookCommentReply-id': 'string',
          body: MicrosoftGraphWorkbookCommentReplySchema,
        }),
      )
      .output(MicrosoftGraphWorkbookCommentReplySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookFunctions: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$select?': type("'id'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookFunctionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookFunctions: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookFunctions: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        body: MicrosoftGraphWorkbookFunctionsSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookFunctionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAbs: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAccrInt: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'calcMethod?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'firstInterest?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'frequency?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'issue?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'par?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAccrIntM: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'issue?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'par?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcos: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcosh: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcot: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAcoth: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAmorDegrc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'cost?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'datePurchased?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'firstPeriod?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'period?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'salvage?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAmorLinc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'cost?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'datePurchased?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'firstPeriod?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'period?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'salvage?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAnd: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphArabic: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAreas: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'reference?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAsc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAsin: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAsinh: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAtan: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAtan2: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'xNum?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'yNum?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAtanh: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAveDev: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverage: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverageA: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverageIf: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'averageRange?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'criteria?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'range?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphAverageIfs: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'averageRange?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBahtText: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBase: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'minLength?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'radix?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselI: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'n?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselJ: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'n?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselK: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'n?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBesselY: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'n?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBetaDist: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'A?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'B?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'alpha?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'beta?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'cumulative?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBetaInv: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'A?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'B?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'alpha?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'beta?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'probability?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBin2Dec: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBin2Hex: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'places?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBin2Oct: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'places?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBinomDist: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cumulative?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'numberS?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'probabilityS?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'trials?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBinomDistRange: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'numberS?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'numberS2?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'probabilityS?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'trials?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBinomInv: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'alpha?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'probabilityS?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'trials?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitand: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number1?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number2?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitlshift: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'shiftAmount?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitor: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number1?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number2?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitrshift: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'shiftAmount?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphBitxor: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number1?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number2?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCeilingMath: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'mode?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'significance?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCeilingPrecise: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'significance?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChar: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqDist: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cumulative?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'degFreedom?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqDistRT: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'degFreedom?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqInv: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'degFreedom?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'probability?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChiSqInvRT: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'degFreedom?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'probability?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphChoose: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'indexNum?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphClean: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCode: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphColumns: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'array?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCombin: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'numberChosen?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCombina: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'numberChosen?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphComplex: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'iNum?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'realNum?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'suffix?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConcatenate: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConfidenceNorm: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'alpha?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'size?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'standardDev?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConfidenceT: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'alpha?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'size?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'standardDev?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphConvert: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'fromUnit?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'toUnit?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCos: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCosh: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCot: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoth: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountA: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountBlank: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'range?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountIf: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'criteria?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'range?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCountIfs: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupDayBs: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'frequency?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupDays: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'frequency?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupDaysNc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'frequency?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupNcd: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'frequency?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupNum: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'frequency?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCoupPcd: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'frequency?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCsc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCsch: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCumIPmt: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'endPeriod?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'nper?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startPeriod?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'type?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphCumPrinc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'endPeriod?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'nper?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startPeriod?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'type?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDate: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'day?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'month?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'year?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDatevalue: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'dateText?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDaverage: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'criteria?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'database?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'field?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDay: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'serialNumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDays: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'endDate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startDate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDays360: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'endDate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'method?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startDate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDb: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cost?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'life?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'month?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'period?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'salvage?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDbcs: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDcount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'criteria?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'database?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'field?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDcountA: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'criteria?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'database?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'field?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDdb: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cost?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'factor?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'life?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'period?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'salvage?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDec2Bin: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'places?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDec2Hex: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'places?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDec2Oct: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'places?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDecimal: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'radix?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDegrees: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'angle?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDelta: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number1?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number2?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDevSq: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDget: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'criteria?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'database?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'field?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDisc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pr?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'redemption?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDmax: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'criteria?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'database?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'field?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDmin: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'criteria?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'database?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'field?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDollar: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'decimals?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDollarDe: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'fraction?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'fractionalDollar?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDollarFr: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'decimalDollar?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'fraction?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDproduct: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'criteria?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'database?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'field?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDstDev: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'criteria?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'database?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'field?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDstDevP: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'criteria?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'database?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'field?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDsum: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'criteria?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'database?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'field?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDuration: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'coupon?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'frequency?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'yld?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDvar: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'criteria?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'database?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'field?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphDvarP: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'criteria?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'database?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'field?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEcmaCeiling: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'significance?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEdate: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'months?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startDate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEffect: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'nominalRate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'npery?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEoMonth: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'months?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startDate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErf: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'lowerLimit?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'upperLimit?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErfC: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErfCPrecise: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'X?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErfPrecise: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'X?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphErrorType: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'errorVal?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphEven: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphExact: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'text1?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'text2?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphExp: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphExponDist: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cumulative?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'lambda?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFDist: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cumulative?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'degFreedom1?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'degFreedom2?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFDistRT: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'degFreedom1?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'degFreedom2?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFInv: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'degFreedom1?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'degFreedom2?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'probability?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFInvRT: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'degFreedom1?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'degFreedom2?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'probability?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFact: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFactDouble: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFalse: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFind: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'findText?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startNum?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'withinText?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFindB: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'findText?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startNum?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'withinText?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFisher: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFisherInv: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'y?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFixed: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'decimals?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'noCommas?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFloorMath: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'mode?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'significance?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFloorPrecise: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'significance?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFv: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'nper?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pmt?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'type?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphFvschedule: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'principal?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'schedule?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGamma: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaLn: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaLnPrecise: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaDist: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'alpha?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'beta?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'cumulative?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGammaInv: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'alpha?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'beta?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'probability?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGauss: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGcd: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGeStep: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'step?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphGeoMean: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHarMean: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHex2Bin: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'places?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHex2Dec: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHex2Oct: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'places?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHlookup: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'lookupValue?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rangeLookup?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rowIndexNum?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'tableArray?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHour: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'serialNumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHypGeomDist: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cumulative?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'numberPop?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'numberSample?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'populationS?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'sampleS?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphHyperlink: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'friendlyName?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'linkLocation?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIf: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'logicalTest?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'valueIfFalse?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'valueIfTrue?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImAbs: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImArgument: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImConjugate: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCos: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCosh: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCot: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCsc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImCsch: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImDiv: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber1?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'inumber2?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImExp: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImLn: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImLog10: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImLog2: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImPower: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImProduct: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImReal: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSec: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSech: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSin: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSinh: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSqrt: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSub: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber1?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'inumber2?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImSum: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImTan: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphImaginary: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'inumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphInt: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIntRate: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'investment?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'redemption?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIpmt: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'fv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'nper?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'per?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'type?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIrr: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'guess?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsErr: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'value?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsError: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'value?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsEven: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsFormula: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'reference?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsLogical: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'value?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsNA: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'value?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsNonText: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'value?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsNumber: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'value?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsOdd: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsText: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'value?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsoWeekNum: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'date?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsoCeiling: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'significance?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIspmt: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'nper?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'per?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphIsref: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'value?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphKurt: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLarge: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'array?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'k?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLcm: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLeft: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'numChars?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLeftb: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'numBytes?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLen: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLenb: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLn: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLog: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'base?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLog10: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLogNormDist: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cumulative?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'mean?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'standardDev?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLogNormInv: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'mean?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'probability?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'standardDev?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLookup: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'lookupValue?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'lookupVector?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'resultVector?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphLower: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMatch: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'lookupArray?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'lookupValue?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'matchType?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMax: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMaxA: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMduration: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'coupon?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'frequency?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'yld?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMedian: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMid: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'numChars?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startNum?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMidb: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'numBytes?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startNum?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMin: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMinA: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMinute: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'serialNumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMirr: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'financeRate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'reinvestRate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMod: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'divisor?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMonth: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'serialNumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMround: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'multiple?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphMultiNomial: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphN: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'value?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNa: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNegBinomDist: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cumulative?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'numberF?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'numberS?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'probabilityS?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNetworkDays: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'endDate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'holidays?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startDate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNetworkDaysIntl: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'endDate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'holidays?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startDate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'weekend?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNominal: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'effectRate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'npery?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormDist: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cumulative?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'mean?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'standardDev?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormInv: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'mean?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'probability?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'standardDev?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormSDist: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cumulative?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'z?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNormSInv: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'probability?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNot: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'logical?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNow: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNper: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'fv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pmt?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'type?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNpv: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphNumberValue: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'decimalSeparator?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'groupSeparator?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOct2Bin: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'places?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOct2Dec: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOct2Hex: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'places?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOdd: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddFPrice: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'firstCoupon?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'frequency?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'issue?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'redemption?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'yld?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddFYield: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'firstCoupon?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'frequency?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'issue?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pr?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'redemption?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddLPrice: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'frequency?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'lastInterest?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'redemption?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'yld?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOddLYield: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'frequency?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'lastInterest?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pr?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'redemption?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphOr: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPduration: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'fv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentRankExc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'array?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'significance?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentRankInc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'array?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'significance?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentileExc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'array?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'k?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPercentileInc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'array?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'k?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPermut: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'numberChosen?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPermutationa: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'numberChosen?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPhi: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPi: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPmt: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'fv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'nper?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'type?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPoissonDist: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cumulative?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'mean?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPower: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'power?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPpmt: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'fv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'nper?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'per?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'type?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPrice: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'frequency?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'redemption?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'yld?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPriceDisc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'discount?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'redemption?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPriceMat: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'issue?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'yld?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphProduct: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphProper: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphPv: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'fv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'nper?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pmt?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'type?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphQuartileExc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'array?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'quart?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphQuartileInc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'array?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'quart?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphQuotient: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'denominator?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'numerator?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRadians: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'angle?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRand: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRandBetween: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'bottom?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'top?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRankAvg: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'order?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'ref?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRankEq: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'order?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'ref?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRate: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'fv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'guess?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'nper?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pmt?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'type?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphReceived: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'discount?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'investment?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphReplace: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'newText?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'numChars?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'oldText?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startNum?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphReplaceB: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'newText?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'numBytes?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'oldText?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startNum?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRept: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'numberTimes?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRight: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'numChars?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRightb: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'numBytes?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRoman: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'form?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRound: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'numDigits?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRoundDown: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'numDigits?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRoundUp: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'numDigits?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRows: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'array?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphRri: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'fv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'nper?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pv?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSec: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSech: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSecond: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'serialNumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSeriesSum: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'coefficients?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'm?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'n?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSheet: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'value?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSheets: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'reference?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSign: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSin: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSinh: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSkew: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSkewP: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSln: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cost?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'life?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'salvage?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSmall: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'array?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'k?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSqrt: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSqrtPi: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevA: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevPA: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevP: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStDevS: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphStandardize: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'mean?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'standardDev?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSubstitute: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'instanceNum?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'newText?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'oldText?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSubtotal: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'functionNum?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSum: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSumIf: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'criteria?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'range?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'sumRange?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSumIfs: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'sumRange?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSumSq: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphSyd: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cost?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'life?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'per?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'salvage?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphT: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'value?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTDist: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cumulative?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'degFreedom?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTDist2T: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'degFreedom?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTDistRT: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'degFreedom?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTInv: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'degFreedom?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'probability?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTInv2T: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'degFreedom?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'probability?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTan: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTanh: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTbillEq: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'discount?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTbillPrice: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'discount?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTbillYield: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pr?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphText: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'formatText?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'value?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTime: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'hour?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'minute?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'second?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTimevalue: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'timeText?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphToday: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrim: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrimMean: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'array?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'percent?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrue: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphTrunc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'numDigits?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphType: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'value?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUnichar: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUnicode: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUpper: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphUsdollar: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'decimals?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'number?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphValue: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'text?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarA: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarPA: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarP: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVarS: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVdb: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'cost?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'endPeriod?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'factor?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'life?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'noSwitch?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'salvage?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startPeriod?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphVlookup: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'colIndexNum?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'lookupValue?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rangeLookup?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'tableArray?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWeekNum: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'returnType?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'serialNumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWeekday: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'returnType?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'serialNumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWeibullDist: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'alpha?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'beta?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'cumulative?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWorkDay: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'days?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'holidays?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startDate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphWorkDayIntl: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'days?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'holidays?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startDate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'weekend?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphXirr: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'dates?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'guess?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphXnpv: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'dates?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphXor: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYear: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'serialNumber?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYearFrac: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'endDate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'startDate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYield: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'frequency?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pr?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'redemption?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYieldDisc: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pr?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'redemption?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphYieldMat: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'basis?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'issue?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'maturity?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'pr?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'rate?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'settlement?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookFunctionsMicrosoftGraphZTest: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'array?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'sigma?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        'x?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookFunctionResultSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphCloseSession: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphCreateSession: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'persistChanges?': 'boolean' }))
    .output(type(MicrosoftGraphWorkbookSessionInfoSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphRefreshSession: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphSessionInfoResourceKeyKey: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', key: 'string' }))
    .output(type(MicrosoftGraphWorkbookSessionInfoSchema).or(type(type({})).or('null')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookMicrosoftGraphTableRowOperationResultKeyKey: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', key: 'string' }))
    .output(type(MicrosoftGraphWorkbookTableRowSchema).or(type(type({})).or('null')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNames: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'comment' | 'comment desc' | 'name' | 'name desc' | 'scope' | 'scope desc' | 'type' | 'type desc' | 'value' | 'value desc' | 'visible' | 'visible desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'comment' | 'name' | 'scope' | 'type' | 'value' | 'visible' | 'worksheet'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'worksheet'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookNames: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        body: MicrosoftGraphWorkbookNamedItemSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookNamesMicrosoftGraphAdd: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'comment?': 'string | null',
        'name?': 'string | null',
        'reference?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookNamedItemSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookNamesMicrosoftGraphAddFormulaLocal: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'comment?': 'string | null',
        'formula?': 'string | null',
        'name?': 'string | null',
      }),
    )
    .output(type(MicrosoftGraphWorkbookNamedItemSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookNamedItem-id': 'string',
        '$select?': type(
          "'id' | 'comment' | 'name' | 'scope' | 'type' | 'value' | 'visible' | 'worksheet'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'worksheet'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemId: t.procedure
    .input(
      type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookNamedItem-id': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookNamedItem-id': 'string',
        body: MicrosoftGraphWorkbookNamedItemSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemIdMicrosoftGraphRange: t.procedure
    .input(
      type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookNamedItem-id': 'string' }),
    )
    .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookNamesWorkbookNamedItemIdWorksheet: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookNamedItem-id': 'string',
        '$select?': type(
          "'id' | 'name' | 'position' | 'visibility' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookOperations: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$search?': 'string',
        '$orderby?': type(
          "'id' | 'id desc' | 'error' | 'error desc' | 'resourceLocation' | 'resourceLocation desc' | 'status' | 'status desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'error' | 'resourceLocation' | 'status'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookOperations: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        body: MicrosoftGraphWorkbookOperationSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookOperationsCount: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', '$search?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookOperationsWorkbookOperationId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookOperation-id': 'string',
        '$select?': type("'id' | 'error' | 'resourceLocation' | 'status'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookOperationsWorkbookOperationId: t.procedure
    .input(
      type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookOperation-id': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookOperationsWorkbookOperationId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookOperation-id': 'string',
        body: MicrosoftGraphWorkbookOperationSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTables: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'highlightFirstColumn',
            'highlightFirstColumn desc',
            'highlightLastColumn',
            'highlightLastColumn desc',
            'legacyId',
            'legacyId desc',
            'name',
            'name desc',
            'showBandedColumns',
            'showBandedColumns desc',
            'showBandedRows',
            'showBandedRows desc',
            'showFilterButton',
            'showFilterButton desc',
            'showHeaders',
            'showHeaders desc',
            'showTotals',
            'showTotals desc',
            'style',
            'style desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'highlightFirstColumn' | 'highlightLastColumn' | 'legacyId' | 'name' | 'showBandedColumns' | 'showBandedRows' | 'showFilterButton' | 'showHeaders' | 'showTotals' | 'style' | 'columns' | 'rows' | 'sort' | 'worksheet'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'columns' | 'rows' | 'sort' | 'worksheet'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookTableCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTables: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        body: MicrosoftGraphWorkbookTableSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesMicrosoftGraphAdd: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'address?': 'string | null',
        'hasHeaders?': 'boolean',
      }),
    )
    .output(type(MicrosoftGraphWorkbookTableSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesMicrosoftGraphCount: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .output(
      type({
        'value?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesMicrosoftGraphItemAtIndexIndex: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        index:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(MicrosoftGraphWorkbookTableSchema).or(type(type({})).or('null')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookTable-id': 'string',
        '$select?': type(
          "'id' | 'highlightFirstColumn' | 'highlightLastColumn' | 'legacyId' | 'name' | 'showBandedColumns' | 'showBandedRows' | 'showFilterButton' | 'showHeaders' | 'showTotals' | 'style' | 'columns' | 'rows' | 'sort' | 'worksheet'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'columns' | 'rows' | 'sort' | 'worksheet'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookTableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableId: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookTable-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookTable-id': 'string',
        body: MicrosoftGraphWorkbookTableSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumns: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookTable-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'index' | 'index desc' | 'name' | 'name desc' | 'values' | 'values desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'index' | 'name' | 'values' | 'filter'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'filter'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookTableColumnCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumns: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookTable-id': 'string',
        body: MicrosoftGraphWorkbookTableColumnSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableColumnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookTable-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsMicrosoftGraphAdd:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'index?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
          'name?': 'string | null',
          'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        }),
      )
      .output(type(MicrosoftGraphWorkbookTableColumnSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsMicrosoftGraphCount:
    t.procedure
      .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookTable-id': 'string' }))
      .output(
        type({
          'value?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          index:
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .output(type(MicrosoftGraphWorkbookTableColumnSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          '$select?': type("'id' | 'index' | 'name' | 'values' | 'filter'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'filter'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookTableColumnSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          body: MicrosoftGraphWorkbookTableColumnSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookTableColumnSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          '$select?': type("'id' | 'criteria'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookFilterSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          body: MicrosoftGraphWorkbookFilterSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookFilterSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApply:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'criteria?': type(MicrosoftGraphWorkbookFilterCriteriaSchema).or(
            type(type({})).or('null'),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomItemsFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'count?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomPercentFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'percent?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCellColorFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'color?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCustomFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'criteria1?': 'string | null',
          'criteria2?': 'string | null',
          'oper?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyDynamicFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'criteria?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyFontColorFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'color?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyIconFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'icon?': type(MicrosoftGraphWorkbookIconSchema).or(type(type({})).or('null')),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopItemsFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'count?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopPercentFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'percent?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyValuesFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphClearFilters:
    t.procedure
      .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookTable-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphConvertToRange:
    t.procedure
      .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookTable-id': 'string' }))
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookTable-id': 'string' }))
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookTable-id': 'string' }))
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphRange: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookTable-id': 'string' }))
    .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphReapplyFilters:
    t.procedure
      .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookTable-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookTable-id': 'string' }))
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRows: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookTable-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'index' | 'index desc' | 'values' | 'values desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'index' | 'values'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookTableRowCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRows: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookTable-id': 'string',
        body: MicrosoftGraphWorkbookTableRowSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableRowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookTable-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsMicrosoftGraphAdd: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookTable-id': 'string',
        'index?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
      }),
    )
    .output(type(MicrosoftGraphWorkbookTableRowSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsMicrosoftGraphCount: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookTable-id': 'string' }))
    .output(
      type({
        'value?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          index:
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .output(type(MicrosoftGraphWorkbookTableRowSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsWorkbookTableRowId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookTable-id': 'string',
        'workbookTableRow-id': 'string',
        '$select?': type("'id' | 'index' | 'values'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookTableRowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableRow-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsWorkbookTableRowId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookTable-id': 'string',
        'workbookTableRow-id': 'string',
        body: MicrosoftGraphWorkbookTableRowSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableRowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdRowsWorkbookTableRowIdMicrosoftGraphRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableRow-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSort: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookTable-id': 'string',
        '$select?': type("'id' | 'fields' | 'matchCase' | 'method'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookTableSortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSort: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookTable-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSort: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookTable-id': 'string',
        body: MicrosoftGraphWorkbookTableSortSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableSortSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSortMicrosoftGraphApply: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookTable-id': 'string',
        'fields?': type(
          type(MicrosoftGraphWorkbookSortFieldSchema).or(type(type({})).or('null')),
        ).array(),
        'matchCase?': 'boolean',
        'method?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSortMicrosoftGraphClear: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookTable-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdSortMicrosoftGraphReapply:
    t.procedure
      .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookTable-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookTablesWorkbookTableIdWorksheet: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookTable-id': 'string',
        '$select?': type(
          "'id' | 'name' | 'position' | 'visibility' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheets: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'name' | 'name desc' | 'position' | 'position desc' | 'visibility' | 'visibility desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'name' | 'position' | 'visibility' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheets: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        body: MicrosoftGraphWorkbookWorksheetSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsMicrosoftGraphAdd: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string', 'name?': 'string | null' }))
    .output(type(MicrosoftGraphWorkbookWorksheetSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        '$select?': type(
          "'id' | 'name' | 'position' | 'visibility' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetId: t.procedure
    .input(
      type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookWorksheet-id': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        body: MicrosoftGraphWorkbookWorksheetSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdCharts: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'height' | 'height desc' | 'left' | 'left desc' | 'name' | 'name desc' | 'top' | 'top desc' | 'width' | 'width desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'height' | 'left' | 'name' | 'top' | 'width' | 'axes' | 'dataLabels' | 'format' | 'legend' | 'series' | 'title' | 'worksheet'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'axes' | 'dataLabels' | 'format' | 'legend' | 'series' | 'title' | 'worksheet'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookChartCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdCharts: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        body: MicrosoftGraphWorkbookChartSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookChartSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsMicrosoftGraphAdd:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'seriesBy?': 'string',
          'sourceData?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
          'type?': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookChartSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsMicrosoftGraphCount:
    t.procedure
      .input(
        type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookWorksheet-id': 'string' }),
      )
      .output(
        type({
          'value?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsMicrosoftGraphItemNameName:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          name: 'string | null',
        }),
      )
      .output(type(MicrosoftGraphWorkbookChartSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          index:
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .output(type(MicrosoftGraphWorkbookChartSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type(
            "'id' | 'height' | 'left' | 'name' | 'top' | 'width' | 'axes' | 'dataLabels' | 'format' | 'legend' | 'series' | 'title' | 'worksheet'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'axes' | 'dataLabels' | 'format' | 'legend' | 'series' | 'title' | 'worksheet'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxes:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'categoryAxis' | 'seriesAxis' | 'valueAxis'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'categoryAxis' | 'seriesAxis' | 'valueAxis'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxes:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxes:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartAxesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxis:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type(
            "'id' | 'majorUnit' | 'maximum' | 'minimum' | 'minorUnit' | 'format' | 'majorGridlines' | 'minorGridlines' | 'title'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format' | 'majorGridlines' | 'minorGridlines' | 'title'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxis:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxis:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartAxisSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'font' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'font' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartAxisFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'bold' | 'color' | 'italic' | 'name' | 'size' | 'underline'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'color'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'visible' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartGridlinesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'color'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMajorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'visible' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartGridlinesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'color'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisMinorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitle:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'text' | 'visible' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitle:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitle:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartAxisTitleSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'font'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'font'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartAxisTitleFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'bold' | 'color' | 'italic' | 'name' | 'size' | 'underline'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesCategoryAxisTitleFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxis:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type(
            "'id' | 'majorUnit' | 'maximum' | 'minimum' | 'minorUnit' | 'format' | 'majorGridlines' | 'minorGridlines' | 'title'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format' | 'majorGridlines' | 'minorGridlines' | 'title'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxis:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxis:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartAxisSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'font' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'font' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartAxisFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'bold' | 'color' | 'italic' | 'name' | 'size' | 'underline'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'color'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'visible' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartGridlinesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'color'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMajorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'visible' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartGridlinesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'color'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisMinorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitle:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'text' | 'visible' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitle:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitle:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartAxisTitleSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'font'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'font'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartAxisTitleFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'bold' | 'color' | 'italic' | 'name' | 'size' | 'underline'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesSeriesAxisTitleFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxis:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type(
            "'id' | 'majorUnit' | 'maximum' | 'minimum' | 'minorUnit' | 'format' | 'majorGridlines' | 'minorGridlines' | 'title'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format' | 'majorGridlines' | 'minorGridlines' | 'title'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxis:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxis:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartAxisSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'font' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'font' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartAxisFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'bold' | 'color' | 'italic' | 'name' | 'size' | 'underline'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'color'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'visible' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartGridlinesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'color'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMajorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'visible' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlines:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartGridlinesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartGridlinesFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartGridlinesFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'color'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisMinorGridlinesFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitle:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'text' | 'visible' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitle:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitle:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartAxisTitleSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'font'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'font'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartAxisTitleFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAxisTitleFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'bold' | 'color' | 'italic' | 'name' | 'size' | 'underline'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdAxesValueAxisTitleFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabels:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type(
            "'id' | 'position' | 'separator' | 'showBubbleSize' | 'showCategoryName' | 'showLegendKey' | 'showPercentage' | 'showSeriesName' | 'showValue' | 'format'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartDataLabelsSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabels:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabels:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartDataLabelsSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartDataLabelsSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'fill' | 'font'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'fill' | 'font'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartDataLabelFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartDataLabelFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartDataLabelFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartFillSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'color?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'bold' | 'color' | 'italic' | 'name' | 'size' | 'underline'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdDataLabelsFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'fill' | 'font'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'fill' | 'font'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartAreaFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartAreaFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartAreaFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartFillSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'color?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'bold' | 'color' | 'italic' | 'name' | 'size' | 'underline'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegend:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'overlay' | 'position' | 'visible' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLegendSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegend:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegend:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartLegendSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLegendSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'fill' | 'font'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'fill' | 'font'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLegendFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartLegendFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLegendFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartFillSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'color?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'bold' | 'color' | 'italic' | 'name' | 'size' | 'underline'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdLegendFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphImage:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .output(type({ 'value?': 'string | null' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphImageWidthWidth:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          width:
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .output(type({ 'value?': 'string | null' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphImageWidthWidthHeightHeight:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          width:
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
          height:
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .output(type({ 'value?': 'string | null' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphImageWidthWidthHeightHeightFittingModeFittingMode:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          width:
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
          height:
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
          fittingMode: 'string',
        }),
      )
      .output(type({ 'value?': 'string | null' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphSetData:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'seriesBy?': 'string',
          'sourceData?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdMicrosoftGraphSetPosition:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'endCell?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
          'startCell?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeries:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type("'id' | 'id desc' | 'name' | 'name desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'name' | 'format' | 'points'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format' | 'points'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartSeriesCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeries:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartSeriesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartSeriesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesCount:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesMicrosoftGraphCount:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .output(
        type({
          'value?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          index:
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .output(type(MicrosoftGraphWorkbookChartSeriesSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          '$select?': type("'id' | 'name' | 'format' | 'points'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format' | 'points'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartSeriesSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          body: MicrosoftGraphWorkbookChartSeriesSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartSeriesSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          '$select?': type("'id' | 'fill' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'fill' | 'line'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartSeriesFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          body: MicrosoftGraphWorkbookChartSeriesFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartSeriesFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          '$select?': type("'id'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          body: MicrosoftGraphWorkbookChartFillSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          'color?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          '$select?': type("'id' | 'color'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatLine:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          body: MicrosoftGraphWorkbookChartLineFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartLineFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdFormatLineMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPoints:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type("'id' | 'id desc' | 'value' | 'value desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'value' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartPointCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPoints:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          body: MicrosoftGraphWorkbookChartPointSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartPointSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsCount:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsMicrosoftGraphCount:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
        }),
      )
      .output(
        type({
          'value?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          index:
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .output(type(MicrosoftGraphWorkbookChartPointSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          'workbookChartPoint-id': 'string',
          '$select?': type("'id' | 'value' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartPointSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          'workbookChartPoint-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          'workbookChartPoint-id': 'string',
          body: MicrosoftGraphWorkbookChartPointSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartPointSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          'workbookChartPoint-id': 'string',
          '$select?': type("'id' | 'fill'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'fill'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartPointFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          'workbookChartPoint-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          'workbookChartPoint-id': 'string',
          body: MicrosoftGraphWorkbookChartPointFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartPointFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          'workbookChartPoint-id': 'string',
          '$select?': type("'id'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          'workbookChartPoint-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          'workbookChartPoint-id': 'string',
          body: MicrosoftGraphWorkbookChartFillSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          'workbookChartPoint-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdSeriesWorkbookChartSeriesIdPointsWorkbookChartPointIdFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'workbookChartSeries-id': 'string',
          'workbookChartPoint-id': 'string',
          'color?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitle:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'overlay' | 'text' | 'visible' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'format'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartTitleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitle:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitle:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartTitleSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartTitleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'fill' | 'font'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'fill' | 'font'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookChartTitleFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormat:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartTitleFormatSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartTitleFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFill:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartFillSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFillSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFillMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFillMicrosoftGraphSetSolidColor:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          'color?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type("'id' | 'bold' | 'color' | 'italic' | 'name' | 'size' | 'underline'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdTitleFormatFont:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          body: MicrosoftGraphWorkbookChartFontSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookChartFontSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdChartsWorkbookChartIdWorksheet:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookChart-id': 'string',
          '$select?': type(
            "'id' | 'name' | 'position' | 'visibility' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookWorksheetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphCellRowRowColumnColumn:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          row: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
          column:
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphRange:
    t.procedure
      .input(
        type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookWorksheet-id': 'string' }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphRangeAddressAddress:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          address: 'string | null',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphUsedRange:
    t.procedure
      .input(
        type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookWorksheet-id': 'string' }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdMicrosoftGraphUsedRangeValuesOnlyValuesOnly:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          valuesOnly: 'boolean',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNames: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'comment' | 'comment desc' | 'name' | 'name desc' | 'scope' | 'scope desc' | 'type' | 'type desc' | 'value' | 'value desc' | 'visible' | 'visible desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'comment' | 'name' | 'scope' | 'type' | 'value' | 'visible' | 'worksheet'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'worksheet'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNames: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        body: MicrosoftGraphWorkbookNamedItemSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookNamedItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesMicrosoftGraphAdd:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'comment?': 'string | null',
          'name?': 'string | null',
          'reference?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        }),
      )
      .output(type(MicrosoftGraphWorkbookNamedItemSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesMicrosoftGraphAddFormulaLocal:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'comment?': 'string | null',
          'formula?': 'string | null',
          'name?': 'string | null',
        }),
      )
      .output(type(MicrosoftGraphWorkbookNamedItemSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookNamedItem-id': 'string',
          '$select?': type(
            "'id' | 'comment' | 'name' | 'scope' | 'type' | 'value' | 'visible' | 'worksheet'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'worksheet'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookNamedItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookNamedItem-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookNamedItem-id': 'string',
          body: MicrosoftGraphWorkbookNamedItemSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookNamedItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemIdMicrosoftGraphRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookNamedItem-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdNamesWorkbookNamedItemIdWorksheet:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookNamedItem-id': 'string',
          '$select?': type(
            "'id' | 'name' | 'position' | 'visibility' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookWorksheetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTables: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'name' | 'name desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'name' | 'worksheet'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'worksheet'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookPivotTableCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTables: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        body: MicrosoftGraphWorkbookPivotTableSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookPivotTableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesMicrosoftGraphRefreshAll:
    t.procedure
      .input(
        type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookWorksheet-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookPivotTable-id': 'string',
          '$select?': type("'id' | 'name' | 'worksheet'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'worksheet'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookPivotTableSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookPivotTable-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookPivotTable-id': 'string',
          body: MicrosoftGraphWorkbookPivotTableSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookPivotTableSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableIdMicrosoftGraphRefresh:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookPivotTable-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdPivotTablesWorkbookPivotTableIdWorksheet:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookPivotTable-id': 'string',
          '$select?': type(
            "'id' | 'name' | 'position' | 'visibility' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookWorksheetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtection: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        '$select?': type("'id' | 'options' | 'protected'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtection: t.procedure
    .input(
      type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookWorksheet-id': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtection: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        body: MicrosoftGraphWorkbookWorksheetProtectionSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookWorksheetProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtectionMicrosoftGraphProtect:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'options?': type(MicrosoftGraphWorkbookWorksheetProtectionOptionsSchema).or(
            type(type({})).or('null'),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdProtectionMicrosoftGraphUnprotect:
    t.procedure
      .input(
        type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookWorksheet-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTables: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'highlightFirstColumn',
            'highlightFirstColumn desc',
            'highlightLastColumn',
            'highlightLastColumn desc',
            'legacyId',
            'legacyId desc',
            'name',
            'name desc',
            'showBandedColumns',
            'showBandedColumns desc',
            'showBandedRows',
            'showBandedRows desc',
            'showFilterButton',
            'showFilterButton desc',
            'showHeaders',
            'showHeaders desc',
            'showTotals',
            'showTotals desc',
            'style',
            'style desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'highlightFirstColumn' | 'highlightLastColumn' | 'legacyId' | 'name' | 'showBandedColumns' | 'showBandedRows' | 'showFilterButton' | 'showHeaders' | 'showTotals' | 'style' | 'columns' | 'rows' | 'sort' | 'worksheet'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'columns' | 'rows' | 'sort' | 'worksheet'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphWorkbookTableCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTables: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        body: MicrosoftGraphWorkbookTableSchema,
      }),
    )
    .output(MicrosoftGraphWorkbookTableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'driveItem-id': 'string',
        'workbookWorksheet-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesMicrosoftGraphAdd:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'address?': 'string | null',
          'hasHeaders?': 'boolean',
        }),
      )
      .output(type(MicrosoftGraphWorkbookTableSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesMicrosoftGraphCount:
    t.procedure
      .input(
        type({ 'drive-id': 'string', 'driveItem-id': 'string', 'workbookWorksheet-id': 'string' }),
      )
      .output(
        type({
          'value?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          index:
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .output(type(MicrosoftGraphWorkbookTableSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          '$select?': type(
            "'id' | 'highlightFirstColumn' | 'highlightLastColumn' | 'legacyId' | 'name' | 'showBandedColumns' | 'showBandedRows' | 'showFilterButton' | 'showHeaders' | 'showTotals' | 'style' | 'columns' | 'rows' | 'sort' | 'worksheet'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'columns' | 'rows' | 'sort' | 'worksheet'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookTableSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          body: MicrosoftGraphWorkbookTableSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookTableSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumns:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'index' | 'index desc' | 'name' | 'name desc' | 'values' | 'values desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'index' | 'name' | 'values' | 'filter'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'filter'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookTableColumnCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumns:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          body: MicrosoftGraphWorkbookTableColumnSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookTableColumnSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsCount:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsMicrosoftGraphAdd:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'index?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
          'name?': 'string | null',
          'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        }),
      )
      .output(type(MicrosoftGraphWorkbookTableColumnSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsMicrosoftGraphCount:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
        }),
      )
      .output(
        type({
          'value?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          index:
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .output(type(MicrosoftGraphWorkbookTableColumnSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          '$select?': type("'id' | 'index' | 'name' | 'values' | 'filter'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'filter'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookTableColumnSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          body: MicrosoftGraphWorkbookTableColumnSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookTableColumnSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          '$select?': type("'id' | 'criteria'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookFilterSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          body: MicrosoftGraphWorkbookFilterSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookFilterSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApply:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'criteria?': type(MicrosoftGraphWorkbookFilterCriteriaSchema).or(
            type(type({})).or('null'),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomItemsFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'count?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyBottomPercentFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'percent?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCellColorFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'color?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyCustomFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'criteria1?': 'string | null',
          'criteria2?': 'string | null',
          'oper?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyDynamicFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'criteria?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyFontColorFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'color?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyIconFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'icon?': type(MicrosoftGraphWorkbookIconSchema).or(type(type({})).or('null')),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopItemsFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'count?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyTopPercentFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'percent?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphApplyValuesFilter:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
          'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdFilterMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdColumnsWorkbookTableColumnIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableColumn-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphClearFilters:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphConvertToRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphDataBodyRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphHeaderRowRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphReapplyFilters:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdMicrosoftGraphTotalRowRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRows:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type("'id' | 'id desc' | 'index' | 'index desc' | 'values' | 'values desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'index' | 'values'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookTableRowCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRows:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          body: MicrosoftGraphWorkbookTableRowSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookTableRowSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsCount:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsMicrosoftGraphAdd:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'index?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
          'values?': type(MicrosoftGraphJsonSchema).or(type(type({})).or('null')),
        }),
      )
      .output(type(MicrosoftGraphWorkbookTableRowSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsMicrosoftGraphCount:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
        }),
      )
      .output(
        type({
          'value?':
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsMicrosoftGraphItemAtIndexIndex:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          index:
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .output(type(MicrosoftGraphWorkbookTableRowSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableRow-id': 'string',
          '$select?': type("'id' | 'index' | 'values'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookTableRowSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableRow-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsWorkbookTableRowId:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableRow-id': 'string',
          body: MicrosoftGraphWorkbookTableRowSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookTableRowSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdRowsWorkbookTableRowIdMicrosoftGraphRange:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'workbookTableRow-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphWorkbookRangeSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSort:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          '$select?': type("'id' | 'fields' | 'matchCase' | 'method'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphWorkbookTableSortSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSort:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSort:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          body: MicrosoftGraphWorkbookTableSortSchema,
        }),
      )
      .output(MicrosoftGraphWorkbookTableSortSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSortMicrosoftGraphApply:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          'fields?': type(
            type(MicrosoftGraphWorkbookSortFieldSchema).or(type(type({})).or('null')),
          ).array(),
          'matchCase?': 'boolean',
          'method?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSortMicrosoftGraphClear:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdSortMicrosoftGraphReapply:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdItemsDriveItemIdWorkbookWorksheetsWorkbookWorksheetIdTablesWorkbookTableIdWorksheet:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'driveItem-id': 'string',
          'workbookWorksheet-id': 'string',
          'workbookTable-id': 'string',
          '$select?': type(
            "'id' | 'name' | 'position' | 'visibility' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'charts' | 'names' | 'pivotTables' | 'protection' | 'tables'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphWorkbookWorksheetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdList: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  deleteDrivesDriveIdList: t.procedure.input(type({ 'drive-id': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDrivesDriveIdList: t.procedure
    .input(type({ 'drive-id': 'string', body: MicrosoftGraphListSchema }))
    .output(MicrosoftGraphListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumns: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  postDrivesDriveIdListColumns: t.procedure
    .input(type({ 'drive-id': 'string', body: MicrosoftGraphColumnDefinitionSchema }))
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumnsCount: t.procedure
    .input(type({ 'drive-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumnsColumnDefinitionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  deleteDrivesDriveIdListColumnsColumnDefinitionId: t.procedure
    .input(type({ 'drive-id': 'string', 'columnDefinition-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListColumnsColumnDefinitionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'columnDefinition-id': 'string',
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListColumnsColumnDefinitionIdSourceColumn: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdListContentTypes: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  postDrivesDriveIdListContentTypes: t.procedure
    .input(type({ 'drive-id': 'string', body: MicrosoftGraphContentTypeSchema }))
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesCount: t.procedure
    .input(type({ 'drive-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesMicrosoftGraphAddCopy: t.procedure
    .input(type({ 'drive-id': 'string', 'contentType?': 'string' }))
    .output(type(MicrosoftGraphContentTypeSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesMicrosoftGraphAddCopyFromContentTypeHub: t.procedure
    .input(type({ 'drive-id': 'string', 'contentTypeId?': 'string' }))
    .output(type(MicrosoftGraphContentTypeSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesMicrosoftGraphGetCompatibleHubContentTypes: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdListContentTypesContentTypeId: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  deleteDrivesDriveIdListContentTypesContentTypeId: t.procedure
    .input(type({ 'drive-id': 'string', 'contentType-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListContentTypesContentTypeId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'contentType-id': 'string',
        body: MicrosoftGraphContentTypeSchema,
      }),
    )
    .output(MicrosoftGraphContentTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdBase: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdListContentTypesContentTypeIdBaseTypes: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdListContentTypesContentTypeIdBaseTypesCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'contentType-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdBaseTypesContentTypeId1: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  postDrivesDriveIdListContentTypesContentTypeIdColumnLinks: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'contentType-id': 'string',
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnLinksCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'contentType-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  deleteDrivesDriveIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(type({ 'drive-id': 'string', 'contentType-id': 'string', 'columnLink-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListContentTypesContentTypeIdColumnLinksColumnLinkId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'contentType-id': 'string',
        'columnLink-id': 'string',
        body: MicrosoftGraphColumnLinkSchema,
      }),
    )
    .output(MicrosoftGraphColumnLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnPositions: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdListContentTypesContentTypeIdColumnPositionsCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'contentType-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnPositionsColumnDefinitionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  postDrivesDriveIdListContentTypesContentTypeIdColumns: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'contentType-id': 'string',
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnsCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'contentType-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  deleteDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      type({ 'drive-id': 'string', 'contentType-id': 'string', 'columnDefinition-id': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'contentType-id': 'string',
        'columnDefinition-id': 'string',
        body: MicrosoftGraphColumnDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphColumnDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListContentTypesContentTypeIdColumnsColumnDefinitionIdSourceColumn: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphAssociateWithHubSites: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'contentType-id': 'string',
        'hubSiteUrls?': 'string[]',
        'propagateToExistingLists?': 'boolean | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphCopyToDefaultContentLocation:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
          'contentType-id': 'string',
          'destinationFileName?': 'string | null',
          'sourceFile?': MicrosoftGraphItemReferenceSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphIsPublished: t.procedure
    .input(type({ 'drive-id': 'string', 'contentType-id': 'string' }))
    .output(type({ 'value?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphPublish: t.procedure
    .input(type({ 'drive-id': 'string', 'contentType-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListContentTypesContentTypeIdMicrosoftGraphUnpublish: t.procedure
    .input(type({ 'drive-id': 'string', 'contentType-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListDrive: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdListItems: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  postDrivesDriveIdListItems: t.procedure
    .input(type({ 'drive-id': 'string', body: MicrosoftGraphListItemSchema }))
    .output(MicrosoftGraphListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsCount: t.procedure
    .input(type({ 'drive-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemId: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  deleteDrivesDriveIdListItemsListItemId: t.procedure
    .input(type({ 'drive-id': 'string', 'listItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemId: t.procedure
    .input(
      type({ 'drive-id': 'string', 'listItem-id': 'string', body: MicrosoftGraphListItemSchema }),
    )
    .output(MicrosoftGraphListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdAnalytics: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  postDrivesDriveIdListItemsListItemIdDocumentSetVersions: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'listItem-id': 'string',
        body: MicrosoftGraphDocumentSetVersionSchema,
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdDocumentSetVersionsCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'listItem-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  deleteDrivesDriveIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      type({ 'drive-id': 'string', 'listItem-id': 'string', 'documentSetVersion-id': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'listItem-id': 'string',
        'documentSetVersion-id': 'string',
        body: MicrosoftGraphDocumentSetVersionSchema,
      }),
    )
    .output(MicrosoftGraphDocumentSetVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListItemsListItemIdDocumentSetVersionsDocumentSetVersionIdMicrosoftGraphRestore:
    t.procedure
      .input(
        type({ 'drive-id': 'string', 'listItem-id': 'string', 'documentSetVersion-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdListItemsListItemIdDriveItem: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdListItemsListItemIdDriveItemContent: t.procedure
    .input(type({ 'drive-id': 'string', 'listItem-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdListItemsListItemIdDriveItemContent: t.procedure
    .input(type({ 'drive-id': 'string', 'listItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdFields: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  deleteDrivesDriveIdListItemsListItemIdFields: t.procedure
    .input(type({ 'drive-id': 'string', 'listItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdFields: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'listItem-id': 'string',
        body: MicrosoftGraphFieldValueSetSchema,
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdMicrosoftGraphGetActivitiesByInterval: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdListItemsListItemIdMicrosoftGraphGetActivitiesByIntervalStartDateTimeStartDateTimeEndDateTimeEndDateTimeIntervalInterval:
    t.procedure
      .input(
        type({
          'drive-id': 'string',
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
  getDrivesDriveIdListItemsListItemIdVersions: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  postDrivesDriveIdListItemsListItemIdVersions: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'listItem-id': 'string',
        body: MicrosoftGraphListItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdVersionsCount: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'listItem-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  deleteDrivesDriveIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(type({ 'drive-id': 'string', 'listItem-id': 'string', 'listItemVersion-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdVersionsListItemVersionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'listItem-id': 'string',
        'listItemVersion-id': 'string',
        body: MicrosoftGraphListItemVersionSchema,
      }),
    )
    .output(MicrosoftGraphListItemVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  deleteDrivesDriveIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(type({ 'drive-id': 'string', 'listItem-id': 'string', 'listItemVersion-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListItemsListItemIdVersionsListItemVersionIdFields: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'listItem-id': 'string',
        'listItemVersion-id': 'string',
        body: MicrosoftGraphFieldValueSetSchema,
      }),
    )
    .output(MicrosoftGraphFieldValueSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListItemsListItemIdVersionsListItemVersionIdMicrosoftGraphRestoreVersion:
    t.procedure
      .input(
        type({ 'drive-id': 'string', 'listItem-id': 'string', 'listItemVersion-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDrivesDriveIdListOperations: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  postDrivesDriveIdListOperations: t.procedure
    .input(type({ 'drive-id': 'string', body: MicrosoftGraphRichLongRunningOperationSchema }))
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListOperationsCount: t.procedure
    .input(type({ 'drive-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  deleteDrivesDriveIdListOperationsRichLongRunningOperationId: t.procedure
    .input(type({ 'drive-id': 'string', 'richLongRunningOperation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListOperationsRichLongRunningOperationId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'richLongRunningOperation-id': 'string',
        body: MicrosoftGraphRichLongRunningOperationSchema,
      }),
    )
    .output(MicrosoftGraphRichLongRunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListSubscriptions: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  postDrivesDriveIdListSubscriptions: t.procedure
    .input(type({ 'drive-id': 'string', body: MicrosoftGraphSubscriptionSchema }))
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListSubscriptionsCount: t.procedure
    .input(type({ 'drive-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  deleteDrivesDriveIdListSubscriptionsSubscriptionId: t.procedure
    .input(type({ 'drive-id': 'string', 'subscription-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDrivesDriveIdListSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        'drive-id': 'string',
        'subscription-id': 'string',
        body: MicrosoftGraphSubscriptionSchema,
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivesDriveIdListSubscriptionsSubscriptionIdMicrosoftGraphReauthorize: t.procedure
    .input(type({ 'drive-id': 'string', 'subscription-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdMicrosoftGraphRecent: t.procedure
    .input(
      type({
        'drive-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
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
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(type(MicrosoftGraphDriveItemSchema).or(type(type({})).or('null'))).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdMicrosoftGraphSearchQQ: t.procedure
    .input(
      type({
        'drive-id': 'string',
        q: 'string | null',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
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
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(type(MicrosoftGraphDriveItemSchema).or(type(type({})).or('null'))).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdMicrosoftGraphSharedWithMe: t.procedure
    .input(
      type({
        'drive-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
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
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(type(MicrosoftGraphDriveItemSchema).or(type(type({})).or('null'))).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdRoot: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdRootContent: t.procedure.input(type({ 'drive-id': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putDrivesDriveIdRootContent: t.procedure.input(type({ 'drive-id': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDrivesDriveIdSpecial: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdSpecialCount: t.procedure
    .input(type({ 'drive-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrivesDriveIdSpecialDriveItemId: t.procedure
    .input(
      type({
        'drive-id': 'string',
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
  getDrivesDriveIdSpecialDriveItemIdContent: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDrivesDriveIdSpecialDriveItemIdContent: t.procedure
    .input(type({ 'drive-id': 'string', 'driveItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
