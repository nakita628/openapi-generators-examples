import { Elysia } from 'elysia'
import {
  GoogleCloudContentwarehouseV1AccessControlActionSchema,
  GoogleCloudContentwarehouseV1ActionSchema,
  GoogleCloudContentwarehouseV1ActionExecutorOutputSchema,
  GoogleCloudContentwarehouseV1ActionOutputSchema,
  GoogleCloudContentwarehouseV1AddToFolderActionSchema,
  GoogleCloudContentwarehouseV1CloudAIDocumentOptionSchema,
  GoogleCloudContentwarehouseV1CreateDocumentLinkRequestSchema,
  GoogleCloudContentwarehouseV1CreateDocumentRequestSchema,
  GoogleCloudContentwarehouseV1CreateDocumentResponseSchema,
  GoogleCloudContentwarehouseV1CustomWeightsMetadataSchema,
  GoogleCloudContentwarehouseV1DataUpdateActionSchema,
  GoogleCloudContentwarehouseV1DataValidationActionSchema,
  GoogleCloudContentwarehouseV1DateTimeArraySchema,
  GoogleCloudContentwarehouseV1DateTimeTypeOptionsSchema,
  GoogleCloudContentwarehouseV1DeleteDocumentActionSchema,
  GoogleCloudContentwarehouseV1DocumentSchema,
  GoogleCloudContentwarehouseV1DocumentLinkSchema,
  GoogleCloudContentwarehouseV1DocumentQuerySchema,
  GoogleCloudContentwarehouseV1DocumentReferenceSchema,
  GoogleCloudContentwarehouseV1DocumentSchemaSchema,
  GoogleCloudContentwarehouseV1EnumArraySchema,
  GoogleCloudContentwarehouseV1EnumTypeOptionsSchema,
  GoogleCloudContentwarehouseV1EnumValueSchema,
  GoogleCloudContentwarehouseV1FileTypeFilterSchema,
  GoogleCloudContentwarehouseV1FloatArraySchema,
  GoogleCloudContentwarehouseV1FloatTypeOptionsSchema,
  GoogleCloudContentwarehouseV1HistogramQuerySchema,
  GoogleCloudContentwarehouseV1HistogramQueryPropertyNameFilterSchema,
  GoogleCloudContentwarehouseV1HistogramQueryResultSchema,
  GoogleCloudContentwarehouseV1IntegerArraySchema,
  GoogleCloudContentwarehouseV1IntegerTypeOptionsSchema,
  GoogleCloudContentwarehouseV1InvalidRuleSchema,
  GoogleCloudContentwarehouseV1ListDocumentSchemasResponseSchema,
  GoogleCloudContentwarehouseV1ListLinkedSourcesRequestSchema,
  GoogleCloudContentwarehouseV1ListLinkedSourcesResponseSchema,
  GoogleCloudContentwarehouseV1ListLinkedTargetsRequestSchema,
  GoogleCloudContentwarehouseV1ListLinkedTargetsResponseSchema,
  GoogleCloudContentwarehouseV1ListRuleSetsResponseSchema,
  GoogleCloudContentwarehouseV1ListSynonymSetsResponseSchema,
  GoogleCloudContentwarehouseV1MapPropertySchema,
  GoogleCloudContentwarehouseV1MapTypeOptionsSchema,
  GoogleCloudContentwarehouseV1PropertySchema,
  GoogleCloudContentwarehouseV1PropertyArraySchema,
  GoogleCloudContentwarehouseV1PropertyDefinitionSchema,
  GoogleCloudContentwarehouseV1PropertyDefinitionSchemaSourceSchema,
  GoogleCloudContentwarehouseV1PropertyFilterSchema,
  GoogleCloudContentwarehouseV1PropertyTypeOptionsSchema,
  GoogleCloudContentwarehouseV1PublishActionSchema,
  GoogleCloudContentwarehouseV1QAResultSchema,
  GoogleCloudContentwarehouseV1QAResultHighlightSchema,
  GoogleCloudContentwarehouseV1RemoveFromFolderActionSchema,
  GoogleCloudContentwarehouseV1RequestMetadataSchema,
  GoogleCloudContentwarehouseV1ResponseMetadataSchema,
  GoogleCloudContentwarehouseV1RuleSchema,
  GoogleCloudContentwarehouseV1RuleActionsPairSchema,
  GoogleCloudContentwarehouseV1RuleEngineOutputSchema,
  GoogleCloudContentwarehouseV1RuleEvaluatorOutputSchema,
  GoogleCloudContentwarehouseV1RuleSetSchema,
  GoogleCloudContentwarehouseV1SearchDocumentsRequestSchema,
  GoogleCloudContentwarehouseV1SearchDocumentsResponseSchema,
  GoogleCloudContentwarehouseV1SearchDocumentsResponseMatchingDocumentSchema,
  GoogleCloudContentwarehouseV1SynonymSetSchema,
  GoogleCloudContentwarehouseV1SynonymSetSynonymSchema,
  GoogleCloudContentwarehouseV1TextArraySchema,
  GoogleCloudContentwarehouseV1TextTypeOptionsSchema,
  GoogleCloudContentwarehouseV1TimeFilterSchema,
  GoogleCloudContentwarehouseV1TimestampArraySchema,
  GoogleCloudContentwarehouseV1TimestampTypeOptionsSchema,
  GoogleCloudContentwarehouseV1TimestampValueSchema,
  GoogleCloudContentwarehouseV1UserInfoSchema,
  GoogleCloudContentwarehouseV1ValueSchema,
  GoogleCloudContentwarehouseV1WeightedSchemaPropertySchema,
  GoogleCloudDocumentaiV1BarcodeSchema,
  GoogleCloudDocumentaiV1BoundingPolySchema,
  GoogleCloudDocumentaiV1DocumentSchema,
  GoogleCloudDocumentaiV1DocumentEntitySchema,
  GoogleCloudDocumentaiV1DocumentEntityNormalizedValueSchema,
  GoogleCloudDocumentaiV1DocumentEntityRelationSchema,
  GoogleCloudDocumentaiV1DocumentPageSchema,
  GoogleCloudDocumentaiV1DocumentPageAnchorSchema,
  GoogleCloudDocumentaiV1DocumentPageAnchorPageRefSchema,
  GoogleCloudDocumentaiV1DocumentPageBlockSchema,
  GoogleCloudDocumentaiV1DocumentPageDetectedBarcodeSchema,
  GoogleCloudDocumentaiV1DocumentPageDetectedLanguageSchema,
  GoogleCloudDocumentaiV1DocumentPageDimensionSchema,
  GoogleCloudDocumentaiV1DocumentPageFormFieldSchema,
  GoogleCloudDocumentaiV1DocumentPageImageSchema,
  GoogleCloudDocumentaiV1DocumentPageImageQualityScoresSchema,
  GoogleCloudDocumentaiV1DocumentPageImageQualityScoresDetectedDefectSchema,
  GoogleCloudDocumentaiV1DocumentPageLayoutSchema,
  GoogleCloudDocumentaiV1DocumentPageLineSchema,
  GoogleCloudDocumentaiV1DocumentPageMatrixSchema,
  GoogleCloudDocumentaiV1DocumentPageParagraphSchema,
  GoogleCloudDocumentaiV1DocumentPageSymbolSchema,
  GoogleCloudDocumentaiV1DocumentPageTableSchema,
  GoogleCloudDocumentaiV1DocumentPageTableTableCellSchema,
  GoogleCloudDocumentaiV1DocumentPageTableTableRowSchema,
  GoogleCloudDocumentaiV1DocumentPageTokenSchema,
  GoogleCloudDocumentaiV1DocumentPageTokenDetectedBreakSchema,
  GoogleCloudDocumentaiV1DocumentPageTokenStyleInfoSchema,
  GoogleCloudDocumentaiV1DocumentPageVisualElementSchema,
  GoogleCloudDocumentaiV1DocumentProvenanceSchema,
  GoogleCloudDocumentaiV1DocumentProvenanceParentSchema,
  GoogleCloudDocumentaiV1DocumentRevisionSchema,
  GoogleCloudDocumentaiV1DocumentRevisionHumanReviewSchema,
  GoogleCloudDocumentaiV1DocumentShardInfoSchema,
  GoogleCloudDocumentaiV1DocumentStyleSchema,
  GoogleCloudDocumentaiV1DocumentStyleFontSizeSchema,
  GoogleCloudDocumentaiV1DocumentTextAnchorSchema,
  GoogleCloudDocumentaiV1DocumentTextAnchorTextSegmentSchema,
  GoogleCloudDocumentaiV1DocumentTextChangeSchema,
  GoogleCloudDocumentaiV1NormalizedVertexSchema,
  GoogleCloudDocumentaiV1VertexSchema,
  GoogleIamV1AuditConfigSchema,
  GoogleIamV1AuditLogConfigSchema,
  GoogleIamV1BindingSchema,
  GoogleIamV1PolicySchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
  GoogleRpcStatusSchema,
  GoogleTypeColorSchema,
  GoogleTypeDateSchema,
  GoogleTypeDateTimeSchema,
  GoogleTypeExprSchema,
  GoogleTypeIntervalSchema,
  GoogleTypeMoneySchema,
  GoogleTypePostalAddressSchema,
  GoogleTypeTimeZoneSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleCloudContentwarehouseV1AccessControlAction:
      GoogleCloudContentwarehouseV1AccessControlActionSchema,
    GoogleCloudContentwarehouseV1Action: GoogleCloudContentwarehouseV1ActionSchema,
    GoogleCloudContentwarehouseV1ActionExecutorOutput:
      GoogleCloudContentwarehouseV1ActionExecutorOutputSchema,
    GoogleCloudContentwarehouseV1ActionOutput: GoogleCloudContentwarehouseV1ActionOutputSchema,
    GoogleCloudContentwarehouseV1AddToFolderAction:
      GoogleCloudContentwarehouseV1AddToFolderActionSchema,
    GoogleCloudContentwarehouseV1CloudAIDocumentOption:
      GoogleCloudContentwarehouseV1CloudAIDocumentOptionSchema,
    GoogleCloudContentwarehouseV1CreateDocumentLinkRequest:
      GoogleCloudContentwarehouseV1CreateDocumentLinkRequestSchema,
    GoogleCloudContentwarehouseV1CreateDocumentRequest:
      GoogleCloudContentwarehouseV1CreateDocumentRequestSchema,
    GoogleCloudContentwarehouseV1CreateDocumentResponse:
      GoogleCloudContentwarehouseV1CreateDocumentResponseSchema,
    GoogleCloudContentwarehouseV1CustomWeightsMetadata:
      GoogleCloudContentwarehouseV1CustomWeightsMetadataSchema,
    GoogleCloudContentwarehouseV1DataUpdateAction:
      GoogleCloudContentwarehouseV1DataUpdateActionSchema,
    GoogleCloudContentwarehouseV1DataValidationAction:
      GoogleCloudContentwarehouseV1DataValidationActionSchema,
    GoogleCloudContentwarehouseV1DateTimeArray: GoogleCloudContentwarehouseV1DateTimeArraySchema,
    GoogleCloudContentwarehouseV1DateTimeTypeOptions:
      GoogleCloudContentwarehouseV1DateTimeTypeOptionsSchema,
    GoogleCloudContentwarehouseV1DeleteDocumentAction:
      GoogleCloudContentwarehouseV1DeleteDocumentActionSchema,
    GoogleCloudContentwarehouseV1Document: GoogleCloudContentwarehouseV1DocumentSchema,
    GoogleCloudContentwarehouseV1DocumentLink: GoogleCloudContentwarehouseV1DocumentLinkSchema,
    GoogleCloudContentwarehouseV1DocumentQuery: GoogleCloudContentwarehouseV1DocumentQuerySchema,
    GoogleCloudContentwarehouseV1DocumentReference:
      GoogleCloudContentwarehouseV1DocumentReferenceSchema,
    GoogleCloudContentwarehouseV1DocumentSchema: GoogleCloudContentwarehouseV1DocumentSchemaSchema,
    GoogleCloudContentwarehouseV1EnumArray: GoogleCloudContentwarehouseV1EnumArraySchema,
    GoogleCloudContentwarehouseV1EnumTypeOptions:
      GoogleCloudContentwarehouseV1EnumTypeOptionsSchema,
    GoogleCloudContentwarehouseV1EnumValue: GoogleCloudContentwarehouseV1EnumValueSchema,
    GoogleCloudContentwarehouseV1FileTypeFilter: GoogleCloudContentwarehouseV1FileTypeFilterSchema,
    GoogleCloudContentwarehouseV1FloatArray: GoogleCloudContentwarehouseV1FloatArraySchema,
    GoogleCloudContentwarehouseV1FloatTypeOptions:
      GoogleCloudContentwarehouseV1FloatTypeOptionsSchema,
    GoogleCloudContentwarehouseV1HistogramQuery: GoogleCloudContentwarehouseV1HistogramQuerySchema,
    GoogleCloudContentwarehouseV1HistogramQueryPropertyNameFilter:
      GoogleCloudContentwarehouseV1HistogramQueryPropertyNameFilterSchema,
    GoogleCloudContentwarehouseV1HistogramQueryResult:
      GoogleCloudContentwarehouseV1HistogramQueryResultSchema,
    GoogleCloudContentwarehouseV1IntegerArray: GoogleCloudContentwarehouseV1IntegerArraySchema,
    GoogleCloudContentwarehouseV1IntegerTypeOptions:
      GoogleCloudContentwarehouseV1IntegerTypeOptionsSchema,
    GoogleCloudContentwarehouseV1InvalidRule: GoogleCloudContentwarehouseV1InvalidRuleSchema,
    GoogleCloudContentwarehouseV1ListDocumentSchemasResponse:
      GoogleCloudContentwarehouseV1ListDocumentSchemasResponseSchema,
    GoogleCloudContentwarehouseV1ListLinkedSourcesRequest:
      GoogleCloudContentwarehouseV1ListLinkedSourcesRequestSchema,
    GoogleCloudContentwarehouseV1ListLinkedSourcesResponse:
      GoogleCloudContentwarehouseV1ListLinkedSourcesResponseSchema,
    GoogleCloudContentwarehouseV1ListLinkedTargetsRequest:
      GoogleCloudContentwarehouseV1ListLinkedTargetsRequestSchema,
    GoogleCloudContentwarehouseV1ListLinkedTargetsResponse:
      GoogleCloudContentwarehouseV1ListLinkedTargetsResponseSchema,
    GoogleCloudContentwarehouseV1ListRuleSetsResponse:
      GoogleCloudContentwarehouseV1ListRuleSetsResponseSchema,
    GoogleCloudContentwarehouseV1ListSynonymSetsResponse:
      GoogleCloudContentwarehouseV1ListSynonymSetsResponseSchema,
    GoogleCloudContentwarehouseV1MapProperty: GoogleCloudContentwarehouseV1MapPropertySchema,
    GoogleCloudContentwarehouseV1MapTypeOptions: GoogleCloudContentwarehouseV1MapTypeOptionsSchema,
    GoogleCloudContentwarehouseV1Property: GoogleCloudContentwarehouseV1PropertySchema,
    GoogleCloudContentwarehouseV1PropertyArray: GoogleCloudContentwarehouseV1PropertyArraySchema,
    GoogleCloudContentwarehouseV1PropertyDefinition:
      GoogleCloudContentwarehouseV1PropertyDefinitionSchema,
    GoogleCloudContentwarehouseV1PropertyDefinitionSchemaSource:
      GoogleCloudContentwarehouseV1PropertyDefinitionSchemaSourceSchema,
    GoogleCloudContentwarehouseV1PropertyFilter: GoogleCloudContentwarehouseV1PropertyFilterSchema,
    GoogleCloudContentwarehouseV1PropertyTypeOptions:
      GoogleCloudContentwarehouseV1PropertyTypeOptionsSchema,
    GoogleCloudContentwarehouseV1PublishAction: GoogleCloudContentwarehouseV1PublishActionSchema,
    GoogleCloudContentwarehouseV1QAResult: GoogleCloudContentwarehouseV1QAResultSchema,
    GoogleCloudContentwarehouseV1QAResultHighlight:
      GoogleCloudContentwarehouseV1QAResultHighlightSchema,
    GoogleCloudContentwarehouseV1RemoveFromFolderAction:
      GoogleCloudContentwarehouseV1RemoveFromFolderActionSchema,
    GoogleCloudContentwarehouseV1RequestMetadata:
      GoogleCloudContentwarehouseV1RequestMetadataSchema,
    GoogleCloudContentwarehouseV1ResponseMetadata:
      GoogleCloudContentwarehouseV1ResponseMetadataSchema,
    GoogleCloudContentwarehouseV1Rule: GoogleCloudContentwarehouseV1RuleSchema,
    GoogleCloudContentwarehouseV1RuleActionsPair:
      GoogleCloudContentwarehouseV1RuleActionsPairSchema,
    GoogleCloudContentwarehouseV1RuleEngineOutput:
      GoogleCloudContentwarehouseV1RuleEngineOutputSchema,
    GoogleCloudContentwarehouseV1RuleEvaluatorOutput:
      GoogleCloudContentwarehouseV1RuleEvaluatorOutputSchema,
    GoogleCloudContentwarehouseV1RuleSet: GoogleCloudContentwarehouseV1RuleSetSchema,
    GoogleCloudContentwarehouseV1SearchDocumentsRequest:
      GoogleCloudContentwarehouseV1SearchDocumentsRequestSchema,
    GoogleCloudContentwarehouseV1SearchDocumentsResponse:
      GoogleCloudContentwarehouseV1SearchDocumentsResponseSchema,
    GoogleCloudContentwarehouseV1SearchDocumentsResponseMatchingDocument:
      GoogleCloudContentwarehouseV1SearchDocumentsResponseMatchingDocumentSchema,
    GoogleCloudContentwarehouseV1SynonymSet: GoogleCloudContentwarehouseV1SynonymSetSchema,
    GoogleCloudContentwarehouseV1SynonymSetSynonym:
      GoogleCloudContentwarehouseV1SynonymSetSynonymSchema,
    GoogleCloudContentwarehouseV1TextArray: GoogleCloudContentwarehouseV1TextArraySchema,
    GoogleCloudContentwarehouseV1TextTypeOptions:
      GoogleCloudContentwarehouseV1TextTypeOptionsSchema,
    GoogleCloudContentwarehouseV1TimeFilter: GoogleCloudContentwarehouseV1TimeFilterSchema,
    GoogleCloudContentwarehouseV1TimestampArray: GoogleCloudContentwarehouseV1TimestampArraySchema,
    GoogleCloudContentwarehouseV1TimestampTypeOptions:
      GoogleCloudContentwarehouseV1TimestampTypeOptionsSchema,
    GoogleCloudContentwarehouseV1TimestampValue: GoogleCloudContentwarehouseV1TimestampValueSchema,
    GoogleCloudContentwarehouseV1UserInfo: GoogleCloudContentwarehouseV1UserInfoSchema,
    GoogleCloudContentwarehouseV1Value: GoogleCloudContentwarehouseV1ValueSchema,
    GoogleCloudContentwarehouseV1WeightedSchemaProperty:
      GoogleCloudContentwarehouseV1WeightedSchemaPropertySchema,
    GoogleCloudDocumentaiV1Barcode: GoogleCloudDocumentaiV1BarcodeSchema,
    GoogleCloudDocumentaiV1BoundingPoly: GoogleCloudDocumentaiV1BoundingPolySchema,
    GoogleCloudDocumentaiV1Document: GoogleCloudDocumentaiV1DocumentSchema,
    GoogleCloudDocumentaiV1DocumentEntity: GoogleCloudDocumentaiV1DocumentEntitySchema,
    GoogleCloudDocumentaiV1DocumentEntityNormalizedValue:
      GoogleCloudDocumentaiV1DocumentEntityNormalizedValueSchema,
    GoogleCloudDocumentaiV1DocumentEntityRelation:
      GoogleCloudDocumentaiV1DocumentEntityRelationSchema,
    GoogleCloudDocumentaiV1DocumentPage: GoogleCloudDocumentaiV1DocumentPageSchema,
    GoogleCloudDocumentaiV1DocumentPageAnchor: GoogleCloudDocumentaiV1DocumentPageAnchorSchema,
    GoogleCloudDocumentaiV1DocumentPageAnchorPageRef:
      GoogleCloudDocumentaiV1DocumentPageAnchorPageRefSchema,
    GoogleCloudDocumentaiV1DocumentPageBlock: GoogleCloudDocumentaiV1DocumentPageBlockSchema,
    GoogleCloudDocumentaiV1DocumentPageDetectedBarcode:
      GoogleCloudDocumentaiV1DocumentPageDetectedBarcodeSchema,
    GoogleCloudDocumentaiV1DocumentPageDetectedLanguage:
      GoogleCloudDocumentaiV1DocumentPageDetectedLanguageSchema,
    GoogleCloudDocumentaiV1DocumentPageDimension:
      GoogleCloudDocumentaiV1DocumentPageDimensionSchema,
    GoogleCloudDocumentaiV1DocumentPageFormField:
      GoogleCloudDocumentaiV1DocumentPageFormFieldSchema,
    GoogleCloudDocumentaiV1DocumentPageImage: GoogleCloudDocumentaiV1DocumentPageImageSchema,
    GoogleCloudDocumentaiV1DocumentPageImageQualityScores:
      GoogleCloudDocumentaiV1DocumentPageImageQualityScoresSchema,
    GoogleCloudDocumentaiV1DocumentPageImageQualityScoresDetectedDefect:
      GoogleCloudDocumentaiV1DocumentPageImageQualityScoresDetectedDefectSchema,
    GoogleCloudDocumentaiV1DocumentPageLayout: GoogleCloudDocumentaiV1DocumentPageLayoutSchema,
    GoogleCloudDocumentaiV1DocumentPageLine: GoogleCloudDocumentaiV1DocumentPageLineSchema,
    GoogleCloudDocumentaiV1DocumentPageMatrix: GoogleCloudDocumentaiV1DocumentPageMatrixSchema,
    GoogleCloudDocumentaiV1DocumentPageParagraph:
      GoogleCloudDocumentaiV1DocumentPageParagraphSchema,
    GoogleCloudDocumentaiV1DocumentPageSymbol: GoogleCloudDocumentaiV1DocumentPageSymbolSchema,
    GoogleCloudDocumentaiV1DocumentPageTable: GoogleCloudDocumentaiV1DocumentPageTableSchema,
    GoogleCloudDocumentaiV1DocumentPageTableTableCell:
      GoogleCloudDocumentaiV1DocumentPageTableTableCellSchema,
    GoogleCloudDocumentaiV1DocumentPageTableTableRow:
      GoogleCloudDocumentaiV1DocumentPageTableTableRowSchema,
    GoogleCloudDocumentaiV1DocumentPageToken: GoogleCloudDocumentaiV1DocumentPageTokenSchema,
    GoogleCloudDocumentaiV1DocumentPageTokenDetectedBreak:
      GoogleCloudDocumentaiV1DocumentPageTokenDetectedBreakSchema,
    GoogleCloudDocumentaiV1DocumentPageTokenStyleInfo:
      GoogleCloudDocumentaiV1DocumentPageTokenStyleInfoSchema,
    GoogleCloudDocumentaiV1DocumentPageVisualElement:
      GoogleCloudDocumentaiV1DocumentPageVisualElementSchema,
    GoogleCloudDocumentaiV1DocumentProvenance: GoogleCloudDocumentaiV1DocumentProvenanceSchema,
    GoogleCloudDocumentaiV1DocumentProvenanceParent:
      GoogleCloudDocumentaiV1DocumentProvenanceParentSchema,
    GoogleCloudDocumentaiV1DocumentRevision: GoogleCloudDocumentaiV1DocumentRevisionSchema,
    GoogleCloudDocumentaiV1DocumentRevisionHumanReview:
      GoogleCloudDocumentaiV1DocumentRevisionHumanReviewSchema,
    GoogleCloudDocumentaiV1DocumentShardInfo: GoogleCloudDocumentaiV1DocumentShardInfoSchema,
    GoogleCloudDocumentaiV1DocumentStyle: GoogleCloudDocumentaiV1DocumentStyleSchema,
    GoogleCloudDocumentaiV1DocumentStyleFontSize:
      GoogleCloudDocumentaiV1DocumentStyleFontSizeSchema,
    GoogleCloudDocumentaiV1DocumentTextAnchor: GoogleCloudDocumentaiV1DocumentTextAnchorSchema,
    GoogleCloudDocumentaiV1DocumentTextAnchorTextSegment:
      GoogleCloudDocumentaiV1DocumentTextAnchorTextSegmentSchema,
    GoogleCloudDocumentaiV1DocumentTextChange: GoogleCloudDocumentaiV1DocumentTextChangeSchema,
    GoogleCloudDocumentaiV1NormalizedVertex: GoogleCloudDocumentaiV1NormalizedVertexSchema,
    GoogleCloudDocumentaiV1Vertex: GoogleCloudDocumentaiV1VertexSchema,
    GoogleIamV1AuditConfig: GoogleIamV1AuditConfigSchema,
    GoogleIamV1AuditLogConfig: GoogleIamV1AuditLogConfigSchema,
    GoogleIamV1Binding: GoogleIamV1BindingSchema,
    GoogleIamV1Policy: GoogleIamV1PolicySchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
    GoogleTypeColor: GoogleTypeColorSchema,
    GoogleTypeDate: GoogleTypeDateSchema,
    GoogleTypeDateTime: GoogleTypeDateTimeSchema,
    GoogleTypeExpr: GoogleTypeExprSchema,
    GoogleTypeInterval: GoogleTypeIntervalSchema,
    GoogleTypeMoney: GoogleTypeMoneySchema,
    GoogleTypePostalAddress: GoogleTypePostalAddressSchema,
    GoogleTypeTimeZone: GoogleTypeTimeZoneSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contentwarehouseProjectsLocationsSynonymSetsGetParams,
    query: V1Model.contentwarehouseProjectsLocationsSynonymSetsGetQuery,
    response: { 200: 'GoogleCloudContentwarehouseV1SynonymSet' },
    detail: {
      tags: ['projects'],
      description:
        'Gets a SynonymSet for a particular context. Throws a NOT_FOUND exception if the Synonymset does not exist',
      operationId: 'contentwarehouse.projects.locations.synonymSets.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contentwarehouseProjectsLocationsSynonymSetsDeleteParams,
    query: V1Model.contentwarehouseProjectsLocationsSynonymSetsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes a SynonymSet for a given context. Throws a NOT_FOUND exception if the SynonymSet is not found.',
      operationId: 'contentwarehouse.projects.locations.synonymSets.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contentwarehouseProjectsLocationsSynonymSetsPatchParams,
    query: V1Model.contentwarehouseProjectsLocationsSynonymSetsPatchQuery,
    body: 'GoogleCloudContentwarehouseV1SynonymSet',
    response: { 200: 'GoogleCloudContentwarehouseV1SynonymSet' },
    detail: {
      tags: ['projects'],
      description:
        'Remove the existing SynonymSet for the context and replaces it with a new one. Throws a NOT_FOUND exception if the SynonymSet is not found.',
      operationId: 'contentwarehouse.projects.locations.synonymSets.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/documentLinks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contentwarehouseProjectsLocationsDocumentsDocumentLinksCreateParams,
    query: V1Model.contentwarehouseProjectsLocationsDocumentsDocumentLinksCreateQuery,
    body: 'GoogleCloudContentwarehouseV1CreateDocumentLinkRequest',
    response: { 200: 'GoogleCloudContentwarehouseV1DocumentLink' },
    detail: {
      tags: ['projects'],
      description: 'Create a link between a source document and a target document.',
      operationId: 'contentwarehouse.projects.locations.documents.documentLinks.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/documentSchemas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contentwarehouseProjectsLocationsDocumentSchemasListParams,
    query: V1Model.contentwarehouseProjectsLocationsDocumentSchemasListQuery,
    response: { 200: 'GoogleCloudContentwarehouseV1ListDocumentSchemasResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists document schemas.',
      operationId: 'contentwarehouse.projects.locations.documentSchemas.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/documentSchemas', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contentwarehouseProjectsLocationsDocumentSchemasCreateParams,
    query: V1Model.contentwarehouseProjectsLocationsDocumentSchemasCreateQuery,
    body: 'GoogleCloudContentwarehouseV1DocumentSchema',
    response: { 200: 'GoogleCloudContentwarehouseV1DocumentSchema' },
    detail: {
      tags: ['projects'],
      description: 'Creates a document schema.',
      operationId: 'contentwarehouse.projects.locations.documentSchemas.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/documents', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contentwarehouseProjectsLocationsDocumentsCreateParams,
    query: V1Model.contentwarehouseProjectsLocationsDocumentsCreateQuery,
    body: 'GoogleCloudContentwarehouseV1CreateDocumentRequest',
    response: { 200: 'GoogleCloudContentwarehouseV1CreateDocumentResponse' },
    detail: {
      tags: ['projects'],
      description: 'Creates a document.',
      operationId: 'contentwarehouse.projects.locations.documents.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/documents:search', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contentwarehouseProjectsLocationsDocumentsSearchParams,
    query: V1Model.contentwarehouseProjectsLocationsDocumentsSearchQuery,
    body: 'GoogleCloudContentwarehouseV1SearchDocumentsRequest',
    response: { 200: 'GoogleCloudContentwarehouseV1SearchDocumentsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Searches for documents using provided SearchDocumentsRequest. This call only returns documents that the caller has permission to search against.',
      operationId: 'contentwarehouse.projects.locations.documents.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/linkedSources', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contentwarehouseProjectsLocationsDocumentsLinkedSourcesParams,
    query: V1Model.contentwarehouseProjectsLocationsDocumentsLinkedSourcesQuery,
    body: 'GoogleCloudContentwarehouseV1ListLinkedSourcesRequest',
    response: { 200: 'GoogleCloudContentwarehouseV1ListLinkedSourcesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Return all source document-links from the document.',
      operationId: 'contentwarehouse.projects.locations.documents.linkedSources',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/linkedTargets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contentwarehouseProjectsLocationsDocumentsLinkedTargetsParams,
    query: V1Model.contentwarehouseProjectsLocationsDocumentsLinkedTargetsQuery,
    body: 'GoogleCloudContentwarehouseV1ListLinkedTargetsRequest',
    response: { 200: 'GoogleCloudContentwarehouseV1ListLinkedTargetsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Return all target document-links from the document.',
      operationId: 'contentwarehouse.projects.locations.documents.linkedTargets',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/ruleSets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contentwarehouseProjectsLocationsRuleSetsListParams,
    query: V1Model.contentwarehouseProjectsLocationsRuleSetsListQuery,
    response: { 200: 'GoogleCloudContentwarehouseV1ListRuleSetsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists rulesets.',
      operationId: 'contentwarehouse.projects.locations.ruleSets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/ruleSets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contentwarehouseProjectsLocationsRuleSetsCreateParams,
    query: V1Model.contentwarehouseProjectsLocationsRuleSetsCreateQuery,
    body: 'GoogleCloudContentwarehouseV1RuleSet',
    response: { 200: 'GoogleCloudContentwarehouseV1RuleSet' },
    detail: {
      tags: ['projects'],
      description: 'Creates a ruleset.',
      operationId: 'contentwarehouse.projects.locations.ruleSets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/synonymSets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contentwarehouseProjectsLocationsSynonymSetsListParams,
    query: V1Model.contentwarehouseProjectsLocationsSynonymSetsListQuery,
    response: { 200: 'GoogleCloudContentwarehouseV1ListSynonymSetsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns all SynonymSets (for all contexts) for the specified location.',
      operationId: 'contentwarehouse.projects.locations.synonymSets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/synonymSets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contentwarehouseProjectsLocationsSynonymSetsCreateParams,
    query: V1Model.contentwarehouseProjectsLocationsSynonymSetsCreateQuery,
    body: 'GoogleCloudContentwarehouseV1SynonymSet',
    response: { 200: 'GoogleCloudContentwarehouseV1SynonymSet' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a SynonymSet for a single context. Throws an ALREADY_EXISTS exception if a synonymset already exists for the context.',
      operationId: 'contentwarehouse.projects.locations.synonymSets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
