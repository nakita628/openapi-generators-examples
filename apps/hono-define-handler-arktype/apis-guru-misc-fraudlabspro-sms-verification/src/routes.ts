import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getV1VerificationResultHandler = defineHandler({
  query: {
    '~standard': type({
      tran_id: 'string',
      key: 'string',
      'format?': "'json' | 'xml'",
      otp: 'string',
    })['~standard'],
  },
})

export const postV1VerificationSendHandler = defineHandler({
  query: {
    '~standard': type({
      'country_code?': 'string',
      'format?': "'json' | 'xml'",
      tel: 'string',
      key: 'string',
      'mesg?': 'string',
    })['~standard'],
  },
})
