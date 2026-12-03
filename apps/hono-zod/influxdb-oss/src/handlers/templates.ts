import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TemplateApplySchema,
  TemplateExportByIDSchema,
  TemplateExportByNameSchema,
} from '../components'

export const templatesHandler = new Hono()
  .post('/templates/apply', sValidator('json', TemplateApplySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/export',
    sValidator('json', z.xor([TemplateExportByIDSchema, TemplateExportByNameSchema])),
    (c) => { throw new Error('Not implemented') },
  )
