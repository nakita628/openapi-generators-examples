import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('query', z.object({ expanded: z.string().exactOptional() })),
  validator(
    'header',
    z.object({
      apikey: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
      apisecret: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
    }),
  ),
  validator('json', BetSlipRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
