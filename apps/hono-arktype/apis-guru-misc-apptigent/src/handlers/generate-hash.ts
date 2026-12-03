import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputGenerateHashSchema } from '../components'

export const generateHashHandler = new Hono().post(
  '/GenerateHash',
  sValidator('json', InputGenerateHashSchema),
  (c) => { throw new Error('Not implemented') },
)
