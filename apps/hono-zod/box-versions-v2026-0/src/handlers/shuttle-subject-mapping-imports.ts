import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ShuttleSubjectMappingImportCreateRequestSchema } from '../components'

export const shuttleSubjectMappingImportsHandler = new Hono().post(
  '/shuttle_subject_mapping_imports',
  sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
  sValidator('json', ShuttleSubjectMappingImportCreateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
