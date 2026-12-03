import { Elysia } from 'elysia'
import {
  ContextArnSchema,
  ContextSourceSchema,
  DescribeContextRequestSchema,
  DescribeContextResponseSchema,
  ExperimentDescriptionSchema,
  ExperimentEntityNameSchema,
  ExperimentEntityNameOrArnSchema,
  IamIdentitySchema,
  LineageEntityParametersSchema,
  LineageGroupArnSchema,
  ResourceNotFoundSchema,
  StringSchema,
  String2048Schema,
  String256Schema,
  StringParameterValueSchema,
  TimestampSchema,
  UserContextSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribecontextModel } from './model'

export const xAmzTargetSagemakerDescribecontext = new Elysia()
  .model({
    ContextArn: ContextArnSchema,
    ContextSource: ContextSourceSchema,
    DescribeContextRequest: DescribeContextRequestSchema,
    DescribeContextResponse: DescribeContextResponseSchema,
    ExperimentDescription: ExperimentDescriptionSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ExperimentEntityNameOrArn: ExperimentEntityNameOrArnSchema,
    IamIdentity: IamIdentitySchema,
    LineageEntityParameters: LineageEntityParametersSchema,
    LineageGroupArn: LineageGroupArnSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    String: StringSchema,
    String2048: String2048Schema,
    String256: String256Schema,
    StringParameterValue: StringParameterValueSchema,
    Timestamp: TimestampSchema,
    UserContext: UserContextSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeContext', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribecontextModel.DescribeContextHeaders,
    body: 'DescribeContextRequest',
    response: { 200: 'DescribeContextResponse', 480: 'ResourceNotFound' },
    detail: { tags: [], description: 'Describes a context.', operationId: 'DescribeContext' },
  })
