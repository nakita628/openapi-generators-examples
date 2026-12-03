import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  ListOrganizationPortfolioAccessInputSchema,
  ListOrganizationPortfolioAccessOutputSchema,
  OperationNotSupportedExceptionSchema,
  OrganizationNodeSchema,
  OrganizationNodeTypeSchema,
  OrganizationNodeValueSchema,
  OrganizationNodesSchema,
  PageSizeSchema,
  PageTokenSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListorganizationportfolioaccessModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListorganizationportfolioaccess = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    ListOrganizationPortfolioAccessInput: ListOrganizationPortfolioAccessInputSchema,
    ListOrganizationPortfolioAccessOutput: ListOrganizationPortfolioAccessOutputSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    OrganizationNode: OrganizationNodeSchema,
    OrganizationNodeType: OrganizationNodeTypeSchema,
    OrganizationNodeValue: OrganizationNodeValueSchema,
    OrganizationNodes: OrganizationNodesSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAws242servicecatalogserviceListorganizationportfolioaccessModel.ListOrganizationPortfolioAccessQuery,
      headers:
        XAmzTargetAws242servicecatalogserviceListorganizationportfolioaccessModel.ListOrganizationPortfolioAccessHeaders,
      body: 'ListOrganizationPortfolioAccessInput',
      response: {
        200: 'ListOrganizationPortfolioAccessOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParametersException',
        482: 'OperationNotSupportedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists the organization nodes that have access to the specified portfolio. This API can only be called by the management account in the organization or by a delegated admin.</p> <p>If a delegated admin is de-registered, they can no longer perform this operation.</p>',
        operationId: 'ListOrganizationPortfolioAccess',
      },
    },
  )
