import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Clips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.Struct({})),
          page: Schema.optionalKey(Schema.Struct({})),
          sort: Schema.optionalKey(
            Schema.Literals([
              'created_at',
              '-created_at',
              'original_created_at',
              '-original_created_at',
              'name',
              '-name',
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Clips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            attributes: Schema.Struct({
              end_time: Schema.Number.annotate({ jsonSchemaExamples: [12.3] }),
              media_id: Schema.String.annotate({
                jsonSchemaExamples: ['9b9a2e82-5b47-4f59-831d-4c239824b983'],
              }),
              name: Schema.String.annotate({ jsonSchemaExamples: ['Example New Clip'] }),
              start_time: Schema.Number.annotate({ jsonSchemaExamples: [10.1] }),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClipsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ClipsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.Struct({
              end_time: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12.3] })),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Example Clip'] }),
              ),
              start_time: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [10.1] }),
              ),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClipsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DirectUploads: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Medias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.Struct({})),
          page: Schema.optionalKey(Schema.Struct({})),
          sort: Schema.optionalKey(
            Schema.Literals([
              'created_at',
              '-created_at',
              'original_created_at',
              '-original_created_at',
              'name',
              '-name',
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Medias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            attributes: Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Video description'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Video name'] }),
              ),
              source_url: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    '(required if importing a video from a source url) https://archive.org/download/SF143/SF143_512kb.mp4',
                  ],
                }),
              ),
              upload_id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    '(required if uploading a local file) ey399vjdkdjf0jslcjd0wjc0ujffj3432lo23kk2o22',
                  ],
                }),
              ),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediasId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MediasId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Writing by Sam Denby; Research by Sam Denby and Tristan Purdy',
                  ],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Why Electric Planes are Inevitably Coming'],
                }),
              ),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MediasId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhookSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.Struct({})),
          sort: Schema.optionalKey(
            Schema.Literals([
              'created_at',
              '-created_at',
              'original_created_at',
              '-original_created_at',
              'name',
              '-name',
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WebhookSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            attributes: Schema.Struct({
              subscribed_events: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  jsonSchemaExamples: [['media.processing_finished']],
                }),
              ),
              url: Schema.String.annotate({
                jsonSchemaExamples: ['https://example.com/contentgroove_webhooks/12345'],
              }),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhookSubscriptionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WebhookSubscriptionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
