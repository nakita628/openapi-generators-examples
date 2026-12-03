import { Hono } from 'hono'
import { postShuttleSubjectMappingImportsHandler } from '../routes'

export const shuttleSubjectMappingImportsHandler = new Hono().post(
  '/shuttle_subject_mapping_imports',
  postShuttleSubjectMappingImportsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
