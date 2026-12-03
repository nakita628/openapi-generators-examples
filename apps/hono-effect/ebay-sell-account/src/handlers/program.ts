import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProgramSchema } from '../components'

export const programHandler = new Hono()
  .get('/program/get_opted_in_programs', (c) => { throw new Error('Not implemented') })
  .post(
    '/program/opt_in',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        ProgramSchema.annotate({ description: 'Program being opted-in to.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/program/opt_out',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        ProgramSchema.annotate({ description: 'Program being opted-out of.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
