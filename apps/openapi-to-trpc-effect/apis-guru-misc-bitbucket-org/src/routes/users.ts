import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AccountSchema,
  ApplicationPropertySchema,
  PaginatedPipelineVariablesSchema,
  PaginatedSshUserKeysSchema,
  PipelineVariableSchema,
  SearchResultPageSchema,
  SshAccountKeySchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersSelectedUser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserPipelinesConfigVariables: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaginatedPipelineVariablesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSelectedUserPipelinesConfigVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ selected_user: Schema.String, body: PipelineVariableSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineVariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserPipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ selected_user: Schema.String, variable_uuid: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersSelectedUserPipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          variable_uuid: Schema.String,
          body: PipelineVariableSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineVariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersSelectedUserPipelinesConfigVariablesVariableUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ selected_user: Schema.String, variable_uuid: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserPropertiesAppKeyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersSelectedUserPropertiesAppKeyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
          _attributes: Schema.optionalKey(Schema.Array(Schema.Literals(['public', 'read_only']))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersSelectedUserPropertiesAppKeyPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          app_key: Schema.String,
          property_name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserSearchCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          search_query: Schema.String,
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pagelen: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResultPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserSshKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaginatedSshUserKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSelectedUserSshKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ selected_user: Schema.String, body: SshAccountKeySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SshAccountKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSelectedUserSshKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ key_id: Schema.String, selected_user: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SshAccountKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersSelectedUserSshKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.String,
          selected_user: Schema.String,
          body: SshAccountKeySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SshAccountKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersSelectedUserSshKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ key_id: Schema.String, selected_user: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
