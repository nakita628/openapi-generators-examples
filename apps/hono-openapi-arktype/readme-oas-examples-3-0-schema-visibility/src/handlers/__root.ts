import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const rootHandler = new Hono().post(
  '/',
  describeRoute({
    description:
      'This operation has a `requestBody` with a `readOnly` and a `writeOnly` property, as well as a response with the same. `writeOnly` properties should show up in the form and `readOnly` properties should show up in response examples.',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'id?': 'string',
                'propWithReadOnly?': 'string',
                'propWithWriteOnly?': 'string',
              }),
            ),
          },
        },
      },
    },
  }),
  validator(
    'json',
    type({ 'id?': 'string', 'propWithReadOnly?': 'string', 'propWithWriteOnly?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
