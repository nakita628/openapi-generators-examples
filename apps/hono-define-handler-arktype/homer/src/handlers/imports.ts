import { Hono } from 'hono'
import { postImportsPcapHandler } from '../routes'

export const importsHandler = new Hono().post(
  '/imports/pcap',
  postImportsPcapHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
