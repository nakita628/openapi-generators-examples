import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DbaasServiceNameSchema, EnumIntegrationTypesSchema } from '../components'

export const dbaasIntegrationHandler = new Hono()
  .get(
    '/dbaas-integration/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-integration/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({ settings: Type.Object({}, { description: 'Integration settings' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-integration/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-integration',
    tbValidator(
      'json',
      Type.Object({
        'integration-type': EnumIntegrationTypesSchema,
        'source-service': DbaasServiceNameSchema,
        'dest-service': DbaasServiceNameSchema,
        settings: Type.Optional(Type.Object({}, { description: 'Integration settings' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
