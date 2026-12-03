import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContextCreatedSchema,
  ContextListSchema,
  ContextProjectRestrictionsListSchema,
  ContextSchema,
  DeleteContextResponseSchema,
  DeleteEnvVarSchema,
  EnvVarListSchema,
  RestrictionCreatedSchema,
  RestrictionDeletedSchema,
  UpdateEnvVarSchema,
} from '../components'

const t = initTRPC.create()

export const contextRouter = t.router({
  getContext: t.procedure
    .input(
      type({
        'owner-id?': 'string.uuid',
        'owner-slug?': 'string',
        'owner-type?': "'account' | 'organization'",
        'page-token?': 'string',
      }),
    )
    .output(ContextListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContext: t.procedure
    .input(ContextCreatedSchema)
    .output(
      type({
        id: type('string.uuid').describe('The unique ID of the context.'),
        name: type('string').describe('The user-defined name of the context.'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the context was created.'),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContextContextId: t.procedure
    .input(type({ context_id: 'string.uuid' }))
    .output(ContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContextContextId: t.procedure
    .input(type({ context_id: 'string.uuid' }))
    .output(DeleteContextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContextContextIdEnvironmentVariable: t.procedure
    .input(type({ context_id: 'string.uuid', 'page-token?': 'string' }))
    .output(EnvVarListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContextContextIdEnvironmentVariableEnvVarName: t.procedure
    .input(
      type({
        context_id: 'string.uuid',
        env_var_name: 'string',
        value: type('string').describe('The value of the environment variable'),
      }),
    )
    .output(UpdateEnvVarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContextContextIdEnvironmentVariableEnvVarName: t.procedure
    .input(type({ context_id: 'string.uuid', env_var_name: 'string' }))
    .output(DeleteEnvVarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContextContextIdRestrictions: t.procedure
    .input(type({ context_id: 'string.uuid' }))
    .output(ContextProjectRestrictionsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContextContextIdRestrictions: t.procedure
    .input(
      type({
        context_id: 'string.uuid',
        'restriction_type?': type("'project' | 'expression' | 'group'").describe(
          'Type of the restriction.',
        ),
        'restriction_value?': type('string').describe(
          'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
        ),
      }),
    )
    .output(RestrictionCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContextContextIdRestrictionsRestrictionId: t.procedure
    .input(type({ context_id: 'string.uuid', restriction_id: 'string' }))
    .output(RestrictionDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
