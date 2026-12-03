import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DbaasServiceNameSchema, EnumIntegrationTypesSchema } from '../components'

export const dbaasIntegrationHandler = new Hono()
  .get('/dbaas-integration/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/dbaas-integration/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', type({ settings: type({}).describe('Integration settings') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dbaas-integration/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/dbaas-integration',
    sValidator(
      'json',
      type({
        'integration-type': EnumIntegrationTypesSchema.describe('Integration type'),
        'source-service': DbaasServiceNameSchema.describe('A source service'),
        'dest-service': DbaasServiceNameSchema.describe('A destination service'),
        'settings?': type({}).describe('Integration settings'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
