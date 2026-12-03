import { Hono } from 'hono'
import {
  getClassificationExportConfigurationHandler,
  putClassificationExportConfigurationHandler,
} from '../routes'

export const classificationExportConfigurationHandler = new Hono()
  .get(
    '/classification-export-configuration',
    getClassificationExportConfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/classification-export-configuration',
    putClassificationExportConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
