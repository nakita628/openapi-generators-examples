import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _422Schema,
  IBANResultBasicSchema,
} from '../../components/schemas'
import { ValidateBasicModel } from './model'

export const validateBasic = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _422: _422Schema,
    IBANResultBasic: IBANResultBasicSchema,
  })
  .get('/validate-basic', ({ query }) => { throw new Error('Not implemented') }, {
    query: ValidateBasicModel.validateIBANBasicQuery,
    response: { 200: 'IBANResultBasic', 400: '_400', 401: '_401', 403: '_403', 422: '_422' },
    detail: {
      tags: ['IBANAPI'],
      summary: 'Validate IBAN Basic',
      description: 'Returns the basic validation results',
      operationId: 'validateIBANBasic',
      security: [{ api_key_security: [] }],
    },
  })
