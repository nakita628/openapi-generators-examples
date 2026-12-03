import { Elysia } from 'elysia'
import {
  AlgorithmImageSchema,
  ConfigValueSchema,
  DirectoryPathSchema,
  DisableProfilerSchema,
  KeepAlivePeriodInSecondsSchema,
  OptionalVolumeSizeInGBSchema,
  ProcessingInstanceTypeSchema,
  ProfilerConfigForUpdateSchema,
  ProfilerRuleConfigurationSchema,
  ProfilerRuleConfigurationsSchema,
  ProfilingIntervalInMillisecondsSchema,
  ProfilingParametersSchema,
  ResourceConfigForUpdateSchema,
  ResourceNotFoundSchema,
  RuleConfigurationNameSchema,
  RuleParametersSchema,
  S3UriSchema,
  TrainingJobArnSchema,
  TrainingJobNameSchema,
  UpdateTrainingJobRequestSchema,
  UpdateTrainingJobResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatetrainingjobModel } from './model'

export const xAmzTargetSagemakerUpdatetrainingjob = new Elysia()
  .model({
    AlgorithmImage: AlgorithmImageSchema,
    ConfigValue: ConfigValueSchema,
    DirectoryPath: DirectoryPathSchema,
    DisableProfiler: DisableProfilerSchema,
    KeepAlivePeriodInSeconds: KeepAlivePeriodInSecondsSchema,
    OptionalVolumeSizeInGB: OptionalVolumeSizeInGBSchema,
    ProcessingInstanceType: ProcessingInstanceTypeSchema,
    ProfilerConfigForUpdate: ProfilerConfigForUpdateSchema,
    ProfilerRuleConfiguration: ProfilerRuleConfigurationSchema,
    ProfilerRuleConfigurations: ProfilerRuleConfigurationsSchema,
    ProfilingIntervalInMilliseconds: ProfilingIntervalInMillisecondsSchema,
    ProfilingParameters: ProfilingParametersSchema,
    ResourceConfigForUpdate: ResourceConfigForUpdateSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    RuleConfigurationName: RuleConfigurationNameSchema,
    RuleParameters: RuleParametersSchema,
    S3Uri: S3UriSchema,
    TrainingJobArn: TrainingJobArnSchema,
    TrainingJobName: TrainingJobNameSchema,
    UpdateTrainingJobRequest: UpdateTrainingJobRequestSchema,
    UpdateTrainingJobResponse: UpdateTrainingJobResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateTrainingJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdatetrainingjobModel.UpdateTrainingJobHeaders,
    body: 'UpdateTrainingJobRequest',
    response: { 200: 'UpdateTrainingJobResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Update a model training job to request a new Debugger profiling configuration or to change warm pool retention length.',
      operationId: 'UpdateTrainingJob',
    },
  })
