import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DefenseReasonsRequestSchema } from '../components'

export const retrieveApplicableDefenseReasonsHandler = new Hono().post(
  '/retrieveApplicableDefenseReasons',
  tbValidator('json', DefenseReasonsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
