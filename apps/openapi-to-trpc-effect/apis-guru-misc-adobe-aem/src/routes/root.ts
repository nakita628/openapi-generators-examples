import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  postIntermediatePathAuthorizableIdKsHtml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          intermediatePath: Schema.String,
          authorizableId: Schema.String,
          ':operation': Schema.optionalKey(Schema.String),
          currentPassword: Schema.optionalKey(Schema.String),
          newPassword: Schema.optionalKey(Schema.String),
          rePassword: Schema.optionalKey(Schema.String),
          keyPassword: Schema.optionalKey(Schema.String),
          keyStorePass: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          newAlias: Schema.optionalKey(Schema.String),
          removeAlias: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntermediatePathAuthorizableIdKsJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ intermediatePath: Schema.String, authorizableId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntermediatePathAuthorizableIdKeystoreStoreP12: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ intermediatePath: Schema.String, authorizableId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
          'jcr:primaryType': Schema.String,
          ':name': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPathName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPathName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
          name: Schema.String,
          ':operation': Schema.optionalKey(Schema.String),
          deleteAuthorizable: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePathName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPathNameRwHtml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
          name: Schema.String,
          addMembers: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
