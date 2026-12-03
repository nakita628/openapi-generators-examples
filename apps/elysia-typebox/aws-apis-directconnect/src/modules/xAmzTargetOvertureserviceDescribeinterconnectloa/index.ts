import { Elysia } from 'elysia'
import {
  DescribeInterconnectLoaRequestSchema,
  DescribeInterconnectLoaResponseSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  InterconnectIdSchema,
  LoaSchema,
  LoaContentSchema,
  LoaContentTypeSchema,
  ProviderNameSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDescribeinterconnectloaModel } from './model'

export const xAmzTargetOvertureserviceDescribeinterconnectloa = new Elysia()
  .model({
    DescribeInterconnectLoaRequest: DescribeInterconnectLoaRequestSchema,
    DescribeInterconnectLoaResponse: DescribeInterconnectLoaResponseSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    InterconnectId: InterconnectIdSchema,
    Loa: LoaSchema,
    LoaContent: LoaContentSchema,
    LoaContentType: LoaContentTypeSchema,
    ProviderName: ProviderNameSchema,
  })
  .post('/#X-Amz-Target=OvertureService.DescribeInterconnectLoa', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceDescribeinterconnectloaModel.DescribeInterconnectLoaHeaders,
    body: 'DescribeInterconnectLoaRequest',
    response: {
      200: 'DescribeInterconnectLoaResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deprecated. Use <a>DescribeLoa</a> instead.</p> <p>Gets the LOA-CFA for the specified interconnect.</p> <p>The Letter of Authorization - Connecting Facility Assignment (LOA-CFA) is a document that is used when establishing your cross connect to Amazon Web Services at the colocation facility. For more information, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/Colocation.html">Requesting Cross Connects at Direct Connect Locations</a> in the <i>Direct Connect User Guide</i>.</p>',
      operationId: 'DescribeInterconnectLoa',
    },
  })
