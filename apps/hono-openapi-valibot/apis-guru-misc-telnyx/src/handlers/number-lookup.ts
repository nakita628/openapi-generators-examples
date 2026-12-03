import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator(
    'param',
    v.object({ phone_number: v.pipe(v.string(), v.metadata({ examples: ['+18665552368'] })) }),
  ),
  validator('query', v.partial(v.object({ type: v.picklist(['carrier', 'caller-name']) }))),
  (c) => { throw new Error('Not implemented') },
)
