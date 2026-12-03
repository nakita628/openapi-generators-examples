import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
  .post('/ips/list', sValidator('json', IPsListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/info', sValidator('json', IPsInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/provision', sValidator('json', IPsProvisionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/start-warmup', sValidator('json', IPsStartWarmupRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/cancel-warmup', sValidator('json', IPsCancelWarmupRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/set-pool', sValidator('json', IPsSetPoolRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/delete', sValidator('json', IPsDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/list-pools', sValidator('json', IPsListPoolsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/pool-info', sValidator('json', IPsPoolInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/create-pool', sValidator('json', IPsCreatePoolRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/delete-pool', sValidator('json', IPsDeletePoolRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/check-custom-dns', sValidator('json', IPsCheckCustomDnsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/ips/set-custom-dns', sValidator('json', IPsSetCustomDnsRequestSchema), (c) => { throw new Error('Not implemented') })
