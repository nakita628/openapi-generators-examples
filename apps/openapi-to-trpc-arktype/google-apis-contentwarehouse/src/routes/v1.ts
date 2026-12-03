import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleCloudContentwarehouseV1CloudAIDocumentOptionSchema,
  GoogleCloudContentwarehouseV1CreateDocumentResponseSchema,
  GoogleCloudContentwarehouseV1DocumentLinkSchema,
  GoogleCloudContentwarehouseV1DocumentQuerySchema,
  GoogleCloudContentwarehouseV1DocumentSchema,
  GoogleCloudContentwarehouseV1DocumentSchemaSchema,
  GoogleCloudContentwarehouseV1FetchAclResponseSchema,
  GoogleCloudContentwarehouseV1HistogramQuerySchema,
  GoogleCloudContentwarehouseV1ListDocumentSchemasResponseSchema,
  GoogleCloudContentwarehouseV1ListLinkedSourcesResponseSchema,
  GoogleCloudContentwarehouseV1ListLinkedTargetsResponseSchema,
  GoogleCloudContentwarehouseV1ListRuleSetsResponseSchema,
  GoogleCloudContentwarehouseV1ListSynonymSetsResponseSchema,
  GoogleCloudContentwarehouseV1PropertyDefinitionSchema,
  GoogleCloudContentwarehouseV1RequestMetadataSchema,
  GoogleCloudContentwarehouseV1RuleSchema,
  GoogleCloudContentwarehouseV1RuleSetSchema,
  GoogleCloudContentwarehouseV1SearchDocumentsResponseSchema,
  GoogleCloudContentwarehouseV1SetAclResponseSchema,
  GoogleCloudContentwarehouseV1SynonymSetSchema,
  GoogleCloudContentwarehouseV1SynonymSetSynonymSchema,
  GoogleCloudContentwarehouseV1UserInfoSchema,
  GoogleIamV1PolicySchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1LocationInitialize: t.procedure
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
        location: 'string',
        'accessControlMode?': type(
          "'ACL_MODE_UNKNOWN' | 'ACL_MODE_UNIVERSAL_ACCESS' | 'ACL_MODE_DOCUMENT_LEVEL_ACCESS_CONTROL_BYOID' | 'ACL_MODE_DOCUMENT_LEVEL_ACCESS_CONTROL_GCI'",
        ).describe('Required. The access control mode for accessing the customer data'),
        'databaseType?': type(
          "'DB_UNKNOWN' | 'DB_INFRA_SPANNER' | 'DB_CLOUD_SQL_POSTGRES'",
        ).describe('Required. The type of database used to store customer data'),
        'documentCreatorDefaultRole?': type(
          "'DOCUMENT_CREATOR_DEFAULT_ROLE_UNSPECIFIED' | 'DOCUMENT_ADMIN' | 'DOCUMENT_EDITOR' | 'DOCUMENT_VIEWER'",
        ).describe('Optional. The default role for the person who create a document.'),
        'kmsKey?': type('string').describe(
          'Optional. The KMS key used for CMEK encryption. It is required that the kms key is in the same region as the endpoint. The same key will be used for all provisioned resources, if encryption is available. If the kms_key is left empty, no encryption will be enforced.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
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
        name: 'string',
      }),
    )
    .output(GoogleCloudContentwarehouseV1SynonymSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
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
        name: 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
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
        name: 'string',
        'context?': type('string').describe(
          'This is a freeform field. Example contexts can be "sales," "engineering," "real estate," "accounting," etc. The context can be supplied during search requests.',
        ),
        'synonyms?': type(GoogleCloudContentwarehouseV1SynonymSetSynonymSchema)
          .array()
          .describe('List of Synonyms for the context.'),
      }),
    )
    .output(GoogleCloudContentwarehouseV1SynonymSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDelete: t.procedure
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
        name: 'string',
        'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema.describe(
          'The meta information collected about the end user, used to enforce access control for the service.',
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameGet: t.procedure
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
        name: 'string',
        'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema.describe(
          'The meta information collected about the end user, used to enforce access control for the service.',
        ),
      }),
    )
    .output(GoogleCloudContentwarehouseV1DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLock: t.procedure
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
        name: 'string',
        'collectionId?': type('string').describe('The collection the document connects to.'),
        'lockingUser?': GoogleCloudContentwarehouseV1UserInfoSchema.describe(
          'The user information who locks the document.',
        ),
      }),
    )
    .output(GoogleCloudContentwarehouseV1DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDocumentLinks: t.procedure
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
        'documentLink?': GoogleCloudContentwarehouseV1DocumentLinkSchema.describe(
          'Required. Document links associated with the source documents (source_document_id).',
        ),
        'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema.describe(
          'The meta information collected about the document creator, used to enforce access control for the service.',
        ),
      }),
    )
    .output(GoogleCloudContentwarehouseV1DocumentLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDocumentSchemas: t.procedure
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
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudContentwarehouseV1ListDocumentSchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDocumentSchemas: t.procedure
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
        'createTime?': type('string').describe(
          'Output only. The time when the document schema is created.',
        ),
        'description?': type('string').describe('Schema description.'),
        'displayName?': type('string').describe(
          'Required. Name of the schema given by the user. Must be unique per project.',
        ),
        'documentIsFolder?': type('boolean').describe(
          'Document Type, true refers the document is a folder, otherwise it is a typical document.',
        ),
        'name?': type('string').describe(
          'The resource name of the document schema. Format: projects/{project_number}/locations/{location}/documentSchemas/{document_schema_id}. The name is ignored when creating a document schema.',
        ),
        'propertyDefinitions?': type(GoogleCloudContentwarehouseV1PropertyDefinitionSchema)
          .array()
          .describe('Document details.'),
        'updateTime?': type('string').describe(
          'Output only. The time when the document schema is last updated.',
        ),
      }),
    )
    .output(GoogleCloudContentwarehouseV1DocumentSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDocuments: t.procedure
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
        'cloudAiDocumentOption?': GoogleCloudContentwarehouseV1CloudAIDocumentOptionSchema.describe(
          'Request Option for processing Cloud AI Document in Document Warehouse. This field offers limited support for mapping entities from Cloud AI Document to Warehouse Document. Please consult with product team before using this field and other available options.',
        ),
        'createMask?': type('string').describe(
          'Field mask for creating Document fields. If mask path is empty, it means all fields are masked. For the `FieldMask` definition, see https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#fieldmask.',
        ),
        'document?': GoogleCloudContentwarehouseV1DocumentSchema.describe(
          'Required. The document to create.',
        ),
        'policy?': GoogleIamV1PolicySchema.describe(
          'Default document policy during creation. This refers to an Identity and Access (IAM) policy, which specifies access controls for the Document. Conditions defined in the policy will be ignored.',
        ),
        'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema.describe(
          'The meta information collected about the end user, used to enforce access control for the service.',
        ),
      }),
    )
    .output(GoogleCloudContentwarehouseV1CreateDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDocumentsSearch: t.procedure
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
        'documentQuery?': GoogleCloudContentwarehouseV1DocumentQuerySchema.describe(
          'Query used to search against documents (keyword, filters, etc.).',
        ),
        'histogramQueries?': type(GoogleCloudContentwarehouseV1HistogramQuerySchema)
          .array()
          .describe(
            "An expression specifying a histogram request against matching documents. Expression syntax is an aggregation function call with histogram facets and other options. The following aggregation functions are supported: * `count(string_histogram_facet)`: Count the number of matching entities for each distinct attribute value. Data types: * Histogram facet (aka filterable properties): Facet names with format <schema id>.<facet>. Facets will have the format of: `a-zA-Z`. If the facet is a child facet, then the parent hierarchy needs to be specified separated by dots in the prefix after the schema id. Thus, the format for a multi- level facet is: <schema id>.<parent facet name>. <child facet name>. Example: schema123.root_parent_facet.middle_facet.child_facet * DocumentSchemaId: (with no schema id prefix) to get histograms for each document type (returns the schema id path, e.g. projects/12345/locations/us-west/documentSchemas/abc123). Example expression: * Document type counts: count('DocumentSchemaId') * For schema id, abc123, get the counts for MORTGAGE_TYPE: count('abc123.MORTGAGE_TYPE')",
          ),
        'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'An integer that specifies the current offset (that is, starting result location, amongst the documents deemed by the API as relevant) in search results. This field is only considered if page_token is unset. The maximum allowed value is 5000. Otherwise an error is thrown. For example, 0 means to return results starting from the first matching document, and 10 means to return from the 11th document. This can be used for pagination, (for example, pageSize = 10 and offset = 10 means to return from the second page).',
        ),
        'orderBy?': type('string').describe(
          'The criteria determining how search results are sorted. For non-empty query, default is `"relevance desc"`. For empty query, default is `"upload_date desc"`. Supported options are: * `"relevance desc"`: By relevance descending, as determined by the API algorithms. * `"upload_date desc"`: By upload date descending. * `"upload_date"`: By upload date ascending. * `"update_date desc"`: By last updated date descending. * `"update_date"`: By last updated date ascending. * `"retrieval_importance desc"`: By retrieval importance of properties descending. This feature is still under development, please do not use unless otherwise instructed to do so.',
        ),
        'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'A limit on the number of documents returned in the search results. Increasing this value above the default value of 10 can increase search response time. The value can be between 1 and 100.',
        ),
        'pageToken?': type('string').describe(
          'The token specifying the current offset within search results. See SearchDocumentsResponse.next_page_token for an explanation of how to obtain the next set of query results.',
        ),
        'qaSizeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Experimental, do not use. The limit on the number of documents returned for the question-answering feature. To enable the question-answering feature, set [DocumentQuery].is_nl_query to true.',
        ),
        'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema.describe(
          'The meta information collected about the end user, used to enforce access control and improve the search quality of the service.',
        ),
        'requireTotalSize?': type('boolean').describe(
          'Controls if the search document request requires the return of a total size of matched documents. See SearchDocumentsResponse.total_size. Enabling this flag may adversely impact performance. Hint: If this is used with pagination, set this flag on the initial query but set this to false on subsequent page calls (keep the total count locally). Defaults to false.',
        ),
        'totalResultSize?': type(
          "'TOTAL_RESULT_SIZE_UNSPECIFIED' | 'ESTIMATED_SIZE' | 'ACTUAL_SIZE'",
        ).describe(
          'Controls if the search document request requires the return of a total size of matched documents. See SearchDocumentsResponse.total_size.',
        ),
      }),
    )
    .output(GoogleCloudContentwarehouseV1SearchDocumentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentLinkedSources: t.procedure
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
        'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The maximum number of document-links to return. The service may return fewer than this value. If unspecified, at most 50 document-links will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.',
        ),
        'pageToken?': type('string').describe(
          'A page token, received from a previous `ListLinkedSources` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListLinkedSources` must match the call that provided the page token.',
        ),
        'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema.describe(
          'The meta information collected about the document creator, used to enforce access control for the service.',
        ),
      }),
    )
    .output(GoogleCloudContentwarehouseV1ListLinkedSourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentLinkedTargets: t.procedure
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
        'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema.describe(
          'The meta information collected about the document creator, used to enforce access control for the service.',
        ),
      }),
    )
    .output(GoogleCloudContentwarehouseV1ListLinkedTargetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRuleSets: t.procedure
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
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudContentwarehouseV1ListRuleSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentRuleSets: t.procedure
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
        'description?': type('string').describe('Short description of the rule-set.'),
        'name?': type('string').describe(
          'The resource name of the rule set. Managed internally. Format: projects/{project_number}/locations/{location}/ruleSet/{rule_set_id}. The name is ignored when creating a rule set.',
        ),
        'rules?': type(GoogleCloudContentwarehouseV1RuleSchema)
          .array()
          .describe('List of rules given by the customer.'),
        'source?': type('string').describe('Source of the rules i.e., customer name.'),
      }),
    )
    .output(GoogleCloudContentwarehouseV1RuleSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSynonymSets: t.procedure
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
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudContentwarehouseV1ListSynonymSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSynonymSets: t.procedure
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
        'context?': type('string').describe(
          'This is a freeform field. Example contexts can be "sales," "engineering," "real estate," "accounting," etc. The context can be supplied during search requests.',
        ),
        'name?': type('string').describe(
          'The resource name of the SynonymSet This is mandatory for google.api.resource. Format: projects/{project_number}/locations/{location}/synonymSets/{context}.',
        ),
        'synonyms?': type(GoogleCloudContentwarehouseV1SynonymSetSynonymSchema)
          .array()
          .describe('List of Synonyms for the context.'),
      }),
    )
    .output(GoogleCloudContentwarehouseV1SynonymSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceFetchAcl: t.procedure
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
        resource: 'string',
        'projectOwner?': type('boolean').describe(
          'For Get Project ACL only. Authorization check for end user will be ignored when project_owner=true.',
        ),
        'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema.describe(
          'The meta information collected about the end user, used to enforce access control for the service.',
        ),
      }),
    )
    .output(GoogleCloudContentwarehouseV1FetchAclResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetAcl: t.procedure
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
        resource: 'string',
        'policy?': GoogleIamV1PolicySchema.describe(
          'Required. REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. This refers to an Identity and Access (IAM) policy, which specifies access controls for the Document. You can set ACL with condition for projects only. Supported operators are: `=`, `!=`, `<`, `<=`, `>`, and `>=` where the left of the operator is `DocumentSchemaId` or property name and the right of the operator is a number or a quoted string. You must escape backslash (\\\\) and quote (\\") characters. Boolean expressions (AND/OR) are supported up to 3 levels of nesting (for example, "((A AND B AND C) OR D) AND E"), a maximum of 10 comparisons are allowed in the expression. The expression must be < 6000 bytes in length. Sample condition: `"DocumentSchemaId = \\"some schema id\\" OR SchemaId.floatPropertyName >= 10"`',
        ),
        'projectOwner?': type('boolean').describe(
          'For Set Project ACL only. Authorization check for end user will be ignored when project_owner=true.',
        ),
        'requestMetadata?': GoogleCloudContentwarehouseV1RequestMetadataSchema.describe(
          'The meta information collected about the end user, used to enforce access control for the service.',
        ),
      }),
    )
    .output(GoogleCloudContentwarehouseV1SetAclResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
