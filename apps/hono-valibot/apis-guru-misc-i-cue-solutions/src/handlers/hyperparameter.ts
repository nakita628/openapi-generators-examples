import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { HyperparameterModelSchema } from '../components'

export const hyperparameterHandler = new Hono()
  .get(
    '/hyperparameter',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hyperparameter',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', HyperparameterModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
