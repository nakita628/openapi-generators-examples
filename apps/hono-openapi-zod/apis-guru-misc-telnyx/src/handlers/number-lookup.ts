import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('param', z.object({ phone_number: z.string().meta({ examples: ['+18665552368'] }) })),
  validator('query', z.object({ type: z.enum(['carrier', 'caller-name']).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
