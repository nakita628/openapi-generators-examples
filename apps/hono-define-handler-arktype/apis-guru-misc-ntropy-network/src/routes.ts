import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getClassifierBusinessBatchIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'id?': 'string',
      'progress?': 'number',
      'results?': type(
        type({
          'labels?': 'string[]',
          'logo?': 'string',
          'merchant?': 'string',
          'transaction_id?': 'string',
          'website?': 'string',
        }),
      ).array(),
      'status?': 'string',
      'updated_at?': 'string',
    })['~standard'],
  },
})

export const getClassifierConsumerBatchIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'id?': 'string',
      'progress?': 'number',
      'results?': type(
        type({
          'contact?': type({ 'email?': 'string', 'phone?': 'string' }),
          'labels?': 'string[]',
          'location?': type({
            'address?': 'string',
            'city?': 'string',
            'country?': 'string',
            'lat?': 'number',
            'lon?': 'number',
            'postal_code?': 'string',
          }),
          'logo?': 'string',
          'merchant?': 'string',
          'person?': 'string',
          'rating?': type({ 'reviews?': 'number', 'value?': 'number' }),
          'transaction_id?': 'string',
          'website?': 'string',
        }),
      ).array(),
      'status?': 'string',
      'updated_at?': 'string',
    })['~standard'],
  },
})
