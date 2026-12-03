import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateAWireDrawdownRequestParametersSchema } from '../components'

export const wireDrawdownRequestsHandler = new Hono()
  .get(
    '/wire_drawdown_requests',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wire_drawdown_requests',
    sValidator('json', CreateAWireDrawdownRequestParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wire_drawdown_requests/:wire_drawdown_request_id',
    sValidator(
      'param',
      v.object({
        wire_drawdown_request_id: v.pipe(
          v.string(),
          v.description('The identifier of the Wire Drawdown Request to retrieve.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
