import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  DisassociatePrincipalFromPortfolioInputSchema,
  DisassociatePrincipalFromPortfolioOutputSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  PrincipalARNSchema,
  PrincipalTypeSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDisassociateprincipalfromportfolioModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDisassociateprincipalfromportfolio = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    DisassociatePrincipalFromPortfolioInput: DisassociatePrincipalFromPortfolioInputSchema,
    DisassociatePrincipalFromPortfolioOutput: DisassociatePrincipalFromPortfolioOutputSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    PrincipalARN: PrincipalARNSchema,
    PrincipalType: PrincipalTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDisassociateprincipalfromportfolioModel.DisassociatePrincipalFromPortfolioHeaders,
      body: 'DisassociatePrincipalFromPortfolioInput',
      response: {
        200: 'DisassociatePrincipalFromPortfolioOutput',
        480: 'InvalidParametersException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          '<p>Disassociates a previously associated principal ARN from a specified portfolio.</p> <p>The <code>PrincipalType</code> and <code>PrincipalARN</code> must match the <code>AssociatePrincipalWithPortfolio</code> call request details. For example, to disassociate an association created with a <code>PrincipalARN</code> of <code>PrincipalType</code> IAM you must use the <code>PrincipalType</code> IAM when calling <code>DisassociatePrincipalFromPortfolio</code>. </p> <p>For portfolios that have been shared with principal name sharing enabled: after disassociating a principal, share recipient accounts will no longer be able to provision products in this portfolio using a role matching the name of the associated principal. </p>',
        operationId: 'DisassociatePrincipalFromPortfolio',
      },
    },
  )
