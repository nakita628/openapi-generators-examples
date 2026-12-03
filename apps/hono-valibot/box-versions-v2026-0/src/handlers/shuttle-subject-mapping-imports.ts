import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ShuttleSubjectMappingImportCreateRequestSchema } from '../components'

export const shuttleSubjectMappingImportsHandler = new Hono().post(
  '/shuttle_subject_mapping_imports',
  sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
  sValidator('json', ShuttleSubjectMappingImportCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
