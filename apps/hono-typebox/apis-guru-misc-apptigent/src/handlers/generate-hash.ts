import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputGenerateHashSchema } from '../components'

export const generateHashHandler = new Hono().post(
  '/GenerateHash',
  tbValidator('json', InputGenerateHashSchema),
  (c) => { throw new Error('Not implemented') },
)
