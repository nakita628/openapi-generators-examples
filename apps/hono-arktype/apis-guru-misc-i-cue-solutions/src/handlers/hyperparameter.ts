import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { HyperparameterModelSchema } from '../components'

export const hyperparameterHandler = new Hono()
  .get('/hyperparameter', sValidator('header', type({ 'token?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/hyperparameter',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', HyperparameterModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
