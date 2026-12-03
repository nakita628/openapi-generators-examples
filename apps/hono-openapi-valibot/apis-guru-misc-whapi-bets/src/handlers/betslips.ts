import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { BetSlipRequestSchema, BetSlipResponseSchema } from '../components'

export const betslipsHandler = new Hono().post(
  '/betslips',
  describeRoute({
    description:
      'Organises the betslip when one or more selections are made. It returns a bet slip structure organised by betting opportunities.',
    operationId: 'validateBetslip',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: '{\n "betslip" : [\n {\n number: 1, \n numLines: 1\n ...\n }\n ]\n}\n',
              },
            },
            schema: resolver(BetSlipResponseSchema),
          },
        },
        description: '',
      },
    },
    tags: ['Bets'],
  }),
  validator('query', v.partial(v.object({ expanded: v.string() }))),
  validator(
    'header',
    v.object({
      apikey: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
      apisecret: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
    }),
  ),
  validator('json', BetSlipRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
