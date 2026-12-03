import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  IdSchema,
  DataEditChannelSchema,
  DataCreateInviteSchema,
  DataMessageSendSchema,
  MessageSortSchema,
  DataMessageSearchSchema,
  DataEditMessageSchema,
  OptionsBulkDeleteSchema,
  DataCreateGroupSchema,
  DataJoinCallSchema,
  DataSetRolePermissionsSchema,
  DataDefaultChannelPermissionsSchema,
  CreateWebhookBodySchema,
} from '../components'

export const channelsHandler = new Hono()
  .put(
    '/channels/:target/ack/:message',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, message: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          leave_silently: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ description: 'Whether to not send a leave message' }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels/:target',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataEditChannelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/invites',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataCreateInviteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target/messages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(1n),
                    Schema.isLessThanOrEqualToBigInt(100n),
                  ),
                ),
              ),
            ).annotate({
              description:
                'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
            }),
          ),
          before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ),
            ).annotate({ description: 'Message id before which messages should be fetched' }),
          ),
          after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ),
            ).annotate({ description: 'Message id after which messages should be fetched' }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(MessageSortSchema)),
            ).annotate({ description: 'Message sort direction' }),
          ),
          nearby: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ),
            ).annotate({
              description:
                "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
            }),
          ),
          include_users: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({
              description: 'Whether to include user (and member, if server channel) objects',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/messages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataMessageSendSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(DataMessageSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/messages/:msg/pin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/pin',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target/messages/:msg',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels/:target/messages/:msg',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataEditMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/bulk',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OptionsBulkDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/create',
    sValidator('json', Schema.toStandardSchemaV1(DataCreateGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:group_id/recipients/:member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_id: IdSchema, member_id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:group_id/recipients/:member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_id: IdSchema, member_id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/join_call',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(DataJoinCallSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/end_ring/:target_user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, target_user: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/permissions/:role_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, role_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataSetRolePermissionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/permissions/default',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataDefaultChannelPermissionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/messages/:msg/reactions/:emoji',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ target: IdSchema, msg: IdSchema, emoji: IdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/reactions/:emoji',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ target: IdSchema, msg: IdSchema, emoji: IdSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "Remove a specific user's reaction",
            }),
          ),
          remove_all: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ description: 'Remove all reactions' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/reactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channel_id/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: IdSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateWebhookBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
