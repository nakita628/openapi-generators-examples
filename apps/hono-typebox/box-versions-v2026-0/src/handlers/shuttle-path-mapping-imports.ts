import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ShuttlePathMappingImportCreateRequestSchema } from '../components'

export const shuttlePathMappingImportsHandler = new Hono().post(
  '/shuttle_path_mapping_imports',
  tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
  tbValidator('json', ShuttlePathMappingImportCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
