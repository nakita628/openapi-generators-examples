import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EnumExternalEndpointTypesSchema, DbaasServiceNameSchema } from '../components'

export const dbaasExternalEndpointHandler = new Hono()
  .put(
    '/dbaas-external-endpoint/:source-service-name/attach',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'source-service-name': DbaasServiceNameSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'dest-endpoint-id': Schema.String.check(Schema.isUUID()).annotate({
            description: 'External endpoint id',
          }),
          type: EnumExternalEndpointTypesSchema.annotate({ description: 'External endpoint type' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint/:source-service-name/detach',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'source-service-name': DbaasServiceNameSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'integration-id': Schema.String.check(Schema.isUUID()).annotate({
            description: 'External Integration ID',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
