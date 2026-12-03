import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { QuickConnectStateSchema } from '../components'

export const quickConnectHandler = new Hono()
  .post('/QuickConnect/Activate', (c) => { throw new Error('Not implemented') })
  .post(
    '/QuickConnect/Authorize',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ description: 'Quick connect code to authorize.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/QuickConnect/Available',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.optionalKey(QuickConnectStateSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Connect',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secret: Schema.String.annotate({
            description: 'Secret previously returned from the Initiate endpoint.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/QuickConnect/Deauthorize', (c) => { throw new Error('Not implemented') })
  .get('/QuickConnect/Initiate', (c) => { throw new Error('Not implemented') })
  .get('/QuickConnect/Status', (c) => { throw new Error('Not implemented') })
