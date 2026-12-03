import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  DescribeServiceActionExecutionParametersInputSchema,
  DescribeServiceActionExecutionParametersOutputSchema,
  ExecutionParameterSchema,
  ExecutionParameterKeySchema,
  ExecutionParameterTypeSchema,
  ExecutionParameterValueSchema,
  ExecutionParameterValueListSchema,
  ExecutionParametersSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDescribeserviceactionexecutionparametersModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDescribeserviceactionexecutionparameters =
  new Elysia()
    .model({
      AcceptLanguage: AcceptLanguageSchema,
      DescribeServiceActionExecutionParametersInput:
        DescribeServiceActionExecutionParametersInputSchema,
      DescribeServiceActionExecutionParametersOutput:
        DescribeServiceActionExecutionParametersOutputSchema,
      ExecutionParameter: ExecutionParameterSchema,
      ExecutionParameterKey: ExecutionParameterKeySchema,
      ExecutionParameterType: ExecutionParameterTypeSchema,
      ExecutionParameterValue: ExecutionParameterValueSchema,
      ExecutionParameterValueList: ExecutionParameterValueListSchema,
      ExecutionParameters: ExecutionParametersSchema,
      Id: IdSchema,
      InvalidParametersException: InvalidParametersExceptionSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAws242servicecatalogserviceDescribeserviceactionexecutionparametersModel.DescribeServiceActionExecutionParametersHeaders,
        body: 'DescribeServiceActionExecutionParametersInput',
        response: {
          200: 'DescribeServiceActionExecutionParametersOutput',
          480: 'InvalidParametersException',
          481: 'ResourceNotFoundException',
        },
        detail: {
          tags: [],
          description:
            'Finds the default parameters for a specific self-service action on a specific provisioned product and returns a map of the results to the user.',
          operationId: 'DescribeServiceActionExecutionParameters',
        },
      },
    )
