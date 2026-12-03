import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  RemoteConnectionCreationRequestSchema,
  RemoteConnectionUpdateRequestSchema,
} from '../components'

export const remotesHandler = new Hono()
  .get(
    '/remotes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          remoteURL: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/remotes',
    sValidator('json', Schema.toStandardSchemaV1(RemoteConnectionCreationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/remotes/:remoteID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ remoteID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/remotes/:remoteID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ remoteID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/remotes/:remoteID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ remoteID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RemoteConnectionUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
