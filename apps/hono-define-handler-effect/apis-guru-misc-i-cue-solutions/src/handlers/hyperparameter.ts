import { Hono } from 'hono'
import { getHyperparameterHandler, postHyperparameterHandler } from '../routes'

export const hyperparameterHandler = new Hono()
  .get(
    '/hyperparameter',
    getHyperparameterHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hyperparameter',
    postHyperparameterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
