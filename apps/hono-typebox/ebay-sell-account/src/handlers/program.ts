import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ProgramSchema } from '../components'

export const programHandler = new Hono()
  .get('/program/get_opted_in_programs', (c) => { throw new Error('Not implemented') })
  .post('/program/opt_in', tbValidator('json', ProgramSchema), (c) => { throw new Error('Not implemented') })
  .post('/program/opt_out', tbValidator('json', ProgramSchema), (c) => { throw new Error('Not implemented') })
