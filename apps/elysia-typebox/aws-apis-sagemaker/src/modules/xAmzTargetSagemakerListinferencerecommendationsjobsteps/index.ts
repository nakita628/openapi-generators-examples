import { Elysia } from 'elysia'
import {
  EndpointOutputConfigurationSchema,
  EnvironmentParameterSchema,
  EnvironmentParametersSchema,
  FloatSchema,
  InferenceMetricsSchema,
  InferenceRecommendationsJobStepSchema,
  InferenceRecommendationsJobStepsSchema,
  InferenceSpecificationNameSchema,
  IntegerSchema,
  ListInferenceRecommendationsJobStepsRequestSchema,
  ListInferenceRecommendationsJobStepsResponseSchema,
  MaxResultsSchema,
  ModelConfigurationSchema,
  NextTokenSchema,
  ProductionVariantInstanceTypeSchema,
  RecommendationFailureReasonSchema,
  RecommendationJobCompilationJobNameSchema,
  RecommendationJobInferenceBenchmarkSchema,
  RecommendationJobNameSchema,
  RecommendationJobStatusSchema,
  RecommendationMetricsSchema,
  RecommendationStepTypeSchema,
  ResourceNotFoundSchema,
  StringSchema,
  UtilizationMetricSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListinferencerecommendationsjobstepsModel } from './model'

export const xAmzTargetSagemakerListinferencerecommendationsjobsteps = new Elysia()
  .model({
    EndpointOutputConfiguration: EndpointOutputConfigurationSchema,
    EnvironmentParameter: EnvironmentParameterSchema,
    EnvironmentParameters: EnvironmentParametersSchema,
    Float: FloatSchema,
    InferenceMetrics: InferenceMetricsSchema,
    InferenceRecommendationsJobStep: InferenceRecommendationsJobStepSchema,
    InferenceRecommendationsJobSteps: InferenceRecommendationsJobStepsSchema,
    InferenceSpecificationName: InferenceSpecificationNameSchema,
    Integer: IntegerSchema,
    ListInferenceRecommendationsJobStepsRequest: ListInferenceRecommendationsJobStepsRequestSchema,
    ListInferenceRecommendationsJobStepsResponse:
      ListInferenceRecommendationsJobStepsResponseSchema,
    MaxResults: MaxResultsSchema,
    ModelConfiguration: ModelConfigurationSchema,
    NextToken: NextTokenSchema,
    ProductionVariantInstanceType: ProductionVariantInstanceTypeSchema,
    RecommendationFailureReason: RecommendationFailureReasonSchema,
    RecommendationJobCompilationJobName: RecommendationJobCompilationJobNameSchema,
    RecommendationJobInferenceBenchmark: RecommendationJobInferenceBenchmarkSchema,
    RecommendationJobName: RecommendationJobNameSchema,
    RecommendationJobStatus: RecommendationJobStatusSchema,
    RecommendationMetrics: RecommendationMetricsSchema,
    RecommendationStepType: RecommendationStepTypeSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    String: StringSchema,
    UtilizationMetric: UtilizationMetricSchema,
  })
  .post(
    '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetSagemakerListinferencerecommendationsjobstepsModel.ListInferenceRecommendationsJobStepsQuery,
      headers:
        XAmzTargetSagemakerListinferencerecommendationsjobstepsModel.ListInferenceRecommendationsJobStepsHeaders,
      body: 'ListInferenceRecommendationsJobStepsRequest',
      response: { 200: 'ListInferenceRecommendationsJobStepsResponse', 480: 'ResourceNotFound' },
      detail: {
        tags: [],
        description:
          '<p>Returns a list of the subtasks for an Inference Recommender job.</p> <p>The supported subtasks are benchmarks, which evaluate the performance of your model on different instance types.</p>',
        operationId: 'ListInferenceRecommendationsJobSteps',
      },
    },
  )
