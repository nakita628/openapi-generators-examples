import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ShuttlePathMappingImportCreateRequestSchema } from '../components'

export const shuttlePathMappingImportsHandler = new Hono().post(
  '/shuttle_path_mapping_imports',
  sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
  sValidator('json', ShuttlePathMappingImportCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
