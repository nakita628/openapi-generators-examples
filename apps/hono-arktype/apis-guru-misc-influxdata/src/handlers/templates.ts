import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TemplateApplySchema,
  TemplateExportByIDSchema,
  TemplateExportByNameSchema,
} from '../components'

export const templatesHandler = new Hono()
  .post('/templates/apply', sValidator('json', TemplateApplySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/export',
    sValidator('json', type(TemplateExportByIDSchema).or(TemplateExportByNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
