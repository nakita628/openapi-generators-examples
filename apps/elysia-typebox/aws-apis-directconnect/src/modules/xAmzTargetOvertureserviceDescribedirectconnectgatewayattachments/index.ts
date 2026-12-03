import { Elysia } from 'elysia'
import {
  DescribeDirectConnectGatewayAttachmentsRequestSchema,
  DescribeDirectConnectGatewayAttachmentsResultSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectGatewayAttachmentSchema,
  DirectConnectGatewayAttachmentListSchema,
  DirectConnectGatewayAttachmentStateSchema,
  DirectConnectGatewayAttachmentTypeSchema,
  DirectConnectGatewayIdSchema,
  DirectConnectServerExceptionSchema,
  MaxResultSetSizeSchema,
  OwnerAccountSchema,
  PaginationTokenSchema,
  StateChangeErrorSchema,
  VirtualInterfaceIdSchema,
  VirtualInterfaceRegionSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDescribedirectconnectgatewayattachmentsModel } from './model'

export const xAmzTargetOvertureserviceDescribedirectconnectgatewayattachments = new Elysia()
  .model({
    DescribeDirectConnectGatewayAttachmentsRequest:
      DescribeDirectConnectGatewayAttachmentsRequestSchema,
    DescribeDirectConnectGatewayAttachmentsResult:
      DescribeDirectConnectGatewayAttachmentsResultSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectGatewayAttachment: DirectConnectGatewayAttachmentSchema,
    DirectConnectGatewayAttachmentList: DirectConnectGatewayAttachmentListSchema,
    DirectConnectGatewayAttachmentState: DirectConnectGatewayAttachmentStateSchema,
    DirectConnectGatewayAttachmentType: DirectConnectGatewayAttachmentTypeSchema,
    DirectConnectGatewayId: DirectConnectGatewayIdSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    MaxResultSetSize: MaxResultSetSizeSchema,
    OwnerAccount: OwnerAccountSchema,
    PaginationToken: PaginationTokenSchema,
    StateChangeError: StateChangeErrorSchema,
    VirtualInterfaceId: VirtualInterfaceIdSchema,
    VirtualInterfaceRegion: VirtualInterfaceRegionSchema,
  })
  .post(
    '/#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOvertureserviceDescribedirectconnectgatewayattachmentsModel.DescribeDirectConnectGatewayAttachmentsHeaders,
      body: 'DescribeDirectConnectGatewayAttachmentsRequest',
      response: {
        200: 'DescribeDirectConnectGatewayAttachmentsResult',
        480: 'DirectConnectServerException',
        481: 'DirectConnectClientException',
      },
      detail: {
        tags: [],
        description:
          'Lists the attachments between your Direct Connect gateways and virtual interfaces. You must specify a Direct Connect gateway, a virtual interface, or both. If you specify a Direct Connect gateway, the response contains all virtual interfaces attached to the Direct Connect gateway. If you specify a virtual interface, the response contains all Direct Connect gateways attached to the virtual interface. If you specify both, the response contains the attachment between the Direct Connect gateway and the virtual interface.',
        operationId: 'DescribeDirectConnectGatewayAttachments',
      },
    },
  )
