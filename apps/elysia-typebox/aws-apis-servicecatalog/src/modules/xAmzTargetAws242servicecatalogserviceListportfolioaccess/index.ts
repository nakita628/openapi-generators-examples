import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AccountIdSchema,
  AccountIdsSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ListPortfolioAccessInputSchema,
  ListPortfolioAccessOutputSchema,
  PageSizeMax100Schema,
  PageTokenSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListportfolioaccessModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListportfolioaccess = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    AccountId: AccountIdSchema,
    AccountIds: AccountIdsSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ListPortfolioAccessInput: ListPortfolioAccessInputSchema,
    ListPortfolioAccessOutput: ListPortfolioAccessOutputSchema,
    PageSizeMax100: PageSizeMax100Schema,
    PageToken: PageTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAws242servicecatalogserviceListportfolioaccessModel.ListPortfolioAccessQuery,
      headers:
        XAmzTargetAws242servicecatalogserviceListportfolioaccessModel.ListPortfolioAccessHeaders,
      body: 'ListPortfolioAccessInput',
      response: {
        200: 'ListPortfolioAccessOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists the account IDs that have access to the specified portfolio.</p> <p>A delegated admin can list the accounts that have access to the shared portfolio. Note that if a delegated admin is de-registered, they can no longer perform this operation.</p>',
        operationId: 'ListPortfolioAccess',
      },
    },
  )
