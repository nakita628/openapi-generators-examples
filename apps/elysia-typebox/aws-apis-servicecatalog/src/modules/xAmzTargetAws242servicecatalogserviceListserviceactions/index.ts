import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ListServiceActionsInputSchema,
  ListServiceActionsOutputSchema,
  PageSizeSchema,
  PageTokenSchema,
  ServiceActionDefinitionTypeSchema,
  ServiceActionDescriptionSchema,
  ServiceActionNameSchema,
  ServiceActionSummariesSchema,
  ServiceActionSummarySchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListserviceactionsModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListserviceactions = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ListServiceActionsInput: ListServiceActionsInputSchema,
    ListServiceActionsOutput: ListServiceActionsOutputSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    ServiceActionDefinitionType: ServiceActionDefinitionTypeSchema,
    ServiceActionDescription: ServiceActionDescriptionSchema,
    ServiceActionName: ServiceActionNameSchema,
    ServiceActionSummaries: ServiceActionSummariesSchema,
    ServiceActionSummary: ServiceActionSummarySchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAws242servicecatalogserviceListserviceactionsModel.ListServiceActionsQuery,
      headers:
        XAmzTargetAws242servicecatalogserviceListserviceactionsModel.ListServiceActionsHeaders,
      body: 'ListServiceActionsInput',
      response: { 200: 'ListServiceActionsOutput', 480: 'InvalidParametersException' },
      detail: {
        tags: [],
        description: 'Lists all self-service actions.',
        operationId: 'ListServiceActions',
      },
    },
  )
