import { Elysia } from 'elysia'
import {
  GoogleCloudMlV1AutomatedStoppingConfigDecayCurveAutomatedStoppingConfigSchema,
  GoogleCloudMlV1AutomatedStoppingConfigMedianAutomatedStoppingConfigSchema,
  GoogleCloudMlV1HyperparameterOutputHyperparameterMetricSchema,
  GoogleCloudMlV1MeasurementMetricSchema,
  GoogleCloudMlV1StudyConfigParameterSpecCategoricalValueSpecSchema,
  GoogleCloudMlV1StudyConfigParameterSpecDiscreteValueSpecSchema,
  GoogleCloudMlV1StudyConfigParameterSpecDoubleValueSpecSchema,
  GoogleCloudMlV1StudyConfigParameterSpecIntegerValueSpecSchema,
  GoogleCloudMlV1StudyConfigParameterSpecMatchingParentCategoricalValueSpecSchema,
  GoogleCloudMlV1StudyConfigParameterSpecMatchingParentDiscreteValueSpecSchema,
  GoogleCloudMlV1StudyConfigParameterSpecMatchingParentIntValueSpecSchema,
  GoogleCloudMlV1StudyConfigMetricSpecSchema,
  GoogleCloudMlV1StudyConfigParameterSpecSchema,
  GoogleCloudMlV1TrialParameterSchema,
  GoogleCloudMlV1AcceleratorConfigSchema,
  GoogleCloudMlV1AutoScalingSchema,
  GoogleCloudMlV1AutomatedStoppingConfigSchema,
  GoogleCloudMlV1BuiltInAlgorithmOutputSchema,
  GoogleCloudMlV1CapabilitySchema,
  GoogleCloudMlV1ContainerPortSchema,
  GoogleCloudMlV1ContainerSpecSchema,
  GoogleCloudMlV1DiskConfigSchema,
  GoogleCloudMlV1EncryptionConfigSchema,
  GoogleCloudMlV1EnvVarSchema,
  GoogleCloudMlV1ExplanationConfigSchema,
  GoogleCloudMlV1HyperparameterOutputSchema,
  GoogleCloudMlV1HyperparameterSpecSchema,
  GoogleCloudMlV1IntegratedGradientsAttributionSchema,
  GoogleCloudMlV1JobSchema,
  GoogleCloudMlV1ListJobsResponseSchema,
  GoogleCloudMlV1ListLocationsResponseSchema,
  GoogleCloudMlV1ListModelsResponseSchema,
  GoogleCloudMlV1ListOptimalTrialsRequestSchema,
  GoogleCloudMlV1ListOptimalTrialsResponseSchema,
  GoogleCloudMlV1ListStudiesResponseSchema,
  GoogleCloudMlV1ListTrialsResponseSchema,
  GoogleCloudMlV1ListVersionsResponseSchema,
  GoogleCloudMlV1LocationSchema,
  GoogleCloudMlV1ManualScalingSchema,
  GoogleCloudMlV1MeasurementSchema,
  GoogleCloudMlV1MetricSpecSchema,
  GoogleCloudMlV1ModelSchema,
  GoogleCloudMlV1ParameterSpecSchema,
  GoogleCloudMlV1PredictionInputSchema,
  GoogleCloudMlV1PredictionOutputSchema,
  GoogleCloudMlV1ReplicaConfigSchema,
  GoogleCloudMlV1RequestLoggingConfigSchema,
  GoogleCloudMlV1RouteMapSchema,
  GoogleCloudMlV1SampledShapleyAttributionSchema,
  GoogleCloudMlV1SchedulingSchema,
  GoogleCloudMlV1StudySchema,
  GoogleCloudMlV1StudyConfigSchema,
  GoogleCloudMlV1SuggestTrialsRequestSchema,
  GoogleCloudMlV1TrainingInputSchema,
  GoogleCloudMlV1TrainingOutputSchema,
  GoogleCloudMlV1TrialSchema,
  GoogleCloudMlV1VersionSchema,
  GoogleCloudMlV1XraiAttributionSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleCloudMlV1AutomatedStoppingConfigDecayCurveAutomatedStoppingConfig:
      GoogleCloudMlV1AutomatedStoppingConfigDecayCurveAutomatedStoppingConfigSchema,
    GoogleCloudMlV1AutomatedStoppingConfigMedianAutomatedStoppingConfig:
      GoogleCloudMlV1AutomatedStoppingConfigMedianAutomatedStoppingConfigSchema,
    GoogleCloudMlV1HyperparameterOutputHyperparameterMetric:
      GoogleCloudMlV1HyperparameterOutputHyperparameterMetricSchema,
    GoogleCloudMlV1MeasurementMetric: GoogleCloudMlV1MeasurementMetricSchema,
    GoogleCloudMlV1StudyConfigParameterSpecCategoricalValueSpec:
      GoogleCloudMlV1StudyConfigParameterSpecCategoricalValueSpecSchema,
    GoogleCloudMlV1StudyConfigParameterSpecDiscreteValueSpec:
      GoogleCloudMlV1StudyConfigParameterSpecDiscreteValueSpecSchema,
    GoogleCloudMlV1StudyConfigParameterSpecDoubleValueSpec:
      GoogleCloudMlV1StudyConfigParameterSpecDoubleValueSpecSchema,
    GoogleCloudMlV1StudyConfigParameterSpecIntegerValueSpec:
      GoogleCloudMlV1StudyConfigParameterSpecIntegerValueSpecSchema,
    GoogleCloudMlV1StudyConfigParameterSpecMatchingParentCategoricalValueSpec:
      GoogleCloudMlV1StudyConfigParameterSpecMatchingParentCategoricalValueSpecSchema,
    GoogleCloudMlV1StudyConfigParameterSpecMatchingParentDiscreteValueSpec:
      GoogleCloudMlV1StudyConfigParameterSpecMatchingParentDiscreteValueSpecSchema,
    GoogleCloudMlV1StudyConfigParameterSpecMatchingParentIntValueSpec:
      GoogleCloudMlV1StudyConfigParameterSpecMatchingParentIntValueSpecSchema,
    GoogleCloudMlV1StudyConfigMetricSpec: GoogleCloudMlV1StudyConfigMetricSpecSchema,
    GoogleCloudMlV1StudyConfigParameterSpec: GoogleCloudMlV1StudyConfigParameterSpecSchema,
    GoogleCloudMlV1TrialParameter: GoogleCloudMlV1TrialParameterSchema,
    GoogleCloudMlV1AcceleratorConfig: GoogleCloudMlV1AcceleratorConfigSchema,
    GoogleCloudMlV1AutoScaling: GoogleCloudMlV1AutoScalingSchema,
    GoogleCloudMlV1AutomatedStoppingConfig: GoogleCloudMlV1AutomatedStoppingConfigSchema,
    GoogleCloudMlV1BuiltInAlgorithmOutput: GoogleCloudMlV1BuiltInAlgorithmOutputSchema,
    GoogleCloudMlV1Capability: GoogleCloudMlV1CapabilitySchema,
    GoogleCloudMlV1ContainerPort: GoogleCloudMlV1ContainerPortSchema,
    GoogleCloudMlV1ContainerSpec: GoogleCloudMlV1ContainerSpecSchema,
    GoogleCloudMlV1DiskConfig: GoogleCloudMlV1DiskConfigSchema,
    GoogleCloudMlV1EncryptionConfig: GoogleCloudMlV1EncryptionConfigSchema,
    GoogleCloudMlV1EnvVar: GoogleCloudMlV1EnvVarSchema,
    GoogleCloudMlV1ExplanationConfig: GoogleCloudMlV1ExplanationConfigSchema,
    GoogleCloudMlV1HyperparameterOutput: GoogleCloudMlV1HyperparameterOutputSchema,
    GoogleCloudMlV1HyperparameterSpec: GoogleCloudMlV1HyperparameterSpecSchema,
    GoogleCloudMlV1IntegratedGradientsAttribution:
      GoogleCloudMlV1IntegratedGradientsAttributionSchema,
    GoogleCloudMlV1Job: GoogleCloudMlV1JobSchema,
    GoogleCloudMlV1ListJobsResponse: GoogleCloudMlV1ListJobsResponseSchema,
    GoogleCloudMlV1ListLocationsResponse: GoogleCloudMlV1ListLocationsResponseSchema,
    GoogleCloudMlV1ListModelsResponse: GoogleCloudMlV1ListModelsResponseSchema,
    GoogleCloudMlV1ListOptimalTrialsRequest: GoogleCloudMlV1ListOptimalTrialsRequestSchema,
    GoogleCloudMlV1ListOptimalTrialsResponse: GoogleCloudMlV1ListOptimalTrialsResponseSchema,
    GoogleCloudMlV1ListStudiesResponse: GoogleCloudMlV1ListStudiesResponseSchema,
    GoogleCloudMlV1ListTrialsResponse: GoogleCloudMlV1ListTrialsResponseSchema,
    GoogleCloudMlV1ListVersionsResponse: GoogleCloudMlV1ListVersionsResponseSchema,
    GoogleCloudMlV1Location: GoogleCloudMlV1LocationSchema,
    GoogleCloudMlV1ManualScaling: GoogleCloudMlV1ManualScalingSchema,
    GoogleCloudMlV1Measurement: GoogleCloudMlV1MeasurementSchema,
    GoogleCloudMlV1MetricSpec: GoogleCloudMlV1MetricSpecSchema,
    GoogleCloudMlV1Model: GoogleCloudMlV1ModelSchema,
    GoogleCloudMlV1ParameterSpec: GoogleCloudMlV1ParameterSpecSchema,
    GoogleCloudMlV1PredictionInput: GoogleCloudMlV1PredictionInputSchema,
    GoogleCloudMlV1PredictionOutput: GoogleCloudMlV1PredictionOutputSchema,
    GoogleCloudMlV1ReplicaConfig: GoogleCloudMlV1ReplicaConfigSchema,
    GoogleCloudMlV1RequestLoggingConfig: GoogleCloudMlV1RequestLoggingConfigSchema,
    GoogleCloudMlV1RouteMap: GoogleCloudMlV1RouteMapSchema,
    GoogleCloudMlV1SampledShapleyAttribution: GoogleCloudMlV1SampledShapleyAttributionSchema,
    GoogleCloudMlV1Scheduling: GoogleCloudMlV1SchedulingSchema,
    GoogleCloudMlV1Study: GoogleCloudMlV1StudySchema,
    GoogleCloudMlV1StudyConfig: GoogleCloudMlV1StudyConfigSchema,
    GoogleCloudMlV1SuggestTrialsRequest: GoogleCloudMlV1SuggestTrialsRequestSchema,
    GoogleCloudMlV1TrainingInput: GoogleCloudMlV1TrainingInputSchema,
    GoogleCloudMlV1TrainingOutput: GoogleCloudMlV1TrainingOutputSchema,
    GoogleCloudMlV1Trial: GoogleCloudMlV1TrialSchema,
    GoogleCloudMlV1Version: GoogleCloudMlV1VersionSchema,
    GoogleCloudMlV1XraiAttribution: GoogleCloudMlV1XraiAttributionSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsOperationsGetParams,
    query: V1Model.mlProjectsOperationsGetQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'ml.projects.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsModelsVersionsDeleteParams,
    query: V1Model.mlProjectsModelsVersionsDeleteQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes a model version. Each model can have multiple versions deployed and in use at any given time. Use this method to remove a single version. Note: You cannot delete the version that is set as the default version of the model unless it is the only remaining version.',
      operationId: 'ml.projects.models.versions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsModelsVersionsPatchParams,
    query: V1Model.mlProjectsModelsVersionsPatchQuery,
    body: 'GoogleCloudMlV1Version',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Updates the specified Version resource. Currently the only update-able fields are `description`, `requestLoggingConfig`, `autoScaling.minNodes`, and `manualScaling.nodes`.',
      operationId: 'ml.projects.models.versions.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsOperationsListParams,
    query: V1Model.mlProjectsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'ml.projects.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsJobsListParams,
    query: V1Model.mlProjectsJobsListQuery,
    response: { 200: 'GoogleCloudMlV1ListJobsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the jobs in the project. If there are no jobs that match the request parameters, the list request returns an empty response body: {}.',
      operationId: 'ml.projects.jobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v1/:parent/jobs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsJobsCreateParams,
    query: V1Model.mlProjectsJobsCreateQuery,
    body: 'GoogleCloudMlV1Job',
    response: { 200: 'GoogleCloudMlV1Job' },
    detail: {
      tags: ['projects'],
      description: 'Creates a training or a batch prediction job.',
      operationId: 'ml.projects.jobs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsLocationsListParams,
    query: V1Model.mlProjectsLocationsListQuery,
    response: { 200: 'GoogleCloudMlV1ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List all locations that provides at least one type of CMLE capability.',
      operationId: 'ml.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/v1/:parent/models', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsModelsListParams,
    query: V1Model.mlProjectsModelsListQuery,
    response: { 200: 'GoogleCloudMlV1ListModelsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the models in a project. Each project can contain multiple models, and each model can have multiple versions. If there are no models that match the request parameters, the list request returns an empty response body: {}.',
      operationId: 'ml.projects.models.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v1/:parent/models', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsModelsCreateParams,
    query: V1Model.mlProjectsModelsCreateQuery,
    body: 'GoogleCloudMlV1Model',
    response: { 200: 'GoogleCloudMlV1Model' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a model which will later contain one or more versions. You must add at least one version before you can request predictions from the model. Add versions by calling projects.models.versions.create.',
      operationId: 'ml.projects.models.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/studies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsLocationsStudiesListParams,
    query: V1Model.mlProjectsLocationsStudiesListQuery,
    response: { 200: 'GoogleCloudMlV1ListStudiesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all the studies in a region for an associated project.',
      operationId: 'ml.projects.locations.studies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/studies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsLocationsStudiesCreateParams,
    query: V1Model.mlProjectsLocationsStudiesCreateQuery,
    body: 'GoogleCloudMlV1Study',
    response: { 200: 'GoogleCloudMlV1Study' },
    detail: {
      tags: ['projects'],
      description: 'Creates a study.',
      operationId: 'ml.projects.locations.studies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/trials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsLocationsStudiesTrialsListParams,
    query: V1Model.mlProjectsLocationsStudiesTrialsListQuery,
    response: { 200: 'GoogleCloudMlV1ListTrialsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the trials associated with a study.',
      operationId: 'ml.projects.locations.studies.trials.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/trials', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsLocationsStudiesTrialsCreateParams,
    query: V1Model.mlProjectsLocationsStudiesTrialsCreateQuery,
    body: 'GoogleCloudMlV1Trial',
    response: { 200: 'GoogleCloudMlV1Trial' },
    detail: {
      tags: ['projects'],
      description: 'Adds a user provided trial to a study.',
      operationId: 'ml.projects.locations.studies.trials.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/trials:listOptimalTrials', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsLocationsStudiesTrialsListOptimalTrialsParams,
    query: V1Model.mlProjectsLocationsStudiesTrialsListOptimalTrialsQuery,
    body: 'GoogleCloudMlV1ListOptimalTrialsRequest',
    response: { 200: 'GoogleCloudMlV1ListOptimalTrialsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the pareto-optimal trials for multi-objective study or the optimal trials for single-objective study. The definition of pareto-optimal can be checked in wiki page. https://en.wikipedia.org/wiki/Pareto_efficiency',
      operationId: 'ml.projects.locations.studies.trials.listOptimalTrials',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/trials:suggest', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsLocationsStudiesTrialsSuggestParams,
    query: V1Model.mlProjectsLocationsStudiesTrialsSuggestQuery,
    body: 'GoogleCloudMlV1SuggestTrialsRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Adds one or more trials to a study, with parameter values suggested by AI Platform Vizier. Returns a long-running operation associated with the generation of trial suggestions. When this long-running operation succeeds, it will contain a SuggestTrialsResponse.',
      operationId: 'ml.projects.locations.studies.trials.suggest',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsModelsVersionsListParams,
    query: V1Model.mlProjectsModelsVersionsListQuery,
    response: { 200: 'GoogleCloudMlV1ListVersionsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Gets basic information about all the versions of a model. If you expect that a model has many versions, or if you need to handle only a limited number of results at a time, you can request that the list be retrieved in batches (called pages). If there are no versions that match the request parameters, the list request returns an empty response body: {}.',
      operationId: 'ml.projects.models.versions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v1/:parent/versions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mlProjectsModelsVersionsCreateParams,
    query: V1Model.mlProjectsModelsVersionsCreateQuery,
    body: 'GoogleCloudMlV1Version',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new version of a model from a trained TensorFlow model. If the version created in the cloud by this call is the first deployed version of the specified model, it will be made the default version of the model. When you add a version to a model that already has one or more versions, the default version does not automatically change. If you want a new version to be the default, you must call projects.models.versions.setDefault.',
      operationId: 'ml.projects.models.versions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
