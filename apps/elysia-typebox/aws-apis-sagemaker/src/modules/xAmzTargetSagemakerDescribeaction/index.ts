import { Elysia } from 'elysia'
import {
  ActionArnSchema,
  ActionSourceSchema,
  ActionStatusSchema,
  DescribeActionRequestSchema,
  DescribeActionResponseSchema,
  ExperimentDescriptionSchema,
  ExperimentEntityNameSchema,
  ExperimentEntityNameOrArnSchema,
  IamIdentitySchema,
  LineageEntityParametersSchema,
  LineageGroupArnSchema,
  MetadataPropertiesSchema,
  MetadataPropertyValueSchema,
  ResourceNotFoundSchema,
  StringSchema,
  String2048Schema,
  String256Schema,
  StringParameterValueSchema,
  TimestampSchema,
  UserContextSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribeactionModel } from './model'

export const xAmzTargetSagemakerDescribeaction = new Elysia()
  .model({
    ActionArn: ActionArnSchema,
    ActionSource: ActionSourceSchema,
    ActionStatus: ActionStatusSchema,
    DescribeActionRequest: DescribeActionRequestSchema,
    DescribeActionResponse: DescribeActionResponseSchema,
    ExperimentDescription: ExperimentDescriptionSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ExperimentEntityNameOrArn: ExperimentEntityNameOrArnSchema,
    IamIdentity: IamIdentitySchema,
    LineageEntityParameters: LineageEntityParametersSchema,
    LineageGroupArn: LineageGroupArnSchema,
    MetadataProperties: MetadataPropertiesSchema,
    MetadataPropertyValue: MetadataPropertyValueSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    String: StringSchema,
    String2048: String2048Schema,
    String256: String256Schema,
    StringParameterValue: StringParameterValueSchema,
    Timestamp: TimestampSchema,
    UserContext: UserContextSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeAction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribeactionModel.DescribeActionHeaders,
    body: 'DescribeActionRequest',
    response: { 200: 'DescribeActionResponse', 480: 'ResourceNotFound' },
    detail: { tags: [], description: 'Describes an action.', operationId: 'DescribeAction' },
  })
