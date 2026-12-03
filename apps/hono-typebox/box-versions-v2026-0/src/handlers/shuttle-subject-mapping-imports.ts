import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ShuttleSubjectMappingImportCreateRequestSchema } from '../components'

export const shuttleSubjectMappingImportsHandler = new Hono().post(
  '/shuttle_subject_mapping_imports',
  tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
  tbValidator('json', ShuttleSubjectMappingImportCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
