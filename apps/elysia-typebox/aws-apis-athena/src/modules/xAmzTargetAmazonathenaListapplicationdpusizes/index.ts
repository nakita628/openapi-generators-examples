import { Elysia } from 'elysia'
import {
  ApplicationDPUSizesSchema,
  ApplicationDPUSizesListSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListApplicationDPUSizesInputSchema,
  ListApplicationDPUSizesOutputSchema,
  MaxApplicationDPUSizesCountSchema,
  NameStringSchema,
  SupportedDPUSizeListSchema,
  TokenSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListapplicationdpusizesModel } from './model'

export const xAmzTargetAmazonathenaListapplicationdpusizes = new Elysia()
  .model({
    ApplicationDPUSizes: ApplicationDPUSizesSchema,
    ApplicationDPUSizesList: ApplicationDPUSizesListSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListApplicationDPUSizesInput: ListApplicationDPUSizesInputSchema,
    ListApplicationDPUSizesOutput: ListApplicationDPUSizesOutputSchema,
    MaxApplicationDPUSizesCount: MaxApplicationDPUSizesCountSchema,
    NameString: NameStringSchema,
    SupportedDPUSizeList: SupportedDPUSizeListSchema,
    Token: TokenSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonathenaListapplicationdpusizesModel.ListApplicationDPUSizesQuery,
    headers: XAmzTargetAmazonathenaListapplicationdpusizesModel.ListApplicationDPUSizesHeaders,
    body: 'ListApplicationDPUSizesInput',
    response: {
      200: 'ListApplicationDPUSizesOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Returns the supported DPU sizes for the supported application runtimes (for example, <code>Athena notebook version 1</code>). ',
      operationId: 'ListApplicationDPUSizes',
    },
  })
