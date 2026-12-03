import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  ChannelGetOrCreateRequestSchema,
  ChannelStopWatchingRequestSchema,
  CreateCallRequestSchema,
  DeleteChannelsRequestSchema,
  HideChannelRequestSchema,
  MarkChannelsReadRequestSchema,
  MarkReadRequestSchema,
  MarkUnreadRequestSchema,
  OnlyUserIDRequestSchema,
  QueryChannelsRequestSchema,
  SendEventRequestSchema,
  SendMessageRequestSchema,
  ShowChannelRequestSchema,
  TruncateChannelRequestSchema,
  UpdateChannelPartialRequestSchema,
  UpdateChannelRequestSchema,
} from '../components'

export const channelsHandler = new Hono()
  .post(
    '/channels',
    sValidator('json', Schema.toStandardSchemaV1(QueryChannelsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/delete',
    sValidator('json', Schema.toStandardSchemaV1(DeleteChannelsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/read',
    sValidator('json', Schema.toStandardSchemaV1(MarkChannelsReadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/query',
    sValidator('json', Schema.toStandardSchemaV1(ChannelGetOrCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id',
    sValidator('json', Schema.toStandardSchemaV1(UpdateChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/channels/:type/:id', (c) => { throw new Error('Not implemented') })
  .patch(
    '/channels/:type/:id',
    sValidator('json', Schema.toStandardSchemaV1(UpdateChannelPartialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/call',
    sValidator('json', Schema.toStandardSchemaV1(CreateCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/event',
    sValidator('json', Schema.toStandardSchemaV1(SendEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/file',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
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
              Schema.Struct({
                file: Schema.optionalKey(Schema.String.annotate({ description: 'file field' })),
                user: Schema.optionalKey(
                  OnlyUserIDRequestSchema.annotate({
                    description: 'user for the request **server side only**',
                  }),
                ),
              }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:type/:id/file',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/hide',
    sValidator('json', Schema.toStandardSchemaV1(HideChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/image',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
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
              Schema.Struct({
                file: Schema.optionalKey(Schema.String),
                upload_sizes: Schema.optionalKey(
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
                        Schema.Struct({
                          crop: Schema.optionalKey(
                            Schema.Literals(['top', 'bottom', 'left', 'right', 'center']).annotate({
                              description: 'Crop mode',
                            }),
                          ),
                          height: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            )
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .annotate({ description: 'Target image height' }),
                          ),
                          resize: Schema.optionalKey(
                            Schema.Literals(['clip', 'crop', 'scale', 'fill']).annotate({
                              description: 'Resize method',
                            }),
                          ),
                          width: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            )
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .annotate({ description: 'Target image width' }),
                          ),
                        }),
                      ),
                    ),
                  ).annotate({
                    description: 'field with JSON-encoded array of image size configurations',
                  }),
                ),
                user: Schema.optionalKey(OnlyUserIDRequestSchema),
              }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:type/:id/image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/message',
    sValidator('json', Schema.toStandardSchemaV1(SendMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/channels/:type/:id/messages', (c) => { throw new Error('Not implemented') })
  .post(
    '/channels/:type/:id/query',
    sValidator('json', Schema.toStandardSchemaV1(ChannelGetOrCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/read',
    sValidator('json', Schema.toStandardSchemaV1(MarkReadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/show',
    sValidator('json', Schema.toStandardSchemaV1(ShowChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/stop-watching',
    sValidator('json', Schema.toStandardSchemaV1(ChannelStopWatchingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/truncate',
    sValidator('json', Schema.toStandardSchemaV1(TruncateChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:type/:id/unread',
    sValidator('json', Schema.toStandardSchemaV1(MarkUnreadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
