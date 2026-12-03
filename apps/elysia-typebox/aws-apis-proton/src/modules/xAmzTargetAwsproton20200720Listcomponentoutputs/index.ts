import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EmptyNextTokenSchema,
  InternalServerExceptionSchema,
  ListComponentOutputsInputSchema,
  ListComponentOutputsOutputSchema,
  OutputSchema,
  OutputKeySchema,
  OutputValueStringSchema,
  OutputsListSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720ListcomponentoutputsModel } from './model'

export const xAmzTargetAwsproton20200720Listcomponentoutputs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EmptyNextToken: EmptyNextTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListComponentOutputsInput: ListComponentOutputsInputSchema,
    ListComponentOutputsOutput: ListComponentOutputsOutputSchema,
    Output: OutputSchema,
    OutputKey: OutputKeySchema,
    OutputValueString: OutputValueStringSchema,
    OutputsList: OutputsListSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.ListComponentOutputs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsproton20200720ListcomponentoutputsModel.ListComponentOutputsQuery,
    headers: XAmzTargetAwsproton20200720ListcomponentoutputsModel.ListComponentOutputsHeaders,
    body: 'ListComponentOutputsInput',
    response: {
      200: 'ListComponentOutputsOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Get a list of component Infrastructure as Code (IaC) outputs.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
      operationId: 'ListComponentOutputs',
    },
  })
