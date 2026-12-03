import { Elysia } from 'elysia'
import {
  DescribeTrialRequestSchema,
  DescribeTrialResponseSchema,
  ExperimentEntityNameSchema,
  IamIdentitySchema,
  MetadataPropertiesSchema,
  MetadataPropertyValueSchema,
  ResourceNotFoundSchema,
  SourceTypeSchema,
  StringSchema,
  TimestampSchema,
  TrialArnSchema,
  TrialSourceSchema,
  TrialSourceArnSchema,
  UserContextSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribetrialModel } from './model'

export const xAmzTargetSagemakerDescribetrial = new Elysia()
  .model({
    DescribeTrialRequest: DescribeTrialRequestSchema,
    DescribeTrialResponse: DescribeTrialResponseSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    IamIdentity: IamIdentitySchema,
    MetadataProperties: MetadataPropertiesSchema,
    MetadataPropertyValue: MetadataPropertyValueSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SourceType: SourceTypeSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    TrialArn: TrialArnSchema,
    TrialSource: TrialSourceSchema,
    TrialSourceArn: TrialSourceArnSchema,
    UserContext: UserContextSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeTrial', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribetrialModel.DescribeTrialHeaders,
    body: 'DescribeTrialRequest',
    response: { 200: 'DescribeTrialResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: "Provides a list of a trial's properties.",
      operationId: 'DescribeTrial',
    },
  })
