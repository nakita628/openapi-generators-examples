import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { HyperparameterModelSchema } from '../components'

export const hyperparameterHandler = new Hono()
  .get(
    '/hyperparameter',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hyperparameter',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', HyperparameterModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
