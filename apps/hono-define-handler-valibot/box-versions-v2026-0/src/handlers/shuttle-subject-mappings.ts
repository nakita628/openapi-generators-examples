import { Hono } from 'hono'
import {
  getShuttleSubjectMappingsHandler,
  postShuttleSubjectMappingsHandler,
  getShuttleSubjectMappingsShuttleSubjectMappingIdHandler,
  putShuttleSubjectMappingsShuttleSubjectMappingIdHandler,
  deleteShuttleSubjectMappingsShuttleSubjectMappingIdHandler,
} from '../routes'

export const shuttleSubjectMappingsHandler = new Hono()
  .get(
    '/shuttle_subject_mappings',
    getShuttleSubjectMappingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shuttle_subject_mappings',
    postShuttleSubjectMappingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shuttle_subject_mappings/:shuttle_subject_mapping_id',
    getShuttleSubjectMappingsShuttleSubjectMappingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/shuttle_subject_mappings/:shuttle_subject_mapping_id',
    putShuttleSubjectMappingsShuttleSubjectMappingIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/shuttle_subject_mappings/:shuttle_subject_mapping_id',
    deleteShuttleSubjectMappingsShuttleSubjectMappingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
