import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  id: v.string(),
                  propWithReadOnly: v.pipe(v.string(), v.metadata({ readOnly: true })),
                  propWithWriteOnly: v.pipe(v.string(), v.metadata({ writeOnly: true })),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'json',
    v.partial(
      v.object({
        id: v.string(),
        propWithReadOnly: v.pipe(v.string(), v.metadata({ readOnly: true })),
        propWithWriteOnly: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
