import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  MessageEventSchema,
  SystemMessageSchema,
  MessageVisibilityUpdateSchema,
  AdminConfigValueSchema,
} from '../components'

export const integrationsHandler = new Hono()
  .post(
    '/integrations/chat/system',
    sValidator('json', Schema.toStandardSchemaV1(MessageEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/integrations/chat/system', (c) => { throw new Error('Not implemented') })
  .post(
    '/integrations/chat/system/client/:clientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SystemMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/integrations/chat/system/client/:clientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/integrations/chat/user', (c) => { throw new Error('Not implemented') })
  .options('/integrations/chat/user', (c) => { throw new Error('Not implemented') })
  .post(
    '/integrations/chat/send',
    sValidator('json', Schema.toStandardSchemaV1(MessageEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/integrations/chat/send', (c) => { throw new Error('Not implemented') })
  .post(
    '/integrations/chat/action',
    sValidator('json', Schema.toStandardSchemaV1(MessageEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/integrations/chat/action', (c) => { throw new Error('Not implemented') })
  .post(
    '/integrations/chat/messagevisibility',
    sValidator('json', Schema.toStandardSchemaV1(MessageVisibilityUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/integrations/chat/messagevisibility', (c) => { throw new Error('Not implemented') })
  .get('/integrations/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/integrations/streamtitle',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/integrations/streamtitle', (c) => { throw new Error('Not implemented') })
  .get('/integrations/chat', (c) => { throw new Error('Not implemented') })
  .options('/integrations/chat', (c) => { throw new Error('Not implemented') })
  .get('/integrations/clients', (c) => { throw new Error('Not implemented') })
  .options('/integrations/clients', (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/moderation/chat/user/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
