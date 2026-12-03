import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ShuttlePathMappingImportCreateRequestSchema } from '../components'

export const shuttlePathMappingImportsHandler = new Hono().post(
  '/shuttle_path_mapping_imports',
  sValidator('header', type({ 'box-version': "'2026.0'" })),
  sValidator('json', ShuttlePathMappingImportCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
