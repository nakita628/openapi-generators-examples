import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const environmentsRouter = t.router({
  getEnvironments: t.procedure
    .output(
      type({
        'environments?': type(
          type({ 'id?': 'string', 'name?': 'string', 'owner?': 'string', 'uid?': 'string' }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvironments: t.procedure
    .input(
      type({
        'environment?': type({
          'name?': 'string',
          'values?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
        }),
      }),
    )
    .output(
      type({ 'environment?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentsEnvironmentUid: t.procedure
    .input(type({ environment_uid: 'string' }))
    .output(
      type({
        'environment?': type({
          'id?': 'string',
          'name?': 'string',
          'values?': type(
            type({
              'enabled?': 'boolean',
              'hovered?': 'boolean',
              'key?': 'string',
              'type?': 'string',
              'value?': 'string',
            }),
          ).array(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnvironmentsEnvironmentUid: t.procedure
    .input(
      type({
        environment_uid: 'string',
        'environment?': type({
          'name?': 'string',
          'values?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
        }),
      }),
    )
    .output(
      type({ 'environment?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvironmentsEnvironmentUid: t.procedure
    .input(type({ environment_uid: 'string' }))
    .output(type({ 'environment?': type({ 'id?': 'string', 'uid?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
