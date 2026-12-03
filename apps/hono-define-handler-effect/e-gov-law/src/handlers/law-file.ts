import { Hono } from 'hono'
import { getLawFileFileTypeLawIdOrNumOrRevisionIdHandler } from '../routes'

export const lawFileHandler = new Hono().get(
  '/law_file/:file_type/:law_id_or_num_or_revision_id',
  getLawFileFileTypeLawIdOrNumOrRevisionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
