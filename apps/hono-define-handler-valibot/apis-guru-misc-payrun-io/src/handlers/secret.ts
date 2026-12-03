import { Hono } from 'hono'
import {
  getSecretSecretIdHandler,
  putSecretSecretIdHandler,
  deleteSecretSecretIdHandler,
} from '../routes'

export const secretHandler = new Hono()
  .get(
    '/Secret/:SecretId',
    getSecretSecretIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Secret/:SecretId',
    putSecretSecretIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Secret/:SecretId',
    deleteSecretSecretIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
