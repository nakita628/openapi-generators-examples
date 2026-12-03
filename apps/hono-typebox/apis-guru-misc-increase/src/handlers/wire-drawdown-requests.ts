import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateAWireDrawdownRequestParametersSchema } from '../components'

export const wireDrawdownRequestsHandler = new Hono()
  .get(
    '/wire_drawdown_requests',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({ description: 'Return the page of entries after this one.' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wire_drawdown_requests',
    tbValidator('json', CreateAWireDrawdownRequestParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wire_drawdown_requests/:wire_drawdown_request_id',
    tbValidator(
      'param',
      Type.Object({
        wire_drawdown_request_id: Type.String({
          description: 'The identifier of the Wire Drawdown Request to retrieve.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
