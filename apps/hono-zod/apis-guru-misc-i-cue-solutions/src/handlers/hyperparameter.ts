import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { HyperparameterModelSchema } from '../components'

export const hyperparameterHandler = new Hono()
  .get(
    '/hyperparameter',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hyperparameter',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    sValidator('json', HyperparameterModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
