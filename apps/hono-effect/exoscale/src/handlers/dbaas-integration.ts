import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DbaasServiceNameSchema, EnumIntegrationTypesSchema } from '../components'

export const dbaasIntegrationHandler = new Hono()
  .get(
    '/dbaas-integration/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-integration/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settings: Schema.Struct({}).annotate({ description: 'Integration settings' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-integration/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-integration',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'integration-type': EnumIntegrationTypesSchema.annotate({
            description: 'Integration type',
          }),
          'source-service': DbaasServiceNameSchema.annotate({ description: 'A source service' }),
          'dest-service': DbaasServiceNameSchema.annotate({ description: 'A destination service' }),
          settings: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Integration settings' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
