import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AccountIdSchema,
  DeletePortfolioShareInputSchema,
  DeletePortfolioShareOutputSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  InvalidStateExceptionSchema,
  OperationNotSupportedExceptionSchema,
  OrganizationNodeSchema,
  OrganizationNodeTypeSchema,
  OrganizationNodeValueSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDeleteportfolioshareModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDeleteportfolioshare = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    AccountId: AccountIdSchema,
    DeletePortfolioShareInput: DeletePortfolioShareInputSchema,
    DeletePortfolioShareOutput: DeletePortfolioShareOutputSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    OrganizationNode: OrganizationNodeSchema,
    OrganizationNodeType: OrganizationNodeTypeSchema,
    OrganizationNodeValue: OrganizationNodeValueSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDeleteportfolioshareModel.DeletePortfolioShareHeaders,
      body: 'DeletePortfolioShareInput',
      response: {
        200: 'DeletePortfolioShareOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
        482: 'OperationNotSupportedException',
        483: 'InvalidStateException',
      },
      detail: {
        tags: [],
        description:
          '<p>Stops sharing the specified portfolio with the specified account or organization node. Shares to an organization node can only be deleted by the management account of an organization or by a delegated administrator.</p> <p>Note that if a delegated admin is de-registered, portfolio shares created from that account are removed.</p>',
        operationId: 'DeletePortfolioShare',
      },
    },
  )
