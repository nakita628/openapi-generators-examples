import { Elysia } from 'elysia'
import {
  DescribeExperimentRequestSchema,
  DescribeExperimentResponseSchema,
  ExperimentArnSchema,
  ExperimentDescriptionSchema,
  ExperimentEntityNameSchema,
  ExperimentSourceSchema,
  ExperimentSourceArnSchema,
  IamIdentitySchema,
  ResourceNotFoundSchema,
  SourceTypeSchema,
  StringSchema,
  TimestampSchema,
  UserContextSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribeexperimentModel } from './model'

export const xAmzTargetSagemakerDescribeexperiment = new Elysia()
  .model({
    DescribeExperimentRequest: DescribeExperimentRequestSchema,
    DescribeExperimentResponse: DescribeExperimentResponseSchema,
    ExperimentArn: ExperimentArnSchema,
    ExperimentDescription: ExperimentDescriptionSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ExperimentSource: ExperimentSourceSchema,
    ExperimentSourceArn: ExperimentSourceArnSchema,
    IamIdentity: IamIdentitySchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SourceType: SourceTypeSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    UserContext: UserContextSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeExperiment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribeexperimentModel.DescribeExperimentHeaders,
    body: 'DescribeExperimentRequest',
    response: { 200: 'DescribeExperimentResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: "Provides a list of an experiment's properties.",
      operationId: 'DescribeExperiment',
    },
  })
