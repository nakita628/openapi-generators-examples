import { Hono } from 'hono'
import {
  getTemplatesSensitivityInspectionsIdHandler,
  putTemplatesSensitivityInspectionsIdHandler,
  getTemplatesSensitivityInspectionsHandler,
} from '../routes'

export const templatesHandler = new Hono()
  .get(
    '/templates/sensitivity-inspections/:id',
    getTemplatesSensitivityInspectionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/templates/sensitivity-inspections/:id',
    putTemplatesSensitivityInspectionsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/sensitivity-inspections',
    getTemplatesSensitivityInspectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
