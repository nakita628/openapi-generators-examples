import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { RecognizedLicensePlatesModel } from './model'

export const recognizedLicensePlates = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/recognized_license_plates', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      RecognizedLicensePlatesModel.get_recognized_license_plates_recognized_license_plates_getQuery,
    response: {
      200: RecognizedLicensePlatesModel.get_recognized_license_plates_recognized_license_plates_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['App'],
      summary: 'Get Recognized License Plates',
      description: '**Access:** Any authenticated user.',
      operationId: 'get_recognized_license_plates_recognized_license_plates_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
