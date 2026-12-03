import { Elysia, t } from 'elysia'
import {
  DeleteOrganizationConformancePackRequestSchema,
  NoSuchOrganizationConformancePackExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  OrganizationConformancePackNameSchema,
  ResourceInUseExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDeleteorganizationconformancepackModel } from './model'

export const xAmzTargetStarlingdoveserviceDeleteorganizationconformancepack = new Elysia()
  .model({
    DeleteOrganizationConformancePackRequest: DeleteOrganizationConformancePackRequestSchema,
    NoSuchOrganizationConformancePackException: NoSuchOrganizationConformancePackExceptionSchema,
    OrganizationAccessDeniedException: OrganizationAccessDeniedExceptionSchema,
    OrganizationConformancePackName: OrganizationConformancePackNameSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DeleteOrganizationConformancePack',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceDeleteorganizationconformancepackModel.DeleteOrganizationConformancePackHeaders,
      body: 'DeleteOrganizationConformancePackRequest',
      response: {
        200: t.Void(),
        480: 'NoSuchOrganizationConformancePackException',
        481: 'ResourceInUseException',
        482: 'OrganizationAccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes the specified organization conformance pack and all of the Config rules and remediation actions from all member accounts in that organization. </p> <p> Only a management account or a delegated administrator account can delete an organization conformance pack. When calling this API with a delegated administrator, you must ensure Organizations <code>ListDelegatedAdministrator</code> permissions are added.</p> <p>Config sets the state of a conformance pack to DELETE_IN_PROGRESS until the deletion is complete. You cannot update a conformance pack while it is in this state. </p>',
        operationId: 'DeleteOrganizationConformancePack',
      },
    },
  )
