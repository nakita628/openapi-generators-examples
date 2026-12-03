import { Elysia } from 'elysia'
import {
  ConnectionIdSchema,
  DescribeLoaRequestSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  LoaSchema,
  LoaContentSchema,
  LoaContentTypeSchema,
  ProviderNameSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDescribeloaModel } from './model'

export const xAmzTargetOvertureserviceDescribeloa = new Elysia()
  .model({
    ConnectionId: ConnectionIdSchema,
    DescribeLoaRequest: DescribeLoaRequestSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    Loa: LoaSchema,
    LoaContent: LoaContentSchema,
    LoaContentType: LoaContentTypeSchema,
    ProviderName: ProviderNameSchema,
  })
  .post('/#X-Amz-Target=OvertureService.DescribeLoa', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceDescribeloaModel.DescribeLoaHeaders,
    body: 'DescribeLoaRequest',
    response: {
      200: 'Loa',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets the LOA-CFA for a connection, interconnect, or link aggregation group (LAG).</p> <p>The Letter of Authorization - Connecting Facility Assignment (LOA-CFA) is a document that is used when establishing your cross connect to Amazon Web Services at the colocation facility. For more information, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/Colocation.html">Requesting Cross Connects at Direct Connect Locations</a> in the <i>Direct Connect User Guide</i>.</p>',
      operationId: 'DescribeLoa',
    },
  })
