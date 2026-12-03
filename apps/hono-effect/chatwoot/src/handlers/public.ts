import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  PublicContactCreateUpdatePayloadSchema,
  PublicMessageCreatePayloadSchema,
  PublicMessageUpdatePayloadSchema,
  PublicConversationCreatePayloadSchema,
} from '../components'

export const publicHandler = new Hono()
  .get(
    '/public/api/v1/inboxes/:inbox_identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ inbox_identifier: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ inbox_identifier: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublicContactCreateUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_identifier: Schema.String, contact_identifier: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_identifier: Schema.String, contact_identifier: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublicContactCreateUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_identifier: Schema.String, contact_identifier: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ identifier_hash: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_identifier: Schema.String, contact_identifier: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ identifier_hash: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublicConversationCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_identifier: Schema.String,
          contact_identifier: Schema.String,
          conversation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ identifier_hash: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_identifier: Schema.String,
          contact_identifier: Schema.String,
          conversation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ identifier_hash: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_typing',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_identifier: Schema.String,
          contact_identifier: Schema.String,
          conversation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier_hash: Schema.optionalKey(Schema.String),
          typing_status: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typing_status: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'The typing status to set',
              jsonSchemaExamples: ['on'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/update_last_seen',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_identifier: Schema.String,
          contact_identifier: Schema.String,
          conversation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ identifier_hash: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_identifier: Schema.String,
          contact_identifier: Schema.String,
          conversation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ identifier_hash: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_identifier: Schema.String,
          contact_identifier: Schema.String,
          conversation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ identifier_hash: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublicMessageCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages/:message_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_identifier: Schema.String,
          contact_identifier: Schema.String,
          conversation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          message_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ identifier_hash: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublicMessageUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
