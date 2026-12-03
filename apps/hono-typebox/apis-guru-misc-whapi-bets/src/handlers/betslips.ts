import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BetSlipRequestSchema } from '../components'

export const betslipsHandler = new Hono().post(
  '/betslips',
  tbValidator('query', Type.Object({ expanded: Type.Optional(Type.String()) })),
  tbValidator(
    'header',
    Type.Object({
      apikey: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
      apisecret: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
    }),
  ),
  tbValidator('json', BetSlipRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
