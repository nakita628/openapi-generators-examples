import { Hono } from 'hono'
import {
  putVpcVpcIdSubnetSubnetIdAttachHandler,
  getVpcVpcIdRouteHandler,
  getVpcHandler,
  postVpcHandler,
  getVpcVpcIdSubnetSubnetIdRouteHandler,
  postVpcVpcIdSubnetSubnetIdRouteHandler,
  getVpcVpcIdSubnetHandler,
  postVpcVpcIdSubnetHandler,
  deleteVpcVpcIdSubnetSubnetIdRouteIdHandler,
  getVpcVpcIdSubnetIdHandler,
  putVpcVpcIdSubnetIdHandler,
  deleteVpcVpcIdSubnetIdHandler,
  putVpcVpcIdSubnetSubnetIdDetachHandler,
  getVpcIdHandler,
  putVpcIdHandler,
  deleteVpcIdHandler,
} from '../routes'

export const vpcHandler = new Hono()
  .put(
    '/vpc/:vpc-id/subnet/:subnet-id/attach',
    putVpcVpcIdSubnetSubnetIdAttachHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vpc/:vpc-id/route',
    getVpcVpcIdRouteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vpc',
    getVpcHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vpc',
    postVpcHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vpc/:vpc-id/subnet/:subnet-id/route',
    getVpcVpcIdSubnetSubnetIdRouteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vpc/:vpc-id/subnet/:subnet-id/route',
    postVpcVpcIdSubnetSubnetIdRouteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vpc/:vpc-id/subnet',
    getVpcVpcIdSubnetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vpc/:vpc-id/subnet',
    postVpcVpcIdSubnetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/vpc/:vpc-id/subnet/:subnet-id/route/:id',
    deleteVpcVpcIdSubnetSubnetIdRouteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vpc/:vpc-id/subnet/:id',
    getVpcVpcIdSubnetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/vpc/:vpc-id/subnet/:id',
    putVpcVpcIdSubnetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/vpc/:vpc-id/subnet/:id',
    deleteVpcVpcIdSubnetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/vpc/:vpc-id/subnet/:subnet-id/detach',
    putVpcVpcIdSubnetSubnetIdDetachHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vpc/:id',
    getVpcIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/vpc/:id',
    putVpcIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/vpc/:id',
    deleteVpcIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
