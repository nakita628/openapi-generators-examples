import { Hono } from 'hono'
import { getLawDataLawIdOrNumOrRevisionIdHandler } from '../routes'

export const lawDataHandler = new Hono().get(
  '/law_data/:law_id_or_num_or_revision_id',
  getLawDataLawIdOrNumOrRevisionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
