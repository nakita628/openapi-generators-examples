import { Elysia } from 'elysia'
import {
  DisableAWSOrganizationsAccessInputSchema,
  DisableAWSOrganizationsAccessOutputSchema,
  InvalidStateExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDisableawsorganizationsaccessModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDisableawsorganizationsaccess = new Elysia()
  .model({
    DisableAWSOrganizationsAccessInput: DisableAWSOrganizationsAccessInputSchema,
    DisableAWSOrganizationsAccessOutput: DisableAWSOrganizationsAccessOutputSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDisableawsorganizationsaccessModel.DisableAWSOrganizationsAccessHeaders,
      body: 'DisableAWSOrganizationsAccessInput',
      response: {
        200: 'DisableAWSOrganizationsAccessOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidStateException',
        482: 'OperationNotSupportedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Disable portfolio sharing through the Organizations service. This command will not delete your current shares, but prevents you from creating new shares throughout your organization. Current shares are not kept in sync with your organization structure if the structure changes after calling this API. Only the management account in the organization can call this API.</p> <p>You cannot call this API if there are active delegated administrators in the organization.</p> <p>Note that a delegated administrator is not authorized to invoke <code>DisableAWSOrganizationsAccess</code>.</p> <important> <p>If you share an Service Catalog portfolio in an organization within Organizations, and then disable Organizations access for Service Catalog, the portfolio access permissions will not sync with the latest changes to the organization structure. Specifically, accounts that you removed from the organization after disabling Service Catalog access will retain access to the previously shared portfolio.</p> </important>',
        operationId: 'DisableAWSOrganizationsAccess',
      },
    },
  )
