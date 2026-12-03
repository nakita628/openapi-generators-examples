import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ExecBodySchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/actions/:serviceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/actions/:serviceId/:actionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, actionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/actions/:serviceId/:actionId/exec',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, actionId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExecBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/actions/:serviceId/:actionId/help',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, actionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/login', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/logout', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/services', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/services',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_description_url: Schema.String.annotate({
            description: 'The URL of the resource containing the service description to load.',
          }),
          service_moniker: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/services/:serviceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/services/:serviceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
