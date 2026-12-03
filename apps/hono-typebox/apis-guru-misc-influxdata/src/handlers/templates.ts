import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TemplateApplySchema,
  TemplateExportByIDSchema,
  TemplateExportByNameSchema,
} from '../components'

export const templatesHandler = new Hono()
  .post('/templates/apply', tbValidator('json', TemplateApplySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/export',
    tbValidator('json', Type.Union([TemplateExportByIDSchema, TemplateExportByNameSchema])),
    (c) => { throw new Error('Not implemented') },
  )
