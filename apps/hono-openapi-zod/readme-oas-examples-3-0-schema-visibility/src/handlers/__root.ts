import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                id: z.string().exactOptional(),
                propWithReadOnly: z.string().meta({ readOnly: true }).exactOptional(),
                propWithWriteOnly: z.string().meta({ writeOnly: true }).exactOptional(),
              }),
            ),
          },
        },
      },
    },
  }),
  validator(
    'json',
    z.object({
      id: z.string().exactOptional(),
      propWithReadOnly: z.string().meta({ readOnly: true }).exactOptional(),
      propWithWriteOnly: z.string().meta({ writeOnly: true }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
