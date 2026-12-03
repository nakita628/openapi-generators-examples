import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TemplateApplySchema,
  TemplateExportByIDSchema,
  TemplateExportByNameSchema,
} from '../components'

export const templatesHandler = new Hono()
  .post('/templates/apply', sValidator('json', TemplateApplySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/export',
    sValidator('json', v.union([TemplateExportByIDSchema, TemplateExportByNameSchema])),
    (c) => { throw new Error('Not implemented') },
  )
