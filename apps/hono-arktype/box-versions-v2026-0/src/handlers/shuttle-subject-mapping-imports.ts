import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ShuttleSubjectMappingImportCreateRequestSchema } from '../components'

export const shuttleSubjectMappingImportsHandler = new Hono().post(
  '/shuttle_subject_mapping_imports',
  sValidator('header', type({ 'box-version': "'2026.0'" })),
  sValidator('json', ShuttleSubjectMappingImportCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
