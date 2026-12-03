import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EnumExternalEndpointTypesSchema, DbaasServiceNameSchema } from '../components'

export const dbaasExternalEndpointHandler = new Hono()
  .put(
    '/dbaas-external-endpoint/:source-service-name/attach',
    sValidator('param', type({ 'source-service-name': DbaasServiceNameSchema })),
    sValidator(
      'json',
      type({
        'dest-endpoint-id': type('string.uuid').describe('External endpoint id'),
        type: EnumExternalEndpointTypesSchema.describe('External endpoint type'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint/:source-service-name/detach',
    sValidator('param', type({ 'source-service-name': DbaasServiceNameSchema })),
    sValidator(
      'json',
      type({ 'integration-id': type('string.uuid').describe('External Integration ID') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
