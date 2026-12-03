import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  DescribePortfolioShareStatusInputSchema,
  DescribePortfolioShareStatusOutputSchema,
  ErrorSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  MessageSchema,
  NamespacesSchema,
  OperationNotSupportedExceptionSchema,
  OrganizationNodeValueSchema,
  ResourceNotFoundExceptionSchema,
  ShareDetailsSchema,
  ShareErrorSchema,
  ShareErrorsSchema,
  ShareStatusSchema,
  SuccessfulSharesSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDescribeportfoliosharestatusModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDescribeportfoliosharestatus = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    DescribePortfolioShareStatusInput: DescribePortfolioShareStatusInputSchema,
    DescribePortfolioShareStatusOutput: DescribePortfolioShareStatusOutputSchema,
    Error: ErrorSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    Message: MessageSchema,
    Namespaces: NamespacesSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    OrganizationNodeValue: OrganizationNodeValueSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ShareDetails: ShareDetailsSchema,
    ShareError: ShareErrorSchema,
    ShareErrors: ShareErrorsSchema,
    ShareStatus: ShareStatusSchema,
    SuccessfulShares: SuccessfulSharesSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDescribeportfoliosharestatusModel.DescribePortfolioShareStatusHeaders,
      body: 'DescribePortfolioShareStatusInput',
      response: {
        200: 'DescribePortfolioShareStatusOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
        482: 'OperationNotSupportedException',
      },
      detail: {
        tags: [],
        description:
          'Gets the status of the specified portfolio share operation. This API can only be called by the management account in the organization or by a delegated admin.',
        operationId: 'DescribePortfolioShareStatus',
      },
    },
  )
