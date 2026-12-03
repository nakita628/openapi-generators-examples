import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ShuttleSubjectMappingImportCreateRequestSchema } from '../components'

export const shuttleSubjectMappingImportsHandler = new Hono().post(
  '/shuttle_subject_mapping_imports',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ShuttleSubjectMappingImportCreateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
