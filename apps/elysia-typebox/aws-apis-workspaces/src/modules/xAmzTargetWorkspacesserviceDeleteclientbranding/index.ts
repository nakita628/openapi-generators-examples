import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientDeviceTypeSchema,
  ClientDeviceTypeListSchema,
  DeleteClientBrandingRequestSchema,
  DeleteClientBrandingResultSchema,
  DirectoryIdSchema,
  InvalidParameterValuesExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDeleteclientbrandingModel } from './model'

export const xAmzTargetWorkspacesserviceDeleteclientbranding = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientDeviceType: ClientDeviceTypeSchema,
    ClientDeviceTypeList: ClientDeviceTypeListSchema,
    DeleteClientBrandingRequest: DeleteClientBrandingRequestSchema,
    DeleteClientBrandingResult: DeleteClientBrandingResultSchema,
    DirectoryId: DirectoryIdSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DeleteClientBranding', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceDeleteclientbrandingModel.DeleteClientBrandingHeaders,
    body: 'DeleteClientBrandingRequest',
    response: {
      200: 'DeleteClientBrandingResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes customized client branding. Client branding allows you to customize your WorkSpace's client login portal. You can tailor your login portal company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in.</p> <p>After you delete your customized client branding, your login portal reverts to the default client branding.</p>",
      operationId: 'DeleteClientBranding',
    },
  })
