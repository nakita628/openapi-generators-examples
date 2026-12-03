import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiCollectionResponseJoinTimeAndRecordIdSchema,
  ApiCollectionResponseRecordListMembershipSchema,
  BatchInputRecordIdInputSchema,
  BatchResponseRecordIdWithMembershipsSchema,
  ListCreateRequestSchema,
  ListCreateResponseSchema,
  ListFetchResponseSchema,
  ListFolderCreateRequestSchema,
  ListFolderCreateResponseSchema,
  ListFolderFetchResponseSchema,
  ListMoveRequestSchema,
  ListSearchRequestSchema,
  ListSearchResponseSchema,
  ListSizeAndEditHistoryResponseSchema,
  ListUpdateResponseSchema,
  ListsByIdResponseSchema,
  MembershipsUpdateResponseSchema,
  PublicAndFilterBranchSchema,
  PublicAssociationFilterBranchSchema,
  PublicBatchMigrationMappingSchema,
  PublicListConversionResponseSchema,
  PublicMigrationMappingSchema,
  PublicNotAllFilterBranchSchema,
  PublicNotAnyFilterBranchSchema,
  PublicOrFilterBranchSchema,
  PublicRestrictedFilterBranchSchema,
  PublicUnifiedEventsFilterBranchSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmLists202609: t.procedure
    .input(type({ 'includeFilters?': 'boolean', 'listIds?': 'string[]' }))
    .output(ListsByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609: t.procedure
    .input(ListCreateRequestSchema)
    .output(ListCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609Folders: t.procedure
    .input(type({ 'folderId?': 'string' }))
    .output(ListFolderFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609Folders: t.procedure
    .input(ListFolderCreateRequestSchema)
    .output(ListFolderCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609FoldersMoveList: t.procedure.input(ListMoveRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteCrmLists202609FoldersFolderId: t.procedure
    .input(type({ folderId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609FoldersFolderIdMoveNewParentFolderId: t.procedure
    .input(type({ folderId: 'string', newParentFolderId: 'string' }))
    .output(ListFolderFetchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609FoldersFolderIdRename: t.procedure
    .input(type({ folderId: 'string', 'newFolderName?': 'string' }))
    .output(ListFolderFetchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609Idmapping: t.procedure
    .input(type({ 'legacyListId?': 'string' }))
    .output(PublicMigrationMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609Idmapping: t.procedure
    .input(type('string[]'))
    .output(PublicBatchMigrationMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ObjectTypeIdObjectTypeIdNameListName: t.procedure
    .input(type({ listName: 'string', objectTypeId: 'string', 'includeFilters?': 'boolean' }))
    .output(ListFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609RecordsMembershipsBatchRead: t.procedure
    .input(BatchInputRecordIdInputSchema)
    .output(BatchResponseRecordIdWithMembershipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609RecordsObjectTypeIdRecordIdMemberships: t.procedure
    .input(type({ objectTypeId: 'string', recordId: 'string' }))
    .output(ApiCollectionResponseRecordListMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLists202609Search: t.procedure
    .input(ListSearchRequestSchema)
    .output(ListSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListId: t.procedure
    .input(type({ listId: 'string', 'includeFilters?': 'boolean' }))
    .output(ListFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmLists202609ListId: t.procedure.input(type({ listId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmLists202609ListIdMemberships: t.procedure
    .input(
      type({
        listId: 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ApiCollectionResponseJoinTimeAndRecordIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmLists202609ListIdMemberships: t.procedure
    .input(type({ listId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsAdd: t.procedure
    .input(type({ listId: 'string', body: 'string[]' }))
    .output(MembershipsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsAddAndRemove: t.procedure
    .input(
      type({
        listId: 'string',
        recordIdsToAdd: type('string[]').describe(
          'An array of strings representing the unique identifiers of records to be added to the list.',
        ),
        recordIdsToRemove: type('string[]').describe(
          'An array of strings representing the unique identifiers of records to be removed from the list.',
        ),
      }),
    )
    .output(MembershipsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsAddFromSourceListId: t.procedure
    .input(type({ listId: 'string', sourceListId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListIdMembershipsJoinOrder: t.procedure
    .input(
      type({
        listId: 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ApiCollectionResponseJoinTimeAndRecordIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdMembershipsRemove: t.procedure
    .input(type({ listId: 'string', body: 'string[]' }))
    .output(MembershipsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdRestore: t.procedure.input(type({ listId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmLists202609ListIdScheduleConversion: t.procedure
    .input(type({ listId: 'string' }))
    .output(PublicListConversionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdScheduleConversion: t.procedure
    .input(type({ listId: 'string' }))
    .output(PublicListConversionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmLists202609ListIdScheduleConversion: t.procedure
    .input(type({ listId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLists202609ListIdSizeAndEditsHistoryBetween: t.procedure
    .input(
      type({
        listId: 'string',
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ListSizeAndEditHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdUpdateListFilters: t.procedure
    .input(
      type({
        listId: 'string',
        'enrollObjectsInWorkflows?': 'boolean',
        filterBranch: type(
          type(
            type(
              type(
                type(type(PublicOrFilterBranchSchema).or(PublicAndFilterBranchSchema)).or(
                  PublicNotAllFilterBranchSchema,
                ),
              ).or(PublicNotAnyFilterBranchSchema),
            ).or(PublicRestrictedFilterBranchSchema),
          ).or(PublicUnifiedEventsFilterBranchSchema),
        )
          .or(PublicAssociationFilterBranchSchema)
          .describe(
            'A complex object that defines the structure and logic of the filters to be applied to the list. It can include various types of filter branches and filters, allowing for detailed and specific filtering criteria.',
          ),
      }),
    )
    .output(ListUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmLists202609ListIdUpdateListName: t.procedure
    .input(type({ listId: 'string', 'includeFilters?': 'boolean', 'listName?': 'string' }))
    .output(ListUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
