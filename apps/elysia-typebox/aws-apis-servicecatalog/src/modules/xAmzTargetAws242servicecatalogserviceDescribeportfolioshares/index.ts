import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DescribePortfolioShareTypeSchema,
  DescribePortfolioSharesInputSchema,
  DescribePortfolioSharesOutputSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  PageSizeMax100Schema,
  PageTokenSchema,
  PortfolioShareDetailSchema,
  PortfolioShareDetailsSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDescribeportfoliosharesModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDescribeportfolioshares = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DescribePortfolioShareType: DescribePortfolioShareTypeSchema,
    DescribePortfolioSharesInput: DescribePortfolioSharesInputSchema,
    DescribePortfolioSharesOutput: DescribePortfolioSharesOutputSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    PageSizeMax100: PageSizeMax100Schema,
    PageToken: PageTokenSchema,
    PortfolioShareDetail: PortfolioShareDetailSchema,
    PortfolioShareDetails: PortfolioShareDetailsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAws242servicecatalogserviceDescribeportfoliosharesModel.DescribePortfolioSharesQuery,
      headers:
        XAmzTargetAws242servicecatalogserviceDescribeportfoliosharesModel.DescribePortfolioSharesHeaders,
      body: 'DescribePortfolioSharesInput',
      response: {
        200: 'DescribePortfolioSharesOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a summary of each of the portfolio shares that were created for the specified portfolio.</p> <p>You can use this API to determine which accounts or organizational nodes this portfolio have been shared, whether the recipient entity has imported the share, and whether TagOptions are included with the share.</p> <p>The <code>PortfolioId</code> and <code>Type</code> parameters are both required.</p>',
        operationId: 'DescribePortfolioShares',
      },
    },
  )
