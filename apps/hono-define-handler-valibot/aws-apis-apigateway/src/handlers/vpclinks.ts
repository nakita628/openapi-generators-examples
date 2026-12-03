import { Hono } from 'hono'
import {
  getVpclinksHandler,
  postVpclinksHandler,
  getVpclinksVpclinkIdHandler,
  deleteVpclinksVpclinkIdHandler,
  patchVpclinksVpclinkIdHandler,
} from '../routes'

export const vpclinksHandler = new Hono()
  .get(
    '/vpclinks',
    getVpclinksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vpclinks',
    postVpclinksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vpclinks/:vpclink_id',
    getVpclinksVpclinkIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/vpclinks/:vpclink_id',
    deleteVpclinksVpclinkIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/vpclinks/:vpclink_id',
    patchVpclinksVpclinkIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
