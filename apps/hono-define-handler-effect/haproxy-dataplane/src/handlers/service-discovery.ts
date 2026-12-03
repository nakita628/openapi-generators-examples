import { Hono } from 'hono'
import {
  getServiceDiscoveryAwsHandler,
  postServiceDiscoveryAwsHandler,
  getServiceDiscoveryAwsIdHandler,
  putServiceDiscoveryAwsIdHandler,
  deleteServiceDiscoveryAwsIdHandler,
  getServiceDiscoveryConsulHandler,
  postServiceDiscoveryConsulHandler,
  getServiceDiscoveryConsulIdHandler,
  putServiceDiscoveryConsulIdHandler,
  deleteServiceDiscoveryConsulIdHandler,
} from '../routes'

export const serviceDiscoveryHandler = new Hono()
  .get(
    '/service_discovery/aws',
    getServiceDiscoveryAwsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/service_discovery/aws',
    postServiceDiscoveryAwsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_discovery/aws/:id',
    getServiceDiscoveryAwsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/service_discovery/aws/:id',
    putServiceDiscoveryAwsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/service_discovery/aws/:id',
    deleteServiceDiscoveryAwsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_discovery/consul',
    getServiceDiscoveryConsulHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/service_discovery/consul',
    postServiceDiscoveryConsulHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_discovery/consul/:id',
    getServiceDiscoveryConsulIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/service_discovery/consul/:id',
    putServiceDiscoveryConsulIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/service_discovery/consul/:id',
    deleteServiceDiscoveryConsulIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
