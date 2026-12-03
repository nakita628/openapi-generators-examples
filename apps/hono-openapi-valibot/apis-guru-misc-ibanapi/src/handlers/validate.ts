import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { _400Schema, _401Schema, _403Schema, _422Schema, IBANResultSchema } from '../components'

export const validateHandler = new Hono().get(
  '/validate',
  describeRoute({
    description: 'Returns the validation results',
    operationId: 'validateIBAN',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(IBANResultSchema) } },
        description: 'Valid IBAN response',
      },
      '400': {
        content: { 'application/json': { schema: resolver(_400Schema) } },
        description: 'Your balance is exhausted or bad request',
      },
      '401': {
        content: { 'application/json': { schema: resolver(_401Schema) } },
        description: 'Package expired or account was blocked',
      },
      '403': {
        content: { 'application/json': { schema: resolver(_403Schema) } },
        description: 'Invalid API Key',
      },
      '422': {
        content: { 'application/json': { schema: resolver(_422Schema) } },
        description: 'API key is missing',
      },
    },
    security: [{ api_key_security: [] }],
    summary: 'Validate IBAN',
    tags: ['IBANAPI'],
  }),
  validator('query', v.object({ iban: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
