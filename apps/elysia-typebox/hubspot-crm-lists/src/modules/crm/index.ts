import { Elysia, t } from 'elysia'
import {
  ApiCollectionResponseJoinTimeAndRecordIdSchema,
  ApiCollectionResponseRecordListMembershipSchema,
  BatchInputRecordIdInputSchema,
  BatchResponseRecordIdWithMembershipsSchema,
  BatchResponseRecordIdWithMembershipsWithErrorsSchema,
  ErrorDetailSchema,
  JoinTimeAndRecordIdSchema,
  ListCreateRequestSchema,
  ListCreateResponseSchema,
  ListFetchResponseSchema,
  ListFilterUpdateRequestSchema,
  ListFolderCreateRequestSchema,
  ListFolderCreateResponseSchema,
  ListFolderFetchResponseSchema,
  ListMoveRequestSchema,
  ListSearchRequestSchema,
  ListSearchResponseSchema,
  ListSizeAndEditHistoryResponseSchema,
  ListSizeDataPointSchema,
  ListUpdateResponseSchema,
  ListsByIdResponseSchema,
  MembershipChangeRequestSchema,
  MembershipsUpdateResponseSchema,
  NextPageSchema,
  PagingSchema,
  PreviousPageSchema,
  PublicAbsoluteComparativeTimestampRefineBySchema,
  PublicAbsoluteRangedTimestampRefineBySchema,
  PublicAdsSearchFilterSchema,
  PublicAdsTimeFilterSchema,
  PublicAllHistoryRefineBySchema,
  PublicAllPropertyTypesOperationSchema,
  PublicAndFilterBranchSchema,
  PublicAssociationFilterBranchSchema,
  PublicAssociationInListFilterSchema,
  PublicBatchMigrationMappingSchema,
  PublicBoolPropertyOperationSchema,
  PublicCalendarDatePropertyOperationSchema,
  PublicCommunicationSubscriptionFilterSchema,
  PublicComparativeDatePropertyOperationSchema,
  PublicComparativeNumberPropertyOperationSchema,
  PublicComparativePropertyUpdatedOperationSchema,
  PublicComparativeStringPropertyOperationSchema,
  PublicConstantFilterSchema,
  PublicCtaAnalyticsFilterSchema,
  PublicDatePointSchema,
  PublicDatePropertyOperationSchema,
  PublicDateTimePropertyOperationSchema,
  PublicEmailEventFilterSchema,
  PublicEmailSubscriptionFilterSchema,
  PublicEnumerationPropertyOperationSchema,
  PublicEventAnalyticsFilterSchema,
  PublicEventFilterMetadataSchema,
  PublicFiscalQuarterReferenceSchema,
  PublicFiscalYearReferenceSchema,
  PublicFormSubmissionFilterSchema,
  PublicFormSubmissionOnPageFilterSchema,
  PublicInListFilterSchema,
  PublicInListFilterMetadataSchema,
  PublicIndexOffsetSchema,
  PublicIndexedTimePointSchema,
  PublicIntegrationEventFilterSchema,
  PublicListConversionDateSchema,
  PublicListConversionInactivitySchema,
  PublicListConversionResponseSchema,
  PublicListConversionTimeSchema,
  PublicListFolderSchema,
  PublicListPermissionsSchema,
  PublicMembershipSettingsSchema,
  PublicMigrationMappingSchema,
  PublicMonthReferenceSchema,
  PublicMultiStringPropertyOperationSchema,
  PublicNotAllFilterBranchSchema,
  PublicNotAnyFilterBranchSchema,
  PublicNowReferenceSchema,
  PublicNumOccurrencesRefineBySchema,
  PublicNumberPropertyOperationSchema,
  PublicObjectListSchema,
  PublicObjectListSearchResultSchema,
  PublicOrFilterBranchSchema,
  PublicPageViewAnalyticsFilterSchema,
  PublicPrivacyAnalyticsFilterSchema,
  PublicPropertyFilterSchema,
  PublicPropertyReferencedTimeSchema,
  PublicQuarterReferenceSchema,
  PublicRangedDatePropertyOperationSchema,
  PublicRangedNumberPropertyOperationSchema,
  PublicRangedTimeOperationSchema,
  PublicRelativeComparativeTimestampRefineBySchema,
  PublicRelativeRangedTimestampRefineBySchema,
  PublicRestrictedFilterBranchSchema,
  PublicRollingDateRangePropertyOperationSchema,
  PublicRollingPropertyUpdatedOperationSchema,
  PublicSetOccurrencesRefineBySchema,
  PublicStringPropertyOperationSchema,
  PublicSurveyMonkeyFilterSchema,
  PublicSurveyMonkeyValueFilterSchema,
  PublicTimeOffsetSchema,
  PublicTimePointOperationSchema,
  PublicTodayReferenceSchema,
  PublicUnifiedEventsFilterSchema,
  PublicUnifiedEventsFilterBranchSchema,
  PublicWebinarFilterSchema,
  PublicWeekReferenceSchema,
  PublicYearReferenceSchema,
  RecordIdInputSchema,
  RecordIdWithMembershipsSchema,
  RecordListMembershipSchema,
  StandardErrorSchema,
} from '../../components/schemas'
import { CrmModel } from './model'

export const crm = new Elysia()
  .model({
    ApiCollectionResponseJoinTimeAndRecordId: ApiCollectionResponseJoinTimeAndRecordIdSchema,
    ApiCollectionResponseRecordListMembership: ApiCollectionResponseRecordListMembershipSchema,
    BatchInputRecordIdInput: BatchInputRecordIdInputSchema,
    BatchResponseRecordIdWithMemberships: BatchResponseRecordIdWithMembershipsSchema,
    BatchResponseRecordIdWithMembershipsWithErrors:
      BatchResponseRecordIdWithMembershipsWithErrorsSchema,
    ErrorDetail: ErrorDetailSchema,
    JoinTimeAndRecordId: JoinTimeAndRecordIdSchema,
    ListCreateRequest: ListCreateRequestSchema,
    ListCreateResponse: ListCreateResponseSchema,
    ListFetchResponse: ListFetchResponseSchema,
    ListFilterUpdateRequest: ListFilterUpdateRequestSchema,
    ListFolderCreateRequest: ListFolderCreateRequestSchema,
    ListFolderCreateResponse: ListFolderCreateResponseSchema,
    ListFolderFetchResponse: ListFolderFetchResponseSchema,
    ListMoveRequest: ListMoveRequestSchema,
    ListSearchRequest: ListSearchRequestSchema,
    ListSearchResponse: ListSearchResponseSchema,
    ListSizeAndEditHistoryResponse: ListSizeAndEditHistoryResponseSchema,
    ListSizeDataPoint: ListSizeDataPointSchema,
    ListUpdateResponse: ListUpdateResponseSchema,
    ListsByIdResponse: ListsByIdResponseSchema,
    MembershipChangeRequest: MembershipChangeRequestSchema,
    MembershipsUpdateResponse: MembershipsUpdateResponseSchema,
    NextPage: NextPageSchema,
    Paging: PagingSchema,
    PreviousPage: PreviousPageSchema,
    PublicAbsoluteComparativeTimestampRefineBy: PublicAbsoluteComparativeTimestampRefineBySchema,
    PublicAbsoluteRangedTimestampRefineBy: PublicAbsoluteRangedTimestampRefineBySchema,
    PublicAdsSearchFilter: PublicAdsSearchFilterSchema,
    PublicAdsTimeFilter: PublicAdsTimeFilterSchema,
    PublicAllHistoryRefineBy: PublicAllHistoryRefineBySchema,
    PublicAllPropertyTypesOperation: PublicAllPropertyTypesOperationSchema,
    PublicAndFilterBranch: PublicAndFilterBranchSchema,
    PublicAssociationFilterBranch: PublicAssociationFilterBranchSchema,
    PublicAssociationInListFilter: PublicAssociationInListFilterSchema,
    PublicBatchMigrationMapping: PublicBatchMigrationMappingSchema,
    PublicBoolPropertyOperation: PublicBoolPropertyOperationSchema,
    PublicCalendarDatePropertyOperation: PublicCalendarDatePropertyOperationSchema,
    PublicCommunicationSubscriptionFilter: PublicCommunicationSubscriptionFilterSchema,
    PublicComparativeDatePropertyOperation: PublicComparativeDatePropertyOperationSchema,
    PublicComparativeNumberPropertyOperation: PublicComparativeNumberPropertyOperationSchema,
    PublicComparativePropertyUpdatedOperation: PublicComparativePropertyUpdatedOperationSchema,
    PublicComparativeStringPropertyOperation: PublicComparativeStringPropertyOperationSchema,
    PublicConstantFilter: PublicConstantFilterSchema,
    PublicCtaAnalyticsFilter: PublicCtaAnalyticsFilterSchema,
    PublicDatePoint: PublicDatePointSchema,
    PublicDatePropertyOperation: PublicDatePropertyOperationSchema,
    PublicDateTimePropertyOperation: PublicDateTimePropertyOperationSchema,
    PublicEmailEventFilter: PublicEmailEventFilterSchema,
    PublicEmailSubscriptionFilter: PublicEmailSubscriptionFilterSchema,
    PublicEnumerationPropertyOperation: PublicEnumerationPropertyOperationSchema,
    PublicEventAnalyticsFilter: PublicEventAnalyticsFilterSchema,
    PublicEventFilterMetadata: PublicEventFilterMetadataSchema,
    PublicFiscalQuarterReference: PublicFiscalQuarterReferenceSchema,
    PublicFiscalYearReference: PublicFiscalYearReferenceSchema,
    PublicFormSubmissionFilter: PublicFormSubmissionFilterSchema,
    PublicFormSubmissionOnPageFilter: PublicFormSubmissionOnPageFilterSchema,
    PublicInListFilter: PublicInListFilterSchema,
    PublicInListFilterMetadata: PublicInListFilterMetadataSchema,
    PublicIndexOffset: PublicIndexOffsetSchema,
    PublicIndexedTimePoint: PublicIndexedTimePointSchema,
    PublicIntegrationEventFilter: PublicIntegrationEventFilterSchema,
    PublicListConversionDate: PublicListConversionDateSchema,
    PublicListConversionInactivity: PublicListConversionInactivitySchema,
    PublicListConversionResponse: PublicListConversionResponseSchema,
    PublicListConversionTime: PublicListConversionTimeSchema,
    PublicListFolder: PublicListFolderSchema,
    PublicListPermissions: PublicListPermissionsSchema,
    PublicMembershipSettings: PublicMembershipSettingsSchema,
    PublicMigrationMapping: PublicMigrationMappingSchema,
    PublicMonthReference: PublicMonthReferenceSchema,
    PublicMultiStringPropertyOperation: PublicMultiStringPropertyOperationSchema,
    PublicNotAllFilterBranch: PublicNotAllFilterBranchSchema,
    PublicNotAnyFilterBranch: PublicNotAnyFilterBranchSchema,
    PublicNowReference: PublicNowReferenceSchema,
    PublicNumOccurrencesRefineBy: PublicNumOccurrencesRefineBySchema,
    PublicNumberPropertyOperation: PublicNumberPropertyOperationSchema,
    PublicObjectList: PublicObjectListSchema,
    PublicObjectListSearchResult: PublicObjectListSearchResultSchema,
    PublicOrFilterBranch: PublicOrFilterBranchSchema,
    PublicPageViewAnalyticsFilter: PublicPageViewAnalyticsFilterSchema,
    PublicPrivacyAnalyticsFilter: PublicPrivacyAnalyticsFilterSchema,
    PublicPropertyFilter: PublicPropertyFilterSchema,
    PublicPropertyReferencedTime: PublicPropertyReferencedTimeSchema,
    PublicQuarterReference: PublicQuarterReferenceSchema,
    PublicRangedDatePropertyOperation: PublicRangedDatePropertyOperationSchema,
    PublicRangedNumberPropertyOperation: PublicRangedNumberPropertyOperationSchema,
    PublicRangedTimeOperation: PublicRangedTimeOperationSchema,
    PublicRelativeComparativeTimestampRefineBy: PublicRelativeComparativeTimestampRefineBySchema,
    PublicRelativeRangedTimestampRefineBy: PublicRelativeRangedTimestampRefineBySchema,
    PublicRestrictedFilterBranch: PublicRestrictedFilterBranchSchema,
    PublicRollingDateRangePropertyOperation: PublicRollingDateRangePropertyOperationSchema,
    PublicRollingPropertyUpdatedOperation: PublicRollingPropertyUpdatedOperationSchema,
    PublicSetOccurrencesRefineBy: PublicSetOccurrencesRefineBySchema,
    PublicStringPropertyOperation: PublicStringPropertyOperationSchema,
    PublicSurveyMonkeyFilter: PublicSurveyMonkeyFilterSchema,
    PublicSurveyMonkeyValueFilter: PublicSurveyMonkeyValueFilterSchema,
    PublicTimeOffset: PublicTimeOffsetSchema,
    PublicTimePointOperation: PublicTimePointOperationSchema,
    PublicTodayReference: PublicTodayReferenceSchema,
    PublicUnifiedEventsFilter: PublicUnifiedEventsFilterSchema,
    PublicUnifiedEventsFilterBranch: PublicUnifiedEventsFilterBranchSchema,
    PublicWebinarFilter: PublicWebinarFilterSchema,
    PublicWeekReference: PublicWeekReferenceSchema,
    PublicYearReference: PublicYearReferenceSchema,
    RecordIdInput: RecordIdInputSchema,
    RecordIdWithMemberships: RecordIdWithMembershipsSchema,
    RecordListMembership: RecordListMembershipSchema,
    StandardError: StandardErrorSchema,
  })
  .get('/crm/lists/2026-09', ({ query }) => { throw new Error('Not implemented') }, {
    query: CrmModel.getCrmLists202609Query,
    response: { 200: 'ListsByIdResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List',
      description:
        'Retrieve a list of CRM lists in your HubSpot account. This endpoint allows you to filter the lists by their IDs and optionally include filters applied to the lists. It is useful for managing and organizing your CRM data by accessing specific lists.',
      operationId: 'get-/crm/lists/2026-09',
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    },
  })
  .post('/crm/lists/2026-09', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListCreateRequest',
    response: { 200: 'ListCreateResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create List',
      description:
        'Create a new list in your HubSpot account using the specified parameters. This endpoint allows you to define the properties and criteria for the list, which can be used for organizing and managing contacts or other CRM objects.',
      operationId: 'post-/crm/lists/2026-09',
      security: [
        { oauth2: ['crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write'] },
        { oauth2: ['crm.segments.write'] },
      ],
    },
  })
  .get('/crm/lists/2026-09/folders', ({ query }) => { throw new Error('Not implemented') }, {
    query: CrmModel.getCrmLists202609FoldersQuery,
    response: { 200: 'ListFolderFetchResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List folders',
      description:
        'Retrieve a list of folders within the CRM lists. This endpoint can be used to navigate through the folder structure by specifying a folder ID. It is useful for organizing and managing lists within folders.',
      operationId: 'get-/crm/lists/2026-09/folders',
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    },
  })
  .post('/crm/lists/2026-09/folders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListFolderCreateRequest',
    response: { 200: 'ListFolderCreateResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create Folder',
      description:
        'Create a new folder within the CRM lists in your HubSpot account. This operation allows you to organize your lists into folders for better management and accessibility.',
      operationId: 'post-/crm/lists/2026-09/folders',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
  .put('/crm/lists/2026-09/folders/move-list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListMoveRequest',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Move List',
      description:
        'Move a list to a different folder within your HubSpot account. This operation requires specifying the list and the target folder. It is useful for organizing lists into different categories or structures.',
      operationId: 'put-/crm/lists/2026-09/folders/move-list',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
  .delete('/crm/lists/2026-09/folders/:folderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.deleteCrmLists202609FoldersFolderIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete folder',
      description:
        "Delete a specific folder within the CRM lists by providing the folder's unique identifier. This operation is useful for removing folders that are no longer needed or to clean up the folder structure within your CRM lists.",
      operationId: 'delete-/crm/lists/2026-09/folders/{folderId}',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
  .put('/crm/lists/2026-09/folders/:folderId/move/:newParentFolderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.putCrmLists202609FoldersFolderIdMoveNewParentFolderIdParams,
    response: { 200: 'ListFolderFetchResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Move Folder',
      description:
        'Move a folder to a new parent folder within the CRM lists. This operation is useful for reorganizing your folder structure by changing the parent folder of a specified folder.',
      operationId: 'put-/crm/lists/2026-09/folders/{folderId}/move/{newParentFolderId}',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
  .put('/crm/lists/2026-09/folders/:folderId/rename', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CrmModel.putCrmLists202609FoldersFolderIdRenameParams,
    query: CrmModel.putCrmLists202609FoldersFolderIdRenameQuery,
    response: { 200: 'ListFolderFetchResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Rename folder',
      description:
        "Rename an existing folder in the CRM lists by specifying the folder's ID and the new desired name. This can be useful for organizing and updating folder structures within your account.",
      operationId: 'put-/crm/lists/2026-09/folders/{folderId}/rename',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
  .get('/crm/lists/2026-09/idmapping', ({ query }) => { throw new Error('Not implemented') }, {
    query: CrmModel.getCrmLists202609IdmappingQuery,
    response: { 200: 'PublicMigrationMapping', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve ID Mapping',
      description:
        'Retrieve the mapping of legacy list IDs to their current IDs in the HubSpot system. This endpoint is useful for migrating or updating systems that rely on legacy list identifiers.',
      operationId: 'get-/crm/lists/2026-09/idmapping',
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    },
  })
  .post('/crm/lists/2026-09/idmapping', ({ body }) => { throw new Error('Not implemented') }, {
    body: CrmModel.postCrmLists202609IdmappingBody,
    response: { 200: 'PublicBatchMigrationMapping', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Map IDs',
      description:
        'Map legacy list IDs to their corresponding new IDs in the HubSpot system. This endpoint is useful for migrating data from older systems to the current HubSpot structure, ensuring that all list references are updated correctly.',
      operationId: 'post-/crm/lists/2026-09/idmapping',
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    },
  })
  .get(
    '/crm/lists/2026-09/object-type-id/:objectTypeId/name/:listName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CrmModel.getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameParams,
      query: CrmModel.getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameQuery,
      response: { 200: 'ListFetchResponse', default: t.Void() },
      detail: {
        tags: ['Basic'],
        summary: 'Retrieve List',
        description:
          'Retrieve a specific list by its name and object type ID in your HubSpot account. This endpoint allows you to access the details of a list, which can be useful for managing and analyzing your CRM data. You can also choose to include filters in the response.',
        operationId: 'get-/crm/lists/2026-09/object-type-id/{objectTypeId}/name/{listName}',
        security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
      },
    },
  )
  .post('/crm/lists/2026-09/records/memberships/batch/read', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputRecordIdInput',
    response: {
      200: 'BatchResponseRecordIdWithMemberships',
      207: 'BatchResponseRecordIdWithMembershipsWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Batch read memberships',
      description:
        'Retrieve batch membership information for records within specified lists. This endpoint is useful for obtaining membership details in bulk, allowing for efficient data retrieval when dealing with multiple records.',
      operationId: 'post-/crm/lists/2026-09/records/memberships/batch/read',
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    },
  })
  .get('/crm/lists/2026-09/records/:objectTypeId/:recordId/memberships', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmLists202609RecordsObjectTypeIdRecordIdMembershipsParams,
    response: { 200: 'ApiCollectionResponseRecordListMembership', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve memberships',
      description:
        'Retrieve the list memberships for a specific record within a specified object type. This endpoint is useful for understanding which lists a particular record is a member of, based on the object type and record ID provided.',
      operationId: 'get-/crm/lists/2026-09/records/{objectTypeId}/{recordId}/memberships',
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    },
  })
  .post('/crm/lists/2026-09/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListSearchRequest',
    response: { 200: 'ListSearchResponse', default: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search Lists',
      description:
        'Search for lists within your HubSpot account using various criteria. This endpoint allows you to filter and retrieve lists based on specific search parameters, making it easier to manage and organize your lists effectively.',
      operationId: 'post-/crm/lists/2026-09/search',
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    },
  })
  .get('/crm/lists/2026-09/:listId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmLists202609ListIdParams,
    query: CrmModel.getCrmLists202609ListIdQuery,
    response: { 200: 'ListFetchResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve list',
      description:
        "Retrieve details of a specific list in your HubSpot account using the list's unique identifier. This endpoint allows you to optionally include filters associated with the list in the response.",
      operationId: 'get-/crm/lists/2026-09/{listId}',
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    },
  })
  .delete('/crm/lists/2026-09/:listId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.deleteCrmLists202609ListIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete',
      description:
        'Delete a specific list in your HubSpot account using its unique identifier. This operation will permanently remove the list and its associated data, ensuring it is no longer accessible.',
      operationId: 'delete-/crm/lists/2026-09/{listId}',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
  .get('/crm/lists/2026-09/:listId/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmLists202609ListIdMembershipsParams,
    query: CrmModel.getCrmLists202609ListIdMembershipsQuery,
    response: { 200: 'ApiCollectionResponseJoinTimeAndRecordId', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List memberships',
      description:
        'Retrieve the memberships of a specific list in your HubSpot account. This endpoint allows you to paginate through the list memberships using cursor-based pagination. It is useful for obtaining detailed membership information for a given list.',
      operationId: 'get-/crm/lists/2026-09/{listId}/memberships',
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    },
  })
  .delete('/crm/lists/2026-09/:listId/memberships', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.deleteCrmLists202609ListIdMembershipsParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete memberships',
      description:
        'Delete all memberships associated with a specific list in your HubSpot account. This operation is useful when you need to remove all members from a list, effectively clearing its membership data.',
      operationId: 'delete-/crm/lists/2026-09/{listId}/memberships',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
  .put('/crm/lists/2026-09/:listId/memberships/add', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.putCrmLists202609ListIdMembershipsAddParams,
    body: CrmModel.putCrmLists202609ListIdMembershipsAddBody,
    response: { 200: 'MembershipsUpdateResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Add memberships',
      description:
        'Add memberships to a specified list in your HubSpot account. This endpoint allows you to add multiple memberships to a list identified by the listId. It is useful for managing list memberships in bulk, ensuring that the specified records are included in the list.',
      operationId: 'put-/crm/lists/2026-09/{listId}/memberships/add',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
  .put('/crm/lists/2026-09/:listId/memberships/add-and-remove', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.putCrmLists202609ListIdMembershipsAddAndRemoveParams,
    body: 'MembershipChangeRequest',
    response: { 200: 'MembershipsUpdateResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update memberships',
      description:
        'Update the memberships of a list by adding and removing members in a single operation. This endpoint allows you to efficiently manage list memberships by specifying which members to add and which to remove in one request.',
      operationId: 'put-/crm/lists/2026-09/{listId}/memberships/add-and-remove',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
  .put('/crm/lists/2026-09/:listId/memberships/add-from/:sourceListId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.putCrmLists202609ListIdMembershipsAddFromSourceListIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Add memberships',
      description:
        'Add memberships to a specified list from another source list. This operation is useful for consolidating list memberships by transferring members from one list to another. The endpoint does not return any content upon successful execution.',
      operationId: 'put-/crm/lists/2026-09/{listId}/memberships/add-from/{sourceListId}',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
  .get('/crm/lists/2026-09/:listId/memberships/join-order', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmLists202609ListIdMembershipsJoinOrderParams,
    query: CrmModel.getCrmLists202609ListIdMembershipsJoinOrderQuery,
    response: { 200: 'ApiCollectionResponseJoinTimeAndRecordId', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve join order',
      description:
        'Retrieve the join order of memberships for a specific list in your HubSpot account. This endpoint allows you to view the order in which records joined the list, which can be useful for tracking membership changes over time.',
      operationId: 'get-/crm/lists/2026-09/{listId}/memberships/join-order',
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    },
  })
  .put('/crm/lists/2026-09/:listId/memberships/remove', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.putCrmLists202609ListIdMembershipsRemoveParams,
    body: CrmModel.putCrmLists202609ListIdMembershipsRemoveBody,
    response: { 200: 'MembershipsUpdateResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Remove memberships',
      description:
        'Remove memberships from a specific list in your HubSpot account. This operation is useful for managing list memberships by removing specified records from the list. The request requires a list of record IDs to be removed from the specified list.',
      operationId: 'put-/crm/lists/2026-09/{listId}/memberships/remove',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
  .put('/crm/lists/2026-09/:listId/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.putCrmLists202609ListIdRestoreParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Restore',
      description:
        'Restore a previously deleted list in your HubSpot account. This operation allows you to recover lists that have been removed, ensuring that any associated data or configurations are reinstated. This can be useful for retrieving lists that were mistakenly deleted or are needed again for ongoing operations.',
      operationId: 'put-/crm/lists/2026-09/{listId}/restore',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
  .get('/crm/lists/2026-09/:listId/schedule-conversion', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmLists202609ListIdScheduleConversionParams,
    response: { 200: 'PublicListConversionResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve',
      description:
        'Retrieve the scheduled conversion details for a specific list in your HubSpot account. This endpoint provides information about any scheduled conversions for the specified list, allowing you to manage and track list conversions effectively.',
      operationId: 'get-/crm/lists/2026-09/{listId}/schedule-conversion',
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    },
  })
  .put('/crm/lists/2026-09/:listId/schedule-conversion', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.putCrmLists202609ListIdScheduleConversionParams,
    body: 'PublicListConversionTime',
    response: { 200: 'PublicListConversionResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Schedule Conversion',
      description:
        'Schedule a conversion for a specific list in your HubSpot account. This operation allows you to set a conversion time for the list identified by the listId. Use this endpoint to manage the conversion schedule of your lists effectively.',
      operationId: 'put-/crm/lists/2026-09/{listId}/schedule-conversion',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
  .delete('/crm/lists/2026-09/:listId/schedule-conversion', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.deleteCrmLists202609ListIdScheduleConversionParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete schedule conversion',
      description:
        'Delete a scheduled conversion for a specific list in your HubSpot account. This operation is useful when you need to cancel a previously scheduled conversion for a list identified by its listId.',
      operationId: 'delete-/crm/lists/2026-09/{listId}/schedule-conversion',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
  .get('/crm/lists/2026-09/:listId/size-and-edits-history/between', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmLists202609ListIdSizeAndEditsHistoryBetweenParams,
    query: CrmModel.getCrmLists202609ListIdSizeAndEditsHistoryBetweenQuery,
    response: { 200: 'ListSizeAndEditHistoryResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve history',
      description:
        'Retrieve the size and edits history of a specific list within a defined date range. This endpoint is useful for tracking changes and understanding the evolution of list size over time.',
      operationId: 'get-/crm/lists/2026-09/{listId}/size-and-edits-history/between',
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    },
  })
  .put('/crm/lists/2026-09/:listId/update-list-filters', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.putCrmLists202609ListIdUpdateListFiltersParams,
    query: CrmModel.putCrmLists202609ListIdUpdateListFiltersQuery,
    body: 'ListFilterUpdateRequest',
    response: { 200: 'ListUpdateResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update list filters',
      description:
        'Update the filters for a specific list in your HubSpot account. This operation allows you to modify the criteria used to include objects in the list. You can also specify whether objects should be enrolled in workflows based on the updated filters.',
      operationId: 'put-/crm/lists/2026-09/{listId}/update-list-filters',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
  .put('/crm/lists/2026-09/:listId/update-list-name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CrmModel.putCrmLists202609ListIdUpdateListNameParams,
    query: CrmModel.putCrmLists202609ListIdUpdateListNameQuery,
    response: { 200: 'ListUpdateResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update list name',
      description:
        "Update the name of a specific list in your HubSpot account. This endpoint allows you to change the list's name by specifying the new name as a query parameter. It is useful for keeping your lists organized and up-to-date with relevant titles.",
      operationId: 'put-/crm/lists/2026-09/{listId}/update-list-name',
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    },
  })
