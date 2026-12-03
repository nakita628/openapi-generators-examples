import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TypesDurationSchema } from '../components'

export const featuresHandler = new Hono()
  .get(
    '/_features',
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_features/_reset',
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
