import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateRunnerSchema, RunnerHealthcheckSchema } from '../components'

export const runnersHandler = new Hono()
  .get(
    '/runners',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ regionId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runners',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateRunnerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runners/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/runners/by-sandbox/:sandboxId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runners/by-snapshot-ref',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runners/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/runners/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runners/:id/full',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/runners/:id/scheduling',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/runners/:id/draining',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runners/healthcheck',
    sValidator('json', Schema.toStandardSchemaV1(RunnerHealthcheckSchema)),
    (c) => { throw new Error('Not implemented') },
  )
