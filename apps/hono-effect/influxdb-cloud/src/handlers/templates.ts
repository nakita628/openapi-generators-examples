import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  TemplateApplySchema,
  TemplateExportByIDSchema,
  TemplateExportByNameSchema,
} from '../components'

export const templatesHandler = new Hono()
  .post(
    '/templates/apply',
    sValidator('json', Schema.toStandardSchemaV1(TemplateApplySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/export',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([TemplateExportByIDSchema, TemplateExportByNameSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
