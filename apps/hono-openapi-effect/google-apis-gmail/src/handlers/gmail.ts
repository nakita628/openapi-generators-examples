import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AutoForwardingSchema,
  BatchDeleteMessagesRequestSchema,
  BatchModifyMessagesRequestSchema,
  CseIdentitySchema,
  CseKeyPairSchema,
  DelegateSchema,
  DisableCseKeyPairRequestSchema,
  DraftSchema,
  EnableCseKeyPairRequestSchema,
  FilterSchema,
  ForwardingAddressSchema,
  ImapSettingsSchema,
  LabelSchema,
  LanguageSettingsSchema,
  ListCseIdentitiesResponseSchema,
  ListCseKeyPairsResponseSchema,
  ListDelegatesResponseSchema,
  ListDraftsResponseSchema,
  ListFiltersResponseSchema,
  ListForwardingAddressesResponseSchema,
  ListHistoryResponseSchema,
  ListLabelsResponseSchema,
  ListMessagesResponseSchema,
  ListSendAsResponseSchema,
  ListSmimeInfoResponseSchema,
  ListThreadsResponseSchema,
  MessageSchema,
  MessagePartBodySchema,
  ModifyMessageRequestSchema,
  ModifyThreadRequestSchema,
  ObliterateCseKeyPairRequestSchema,
  PopSettingsSchema,
  ProfileSchema,
  SendAsSchema,
  SmimeInfoSchema,
  ThreadSchema,
  VacationSettingsSchema,
  WatchRequestSchema,
  WatchResponseSchema,
} from '../components'

export const gmailHandler = new Hono()
  .get(
    '/gmail/v1/users/:userId/drafts',
    describeRoute({
      description: "Lists the drafts in the user's mailbox.",
      operationId: 'gmail.users.drafts.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDraftsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          includeSpamTrash: Schema.optionalKey(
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
          maxResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          pageToken: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/drafts',
    describeRoute({
      description: 'Creates a new draft with the `DRAFT` label.',
      operationId: 'gmail.users.drafts.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DraftSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/drafts/send',
    describeRoute({
      description:
        'Sends the specified, existing draft to the recipients in the `To`, `Cc`, and `Bcc` headers.',
      operationId: 'gmail.users.drafts.send',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/drafts/:id',
    describeRoute({
      description: 'Gets the specified draft.',
      operationId: 'gmail.users.drafts.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DraftSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['minimal', 'full', 'raw', 'metadata'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/gmail/v1/users/:userId/drafts/:id',
    describeRoute({
      description: "Replaces a draft's content.",
      operationId: 'gmail.users.drafts.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DraftSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/gmail/v1/users/:userId/drafts/:id',
    describeRoute({
      description:
        'Immediately and permanently deletes the specified draft. Does not simply trash it.',
      operationId: 'gmail.users.drafts.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/history',
    describeRoute({
      description:
        'Lists the history of all changes to the given mailbox. History results are returned in chronological order (increasing `historyId`).',
      operationId: 'gmail.users.history.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListHistoryResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          historyTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['messageAdded', 'messageDeleted', 'labelAdded', 'labelRemoved']),
                ),
              ),
            ),
          ),
          labelId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          pageToken: Schema.optionalKey(Schema.String),
          startHistoryId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/labels',
    describeRoute({
      description: "Lists all labels in the user's mailbox.",
      operationId: 'gmail.users.labels.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListLabelsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.labels'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.labels'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/labels',
    describeRoute({
      description: 'Creates a new label.',
      operationId: 'gmail.users.labels.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LabelSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.labels'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.labels'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LabelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/labels/:id',
    describeRoute({
      description: 'Gets the specified label.',
      operationId: 'gmail.users.labels.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LabelSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.labels'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.labels'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/gmail/v1/users/:userId/labels/:id',
    describeRoute({
      description: 'Updates the specified label.',
      operationId: 'gmail.users.labels.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LabelSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.labels'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.labels'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LabelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/gmail/v1/users/:userId/labels/:id',
    describeRoute({
      description:
        'Immediately and permanently deletes the specified label and removes it from any messages and threads that it is applied to.',
      operationId: 'gmail.users.labels.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.labels'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.labels'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gmail/v1/users/:userId/labels/:id',
    describeRoute({
      description: 'Patch the specified label.',
      operationId: 'gmail.users.labels.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LabelSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.labels'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.labels'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LabelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/messages',
    describeRoute({
      description: "Lists the messages in the user's mailbox.",
      operationId: 'gmail.users.messages.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListMessagesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          includeSpamTrash: Schema.optionalKey(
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
          labelIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          pageToken: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/messages',
    describeRoute({
      description:
        "Directly inserts a message into only this user's mailbox similar to `IMAP APPEND`, bypassing most scanning and classification. Does not send a message.",
      operationId: 'gmail.users.messages.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.insert'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.insert'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          deleted: Schema.optionalKey(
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
          internalDateSource: Schema.optionalKey(Schema.Literals(['receivedTime', 'dateHeader'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/messages/batchDelete',
    describeRoute({
      description:
        'Deletes many messages by message ID. Provides no guarantees that messages were not already deleted or even existed at all.',
      operationId: 'gmail.users.messages.batchDelete',
      responses: { '200': { description: 'Successful response' } },
      security: [{ Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] }],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteMessagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/messages/batchModify',
    describeRoute({
      description: 'Modifies the labels on the specified messages.',
      operationId: 'gmail.users.messages.batchModify',
      responses: { '200': { description: 'Successful response' } },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BatchModifyMessagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/messages/import',
    describeRoute({
      description:
        "Imports a message into only this user's mailbox, with standard email delivery scanning and classification similar to receiving via SMTP. This method doesn't perform SPF checks, so it might not work for some spam messages, such as those attempting to perform domain spoofing. This method does not send a message. Note: This function doesn't trigger forwarding rules or filters set up by the user.",
      operationId: 'gmail.users.messages.import',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.insert'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.insert'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          deleted: Schema.optionalKey(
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
          internalDateSource: Schema.optionalKey(Schema.Literals(['receivedTime', 'dateHeader'])),
          neverMarkSpam: Schema.optionalKey(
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
          processForCalendar: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/messages/send',
    describeRoute({
      description:
        'Sends the specified message to the recipients in the `To`, `Cc`, and `Bcc` headers. For example usage, see [Sending email](https://developers.google.com/gmail/api/guides/sending).',
      operationId: 'gmail.users.messages.send',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.action.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.send'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.send'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/messages/:id',
    describeRoute({
      description: 'Gets the specified message.',
      operationId: 'gmail.users.messages.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.action'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.action'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['minimal', 'full', 'raw', 'metadata'])),
          metadataHeaders: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/gmail/v1/users/:userId/messages/:id',
    describeRoute({
      description:
        'Immediately and permanently deletes the specified message. This operation cannot be undone. Prefer `messages.trash` instead.',
      operationId: 'gmail.users.messages.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [{ Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] }],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/messages/:id/modify',
    describeRoute({
      description: 'Modifies the labels on the specified message.',
      operationId: 'gmail.users.messages.modify',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ModifyMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/messages/:id/trash',
    describeRoute({
      description: 'Moves the specified message to the trash.',
      operationId: 'gmail.users.messages.trash',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/messages/:id/untrash',
    describeRoute({
      description: 'Removes the specified message from the trash.',
      operationId: 'gmail.users.messages.untrash',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/messages/:messageId/attachments/:id',
    describeRoute({
      description: 'Gets the specified message attachment.',
      operationId: 'gmail.users.messages.attachments.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessagePartBodySchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.action'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.action'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, messageId: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/profile',
    describeRoute({
      description: "Gets the current user's Gmail profile.",
      operationId: 'gmail.users.getProfile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProfileSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.compose'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.compose'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/autoForwarding',
    describeRoute({
      description: 'Gets the auto-forwarding setting for the specified account.',
      operationId: 'gmail.users.settings.getAutoForwarding',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutoForwardingSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/gmail/v1/users/:userId/settings/autoForwarding',
    describeRoute({
      description:
        'Updates the auto-forwarding setting for the specified account. A verified forwarding address must be specified when auto-forwarding is enabled. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.updateAutoForwarding',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutoForwardingSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AutoForwardingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/cse/identities',
    describeRoute({
      description: 'Lists the client-side encrypted identities for an authenticated user.',
      operationId: 'gmail.users.settings.cse.identities.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCseIdentitiesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/settings/cse/identities',
    describeRoute({
      description:
        "Creates and configures a client-side encryption identity that's authorized to send mail from the user account. Google publishes the S/MIME certificate to a shared domain-wide directory so that people within a Google Workspace organization can encrypt and send mail to the identity.",
      operationId: 'gmail.users.settings.cse.identities.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CseIdentitySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CseIdentitySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/cse/identities/:cseEmailAddress',
    describeRoute({
      description: 'Retrieves a client-side encryption identity configuration.',
      operationId: 'gmail.users.settings.cse.identities.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CseIdentitySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, cseEmailAddress: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/gmail/v1/users/:userId/settings/cse/identities/:cseEmailAddress',
    describeRoute({
      description:
        'Deletes a client-side encryption identity. The authenticated user can no longer use the identity to send encrypted messages. You cannot restore the identity after you delete it. Instead, use the CreateCseIdentity method to create another identity with the same configuration.',
      operationId: 'gmail.users.settings.cse.identities.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, cseEmailAddress: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gmail/v1/users/:userId/settings/cse/identities/:emailAddress',
    describeRoute({
      description:
        "Associates a different key pair with an existing client-side encryption identity. The updated key pair must validate against Google's [S/MIME certificate profiles](https://support.google.com/a/answer/7300887).",
      operationId: 'gmail.users.settings.cse.identities.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CseIdentitySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, emailAddress: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CseIdentitySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/cse/keypairs',
    describeRoute({
      description: 'Lists client-side encryption key pairs for an authenticated user.',
      operationId: 'gmail.users.settings.cse.keypairs.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCseKeyPairsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/settings/cse/keypairs',
    describeRoute({
      description:
        'Creates and uploads a client-side encryption S/MIME public key certificate chain and private key metadata for the authenticated user.',
      operationId: 'gmail.users.settings.cse.keypairs.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CseKeyPairSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CseKeyPairSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/cse/keypairs/:keyPairId',
    describeRoute({
      description: 'Retrieves an existing client-side encryption key pair.',
      operationId: 'gmail.users.settings.cse.keypairs.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CseKeyPairSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, keyPairId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/settings/cse/keypairs/:keyPairId:disable',
    describeRoute({
      description:
        'Turns off a client-side encryption key pair. The authenticated user can no longer use the key pair to decrypt incoming CSE message texts or sign outgoing CSE mail. To regain access, use the EnableCseKeyPair to turn on the key pair. After 30 days, you can permanently delete the key pair by using the ObliterateCseKeyPair method.',
      operationId: 'gmail.users.settings.cse.keypairs.disable',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CseKeyPairSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, keyPairId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DisableCseKeyPairRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/settings/cse/keypairs/:keyPairId:enable',
    describeRoute({
      description:
        'Turns on a client-side encryption key pair that was turned off. The key pair becomes active again for any associated client-side encryption identities.',
      operationId: 'gmail.users.settings.cse.keypairs.enable',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CseKeyPairSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, keyPairId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EnableCseKeyPairRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/settings/cse/keypairs/:keyPairId:obliterate',
    describeRoute({
      description:
        "Deletes a client-side encryption key pair permanently and immediately. You can only permanently delete key pairs that have been turned off for more than 30 days. To turn off a key pair, use the DisableCseKeyPair method. Gmail can't restore or decrypt any messages that were encrypted by an obliterated key. Authenticated users and Google Workspace administrators lose access to reading the encrypted messages.",
      operationId: 'gmail.users.settings.cse.keypairs.obliterate',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, keyPairId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ObliterateCseKeyPairRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/delegates',
    describeRoute({
      description:
        'Lists the delegates for the specified account. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.delegates.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDelegatesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/settings/delegates',
    describeRoute({
      description:
        'Adds a delegate with its verification status set directly to `accepted`, without sending any verification email. The delegate user must be a member of the same Google Workspace organization as the delegator user. Gmail imposes limitations on the number of delegates and delegators each user in a Google Workspace organization can have. These limits depend on your organization, but in general each user can have up to 25 delegates and up to 10 delegators. Note that a delegate user must be referred to by their primary email address, and not an email alias. Also note that when a new delegate is created, there may be up to a one minute delay before the new delegate is available for use. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.delegates.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DelegateSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DelegateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/delegates/:delegateEmail',
    describeRoute({
      description:
        'Gets the specified delegate. Note that a delegate user must be referred to by their primary email address, and not an email alias. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.delegates.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DelegateSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, delegateEmail: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/gmail/v1/users/:userId/settings/delegates/:delegateEmail',
    describeRoute({
      description:
        'Removes the specified delegate (which can be of any verification status), and revokes any verification that may have been required for using it. Note that a delegate user must be referred to by their primary email address, and not an email alias. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.delegates.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, delegateEmail: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/filters',
    describeRoute({
      description: 'Lists the message filters of a Gmail user.',
      operationId: 'gmail.users.settings.filters.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListFiltersResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/settings/filters',
    describeRoute({
      description: 'Creates a filter. Note: you can only create a maximum of 1,000 filters.',
      operationId: 'gmail.users.settings.filters.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FilterSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/filters/:id',
    describeRoute({
      description: 'Gets a filter.',
      operationId: 'gmail.users.settings.filters.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FilterSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/gmail/v1/users/:userId/settings/filters/:id',
    describeRoute({
      description: 'Immediately and permanently deletes the specified filter.',
      operationId: 'gmail.users.settings.filters.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/forwardingAddresses',
    describeRoute({
      description: 'Lists the forwarding addresses for the specified account.',
      operationId: 'gmail.users.settings.forwardingAddresses.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListForwardingAddressesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/settings/forwardingAddresses',
    describeRoute({
      description:
        "Creates a forwarding address. If ownership verification is required, a message will be sent to the recipient and the resource's verification status will be set to `pending`; otherwise, the resource will be created with verification status set to `accepted`. This method is only available to service account clients that have been delegated domain-wide authority.",
      operationId: 'gmail.users.settings.forwardingAddresses.create',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForwardingAddressSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ForwardingAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/forwardingAddresses/:forwardingEmail',
    describeRoute({
      description: 'Gets the specified forwarding address.',
      operationId: 'gmail.users.settings.forwardingAddresses.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForwardingAddressSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, forwardingEmail: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/gmail/v1/users/:userId/settings/forwardingAddresses/:forwardingEmail',
    describeRoute({
      description:
        'Deletes the specified forwarding address and revokes any verification that may have been required. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.forwardingAddresses.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, forwardingEmail: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/imap',
    describeRoute({
      description: 'Gets IMAP settings.',
      operationId: 'gmail.users.settings.getImap',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ImapSettingsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/gmail/v1/users/:userId/settings/imap',
    describeRoute({
      description: 'Updates IMAP settings.',
      operationId: 'gmail.users.settings.updateImap',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ImapSettingsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ImapSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/language',
    describeRoute({
      description: 'Gets language settings.',
      operationId: 'gmail.users.settings.getLanguage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LanguageSettingsSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/gmail/v1/users/:userId/settings/language',
    describeRoute({
      description:
        'Updates language settings. If successful, the return object contains the `displayLanguage` that was saved for the user, which may differ from the value passed into the request. This is because the requested `displayLanguage` may not be directly supported by Gmail but have a close variant that is, and so the variant may be chosen and saved instead.',
      operationId: 'gmail.users.settings.updateLanguage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LanguageSettingsSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LanguageSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/pop',
    describeRoute({
      description: 'Gets POP settings.',
      operationId: 'gmail.users.settings.getPop',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PopSettingsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/gmail/v1/users/:userId/settings/pop',
    describeRoute({
      description: 'Updates POP settings.',
      operationId: 'gmail.users.settings.updatePop',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PopSettingsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PopSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/sendAs',
    describeRoute({
      description:
        'Lists the send-as aliases for the specified account. The result includes the primary send-as address associated with the account as well as any custom "from" aliases.',
      operationId: 'gmail.users.settings.sendAs.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSendAsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/settings/sendAs',
    describeRoute({
      description:
        'Creates a custom "from" send-as alias. If an SMTP MSA is specified, Gmail will attempt to connect to the SMTP service to validate the configuration before creating the alias. If ownership verification is required for the alias, a message will be sent to the email address and the resource\'s verification status will be set to `pending`; otherwise, the resource will be created with verification status set to `accepted`. If a signature is provided, Gmail will sanitize the HTML before saving it with the alias. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.sendAs.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SendAsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SendAsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail',
    describeRoute({
      description:
        'Gets the specified send-as alias. Fails with an HTTP 404 error if the specified address is not a member of the collection.',
      operationId: 'gmail.users.settings.sendAs.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SendAsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail',
    describeRoute({
      description:
        'Updates a send-as alias. If a signature is provided, Gmail will sanitize the HTML before saving it with the alias. Addresses other than the primary address for the account can only be updated by service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.sendAs.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SendAsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SendAsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail',
    describeRoute({
      description:
        'Deletes the specified send-as alias. Revokes any verification that may have been required for using it. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.sendAs.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail',
    describeRoute({
      description: 'Patch the specified send-as alias.',
      operationId: 'gmail.users.settings.sendAs.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SendAsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SendAsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/smimeInfo',
    describeRoute({
      description: 'Lists S/MIME configs for the specified send-as alias.',
      operationId: 'gmail.users.settings.sendAs.smimeInfo.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSmimeInfoResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/smimeInfo',
    describeRoute({
      description:
        'Insert (upload) the given S/MIME config for the specified send-as alias. Note that pkcs12 format is required for the key.',
      operationId: 'gmail.users.settings.sendAs.smimeInfo.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SmimeInfoSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SmimeInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/smimeInfo/:id',
    describeRoute({
      description: 'Gets the specified S/MIME config for the specified send-as alias.',
      operationId: 'gmail.users.settings.sendAs.smimeInfo.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SmimeInfoSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/smimeInfo/:id',
    describeRoute({
      description: 'Deletes the specified S/MIME config for the specified send-as alias.',
      operationId: 'gmail.users.settings.sendAs.smimeInfo.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/smimeInfo/:id/setDefault',
    describeRoute({
      description: 'Sets the default S/MIME config for the specified send-as alias.',
      operationId: 'gmail.users.settings.sendAs.smimeInfo.setDefault',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/verify',
    describeRoute({
      description:
        'Sends a verification email to the specified send-as alias address. The verification status must be `pending`. This method is only available to service account clients that have been delegated domain-wide authority.',
      operationId: 'gmail.users.settings.sendAs.verify',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.sharing'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/settings/vacation',
    describeRoute({
      description: 'Gets vacation responder settings.',
      operationId: 'gmail.users.settings.getVacation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VacationSettingsSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/gmail/v1/users/:userId/settings/vacation',
    describeRoute({
      description: 'Updates vacation responder settings.',
      operationId: 'gmail.users.settings.updateVacation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VacationSettingsSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.settings.basic'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.settings.basic'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VacationSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/stop',
    describeRoute({
      description: 'Stop receiving push notifications for the given user mailbox.',
      operationId: 'gmail.users.stop',
      responses: { '200': { description: 'Successful response' } },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/threads',
    describeRoute({
      description: "Lists the threads in the user's mailbox.",
      operationId: 'gmail.users.threads.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListThreadsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          includeSpamTrash: Schema.optionalKey(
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
          labelIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          pageToken: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gmail/v1/users/:userId/threads/:id',
    describeRoute({
      description: 'Gets the specified thread.',
      operationId: 'gmail.users.threads.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ThreadSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.action'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.action'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.addons.current.message.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.addons.current.message.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['full', 'metadata', 'minimal'])),
          metadataHeaders: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/gmail/v1/users/:userId/threads/:id',
    describeRoute({
      description:
        'Immediately and permanently deletes the specified thread. Any messages that belong to the thread are also deleted. This operation cannot be undone. Prefer `threads.trash` instead.',
      operationId: 'gmail.users.threads.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [{ Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] }],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/threads/:id/modify',
    describeRoute({
      description:
        'Modifies the labels applied to the thread. This applies to all messages in the thread.',
      operationId: 'gmail.users.threads.modify',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ThreadSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ModifyThreadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/threads/:id/trash',
    describeRoute({
      description:
        'Moves the specified thread to the trash. Any messages that belong to the thread are also moved to the trash.',
      operationId: 'gmail.users.threads.trash',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ThreadSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/threads/:id/untrash',
    describeRoute({
      description:
        'Removes the specified thread from the trash. Any messages that belong to the thread are also removed from the trash.',
      operationId: 'gmail.users.threads.untrash',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ThreadSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gmail/v1/users/:userId/watch',
    describeRoute({
      description: 'Set up or update a push notification watch on the given user mailbox.',
      operationId: 'gmail.users.watch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WatchResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        { Oauth2: ['https://mail.google.com/'], Oauth2c: ['https://mail.google.com/'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.modify'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.modify'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/gmail.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/gmail.readonly'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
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
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
