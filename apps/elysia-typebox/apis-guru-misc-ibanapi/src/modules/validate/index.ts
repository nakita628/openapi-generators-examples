import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _422Schema,
  IBANResultSchema,
} from '../../components/schemas'
import { ValidateModel } from './model'

export const validate = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _422: _422Schema,
    IBANResult: IBANResultSchema,
  })
  .get('/validate', ({ query }) => { throw new Error('Not implemented') }, {
    query: ValidateModel.validateIBANQuery,
    response: { 200: 'IBANResult', 400: '_400', 401: '_401', 403: '_403', 422: '_422' },
    detail: {
      tags: ['IBANAPI'],
      summary: 'Validate IBAN',
      description: 'Returns the validation results',
      operationId: 'validateIBAN',
      security: [{ api_key_security: [] }],
    },
  })
