import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateNumberSchema } from '../components'

export const calculateTangentHandler = new Hono().post(
  '/CalculateTangent',
  tbValidator('json', InputCalculateNumberSchema),
  (c) => { throw new Error('Not implemented') },
)
