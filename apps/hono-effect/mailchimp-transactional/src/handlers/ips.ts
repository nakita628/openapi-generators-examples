import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  IPsCancelWarmupRequestSchema,
  IPsCheckCustomDnsRequestSchema,
  IPsCreatePoolRequestSchema,
  IPsDeletePoolRequestSchema,
  IPsDeleteRequestSchema,
  IPsInfoRequestSchema,
  IPsListPoolsRequestSchema,
  IPsListRequestSchema,
  IPsPoolInfoRequestSchema,
  IPsProvisionRequestSchema,
  IPsSetCustomDnsRequestSchema,
  IPsSetPoolRequestSchema,
  IPsStartWarmupRequestSchema,
} from '../components'

export const ipsHandler = new Hono()
  .post('/ips/list', sValidator('json', Schema.toStandardSchemaV1(IPsListRequestSchema)), (c) => { throw new Error('Not implemented') })
  .post('/ips/info', sValidator('json', Schema.toStandardSchemaV1(IPsInfoRequestSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/ips/provision',
    sValidator('json', Schema.toStandardSchemaV1(IPsProvisionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/start-warmup',
    sValidator('json', Schema.toStandardSchemaV1(IPsStartWarmupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/cancel-warmup',
    sValidator('json', Schema.toStandardSchemaV1(IPsCancelWarmupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/set-pool',
    sValidator('json', Schema.toStandardSchemaV1(IPsSetPoolRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/delete',
    sValidator('json', Schema.toStandardSchemaV1(IPsDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/list-pools',
    sValidator('json', Schema.toStandardSchemaV1(IPsListPoolsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/pool-info',
    sValidator('json', Schema.toStandardSchemaV1(IPsPoolInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/create-pool',
    sValidator('json', Schema.toStandardSchemaV1(IPsCreatePoolRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/delete-pool',
    sValidator('json', Schema.toStandardSchemaV1(IPsDeletePoolRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/check-custom-dns',
    sValidator('json', Schema.toStandardSchemaV1(IPsCheckCustomDnsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/set-custom-dns',
    sValidator('json', Schema.toStandardSchemaV1(IPsSetCustomDnsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
