import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GenericErrorResponseResponse,
  NumberLookupResponseResponse,
  UnprocessableEntityResponse,
} from '../components'

export const numberLookupHandler = new Hono().get(
  '/number_lookup/:phone_number',
  describeRoute({
    description: 'Returns information about the provided phone number.',
    operationId: 'NumberLookup',
    responses: {
      '200': NumberLookupResponseResponse,
      '422': UnprocessableEntityResponse,
      default: GenericErrorResponseResponse,
    },
    summary: 'Lookup phone number data',
    tags: ['Number Lookup'],
  }),
  validator('param', type({ phone_number: 'string' })),
  validator('query', type({ 'type?': "'carrier' | 'caller-name'" })),
  (c) => { throw new Error('Not implemented') },
)
