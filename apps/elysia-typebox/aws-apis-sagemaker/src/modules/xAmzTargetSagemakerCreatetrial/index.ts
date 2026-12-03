import { Elysia } from 'elysia'
import {
  CreateTrialRequestSchema,
  CreateTrialResponseSchema,
  ExperimentEntityNameSchema,
  MetadataPropertiesSchema,
  MetadataPropertyValueSchema,
  ResourceLimitExceededSchema,
  ResourceNotFoundSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TrialArnSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreatetrialModel } from './model'

export const xAmzTargetSagemakerCreatetrial = new Elysia()
  .model({
    CreateTrialRequest: CreateTrialRequestSchema,
    CreateTrialResponse: CreateTrialResponseSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    MetadataProperties: MetadataPropertiesSchema,
    MetadataPropertyValue: MetadataPropertyValueSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TrialArn: TrialArnSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateTrial', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreatetrialModel.CreateTrialHeaders,
    body: 'CreateTrialRequest',
    response: { 200: 'CreateTrialResponse', 480: 'ResourceNotFound', 481: 'ResourceLimitExceeded' },
    detail: {
      tags: [],
      description:
        '<p>Creates an SageMaker <i>trial</i>. A trial is a set of steps called <i>trial components</i> that produce a machine learning model. A trial is part of a single SageMaker <i>experiment</i>.</p> <p>When you use SageMaker Studio or the SageMaker Python SDK, all experiments, trials, and trial components are automatically tracked, logged, and indexed. When you use the Amazon Web Services SDK for Python (Boto), you must use the logging APIs provided by the SDK.</p> <p>You can add tags to a trial and then use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html">Search</a> API to search for the tags.</p> <p>To get a list of all your trials, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListTrials.html">ListTrials</a> API. To view a trial\'s properties, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeTrial.html">DescribeTrial</a> API. To create a trial component, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrialComponent.html">CreateTrialComponent</a> API.</p>',
      operationId: 'CreateTrial',
    },
  })
