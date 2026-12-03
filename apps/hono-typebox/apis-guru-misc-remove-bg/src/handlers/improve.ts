import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ImprovementProgramJsonSchema } from '../components'

export const improveHandler = new Hono().post(
  '/improve',
  tbValidator('json', ImprovementProgramJsonSchema),
  tbValidator('form', ImprovementProgramJsonSchema),
  (c) => { throw new Error('Not implemented') },
)
