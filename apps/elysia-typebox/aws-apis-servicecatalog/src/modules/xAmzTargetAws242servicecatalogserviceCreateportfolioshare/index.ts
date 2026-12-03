import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AccountIdSchema,
  BooleanSchema,
  CreatePortfolioShareInputSchema,
  CreatePortfolioShareOutputSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  InvalidStateExceptionSchema,
  LimitExceededExceptionSchema,
  OperationNotSupportedExceptionSchema,
  OrganizationNodeSchema,
  OrganizationNodeTypeSchema,
  OrganizationNodeValueSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceCreateportfolioshareModel } from './model'

export const xAmzTargetAws242servicecatalogserviceCreateportfolioshare = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    AccountId: AccountIdSchema,
    Boolean: BooleanSchema,
    CreatePortfolioShareInput: CreatePortfolioShareInputSchema,
    CreatePortfolioShareOutput: CreatePortfolioShareOutputSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    OrganizationNode: OrganizationNodeSchema,
    OrganizationNodeType: OrganizationNodeTypeSchema,
    OrganizationNodeValue: OrganizationNodeValueSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceCreateportfolioshareModel.CreatePortfolioShareHeaders,
      body: 'CreatePortfolioShareInput',
      response: {
        200: 'CreatePortfolioShareOutput',
        480: 'ResourceNotFoundException',
        481: 'LimitExceededException',
        482: 'InvalidParametersException',
        483: 'OperationNotSupportedException',
        484: 'InvalidStateException',
      },
      detail: {
        tags: [],
        description:
          "<p>Shares the specified portfolio with the specified account or organization node. Shares to an organization node can only be created by the management account of an organization or by a delegated administrator. You can share portfolios to an organization, an organizational unit, or a specific account.</p> <p>Note that if a delegated admin is de-registered, they can no longer create portfolio shares.</p> <p> <code>AWSOrganizationsAccess</code> must be enabled in order to create a portfolio share to an organization node.</p> <p>You can't share a shared resource, including portfolios that contain a shared product.</p> <p>If the portfolio share with the specified account or organization node already exists, this action will have no effect and will not return an error. To update an existing share, you must use the <code> UpdatePortfolioShare</code> API instead. </p> <note> <p>When you associate a principal with portfolio, a potential privilege escalation path may occur when that portfolio is then shared with other accounts. For a user in a recipient account who is <i>not</i> an Service Catalog Admin, but still has the ability to create Principals (Users/Groups/Roles), that user could create a role that matches a principal name association for the portfolio. Although this user may not know which principal names are associated through Service Catalog, they may be able to guess the user. If this potential escalation path is a concern, then Service Catalog recommends using <code>PrincipalType</code> as <code>IAM</code>. With this configuration, the <code>PrincipalARN</code> must already exist in the recipient account before it can be associated. </p> </note>",
        operationId: 'CreatePortfolioShare',
      },
    },
  )
