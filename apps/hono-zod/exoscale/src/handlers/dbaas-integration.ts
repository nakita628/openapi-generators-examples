import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DbaasServiceNameSchema, EnumIntegrationTypesSchema } from '../components'

export const dbaasIntegrationHandler = new Hono()
  .get('/dbaas-integration/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/dbaas-integration/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({ settings: z.object({}).meta({ description: 'Integration settings' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dbaas-integration/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/dbaas-integration',
    sValidator(
      'json',
      z.object({
        'integration-type': EnumIntegrationTypesSchema.meta({ description: 'Integration type' }),
        'source-service': DbaasServiceNameSchema.meta({ description: 'A source service' }),
        'dest-service': DbaasServiceNameSchema.meta({ description: 'A destination service' }),
        settings: z.object({}).meta({ description: 'Integration settings' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
