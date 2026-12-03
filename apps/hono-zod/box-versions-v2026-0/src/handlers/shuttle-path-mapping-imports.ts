import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ShuttlePathMappingImportCreateRequestSchema } from '../components'

export const shuttlePathMappingImportsHandler = new Hono().post(
  '/shuttle_path_mapping_imports',
  sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
  sValidator('json', ShuttlePathMappingImportCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
