import { Elysia } from 'elysia'
import {
  DescribeRouterConfigurationRequestSchema,
  DescribeRouterConfigurationResponseSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  PlatformSchema,
  RouterConfigSchema,
  RouterTypeSchema,
  RouterTypeIdentifierSchema,
  SoftwareSchema,
  VendorSchema,
  VirtualInterfaceIdSchema,
  VirtualInterfaceNameSchema,
  XsltTemplateNameSchema,
  XsltTemplateNameForMacSecSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDescriberouterconfigurationModel } from './model'

export const xAmzTargetOvertureserviceDescriberouterconfiguration = new Elysia()
  .model({
    DescribeRouterConfigurationRequest: DescribeRouterConfigurationRequestSchema,
    DescribeRouterConfigurationResponse: DescribeRouterConfigurationResponseSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    Platform: PlatformSchema,
    RouterConfig: RouterConfigSchema,
    RouterType: RouterTypeSchema,
    RouterTypeIdentifier: RouterTypeIdentifierSchema,
    Software: SoftwareSchema,
    Vendor: VendorSchema,
    VirtualInterfaceId: VirtualInterfaceIdSchema,
    VirtualInterfaceName: VirtualInterfaceNameSchema,
    XsltTemplateName: XsltTemplateNameSchema,
    XsltTemplateNameForMacSec: XsltTemplateNameForMacSecSchema,
  })
  .post('/#X-Amz-Target=OvertureService.DescribeRouterConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetOvertureserviceDescriberouterconfigurationModel.DescribeRouterConfigurationHeaders,
    body: 'DescribeRouterConfigurationRequest',
    response: {
      200: 'DescribeRouterConfigurationResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description: ' Details about the router. ',
      operationId: 'DescribeRouterConfiguration',
    },
  })
