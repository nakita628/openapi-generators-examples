import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CidrBlockAndDescriptionSchema,
  EnvironmentPOSTInputSchema,
  EnvironmentSchema,
  EnvironmentWithCursorSchema,
  NetworkIsolationEnabledSchema,
  ProtectedStatusSchema,
} from '../components'

const t = initTRPC.create()

export const environmentsRouter = t.router({
  getEnvironments: t.procedure
    .input(
      type({
        'name?': 'string[]',
        projectId: 'string[]',
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ownerId?': 'string[]',
        'environmentId?': 'string[]',
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
      }),
    )
    .output(type(EnvironmentWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvironments: t.procedure
    .input(EnvironmentPOSTInputSchema)
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentsEnvironmentId: t.procedure
    .input(type({ environmentId: 'string' }))
    .output(EnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvironmentsEnvironmentId: t.procedure
    .input(type({ environmentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEnvironmentsEnvironmentId: t.procedure
    .input(
      type({
        environmentId: 'string',
        'name?': 'string',
        'networkIsolationEnabled?': NetworkIsolationEnabledSchema,
        'protectedStatus?': ProtectedStatusSchema,
        'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvironmentsEnvironmentIdResources: t.procedure
    .input(
      type({
        environmentId: 'string',
        resourceIds: type(
          type('string').describe(
            'The ID of an env group, a service, a Postgres database, or a Redis instance',
          ),
        ).array(),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvironmentsEnvironmentIdResources: t.procedure
    .input(
      type({
        environmentId: 'string',
        resourceIds: type(
          type('string').describe(
            'The ID of an env group, a service, a Postgres database, or a Redis instance',
          ),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
