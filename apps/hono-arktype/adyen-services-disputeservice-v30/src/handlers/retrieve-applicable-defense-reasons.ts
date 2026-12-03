import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DefenseReasonsRequestSchema } from '../components'

export const retrieveApplicableDefenseReasonsHandler = new Hono().post(
  '/retrieveApplicableDefenseReasons',
  sValidator('json', DefenseReasonsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
