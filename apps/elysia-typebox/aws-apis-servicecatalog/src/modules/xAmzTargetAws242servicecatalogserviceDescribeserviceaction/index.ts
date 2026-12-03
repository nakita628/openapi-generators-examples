import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  DescribeServiceActionInputSchema,
  DescribeServiceActionOutputSchema,
  IdSchema,
  ResourceNotFoundExceptionSchema,
  ServiceActionDefinitionMapSchema,
  ServiceActionDefinitionTypeSchema,
  ServiceActionDefinitionValueSchema,
  ServiceActionDescriptionSchema,
  ServiceActionDetailSchema,
  ServiceActionNameSchema,
  ServiceActionSummarySchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDescribeserviceactionModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDescribeserviceaction = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    DescribeServiceActionInput: DescribeServiceActionInputSchema,
    DescribeServiceActionOutput: DescribeServiceActionOutputSchema,
    Id: IdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceActionDefinitionMap: ServiceActionDefinitionMapSchema,
    ServiceActionDefinitionType: ServiceActionDefinitionTypeSchema,
    ServiceActionDefinitionValue: ServiceActionDefinitionValueSchema,
    ServiceActionDescription: ServiceActionDescriptionSchema,
    ServiceActionDetail: ServiceActionDetailSchema,
    ServiceActionName: ServiceActionNameSchema,
    ServiceActionSummary: ServiceActionSummarySchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDescribeserviceactionModel.DescribeServiceActionHeaders,
      body: 'DescribeServiceActionInput',
      response: { 200: 'DescribeServiceActionOutput', 480: 'ResourceNotFoundException' },
      detail: {
        tags: [],
        description: 'Describes a self-service action.',
        operationId: 'DescribeServiceAction',
      },
    },
  )
