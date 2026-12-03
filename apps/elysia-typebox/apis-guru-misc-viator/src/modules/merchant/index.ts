import { Elysia } from 'elysia'
import { BasicErrorModelSchema } from '../../components/schemas'
import { MerchantModel } from './model'

export const merchant = new Elysia()
  .model({ BasicErrorModel: BasicErrorModelSchema })
  .post('/merchant/cancellation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MerchantModel.merchantCancellationHeaders,
    body: MerchantModel.merchantCancellationBody,
    response: {
      200: MerchantModel.merchantCancellationResponse200,
      400: MerchantModel.merchantCancellationResponse400,
    },
    detail: {
      tags: ['Deprecated services'],
      summary: '/merchant/cancellation',
      description:
        'Cancel a booking\n**Note**: This service has been replaced by the [cancellationReasons](#operation/cancellationReasons), [bookingQuote](#operation/bookingQuote) and [cancelBooking](#operation/cancelBooking) endpoints\n',
      operationId: 'merchantCancellation',
    },
  })
