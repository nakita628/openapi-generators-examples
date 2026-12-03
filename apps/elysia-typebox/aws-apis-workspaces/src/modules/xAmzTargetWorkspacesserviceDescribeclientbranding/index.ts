import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientEmailSchema,
  ClientLoginMessageSchema,
  ClientUrlSchema,
  DefaultClientBrandingAttributesSchema,
  DescribeClientBrandingRequestSchema,
  DescribeClientBrandingResultSchema,
  DirectoryIdSchema,
  InvalidParameterValuesExceptionSchema,
  IosClientBrandingAttributesSchema,
  LoginMessageSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDescribeclientbrandingModel } from './model'

export const xAmzTargetWorkspacesserviceDescribeclientbranding = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientEmail: ClientEmailSchema,
    ClientLoginMessage: ClientLoginMessageSchema,
    ClientUrl: ClientUrlSchema,
    DefaultClientBrandingAttributes: DefaultClientBrandingAttributesSchema,
    DescribeClientBrandingRequest: DescribeClientBrandingRequestSchema,
    DescribeClientBrandingResult: DescribeClientBrandingResultSchema,
    DirectoryId: DirectoryIdSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    IosClientBrandingAttributes: IosClientBrandingAttributesSchema,
    LoginMessage: LoginMessageSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DescribeClientBranding', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceDescribeclientbrandingModel.DescribeClientBrandingHeaders,
    body: 'DescribeClientBrandingRequest',
    response: {
      200: 'DescribeClientBrandingResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified client branding. Client branding allows you to customize the log in page of various device types for your users. You can add your company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in.</p> <note> <p>Only device types that have branding information configured will be shown in the response.</p> </note>',
      operationId: 'DescribeClientBranding',
    },
  })
