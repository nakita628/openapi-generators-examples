import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AccountIdSchema,
  ConstraintDescriptionSchema,
  ConstraintDetailSchema,
  ConstraintDetailsSchema,
  ConstraintTypeSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ListConstraintsForPortfolioInputSchema,
  ListConstraintsForPortfolioOutputSchema,
  PageSizeSchema,
  PageTokenSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListconstraintsforportfolioModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListconstraintsforportfolio = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    AccountId: AccountIdSchema,
    ConstraintDescription: ConstraintDescriptionSchema,
    ConstraintDetail: ConstraintDetailSchema,
    ConstraintDetails: ConstraintDetailsSchema,
    ConstraintType: ConstraintTypeSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ListConstraintsForPortfolioInput: ListConstraintsForPortfolioInputSchema,
    ListConstraintsForPortfolioOutput: ListConstraintsForPortfolioOutputSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAws242servicecatalogserviceListconstraintsforportfolioModel.ListConstraintsForPortfolioQuery,
      headers:
        XAmzTargetAws242servicecatalogserviceListconstraintsforportfolioModel.ListConstraintsForPortfolioHeaders,
      body: 'ListConstraintsForPortfolioInput',
      response: {
        200: 'ListConstraintsForPortfolioOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description: 'Lists the constraints for the specified portfolio and product.',
        operationId: 'ListConstraintsForPortfolio',
      },
    },
  )
