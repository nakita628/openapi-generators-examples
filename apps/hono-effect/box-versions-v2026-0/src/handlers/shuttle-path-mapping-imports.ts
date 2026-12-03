import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ShuttlePathMappingImportCreateRequestSchema } from '../components'

export const shuttlePathMappingImportsHandler = new Hono().post(
  '/shuttle_path_mapping_imports',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ShuttlePathMappingImportCreateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
