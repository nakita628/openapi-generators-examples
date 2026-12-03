import { Elysia } from 'elysia'
import {
  GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema,
  GoogleCloudDocumentaiV1beta3DocumentSchemaSchema,
  GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema,
  GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema,
  GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema,
  GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema,
  GoogleCloudDocumentaiV1beta3EvaluationSchema,
  GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema,
  GoogleCloudDocumentaiV1beta3EvaluationCountersSchema,
  GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema,
  GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema,
  GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema,
  GoogleCloudDocumentaiV1beta3GcsDocumentSchema,
  GoogleCloudDocumentaiV1beta3GcsDocumentsSchema,
  GoogleCloudDocumentaiV1beta3GcsPrefixSchema,
  GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequestSchema,
  GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema,
  GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema,
  GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema,
  GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema,
  GoogleCloudDocumentaiV1beta3ProcessorSchema,
  GoogleCloudDocumentaiV1beta3ProcessorTypeSchema,
  GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema,
  GoogleCloudDocumentaiV1beta3ProcessorVersionSchema,
  GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema,
  GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestSchema,
  GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema,
  GoogleCloudLocationListLocationsResponseSchema,
  GoogleCloudLocationLocationSchema,
  GoogleLongrunningOperationSchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V1beta3Model } from './model'

export const v1beta3 = new Elysia()
  .model({
    GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfig:
      GoogleCloudDocumentaiV1beta3BatchDocumentsInputConfigSchema,
    GoogleCloudDocumentaiV1beta3DocumentSchema: GoogleCloudDocumentaiV1beta3DocumentSchemaSchema,
    GoogleCloudDocumentaiV1beta3DocumentSchemaEntityType:
      GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeSchema,
    GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValues:
      GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeEnumValuesSchema,
    GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypeProperty:
      GoogleCloudDocumentaiV1beta3DocumentSchemaEntityTypePropertySchema,
    GoogleCloudDocumentaiV1beta3DocumentSchemaMetadata:
      GoogleCloudDocumentaiV1beta3DocumentSchemaMetadataSchema,
    GoogleCloudDocumentaiV1beta3Evaluation: GoogleCloudDocumentaiV1beta3EvaluationSchema,
    GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetrics:
      GoogleCloudDocumentaiV1beta3EvaluationConfidenceLevelMetricsSchema,
    GoogleCloudDocumentaiV1beta3EvaluationCounters:
      GoogleCloudDocumentaiV1beta3EvaluationCountersSchema,
    GoogleCloudDocumentaiV1beta3EvaluationMetrics:
      GoogleCloudDocumentaiV1beta3EvaluationMetricsSchema,
    GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetrics:
      GoogleCloudDocumentaiV1beta3EvaluationMultiConfidenceMetricsSchema,
    GoogleCloudDocumentaiV1beta3EvaluationReference:
      GoogleCloudDocumentaiV1beta3EvaluationReferenceSchema,
    GoogleCloudDocumentaiV1beta3GcsDocument: GoogleCloudDocumentaiV1beta3GcsDocumentSchema,
    GoogleCloudDocumentaiV1beta3GcsDocuments: GoogleCloudDocumentaiV1beta3GcsDocumentsSchema,
    GoogleCloudDocumentaiV1beta3GcsPrefix: GoogleCloudDocumentaiV1beta3GcsPrefixSchema,
    GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequest:
      GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequestSchema,
    GoogleCloudDocumentaiV1beta3ListEvaluationsResponse:
      GoogleCloudDocumentaiV1beta3ListEvaluationsResponseSchema,
    GoogleCloudDocumentaiV1beta3ListProcessorTypesResponse:
      GoogleCloudDocumentaiV1beta3ListProcessorTypesResponseSchema,
    GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponse:
      GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponseSchema,
    GoogleCloudDocumentaiV1beta3ListProcessorsResponse:
      GoogleCloudDocumentaiV1beta3ListProcessorsResponseSchema,
    GoogleCloudDocumentaiV1beta3Processor: GoogleCloudDocumentaiV1beta3ProcessorSchema,
    GoogleCloudDocumentaiV1beta3ProcessorType: GoogleCloudDocumentaiV1beta3ProcessorTypeSchema,
    GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfo:
      GoogleCloudDocumentaiV1beta3ProcessorTypeLocationInfoSchema,
    GoogleCloudDocumentaiV1beta3ProcessorVersion:
      GoogleCloudDocumentaiV1beta3ProcessorVersionSchema,
    GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfo:
      GoogleCloudDocumentaiV1beta3ProcessorVersionDeprecationInfoSchema,
    GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequest:
      GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestSchema,
    GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputData:
      GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequestInputDataSchema,
    GoogleCloudLocationListLocationsResponse: GoogleCloudLocationListLocationsResponseSchema,
    GoogleCloudLocationLocation: GoogleCloudLocationLocationSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .get('/v1beta3/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.documentaiProjectsLocationsProcessorTypesGetParams,
    query: V1beta3Model.documentaiProjectsLocationsProcessorTypesGetQuery,
    response: { 200: 'GoogleCloudDocumentaiV1beta3ProcessorType' },
    detail: {
      tags: ['projects'],
      description: 'Gets a processor type detail.',
      operationId: 'documentai.projects.locations.processorTypes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta3/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.documentaiProjectsLocationsProcessorsProcessorVersionsDeleteParams,
    query: V1beta3Model.documentaiProjectsLocationsProcessorsProcessorVersionsDeleteQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes the processor version, all artifacts under the processor version will be deleted.',
      operationId: 'documentai.projects.locations.processors.processorVersions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta3/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.documentaiProjectsLocationsListParams,
    query: V1beta3Model.documentaiProjectsLocationsListQuery,
    response: { 200: 'GoogleCloudLocationListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'documentai.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta3/:parent/evaluations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta3Model.documentaiProjectsLocationsProcessorsProcessorVersionsEvaluationsListParams,
    query: V1beta3Model.documentaiProjectsLocationsProcessorsProcessorVersionsEvaluationsListQuery,
    response: { 200: 'GoogleCloudDocumentaiV1beta3ListEvaluationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Retrieves a set of evaluations for a given processor version.',
      operationId: 'documentai.projects.locations.processors.processorVersions.evaluations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta3/:parent/processorTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.documentaiProjectsLocationsProcessorTypesListParams,
    query: V1beta3Model.documentaiProjectsLocationsProcessorTypesListQuery,
    response: { 200: 'GoogleCloudDocumentaiV1beta3ListProcessorTypesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the processor types that exist.',
      operationId: 'documentai.projects.locations.processorTypes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta3/:parent/processorVersions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.documentaiProjectsLocationsProcessorsProcessorVersionsListParams,
    query: V1beta3Model.documentaiProjectsLocationsProcessorsProcessorVersionsListQuery,
    response: { 200: 'GoogleCloudDocumentaiV1beta3ListProcessorVersionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all versions of a processor.',
      operationId: 'documentai.projects.locations.processors.processorVersions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post(
    '/v1beta3/:parent/processorVersions:importProcessorVersion',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        V1beta3Model.documentaiProjectsLocationsProcessorsProcessorVersionsImportProcessorVersionParams,
      query:
        V1beta3Model.documentaiProjectsLocationsProcessorsProcessorVersionsImportProcessorVersionQuery,
      body: 'GoogleCloudDocumentaiV1beta3ImportProcessorVersionRequest',
      response: { 200: 'GoogleLongrunningOperation' },
      detail: {
        tags: ['projects'],
        description: 'Imports a processor version from source processor version.',
        operationId:
          'documentai.projects.locations.processors.processorVersions.importProcessorVersion',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .post('/v1beta3/:parent/processorVersions:train', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.documentaiProjectsLocationsProcessorsProcessorVersionsTrainParams,
    query: V1beta3Model.documentaiProjectsLocationsProcessorsProcessorVersionsTrainQuery,
    body: 'GoogleCloudDocumentaiV1beta3TrainProcessorVersionRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Trains a new processor version. Operation metadata is returned as cloud_documentai_core.TrainProcessorVersionMetadata.',
      operationId: 'documentai.projects.locations.processors.processorVersions.train',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta3/:parent/processors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.documentaiProjectsLocationsProcessorsListParams,
    query: V1beta3Model.documentaiProjectsLocationsProcessorsListQuery,
    response: { 200: 'GoogleCloudDocumentaiV1beta3ListProcessorsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all processors which belong to this project.',
      operationId: 'documentai.projects.locations.processors.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta3/:parent/processors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.documentaiProjectsLocationsProcessorsCreateParams,
    query: V1beta3Model.documentaiProjectsLocationsProcessorsCreateQuery,
    body: 'GoogleCloudDocumentaiV1beta3Processor',
    response: { 200: 'GoogleCloudDocumentaiV1beta3Processor' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a processor from the type processor that the user chose. The processor will be at "ENABLED" state by default after its creation.',
      operationId: 'documentai.projects.locations.processors.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
