import { Hono } from 'hono'
import { postListImageScanFindingsHandler } from '../routes'

export const listImageScanFindingsHandler = new Hono().post(
  '/ListImageScanFindings',
  postListImageScanFindingsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
