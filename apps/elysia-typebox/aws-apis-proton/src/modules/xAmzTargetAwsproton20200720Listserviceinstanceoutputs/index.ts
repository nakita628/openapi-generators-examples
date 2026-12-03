import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EmptyNextTokenSchema,
  InternalServerExceptionSchema,
  ListServiceInstanceOutputsInputSchema,
  ListServiceInstanceOutputsOutputSchema,
  OutputSchema,
  OutputKeySchema,
  OutputValueStringSchema,
  OutputsListSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720ListserviceinstanceoutputsModel } from './model'

export const xAmzTargetAwsproton20200720Listserviceinstanceoutputs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EmptyNextToken: EmptyNextTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListServiceInstanceOutputsInput: ListServiceInstanceOutputsInputSchema,
    ListServiceInstanceOutputsOutput: ListServiceInstanceOutputsOutputSchema,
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
    '/#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsproton20200720ListserviceinstanceoutputsModel.ListServiceInstanceOutputsQuery,
      headers:
        XAmzTargetAwsproton20200720ListserviceinstanceoutputsModel.ListServiceInstanceOutputsHeaders,
      body: 'ListServiceInstanceOutputsInput',
      response: {
        200: 'ListServiceInstanceOutputsOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Get a list service of instance Infrastructure as Code (IaC) outputs.',
        operationId: 'ListServiceInstanceOutputs',
      },
    },
  )
