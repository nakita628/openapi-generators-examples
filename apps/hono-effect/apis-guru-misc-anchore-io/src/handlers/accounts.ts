import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AccessCredentialSchema,
  AccountCreationRequestSchema,
  AccountStatusSchema,
  UserCreationRequestSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.Literals(['enabled', 'disabled', 'deleting'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    sValidator('json', Schema.toStandardSchemaV1(AccountCreationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountname: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountname: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountname/state',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountname: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AccountStatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountname: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountname/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountname: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserCreationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountname: Schema.String, username: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname/users/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountname: Schema.String, username: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users/:username/credentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountname: Schema.String, username: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountname/users/:username/credentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountname: Schema.String, username: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AccessCredentialSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname/users/:username/credentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountname: Schema.String, username: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ credential_type: Schema.Literal('password') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
