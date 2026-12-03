import { Hono } from 'hono'
import { postListImagePackagesHandler } from '../routes'

export const listImagePackagesHandler = new Hono().post(
  '/ListImagePackages',
  postListImagePackagesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
