import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EnumExternalEndpointTypesSchema, DbaasServiceNameSchema } from '../components'

export const dbaasExternalEndpointHandler = new Hono()
  .put(
    '/dbaas-external-endpoint/:source-service-name/attach',
    sValidator('param', z.object({ 'source-service-name': DbaasServiceNameSchema })),
    sValidator(
      'json',
      z.object({
        'dest-endpoint-id': z.uuid().meta({ description: 'External endpoint id' }),
        type: EnumExternalEndpointTypesSchema.meta({ description: 'External endpoint type' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint/:source-service-name/detach',
    sValidator('param', z.object({ 'source-service-name': DbaasServiceNameSchema })),
    sValidator(
      'json',
      z.object({ 'integration-id': z.uuid().meta({ description: 'External Integration ID' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
