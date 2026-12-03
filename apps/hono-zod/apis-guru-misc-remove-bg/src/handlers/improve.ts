import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ImprovementProgramJsonSchema } from '../components'

export const improveHandler = new Hono().post(
  '/improve',
  sValidator('json', ImprovementProgramJsonSchema),
  sValidator('form', ImprovementProgramJsonSchema),
  (c) => { throw new Error('Not implemented') },
)
