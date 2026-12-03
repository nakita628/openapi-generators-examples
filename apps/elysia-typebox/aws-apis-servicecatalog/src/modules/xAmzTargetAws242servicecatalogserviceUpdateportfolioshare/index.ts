import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AccountIdSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  InvalidStateExceptionSchema,
  NullableBooleanSchema,
  OperationNotSupportedExceptionSchema,
  OrganizationNodeSchema,
  OrganizationNodeTypeSchema,
  OrganizationNodeValueSchema,
  ResourceNotFoundExceptionSchema,
  ShareStatusSchema,
  UpdatePortfolioShareInputSchema,
  UpdatePortfolioShareOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceUpdateportfolioshareModel } from './model'

export const xAmzTargetAws242servicecatalogserviceUpdateportfolioshare = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    AccountId: AccountIdSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    NullableBoolean: NullableBooleanSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    OrganizationNode: OrganizationNodeSchema,
    OrganizationNodeType: OrganizationNodeTypeSchema,
    OrganizationNodeValue: OrganizationNodeValueSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ShareStatus: ShareStatusSchema,
    UpdatePortfolioShareInput: UpdatePortfolioShareInputSchema,
    UpdatePortfolioShareOutput: UpdatePortfolioShareOutputSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceUpdateportfolioshareModel.UpdatePortfolioShareHeaders,
      body: 'UpdatePortfolioShareInput',
      response: {
        200: 'UpdatePortfolioShareOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
        482: 'OperationNotSupportedException',
        483: 'InvalidStateException',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates the specified portfolio share. You can use this API to enable or disable <code>TagOptions</code> sharing or Principal sharing for an existing portfolio share. </p> <p>The portfolio share cannot be updated if the <code>CreatePortfolioShare</code> operation is <code>IN_PROGRESS</code>, as the share is not available to recipient entities. In this case, you must wait for the portfolio share to be COMPLETED.</p> <p>You must provide the <code>accountId</code> or organization node in the input, but not both.</p> <p>If the portfolio is shared to both an external account and an organization node, and both shares need to be updated, you must invoke <code>UpdatePortfolioShare</code> separately for each share type. </p> <p>This API cannot be used for removing the portfolio share. You must use <code>DeletePortfolioShare</code> API for that action. </p> <note> <p>When you associate a principal with portfolio, a potential privilege escalation path may occur when that portfolio is then shared with other accounts. For a user in a recipient account who is <i>not</i> an Service Catalog Admin, but still has the ability to create Principals (Users/Groups/Roles), that user could create a role that matches a principal name association for the portfolio. Although this user may not know which principal names are associated through Service Catalog, they may be able to guess the user. If this potential escalation path is a concern, then Service Catalog recommends using <code>PrincipalType</code> as <code>IAM</code>. With this configuration, the <code>PrincipalARN</code> must already exist in the recipient account before it can be associated. </p> </note>',
        operationId: 'UpdatePortfolioShare',
      },
    },
  )
