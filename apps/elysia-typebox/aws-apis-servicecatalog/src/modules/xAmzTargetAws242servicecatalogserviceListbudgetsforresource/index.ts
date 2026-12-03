import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  BudgetDetailSchema,
  BudgetNameSchema,
  BudgetsSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ListBudgetsForResourceInputSchema,
  ListBudgetsForResourceOutputSchema,
  PageSizeSchema,
  PageTokenSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListbudgetsforresourceModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListbudgetsforresource = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    BudgetDetail: BudgetDetailSchema,
    BudgetName: BudgetNameSchema,
    Budgets: BudgetsSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ListBudgetsForResourceInput: ListBudgetsForResourceInputSchema,
    ListBudgetsForResourceOutput: ListBudgetsForResourceOutputSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAws242servicecatalogserviceListbudgetsforresourceModel.ListBudgetsForResourceQuery,
      headers:
        XAmzTargetAws242servicecatalogserviceListbudgetsforresourceModel.ListBudgetsForResourceHeaders,
      body: 'ListBudgetsForResourceInput',
      response: {
        200: 'ListBudgetsForResourceOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description: 'Lists all the budgets associated to the specified resource.',
        operationId: 'ListBudgetsForResource',
      },
    },
  )
