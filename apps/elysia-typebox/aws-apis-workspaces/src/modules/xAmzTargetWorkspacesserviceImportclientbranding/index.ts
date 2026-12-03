import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientEmailSchema,
  ClientLoginMessageSchema,
  ClientUrlSchema,
  DefaultClientBrandingAttributesSchema,
  DefaultImportClientBrandingAttributesSchema,
  DefaultLogoSchema,
  DirectoryIdSchema,
  ImportClientBrandingRequestSchema,
  ImportClientBrandingResultSchema,
  InvalidParameterValuesExceptionSchema,
  Ios2XLogoSchema,
  Ios3XLogoSchema,
  IosClientBrandingAttributesSchema,
  IosImportClientBrandingAttributesSchema,
  IosLogoSchema,
  LoginMessageSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceImportclientbrandingModel } from './model'

export const xAmzTargetWorkspacesserviceImportclientbranding = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientEmail: ClientEmailSchema,
    ClientLoginMessage: ClientLoginMessageSchema,
    ClientUrl: ClientUrlSchema,
    DefaultClientBrandingAttributes: DefaultClientBrandingAttributesSchema,
    DefaultImportClientBrandingAttributes: DefaultImportClientBrandingAttributesSchema,
    DefaultLogo: DefaultLogoSchema,
    DirectoryId: DirectoryIdSchema,
    ImportClientBrandingRequest: ImportClientBrandingRequestSchema,
    ImportClientBrandingResult: ImportClientBrandingResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    Ios2XLogo: Ios2XLogoSchema,
    Ios3XLogo: Ios3XLogoSchema,
    IosClientBrandingAttributes: IosClientBrandingAttributesSchema,
    IosImportClientBrandingAttributes: IosImportClientBrandingAttributesSchema,
    IosLogo: IosLogoSchema,
    LoginMessage: LoginMessageSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.ImportClientBranding', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceImportclientbrandingModel.ImportClientBrandingHeaders,
    body: 'ImportClientBrandingRequest',
    response: {
      200: 'ImportClientBrandingResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceLimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        "<p>Imports client branding. Client branding allows you to customize your WorkSpace's client login portal. You can tailor your login portal company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in.</p> <p>After you import client branding, the default branding experience for the specified platform type is replaced with the imported experience</p> <note> <ul> <li> <p>You must specify at least one platform type when importing client branding.</p> </li> <li> <p>You can import up to 6 MB of data with each request. If your request exceeds this limit, you can import client branding for different platform types using separate requests.</p> </li> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify only one parameter for each platform type, but not both.</p> </li> <li> <p>Imported data can take up to a minute to appear in the WorkSpaces client.</p> </li> </ul> </note>",
      operationId: 'ImportClientBranding',
    },
  })
