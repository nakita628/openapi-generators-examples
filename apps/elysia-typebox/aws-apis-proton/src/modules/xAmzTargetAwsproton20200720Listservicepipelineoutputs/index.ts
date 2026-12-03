import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EmptyNextTokenSchema,
  InternalServerExceptionSchema,
  ListServicePipelineOutputsInputSchema,
  ListServicePipelineOutputsOutputSchema,
  OutputSchema,
  OutputKeySchema,
  OutputValueStringSchema,
  OutputsListSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720ListservicepipelineoutputsModel } from './model'

export const xAmzTargetAwsproton20200720Listservicepipelineoutputs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EmptyNextToken: EmptyNextTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListServicePipelineOutputsInput: ListServicePipelineOutputsInputSchema,
    ListServicePipelineOutputsOutput: ListServicePipelineOutputsOutputSchema,
    Output: OutputSchema,
    OutputKey: OutputKeySchema,
    OutputValueString: OutputValueStringSchema,
    OutputsList: OutputsListSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.ListServicePipelineOutputs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsproton20200720ListservicepipelineoutputsModel.ListServicePipelineOutputsQuery,
      headers:
        XAmzTargetAwsproton20200720ListservicepipelineoutputsModel.ListServicePipelineOutputsHeaders,
      body: 'ListServicePipelineOutputsInput',
      response: {
        200: 'ListServicePipelineOutputsOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Get a list of service pipeline Infrastructure as Code (IaC) outputs.',
        operationId: 'ListServicePipelineOutputs',
      },
    },
  )
