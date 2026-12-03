import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EnumExternalEndpointTypesSchema, DbaasServiceNameSchema } from '../components'

export const dbaasExternalEndpointHandler = new Hono()
  .put(
    '/dbaas-external-endpoint/:source-service-name/attach',
    tbValidator('param', Type.Object({ 'source-service-name': DbaasServiceNameSchema })),
    tbValidator(
      'json',
      Type.Object({
        'dest-endpoint-id': Type.String({ format: 'uuid', description: 'External endpoint id' }),
        type: EnumExternalEndpointTypesSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint/:source-service-name/detach',
    tbValidator('param', Type.Object({ 'source-service-name': DbaasServiceNameSchema })),
    tbValidator(
      'json',
      Type.Object({
        'integration-id': Type.String({ format: 'uuid', description: 'External Integration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
