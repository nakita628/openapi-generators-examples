import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EnumExternalEndpointTypesSchema, DbaasServiceNameSchema } from '../components'

export const dbaasExternalEndpointHandler = new Hono()
  .put(
    '/dbaas-external-endpoint/:source-service-name/attach',
    sValidator('param', v.object({ 'source-service-name': DbaasServiceNameSchema })),
    sValidator(
      'json',
      v.object({
        'dest-endpoint-id': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('External endpoint id'),
        ),
        type: v.pipe(EnumExternalEndpointTypesSchema, v.description('External endpoint type')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint/:source-service-name/detach',
    sValidator('param', v.object({ 'source-service-name': DbaasServiceNameSchema })),
    sValidator(
      'json',
      v.object({
        'integration-id': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('External Integration ID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
