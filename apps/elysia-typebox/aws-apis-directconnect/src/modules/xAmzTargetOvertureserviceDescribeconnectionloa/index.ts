import { Elysia } from 'elysia'
import {
  ConnectionIdSchema,
  DescribeConnectionLoaRequestSchema,
  DescribeConnectionLoaResponseSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  LoaSchema,
  LoaContentSchema,
  LoaContentTypeSchema,
  ProviderNameSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDescribeconnectionloaModel } from './model'

export const xAmzTargetOvertureserviceDescribeconnectionloa = new Elysia()
  .model({
    ConnectionId: ConnectionIdSchema,
    DescribeConnectionLoaRequest: DescribeConnectionLoaRequestSchema,
    DescribeConnectionLoaResponse: DescribeConnectionLoaResponseSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    Loa: LoaSchema,
    LoaContent: LoaContentSchema,
    LoaContentType: LoaContentTypeSchema,
    ProviderName: ProviderNameSchema,
  })
  .post('/#X-Amz-Target=OvertureService.DescribeConnectionLoa', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceDescribeconnectionloaModel.DescribeConnectionLoaHeaders,
    body: 'DescribeConnectionLoaRequest',
    response: {
      200: 'DescribeConnectionLoaResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deprecated. Use <a>DescribeLoa</a> instead.</p> <p>Gets the LOA-CFA for a connection.</p> <p>The Letter of Authorization - Connecting Facility Assignment (LOA-CFA) is a document that your APN partner or service provider uses when establishing your cross connect to Amazon Web Services at the colocation facility. For more information, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/Colocation.html">Requesting Cross Connects at Direct Connect Locations</a> in the <i>Direct Connect User Guide</i>.</p>',
      operationId: 'DescribeConnectionLoa',
    },
  })
