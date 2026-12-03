import { Hono } from 'hono'
import { postGetMediaForFragmentListHandler } from '../routes'

export const getMediaForFragmentListHandler = new Hono().post(
  '/getMediaForFragmentList',
  postGetMediaForFragmentListHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
