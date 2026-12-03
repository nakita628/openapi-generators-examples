import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EmptyNextTokenSchema,
  InternalServerExceptionSchema,
  ListEnvironmentOutputsInputSchema,
  ListEnvironmentOutputsOutputSchema,
  OutputSchema,
  OutputKeySchema,
  OutputValueStringSchema,
  OutputsListSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720ListenvironmentoutputsModel } from './model'

export const xAmzTargetAwsproton20200720Listenvironmentoutputs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EmptyNextToken: EmptyNextTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListEnvironmentOutputsInput: ListEnvironmentOutputsInputSchema,
    ListEnvironmentOutputsOutput: ListEnvironmentOutputsOutputSchema,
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
    '/#X-Amz-Target=AwsProton20200720.ListEnvironmentOutputs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwsproton20200720ListenvironmentoutputsModel.ListEnvironmentOutputsQuery,
      headers: XAmzTargetAwsproton20200720ListenvironmentoutputsModel.ListEnvironmentOutputsHeaders,
      body: 'ListEnvironmentOutputsInput',
      response: {
        200: 'ListEnvironmentOutputsOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'List the infrastructure as code outputs for your environment.',
        operationId: 'ListEnvironmentOutputs',
      },
    },
  )
