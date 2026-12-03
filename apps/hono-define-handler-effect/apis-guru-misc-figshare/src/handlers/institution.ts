import { Hono } from 'hono'
import { postInstitutionHrfeedUploadHandler } from '../routes'

export const institutionHandler = new Hono().post(
  '/institution/hrfeed/upload',
  postInstitutionHrfeedUploadHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
