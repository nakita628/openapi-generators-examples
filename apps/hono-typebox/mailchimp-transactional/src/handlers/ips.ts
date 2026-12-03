import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
  .post('/ips/list', tbValidator('json', IPsListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/info', tbValidator('json', IPsInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/provision', tbValidator('json', IPsProvisionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/start-warmup', tbValidator('json', IPsStartWarmupRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/cancel-warmup', tbValidator('json', IPsCancelWarmupRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/set-pool', tbValidator('json', IPsSetPoolRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/delete', tbValidator('json', IPsDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/list-pools', tbValidator('json', IPsListPoolsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/pool-info', tbValidator('json', IPsPoolInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/create-pool', tbValidator('json', IPsCreatePoolRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/delete-pool', tbValidator('json', IPsDeletePoolRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/check-custom-dns', tbValidator('json', IPsCheckCustomDnsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/set-custom-dns', tbValidator('json', IPsSetCustomDnsRequestSchema), (c) => { throw new Error('Not implemented') })
