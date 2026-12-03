import { Hono } from 'hono'
import { postDeleteVcenterClientHandler } from '../routes'

export const deleteVcenterClientHandler = new Hono().post(
  '/DeleteVcenterClient',
  postDeleteVcenterClientHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
