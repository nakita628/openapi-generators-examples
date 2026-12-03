import { Elysia } from 'elysia'
import {
  ActionSchema,
  AnnotationSchema,
  AnnotationConfigSchema,
  AnnotationSourceSchema,
  AnnotationStoreSchema,
  AttributeSchema,
  AttributeDefinitionSchema,
  BatchGetMessagesResponseSchema,
  BoundingPolySchema,
  CharacterMaskConfigSchema,
  CharacterMaskFieldSchema,
  CleanDescriptorsOptionSchema,
  CleanTextFieldSchema,
  CleanTextTagSchema,
  CloudHealthcareSourceSchema,
  ConsentSchema,
  ConsentArtifactSchema,
  ConsentStoreSchema,
  ContextualDeidConfigSchema,
  CreateMessageRequestSchema,
  CryptoHashConfigSchema,
  CryptoHashFieldSchema,
  DatasetSchema,
  DateShiftConfigSchema,
  DateShiftFieldSchema,
  DeidentifiedStoreDestinationSchema,
  DeidentifyConfigSchema,
  DeidentifyOperationMetadataSchema,
  DeleteTagSchema,
  DetailSchema,
  DicomConfigSchema,
  DicomStoreSchema,
  DicomTagConfigSchema,
  EmptySchema,
  ExprSchema,
  FhirConfigSchema,
  FhirFieldConfigSchema,
  FhirNotificationConfigSchema,
  FhirOutputSchema,
  FhirStoreSchema,
  FieldSchema,
  FieldMetadataSchema,
  FindingSchema,
  GoogleCloudHealthcareV1beta1ConsentPolicySchema,
  GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema,
  GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema,
  GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema,
  GoogleCloudHealthcareV1beta1DicomStreamConfigSchema,
  GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema,
  GroupOrSegmentSchema,
  Hl7SchemaConfigSchema,
  Hl7TypesConfigSchema,
  Hl7V2NotificationConfigSchema,
  Hl7V2StoreSchema,
  HttpBodySchema,
  ImageSchema,
  ImageAnnotationSchema,
  ImageConfigSchema,
  InfoTypeTransformationSchema,
  IngestMessageRequestSchema,
  IngestMessageResponseSchema,
  KeepExtensionsConfigSchema,
  KeepFieldSchema,
  KeepTagSchema,
  KmsWrappedCryptoKeySchema,
  ListAnnotationStoresResponseSchema,
  ListAnnotationsResponseSchema,
  ListAttributeDefinitionsResponseSchema,
  ListConsentArtifactsResponseSchema,
  ListConsentStoresResponseSchema,
  ListConsentsResponseSchema,
  ListDatasetsResponseSchema,
  ListDicomStoresResponseSchema,
  ListFhirStoresResponseSchema,
  ListHl7V2StoresResponseSchema,
  ListLocationsResponseSchema,
  ListMessagesResponseSchema,
  ListOperationsResponseSchema,
  ListUserDataMappingsResponseSchema,
  LocationSchema,
  MessageSchema,
  NotificationConfigSchema,
  OperationSchema,
  OptionsSchema,
  ParsedDataSchema,
  ParserConfigSchema,
  PatientIdSchema,
  RecurseTagSchema,
  RedactConfigSchema,
  RegenUidTagSchema,
  RemoveFieldSchema,
  RemoveTagSchema,
  ReplaceWithInfoTypeConfigSchema,
  ResetTagSchema,
  ResourceAnnotationSchema,
  SchemaConfigSchema,
  SchemaGroupSchema,
  SchemaPackageSchema,
  SchemaSegmentSchema,
  SchematizedDataSchema,
  SearchConfigSchema,
  SearchParameterSchema,
  SearchResourcesRequestSchema,
  SegmentSchema,
  SensitiveTextAnnotationSchema,
  SignatureSchema,
  StatusSchema,
  StreamConfigSchema,
  TagFilterListSchema,
  TextConfigSchema,
  TimePartitioningSchema,
  TypeSchema,
  UserDataMappingSchema,
  ValidationConfigSchema,
  VersionSourceSchema,
  VertexSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    Action: ActionSchema,
    Annotation: AnnotationSchema,
    AnnotationConfig: AnnotationConfigSchema,
    AnnotationSource: AnnotationSourceSchema,
    AnnotationStore: AnnotationStoreSchema,
    Attribute: AttributeSchema,
    AttributeDefinition: AttributeDefinitionSchema,
    BatchGetMessagesResponse: BatchGetMessagesResponseSchema,
    BoundingPoly: BoundingPolySchema,
    CharacterMaskConfig: CharacterMaskConfigSchema,
    CharacterMaskField: CharacterMaskFieldSchema,
    CleanDescriptorsOption: CleanDescriptorsOptionSchema,
    CleanTextField: CleanTextFieldSchema,
    CleanTextTag: CleanTextTagSchema,
    CloudHealthcareSource: CloudHealthcareSourceSchema,
    Consent: ConsentSchema,
    ConsentArtifact: ConsentArtifactSchema,
    ConsentStore: ConsentStoreSchema,
    ContextualDeidConfig: ContextualDeidConfigSchema,
    CreateMessageRequest: CreateMessageRequestSchema,
    CryptoHashConfig: CryptoHashConfigSchema,
    CryptoHashField: CryptoHashFieldSchema,
    Dataset: DatasetSchema,
    DateShiftConfig: DateShiftConfigSchema,
    DateShiftField: DateShiftFieldSchema,
    DeidentifiedStoreDestination: DeidentifiedStoreDestinationSchema,
    DeidentifyConfig: DeidentifyConfigSchema,
    DeidentifyOperationMetadata: DeidentifyOperationMetadataSchema,
    DeleteTag: DeleteTagSchema,
    Detail: DetailSchema,
    DicomConfig: DicomConfigSchema,
    DicomStore: DicomStoreSchema,
    DicomTagConfig: DicomTagConfigSchema,
    Empty: EmptySchema,
    Expr: ExprSchema,
    FhirConfig: FhirConfigSchema,
    FhirFieldConfig: FhirFieldConfigSchema,
    FhirNotificationConfig: FhirNotificationConfigSchema,
    FhirOutput: FhirOutputSchema,
    FhirStore: FhirStoreSchema,
    Field: FieldSchema,
    FieldMetadata: FieldMetadataSchema,
    Finding: FindingSchema,
    GoogleCloudHealthcareV1beta1ConsentPolicy: GoogleCloudHealthcareV1beta1ConsentPolicySchema,
    GoogleCloudHealthcareV1beta1DeidentifyFieldMetadata:
      GoogleCloudHealthcareV1beta1DeidentifyFieldMetadataSchema,
    GoogleCloudHealthcareV1beta1DeidentifyOptions:
      GoogleCloudHealthcareV1beta1DeidentifyOptionsSchema,
    GoogleCloudHealthcareV1beta1DicomBigQueryDestination:
      GoogleCloudHealthcareV1beta1DicomBigQueryDestinationSchema,
    GoogleCloudHealthcareV1beta1DicomStreamConfig:
      GoogleCloudHealthcareV1beta1DicomStreamConfigSchema,
    GoogleCloudHealthcareV1beta1FhirBigQueryDestination:
      GoogleCloudHealthcareV1beta1FhirBigQueryDestinationSchema,
    GroupOrSegment: GroupOrSegmentSchema,
    Hl7SchemaConfig: Hl7SchemaConfigSchema,
    Hl7TypesConfig: Hl7TypesConfigSchema,
    Hl7V2NotificationConfig: Hl7V2NotificationConfigSchema,
    Hl7V2Store: Hl7V2StoreSchema,
    HttpBody: HttpBodySchema,
    Image: ImageSchema,
    ImageAnnotation: ImageAnnotationSchema,
    ImageConfig: ImageConfigSchema,
    InfoTypeTransformation: InfoTypeTransformationSchema,
    IngestMessageRequest: IngestMessageRequestSchema,
    IngestMessageResponse: IngestMessageResponseSchema,
    KeepExtensionsConfig: KeepExtensionsConfigSchema,
    KeepField: KeepFieldSchema,
    KeepTag: KeepTagSchema,
    KmsWrappedCryptoKey: KmsWrappedCryptoKeySchema,
    ListAnnotationStoresResponse: ListAnnotationStoresResponseSchema,
    ListAnnotationsResponse: ListAnnotationsResponseSchema,
    ListAttributeDefinitionsResponse: ListAttributeDefinitionsResponseSchema,
    ListConsentArtifactsResponse: ListConsentArtifactsResponseSchema,
    ListConsentStoresResponse: ListConsentStoresResponseSchema,
    ListConsentsResponse: ListConsentsResponseSchema,
    ListDatasetsResponse: ListDatasetsResponseSchema,
    ListDicomStoresResponse: ListDicomStoresResponseSchema,
    ListFhirStoresResponse: ListFhirStoresResponseSchema,
    ListHl7V2StoresResponse: ListHl7V2StoresResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListMessagesResponse: ListMessagesResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListUserDataMappingsResponse: ListUserDataMappingsResponseSchema,
    Location: LocationSchema,
    Message: MessageSchema,
    NotificationConfig: NotificationConfigSchema,
    Operation: OperationSchema,
    Options: OptionsSchema,
    ParsedData: ParsedDataSchema,
    ParserConfig: ParserConfigSchema,
    PatientId: PatientIdSchema,
    RecurseTag: RecurseTagSchema,
    RedactConfig: RedactConfigSchema,
    RegenUidTag: RegenUidTagSchema,
    RemoveField: RemoveFieldSchema,
    RemoveTag: RemoveTagSchema,
    ReplaceWithInfoTypeConfig: ReplaceWithInfoTypeConfigSchema,
    ResetTag: ResetTagSchema,
    ResourceAnnotation: ResourceAnnotationSchema,
    SchemaConfig: SchemaConfigSchema,
    SchemaGroup: SchemaGroupSchema,
    SchemaPackage: SchemaPackageSchema,
    SchemaSegment: SchemaSegmentSchema,
    SchematizedData: SchematizedDataSchema,
    SearchConfig: SearchConfigSchema,
    SearchParameter: SearchParameterSchema,
    SearchResourcesRequest: SearchResourcesRequestSchema,
    Segment: SegmentSchema,
    SensitiveTextAnnotation: SensitiveTextAnnotationSchema,
    Signature: SignatureSchema,
    Status: StatusSchema,
    StreamConfig: StreamConfigSchema,
    TagFilterList: TagFilterListSchema,
    TextConfig: TextConfigSchema,
    TimePartitioning: TimePartitioningSchema,
    Type: TypeSchema,
    UserDataMapping: UserDataMappingSchema,
    ValidationConfig: ValidationConfigSchema,
    VersionSource: VersionSourceSchema,
    Vertex: VertexSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsOperationsGetParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'healthcare.projects.locations.datasets.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .put('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirUpdateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirUpdateQuery,
    body: 'HttpBody',
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'Updates the entire contents of a resource. Implements the FHIR standard update interaction ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/http.html#update), [STU3](https://hl7.org/implement/standards/fhir/STU3/http.html#update), [R4](https://hl7.org/implement/standards/fhir/R4/http.html#update)). If the specified resource does not exist and the FHIR store has enable_update_create set, creates the resource with the client-specified ID. It is strongly advised not to include or encode any sensitive data such as patient identifiers in client-specified resource IDs. Those IDs are part of the FHIR resource path recorded in Cloud Audit Logs and Pub/Sub notifications. Those IDs can also be contained in reference fields within other resources. The request body must contain a JSON-encoded FHIR resource, and the request headers must contain `Content-Type: application/fhir+json`. The resource must contain an `id` element having an identical value to the ID in the REST path of the request. On success, the response body contains a JSON-encoded representation of the updated resource, including the server-assigned version ID. Errors generated by the FHIR store contain a JSON-encoded `OperationOutcome` resource describing the reason for the error. If the request cannot be mapped to a valid API method on a FHIR store, a generic GCP error might be returned instead. For samples that show how to call `update`, see [Updating a FHIR resource](https://cloud.google.com/healthcare/docs/how-tos/fhir-resources#updating_a_fhir_resource).',
      operationId: 'healthcare.projects.locations.datasets.fhirStores.fhir.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresMessagesDeleteParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresMessagesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes an HL7v2 message.',
      operationId: 'healthcare.projects.locations.datasets.hl7V2Stores.messages.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresMessagesPatchParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresMessagesPatchQuery,
    body: 'Message',
    response: { 200: 'Message' },
    detail: {
      tags: ['projects'],
      description:
        "Update the message. The contents of the message in Message.data and data extracted from the contents such as Message.create_time can't be altered. Only the Message.labels field is allowed to be updated. The labels in the request are merged with the existing set of labels. Existing labels with the same keys are updated.",
      operationId: 'healthcare.projects.locations.datasets.hl7V2Stores.messages.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/$everything', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirPatientEverythingParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirPatientEverythingQuery,
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'Retrieves a Patient resource and resources related to that patient. Implements the FHIR extended operation Patient-everything ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/patient-operations.html#everything), [STU3](https://hl7.org/implement/standards/fhir/STU3/patient-operations.html#everything), [R4](https://hl7.org/implement/standards/fhir/R4/patient-operations.html#everything)). On success, the response body contains a JSON-encoded representation of a `Bundle` resource of type `searchset`, containing the results of the operation. Errors generated by the FHIR store contain a JSON-encoded `OperationOutcome` resource describing the reason for the error. If the request cannot be mapped to a valid API method on a FHIR store, a generic GCP error might be returned instead. The resources in scope for the response are: * The patient resource itself. * All the resources directly referenced by the patient resource. * Resources directly referencing the patient resource that meet the inclusion criteria. The inclusion criteria are based on the membership rules in the patient compartment definition ([DSTU2](https://hl7.org/fhir/DSTU2/compartment-patient.html), [STU3](http://www.hl7.org/fhir/stu3/compartmentdefinition-patient.html), [R4](https://hl7.org/fhir/R4/compartmentdefinition-patient.html)), which details the eligible resource types and referencing search parameters. For samples that show how to call `Patient-everything`, see [Getting all patient compartment resources](https://cloud.google.com/healthcare/docs/how-tos/fhir-resources#getting_all_patient_compartment_resources).',
      operationId: 'healthcare.projects.locations.datasets.fhirStores.fhir.Patient-everything',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent/$purge', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirResourcePurgeParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirResourcePurgeQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes all the historical versions of a resource (excluding the current version) from the FHIR store. To remove all versions of a resource, first delete the current version and then call this method. This is not a FHIR standard operation. For samples that show how to call `Resource-purge`, see [Deleting historical versions of a FHIR resource](https://cloud.google.com/healthcare/docs/how-tos/fhir-resources#deleting_historical_versions_of_a_fhir_resource).',
      operationId: 'healthcare.projects.locations.datasets.fhirStores.fhir.Resource-purge',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/$translate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirConceptMapTranslateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirConceptMapTranslateQuery,
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'Translates a code from one value set to another using a concept map. You can provide your own concept maps to translate any code system to another code system. Implements the FHIR standard $translate operation ([DSTU2](https://www.hl7.org/fhir/DSTU2/operation-conceptmap-translate.html), [STU3](https://www.hl7.org/fhir/STU3/operation-conceptmap-translate.html), [R4](https://www.hl7.org/fhir/R4/operation-conceptmap-translate.html)). On success, the response body contains a JSON-encoded representation of a FHIR Parameters resource, which includes the translation result. Errors generated by the FHIR store contain a JSON-encoded `OperationOutcome` resource describing the reason for the error. If the request cannot be mapped to a valid API method on a FHIR store, a generic GCP error might be returned instead.',
      operationId: 'healthcare.projects.locations.datasets.fhirStores.fhir.ConceptMap-translate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/_history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirHistoryParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirHistoryQuery,
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all the versions of a resource (including the current version and deleted versions) from the FHIR store. Implements the per-resource form of the FHIR standard history interaction ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/http.html#history), [STU3](https://hl7.org/implement/standards/fhir/STU3/http.html#history), [R4](https://hl7.org/implement/standards/fhir/R4/http.html#history)). On success, the response body contains a JSON-encoded representation of a `Bundle` resource of type `history`, containing the version history sorted from most recent to oldest versions. Errors generated by the FHIR store contain a JSON-encoded `OperationOutcome` resource describing the reason for the error. If the request cannot be mapped to a valid API method on a FHIR store, a generic GCP error might be returned instead. For samples that show how to call `history`, see [Listing FHIR resource versions](https://cloud.google.com/healthcare/docs/how-tos/fhir-resources#listing_fhir_resource_versions).',
      operationId: 'healthcare.projects.locations.datasets.fhirStores.fhir.history',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/fhir/metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirCapabilitiesParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirCapabilitiesQuery,
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the FHIR capability statement ([STU3](https://hl7.org/implement/standards/fhir/STU3/capabilitystatement.html), [R4](https://hl7.org/implement/standards/fhir/R4/capabilitystatement.html)), or the [conformance statement](https://hl7.org/implement/standards/fhir/DSTU2/conformance.html) in the DSTU2 case for the store, which contains a description of functionality supported by the server. Implements the FHIR standard capabilities interaction ([STU3](https://hl7.org/implement/standards/fhir/STU3/http.html#capabilities), [R4](https://hl7.org/implement/standards/fhir/R4/http.html#capabilities)), or the [conformance interaction](https://hl7.org/implement/standards/fhir/DSTU2/http.html#conformance) in the DSTU2 case. On success, the response body contains a JSON-encoded representation of a `CapabilityStatement` resource.',
      operationId: 'healthcare.projects.locations.datasets.fhirStores.fhir.capabilities',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsListParams,
    query: V1beta1Model.healthcareProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'healthcare.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsOperationsListParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'healthcare.projects.locations.datasets.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/annotationStores', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsAnnotationStoresListParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsAnnotationStoresListQuery,
    response: { 200: 'ListAnnotationStoresResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the Annotation stores in the given dataset for a source store.',
      operationId: 'healthcare.projects.locations.datasets.annotationStores.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/annotationStores', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsAnnotationStoresCreateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsAnnotationStoresCreateQuery,
    body: 'AnnotationStore',
    response: { 200: 'AnnotationStore' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Annotation store within the parent dataset.',
      operationId: 'healthcare.projects.locations.datasets.annotationStores.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/annotations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsAnnotationStoresAnnotationsListParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsAnnotationStoresAnnotationsListQuery,
    response: { 200: 'ListAnnotationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the Annotations in the given Annotation store for a source resource.',
      operationId: 'healthcare.projects.locations.datasets.annotationStores.annotations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/annotations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsAnnotationStoresAnnotationsCreateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsAnnotationStoresAnnotationsCreateQuery,
    body: 'Annotation',
    response: { 200: 'Annotation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new Annotation record. It is valid to create Annotation objects for the same source more than once since a unique ID is assigned to each record by this service.',
      operationId: 'healthcare.projects.locations.datasets.annotationStores.annotations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/attributeDefinitions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresAttributeDefinitionsListParams,
    query:
      V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresAttributeDefinitionsListQuery,
    response: { 200: 'ListAttributeDefinitionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the Attribute definitions in the specified consent store.',
      operationId: 'healthcare.projects.locations.datasets.consentStores.attributeDefinitions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/attributeDefinitions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresAttributeDefinitionsCreateParams,
    query:
      V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresAttributeDefinitionsCreateQuery,
    body: 'AttributeDefinition',
    response: { 200: 'AttributeDefinition' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Attribute definition in the parent consent store.',
      operationId:
        'healthcare.projects.locations.datasets.consentStores.attributeDefinitions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/consentArtifacts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresConsentArtifactsListParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresConsentArtifactsListQuery,
    response: { 200: 'ListConsentArtifactsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the Consent artifacts in the specified consent store.',
      operationId: 'healthcare.projects.locations.datasets.consentStores.consentArtifacts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/consentArtifacts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresConsentArtifactsCreateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresConsentArtifactsCreateQuery,
    body: 'ConsentArtifact',
    response: { 200: 'ConsentArtifact' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Consent artifact in the parent consent store.',
      operationId: 'healthcare.projects.locations.datasets.consentStores.consentArtifacts.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/consentStores', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresListParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresListQuery,
    response: { 200: 'ListConsentStoresResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the consent stores in the specified dataset.',
      operationId: 'healthcare.projects.locations.datasets.consentStores.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/consentStores', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresCreateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresCreateQuery,
    body: 'ConsentStore',
    response: { 200: 'ConsentStore' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new consent store in the parent dataset. Attempting to create a consent store with the same ID as an existing store fails with an ALREADY_EXISTS error.',
      operationId: 'healthcare.projects.locations.datasets.consentStores.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/consents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresConsentsListParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresConsentsListQuery,
    response: { 200: 'ListConsentsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists the Consent in the given consent store, returning each Consent's latest revision.",
      operationId: 'healthcare.projects.locations.datasets.consentStores.consents.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/consents', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresConsentsCreateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresConsentsCreateQuery,
    body: 'Consent',
    response: { 200: 'Consent' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Consent in the parent consent store.',
      operationId: 'healthcare.projects.locations.datasets.consentStores.consents.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/datasets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsListParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsListQuery,
    response: { 200: 'ListDatasetsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the health datasets in the current project.',
      operationId: 'healthcare.projects.locations.datasets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/datasets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsCreateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsCreateQuery,
    body: 'Dataset',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new health dataset. Results are returned through the Operation interface which returns either an `Operation.response` which contains a Dataset or `Operation.error`. The metadata field type is OperationMetadata.',
      operationId: 'healthcare.projects.locations.datasets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/dicomStores', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsDicomStoresListParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsDicomStoresListQuery,
    response: { 200: 'ListDicomStoresResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the DICOM stores in the given dataset.',
      operationId: 'healthcare.projects.locations.datasets.dicomStores.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/dicomStores', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsDicomStoresCreateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsDicomStoresCreateQuery,
    body: 'DicomStore',
    response: { 200: 'DicomStore' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new DICOM store within the parent dataset.',
      operationId: 'healthcare.projects.locations.datasets.dicomStores.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/dicomWeb/:dicomWebPath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.healthcareProjectsLocationsDatasetsDicomStoresStudiesSeriesInstancesFramesRetrieveRenderedParams,
    query:
      V1beta1Model.healthcareProjectsLocationsDatasetsDicomStoresStudiesSeriesInstancesFramesRetrieveRenderedQuery,
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'RetrieveRenderedFrames returns instances associated with the given study, series, SOP Instance UID and frame numbers in an acceptable Rendered Media Type. See [RetrieveTransaction](http://dicom.nema.org/medical/dicom/current/output/html/part18.html#sect_10.4). For details on the implementation of RetrieveRenderedFrames, see [Rendered resources](https://cloud.google.com/healthcare/docs/dicom#rendered_resources) in the Cloud Healthcare API conformance statement. For samples that show how to call RetrieveRenderedFrames, see [Retrieving consumer image formats](https://cloud.google.com/healthcare/docs/how-tos/dicomweb#retrieving_consumer_image_formats).',
      operationId:
        'healthcare.projects.locations.datasets.dicomStores.studies.series.instances.frames.retrieveRendered',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/dicomWeb/:dicomWebPath', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsDicomStoresStudiesStoreInstancesParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsDicomStoresStudiesStoreInstancesQuery,
    body: 'HttpBody',
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'StoreInstances stores DICOM instances associated with study instance unique identifiers (SUID). See [Store Transaction](http://dicom.nema.org/medical/dicom/current/output/html/part18.html#sect_10.5). For details on the implementation of StoreInstances, see [Store transaction](https://cloud.google.com/healthcare/docs/dicom#store_transaction) in the Cloud Healthcare API conformance statement. For samples that show how to call StoreInstances, see [Storing DICOM data](https://cloud.google.com/healthcare/docs/how-tos/dicomweb#storing_dicom_data).',
      operationId: 'healthcare.projects.locations.datasets.dicomStores.studies.storeInstances',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent/dicomWeb/:dicomWebPath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.healthcareProjectsLocationsDatasetsDicomStoresStudiesSeriesInstancesDeleteParams,
    query:
      V1beta1Model.healthcareProjectsLocationsDatasetsDicomStoresStudiesSeriesInstancesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'DeleteInstance deletes an instance associated with the given study, series, and SOP Instance UID. Delete requests are equivalent to the GET requests specified in the Retrieve transaction. Study and series search results can take a few seconds to be updated after an instance is deleted using DeleteInstance. For samples that show how to call DeleteInstance, see [Deleting a study, series, or instance](https://cloud.google.com/healthcare/docs/how-tos/dicomweb#deleting_a_study_series_or_instance).',
      operationId:
        'healthcare.projects.locations.datasets.dicomStores.studies.series.instances.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/fhir', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirExecuteBundleParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirExecuteBundleQuery,
    body: 'HttpBody',
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'Executes all the requests in the given Bundle. Implements the FHIR standard batch/transaction interaction ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/http.html#transaction), [STU3](https://hl7.org/implement/standards/fhir/STU3/http.html#transaction), [R4](https://hl7.org/implement/standards/fhir/R4/http.html#transaction)). Supports all interactions within a bundle, except search. This method accepts Bundles of type `batch` and `transaction`, processing them according to the batch processing rules ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/http.html#2.1.0.16.1), [STU3](https://hl7.org/implement/standards/fhir/STU3/http.html#2.21.0.17.1), [R4](https://hl7.org/implement/standards/fhir/R4/http.html#brules)) and transaction processing rules ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/http.html#2.1.0.16.2), [STU3](https://hl7.org/implement/standards/fhir/STU3/http.html#2.21.0.17.2), [R4](https://hl7.org/implement/standards/fhir/R4/http.html#trules)). The request body must contain a JSON-encoded FHIR `Bundle` resource, and the request headers must contain `Content-Type: application/fhir+json`. For a batch bundle or a successful transaction, the response body contains a JSON-encoded representation of a `Bundle` resource of type `batch-response` or `transaction-response` containing one entry for each entry in the request, with the outcome of processing the entry. In the case of an error for a transaction bundle, the response body contains a JSON-encoded `OperationOutcome` resource describing the reason for the error. If the request cannot be mapped to a valid API method on a FHIR store, a generic GCP error might be returned instead. This method checks permissions for each request in the bundle. The `executeBundle` permission is required to call this method, but you must also grant sufficient permissions to execute the individual requests in the bundle. For example, if the bundle contains a request to create a FHIR resource, the caller must also have been granted the `healthcare.fhirResources.create` permission. You can use audit logs to view the permissions for `executeBundle` and each request in the bundle. For more information, see [Viewing Cloud Audit logs](https://cloud.google.com/healthcare-api/docs/how-tos/audit-logging). For samples that show how to call `executeBundle`, see [Managing FHIR resources using FHIR bundles](https://cloud.google.com/healthcare/docs/how-tos/fhir-bundles).',
      operationId: 'healthcare.projects.locations.datasets.fhirStores.fhir.executeBundle',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/fhir/$references', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirResourceIncomingReferencesParams,
    query:
      V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirResourceIncomingReferencesQuery,
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'Gets all incoming references to a given target FHIR resource. Can also get all incoming references when the target resource does not exist, for example, if the target has been deleted. On success, the response body contains a Bundle with type `searchset`, where each entry in the Bundle contains the full content of the resource. If the operation fails, an `OperationOutcome` is returned describing the failure. If the request cannot be mapped to a valid API method on a FHIR store, a generic Google Cloud error might be returned instead.',
      operationId:
        'healthcare.projects.locations.datasets.fhirStores.fhir.Resource-incoming-references',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/fhir/ConceptMap/$translate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirConceptMapSearchTranslateParams,
    query:
      V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirConceptMapSearchTranslateQuery,
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'Translates a code from one value set to another by searching for appropriate concept maps. Implements the FHIR standard $translate operation ([DSTU2](https://www.hl7.org/fhir/DSTU2/operation-conceptmap-translate.html), [STU3](https://www.hl7.org/fhir/STU3/operation-conceptmap-translate.html), [R4](https://www.hl7.org/fhir/R4/operation-conceptmap-translate.html)). On success, the response body contains a JSON-encoded representation of a FHIR Parameters resource, which includes the translation result. Errors generated by the FHIR store contain a JSON-encoded `OperationOutcome` resource describing the reason for the error. If the request cannot be mapped to a valid API method on a FHIR store, a generic GCP error might be returned instead.',
      operationId:
        'healthcare.projects.locations.datasets.fhirStores.fhir.ConceptMap-search-translate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/fhir/Observation/$lastn', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirObservationLastnParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirObservationLastnQuery,
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        "Retrieves the N most recent `Observation` resources for a subject matching search criteria specified as query parameters, grouped by `Observation.code`, sorted from most recent to oldest. Implements the FHIR extended operation Observation-lastn ([STU3](https://hl7.org/implement/standards/fhir/STU3/observation-operations.html#lastn), [R4](https://hl7.org/implement/standards/fhir/R4/observation-operations.html#lastn)). DSTU2 doesn't define the Observation-lastn method, but the server supports it the same way it supports STU3. Search terms are provided as query parameters following the same pattern as the search method. The following search parameters must be provided: - `subject` or `patient` to specify a subject for the Observation. - `code`, `category` or any of the composite parameters that include `code`. Any other valid Observation search parameters can also be provided. This operation accepts an additional query parameter `max`, which specifies N, the maximum number of Observations to return from each group, with a default of 1. Searches with over 1000 results are rejected. Results are counted before grouping and limiting the results with `max`. To stay within the limit, constrain these searches using Observation search parameters such as `_lastUpdated` or `date`. On success, the response body contains a JSON-encoded representation of a `Bundle` resource of type `searchset`, containing the results of the operation. Errors generated by the FHIR store contain a JSON-encoded `OperationOutcome` resource describing the reason for the error. If the request cannot be mapped to a valid API method on a FHIR store, a generic GCP error might be returned instead.",
      operationId: 'healthcare.projects.locations.datasets.fhirStores.fhir.Observation-lastn',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/fhir/_search', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirSearchParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirSearchQuery,
    body: 'SearchResourcesRequest',
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'Searches for resources in the given FHIR store according to criteria specified as query parameters. Implements the FHIR standard search interaction ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/http.html#search), [STU3](https://hl7.org/implement/standards/fhir/STU3/http.html#search), [R4](https://hl7.org/implement/standards/fhir/R4/http.html#search)) using the search semantics described in the FHIR Search specification ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/search.html), [STU3](https://hl7.org/implement/standards/fhir/STU3/search.html), [R4](https://hl7.org/implement/standards/fhir/R4/search.html)). Supports four methods of search defined by the specification: * `GET [base]?[parameters]` to search across all resources. * `GET [base]/[type]?[parameters]` to search resources of a specified type. * `POST [base]/_search?[parameters]` as an alternate form having the same semantics as the `GET` method across all resources. * `POST [base]/[type]/_search?[parameters]` as an alternate form having the same semantics as the `GET` method for the specified type. The `GET` and `POST` methods do not support compartment searches. The `POST` method does not support `application/x-www-form-urlencoded` search parameters. On success, the response body contains a JSON-encoded representation of a `Bundle` resource of type `searchset`, containing the results of the search. Errors generated by the FHIR store contain a JSON-encoded `OperationOutcome` resource describing the reason for the error. If the request cannot be mapped to a valid API method on a FHIR store, a generic GCP error might be returned instead. The server\'s capability statement, retrieved through capabilities, indicates what search parameters are supported on each FHIR resource. A list of all search parameters defined by the specification can be found in the FHIR Search Parameter Registry ([STU3](https://hl7.org/implement/standards/fhir/STU3/searchparameter-registry.html), [R4](https://hl7.org/implement/standards/fhir/R4/searchparameter-registry.html)). FHIR search parameters for DSTU2 can be found on each resource\'s definition page. Supported search modifiers: `:missing`, `:exact`, `:contains`, `:text`, `:in`, `:not-in`, `:above`, `:below`, `:[type]`, `:not`, and `recurse` (DSTU2 and STU3) or `:iterate` (R4). Supported search result parameters: `_sort`, `_count`, `_include`, `_revinclude`, `_summary=text`, `_summary=data`, and `_elements`. The maximum number of search results returned defaults to 100, which can be overridden by the `_count` parameter up to a maximum limit of 1000. The server might return fewer resources than requested to prevent excessively large responses. If there are additional results, the returned `Bundle` contains a link of `relation` "next", which has a `_page_token` parameter for an opaque pagination token that can be used to retrieve the next page. Resources with a total size larger than 5MB or a field count larger than 50,000 might not be fully searchable as the server might trim its generated search index in those cases. Note: FHIR resources are indexed asynchronously, so there might be a slight delay between the time a resource is created or changes and when the change is reflected in search results. For samples and detailed information, see [Searching for FHIR resources](https://cloud.google.com/healthcare/docs/how-tos/fhir-search) and [Advanced FHIR search features](https://cloud.google.com/healthcare/docs/how-tos/fhir-advanced-search).',
      operationId: 'healthcare.projects.locations.datasets.fhirStores.fhir.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/fhir/:resourceType/_search', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirSearchTypeParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirSearchTypeQuery,
    body: 'SearchResourcesRequest',
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'Searches for resources in the given FHIR store according to criteria specified as query parameters. Implements the FHIR standard search interaction ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/http.html#search), [STU3](https://hl7.org/implement/standards/fhir/STU3/http.html#search), [R4](https://hl7.org/implement/standards/fhir/R4/http.html#search)) using the search semantics described in the FHIR Search specification ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/search.html), [STU3](https://hl7.org/implement/standards/fhir/STU3/search.html), [R4](https://hl7.org/implement/standards/fhir/R4/search.html)). Supports four methods of search defined by the specification: * `GET [base]?[parameters]` to search across all resources. * `GET [base]/[type]?[parameters]` to search resources of a specified type. * `POST [base]/_search?[parameters]` as an alternate form having the same semantics as the `GET` method across all resources. * `POST [base]/[type]/_search?[parameters]` as an alternate form having the same semantics as the `GET` method for the specified type. The `GET` and `POST` methods do not support compartment searches. The `POST` method does not support `application/x-www-form-urlencoded` search parameters. On success, the response body contains a JSON-encoded representation of a `Bundle` resource of type `searchset`, containing the results of the search. Errors generated by the FHIR store contain a JSON-encoded `OperationOutcome` resource describing the reason for the error. If the request cannot be mapped to a valid API method on a FHIR store, a generic GCP error might be returned instead. The server\'s capability statement, retrieved through capabilities, indicates what search parameters are supported on each FHIR resource. A list of all search parameters defined by the specification can be found in the FHIR Search Parameter Registry ([STU3](https://hl7.org/implement/standards/fhir/STU3/searchparameter-registry.html), [R4](https://hl7.org/implement/standards/fhir/R4/searchparameter-registry.html)). FHIR search parameters for DSTU2 can be found on each resource\'s definition page. Supported search modifiers: `:missing`, `:exact`, `:contains`, `:text`, `:in`, `:not-in`, `:above`, `:below`, `:[type]`, `:not`, and `recurse` (DSTU2 and STU3) or `:iterate` (R4). Supported search result parameters: `_sort`, `_count`, `_include`, `_revinclude`, `_summary=text`, `_summary=data`, and `_elements`. The maximum number of search results returned defaults to 100, which can be overridden by the `_count` parameter up to a maximum limit of 1000. The server might return fewer resources than requested to prevent excessively large responses. If there are additional results, the returned `Bundle` contains a link of `relation` "next", which has a `_page_token` parameter for an opaque pagination token that can be used to retrieve the next page. Resources with a total size larger than 5MB or a field count larger than 50,000 might not be fully searchable as the server might trim its generated search index in those cases. Note: FHIR resources are indexed asynchronously, so there might be a slight delay between the time a resource is created or changes and when the change is reflected in search results. For samples and detailed information, see [Searching for FHIR resources](https://cloud.google.com/healthcare/docs/how-tos/fhir-search) and [Advanced FHIR search features](https://cloud.google.com/healthcare/docs/how-tos/fhir-advanced-search).',
      operationId: 'healthcare.projects.locations.datasets.fhirStores.fhir.search-type',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .put('/v1beta1/:parent/fhir/:resourceType', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirConditionalUpdateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirConditionalUpdateQuery,
    body: 'HttpBody',
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'If a resource is found based on the search criteria specified in the query parameters, updates the entire contents of that resource. Implements the FHIR standard conditional update interaction ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/http.html#2.1.0.10.2), [STU3](https://hl7.org/implement/standards/fhir/STU3/http.html#cond-update), [R4](https://hl7.org/implement/standards/fhir/R4/http.html#cond-update)). Search terms are provided as query parameters following the same pattern as the search method. If the search criteria identify more than one match, the request returns a `412 Precondition Failed` error. If the search criteria identify zero matches, and the supplied resource body contains an `id`, and the FHIR store has enable_update_create set, creates the resource with the client-specified ID. It is strongly advised not to include or encode any sensitive data such as patient identifiers in client-specified resource IDs. Those IDs are part of the FHIR resource path recorded in Cloud Audit Logs and Pub/Sub notifications. Those IDs can also be contained in reference fields within other resources. If the search criteria identify zero matches, and the supplied resource body does not contain an `id`, the resource is created with a server-assigned ID as per the create method. The request body must contain a JSON-encoded FHIR resource, and the request headers must contain `Content-Type: application/fhir+json`. On success, the response body contains a JSON-encoded representation of the updated resource, including the server-assigned version ID. Errors generated by the FHIR store contain a JSON-encoded `OperationOutcome` resource describing the reason for the error. If the request cannot be mapped to a valid API method on a FHIR store, a generic GCP error might be returned instead. This method requires the`healthcare.fhirStores.searchResources` and `healthcare.fhirResources.update` permissions on the parent FHIR store. For samples that show how to call `conditionalUpdate`, see [Conditionally updating a FHIR resource](https://cloud.google.com/healthcare/docs/how-tos/fhir-resources#conditionally_updating_a_fhir_resource).',
      operationId: 'healthcare.projects.locations.datasets.fhirStores.fhir.conditionalUpdate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/fhir/:resourceType', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirCreateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirCreateQuery,
    body: 'HttpBody',
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a FHIR resource. Implements the FHIR standard create interaction ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/http.html#create), [STU3](https://hl7.org/implement/standards/fhir/STU3/http.html#create), [R4](https://hl7.org/implement/standards/fhir/R4/http.html#create)), which creates a new resource with a server-assigned resource ID. Also supports the FHIR standard conditional create interaction ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/http.html#ccreate), [STU3](https://hl7.org/implement/standards/fhir/STU3/http.html#ccreate), [R4](https://hl7.org/implement/standards/fhir/R4/http.html#ccreate)), specified by supplying an `If-None-Exist` header containing a FHIR search query. If no resources match this search query, the server processes the create operation as normal. The request body must contain a JSON-encoded FHIR resource, and the request headers must contain `Content-Type: application/fhir+json`. On success, the response body contains a JSON-encoded representation of the resource as it was created on the server, including the server-assigned resource ID and version ID. Errors generated by the FHIR store contain a JSON-encoded `OperationOutcome` resource describing the reason for the error. If the request cannot be mapped to a valid API method on a FHIR store, a generic GCP error might be returned instead. For samples that show how to call `create`, see [Creating a FHIR resource](https://cloud.google.com/healthcare/docs/how-tos/fhir-resources#creating_a_fhir_resource).',
      operationId: 'healthcare.projects.locations.datasets.fhirStores.fhir.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent/fhir/:resourceType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirConditionalDeleteParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirConditionalDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes FHIR resources that match a search query. Implements the FHIR standard conditional delete interaction ([DSTU2](https://hl7.org/implement/standards/fhir/DSTU2/http.html#2.1.0.12.1), [STU3](https://hl7.org/implement/standards/fhir/STU3/http.html#2.21.0.13.1), [R4](https://hl7.org/implement/standards/fhir/R4/http.html#3.1.0.7.1)). If multiple resources match, all matching resources are deleted. Search terms are provided as query parameters following the same pattern as the search method. Not all FHIR resources that match the search query might be deleted because, by default, a maximum of 100 FHIR resources can be deleted. The number of FHIR resources that can be deleted depends on the page size of the returned resources, which you can control using the `_count` query parameter. Even when using `_count`, you can delete a maximum 1,000 FHIR resources per each call of `conditionalDelete`. Note: Unless resource versioning is disabled by setting the disable_resource_versioning flag on the FHIR store, the deleted resources are moved to a history repository that can still be retrieved through vread and related methods, unless they are removed by the purge method. This method requires the`healthcare.fhirStores.searchResources` and `healthcare.fhirResources.delete` permissions on the parent FHIR store. For samples that show how to call `conditionalDelete`, see [Conditionally deleting a FHIR resource](https://cloud.google.com/healthcare/docs/how-tos/fhir-resources#conditionally_deleting_a_fhir_resource).',
      operationId: 'healthcare.projects.locations.datasets.fhirStores.fhir.conditionalDelete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent/fhir/:resourceType', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirConditionalPatchParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirConditionalPatchQuery,
    body: 'HttpBody',
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        "If a resource is found based on the search criteria specified in the query parameters, updates part of that resource by applying the operations specified in a [JSON Patch](http://jsonpatch.com/) document. Implements the FHIR standard conditional patch interaction ([STU3](https://hl7.org/implement/standards/fhir/STU3/http.html#patch), [R4](https://hl7.org/implement/standards/fhir/R4/http.html#patch)). DSTU2 doesn't define a conditional patch method, but the server supports it in the same way it supports STU3. Search terms are provided as query parameters following the same pattern as the search method. If the search criteria identify more than one match, the request returns a `412 Precondition Failed` error. The request body must contain a JSON Patch document, and the request headers must contain `Content-Type: application/json-patch+json`. On success, the response body contains a JSON-encoded representation of the updated resource, including the server-assigned version ID. Errors generated by the FHIR store contain a JSON-encoded `OperationOutcome` resource describing the reason for the error. If the request cannot be mapped to a valid API method on a FHIR store, a generic GCP error might be returned instead. This method requires the`healthcare.fhirStores.searchResources` permission on the parent FHIR store and the `healthcare.fhirResources.patch` permission on the requested FHIR store resource. For samples that show how to call `conditionalPatch`, see [Conditionally patching a FHIR resource](https://cloud.google.com/healthcare/docs/how-tos/fhir-resources#conditionally_patching_a_fhir_resource).",
      operationId: 'healthcare.projects.locations.datasets.fhirStores.fhir.conditionalPatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/fhir/:resourceType/$validate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirResourceValidateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresFhirResourceValidateQuery,
    body: 'HttpBody',
    response: { 200: 'HttpBody' },
    detail: {
      tags: ['projects'],
      description:
        "Validates an input FHIR resource's conformance to its profiles and the profiles configured on the FHIR store. Implements the FHIR extended operation $validate ([DSTU2](http://hl7.org/implement/standards/fhir/DSTU2/resource-operations.html#validate), [STU3](http://hl7.org/implement/standards/fhir/STU3/resource-operations.html#validate), or [R4](http://hl7.org/implement/standards/fhir/R4/resource-operation-validate.html)). The request body must contain a JSON-encoded FHIR resource, and the request headers must contain `Content-Type: application/fhir+json`. The `Parameters` input syntax is not supported. The `profile` query parameter can be used to request that the resource only be validated against a specific profile. If a profile with the given URL cannot be found in the FHIR store then an error is returned. Errors generated by validation contain a JSON-encoded `OperationOutcome` resource describing the reason for the error. If the request cannot be mapped to a valid API method on a FHIR store, a generic GCP error might be returned instead.",
      operationId: 'healthcare.projects.locations.datasets.fhirStores.fhir.Resource-validate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/fhirStores', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresListParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresListQuery,
    response: { 200: 'ListFhirStoresResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the FHIR stores in the given dataset.',
      operationId: 'healthcare.projects.locations.datasets.fhirStores.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/fhirStores', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresCreateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsFhirStoresCreateQuery,
    body: 'FhirStore',
    response: { 200: 'FhirStore' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new FHIR store within the parent dataset.',
      operationId: 'healthcare.projects.locations.datasets.fhirStores.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/hl7V2Stores', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresListParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresListQuery,
    response: { 200: 'ListHl7V2StoresResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the HL7v2 stores in the given dataset.',
      operationId: 'healthcare.projects.locations.datasets.hl7V2Stores.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/hl7V2Stores', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresCreateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresCreateQuery,
    body: 'Hl7V2Store',
    response: { 200: 'Hl7V2Store' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new HL7v2 store within the parent dataset.',
      operationId: 'healthcare.projects.locations.datasets.hl7V2Stores.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresMessagesListParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresMessagesListQuery,
    response: { 200: 'ListMessagesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all the messages in the given HL7v2 store with support for filtering. Note: HL7v2 messages are indexed asynchronously, so there might be a slight delay between the time a message is created and when it can be found through a filter.',
      operationId: 'healthcare.projects.locations.datasets.hl7V2Stores.messages.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/messages', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresMessagesCreateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresMessagesCreateQuery,
    body: 'CreateMessageRequest',
    response: { 200: 'Message' },
    detail: {
      tags: ['projects'],
      description:
        'Parses and stores an HL7v2 message. This method triggers an asynchronous notification to any Pub/Sub topic configured in Hl7V2Store.Hl7V2NotificationConfig, if the filtering matches the message. If an MLLP adapter is configured to listen to a Pub/Sub topic, the adapter transmits the message when a notification is received.',
      operationId: 'healthcare.projects.locations.datasets.hl7V2Stores.messages.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/messages:batchGet', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresMessagesBatchGetParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresMessagesBatchGetQuery,
    response: { 200: 'BatchGetMessagesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Gets multiple messages in the given HL7v2 store.',
      operationId: 'healthcare.projects.locations.datasets.hl7V2Stores.messages.batchGet',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/messages:ingest', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresMessagesIngestParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsHl7V2StoresMessagesIngestQuery,
    body: 'IngestMessageRequest',
    response: { 200: 'IngestMessageResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Parses and stores an HL7v2 message. This method triggers an asynchronous notification to any Pub/Sub topic configured in Hl7V2Store.Hl7V2NotificationConfig, if the filtering matches the message. If an MLLP adapter is configured to listen to a Pub/Sub topic, the adapter transmits the message when a notification is received. If the method is successful, it generates a response containing an HL7v2 acknowledgment (`ACK`) message. If the method encounters an error, it returns a negative acknowledgment (`NACK`) message. This behavior is suitable for replying to HL7v2 interface systems that expect these acknowledgments.',
      operationId: 'healthcare.projects.locations.datasets.hl7V2Stores.messages.ingest',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/userDataMappings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresUserDataMappingsListParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresUserDataMappingsListQuery,
    response: { 200: 'ListUserDataMappingsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the User data mappings in the specified consent store.',
      operationId: 'healthcare.projects.locations.datasets.consentStores.userDataMappings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/userDataMappings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresUserDataMappingsCreateParams,
    query: V1beta1Model.healthcareProjectsLocationsDatasetsConsentStoresUserDataMappingsCreateQuery,
    body: 'UserDataMapping',
    response: { 200: 'UserDataMapping' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new User data mapping in the parent consent store.',
      operationId: 'healthcare.projects.locations.datasets.consentStores.userDataMappings.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
