import { Elysia } from 'elysia'
import {
  AccessStatusSchema,
  GetAWSOrganizationsAccessStatusInputSchema,
  GetAWSOrganizationsAccessStatusOutputSchema,
  OperationNotSupportedExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceGetawsorganizationsaccessstatusModel } from './model'

export const xAmzTargetAws242servicecatalogserviceGetawsorganizationsaccessstatus = new Elysia()
  .model({
    AccessStatus: AccessStatusSchema,
    GetAWSOrganizationsAccessStatusInput: GetAWSOrganizationsAccessStatusInputSchema,
    GetAWSOrganizationsAccessStatusOutput: GetAWSOrganizationsAccessStatusOutputSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceGetawsorganizationsaccessstatusModel.GetAWSOrganizationsAccessStatusHeaders,
      body: 'GetAWSOrganizationsAccessStatusInput',
      response: {
        200: 'GetAWSOrganizationsAccessStatusOutput',
        480: 'ResourceNotFoundException',
        481: 'OperationNotSupportedException',
      },
      detail: {
        tags: [],
        description:
          'Get the Access Status for Organizations portfolio share feature. This API can only be called by the management account in the organization or by a delegated admin.',
        operationId: 'GetAWSOrganizationsAccessStatus',
      },
    },
  )
