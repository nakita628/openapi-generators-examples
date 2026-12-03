import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sshKeyHandler = new Hono()
  .get(
    '/ssh-key/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ssh-key/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ssh-key', (c) => { throw new Error('Not implemented') })
  .post(
    '/ssh-key',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/),
          ).annotate({ description: 'SSH key name' }),
          'public-key': Schema.String.annotate({ description: 'Public key value' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
