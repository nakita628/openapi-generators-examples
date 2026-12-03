import { Hono } from 'hono'
import {
  getReverseDnsElasticIpIdHandler,
  postReverseDnsElasticIpIdHandler,
  deleteReverseDnsElasticIpIdHandler,
  getReverseDnsInstanceIdHandler,
  postReverseDnsInstanceIdHandler,
  deleteReverseDnsInstanceIdHandler,
} from '../routes'

export const reverseDnsHandler = new Hono()
  .get(
    '/reverse-dns/elastic-ip/:id',
    getReverseDnsElasticIpIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reverse-dns/elastic-ip/:id',
    postReverseDnsElasticIpIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reverse-dns/elastic-ip/:id',
    deleteReverseDnsElasticIpIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reverse-dns/instance/:id',
    getReverseDnsInstanceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reverse-dns/instance/:id',
    postReverseDnsInstanceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reverse-dns/instance/:id',
    deleteReverseDnsInstanceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
