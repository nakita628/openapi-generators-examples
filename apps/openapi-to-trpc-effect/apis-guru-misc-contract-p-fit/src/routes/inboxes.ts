import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DocumentModelGetSchema,
  DocumentModelPaginatedSchema,
  InboxModelGetSchema,
  InboxModelPostSchema,
} from '../components'

const t = initTRPC.create()

export const inboxesRouter = t.router({
  getInboxes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(InboxModelGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxes: t.procedure
    .input(Schema.toStandardSchemaV1(InboxModelPostSchema))
    .output(Schema.toStandardSchemaV1(InboxModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(InboxModelGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          project: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-z0-9]/),
              Schema.makeFilter((input) => [...input].length === 24, {
                expected: 'a string of 24 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboxModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdDocumentVersions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdDocuments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DocumentModelGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          how: Schema.Literals(['FULL', 'SOURCE_FILES']).pipe(
            Schema.withDecodingDefault(Effect.succeed('FULL')),
          ),
          what: Schema.Literals(['ALL', 'DONE']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ALL')),
          ),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdPaginated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          start_receive_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_receive_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          order_by: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DocumentModelPaginatedSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdReprocess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('predicted'))),
          reviewer: Schema.Literals(['Human', 'Machine']).pipe(
            Schema.withDecodingDefault(Effect.succeed('Machine')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
