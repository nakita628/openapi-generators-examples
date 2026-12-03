import { Elysia } from 'elysia'
import { JsonModel } from './model'

export const json = new Elysia()
  .get('/json/email/:YOUR_API_KEY_HERE/:USER_EMAIL_HERE', ({ params }) => { throw new Error('Not implemented') }, {
    params: JsonModel.emailValidationParams,
    response: {
      200: JsonModel.emailValidationResponse200,
      400: JsonModel.emailValidationResponse400,
      500: JsonModel.emailValidationResponse500,
    },
    detail: {
      tags: ['email_validation'],
      summary: 'Email Validation',
      description: 'Email Validation',
      operationId: 'emailValidation',
    },
  })
  .get('/json/phone/:YOUR_API_KEY_HERE/:USER_PHONE_HERE', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: JsonModel.phoneValidationParams,
    query: JsonModel.phoneValidationQuery,
    response: {
      200: JsonModel.phoneValidationResponse200,
      400: JsonModel.phoneValidationResponse400,
      500: JsonModel.phoneValidationResponse500,
    },
    detail: {
      tags: ['phone_validation'],
      summary: 'Phone Validation',
      description: 'Phone Validation',
      operationId: 'phoneValidation',
    },
  })
  .get('/json/url/:YOUR_API_KEY_HERE/:URL_HERE', ({ params }) => { throw new Error('Not implemented') }, {
    params: JsonModel.maliciousUrlScannerParams,
    response: {
      200: JsonModel.maliciousUrlScannerResponse200,
      400: JsonModel.maliciousUrlScannerResponse400,
      500: JsonModel.maliciousUrlScannerResponse500,
    },
    detail: {
      tags: ['malicious_url_scanner'],
      summary: 'Malicious URL Scanner',
      description: 'Malicious URL Scanner',
      operationId: 'maliciousUrlScanner',
    },
  })
