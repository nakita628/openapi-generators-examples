import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CustomTypeResponseSchema, NextPageSchema } from '../components'

const t = initTRPC.create()

export const customTypesRouter = t.router({
  getCustomTypes: t.procedure
    .input(
      type({
        'project?': 'string',
        'workspace?': 'string',
        'opt_pretty?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        'opt_fields?': type(
          "'asana_created_type_identifier' | 'name' | 'offset' | 'path' | 'status_options' | 'status_options.color' | 'status_options.completion_state' | 'status_options.enabled' | 'status_options.name' | 'uri'",
        ).array(),
      }),
    )
    .output(type({ 'data?': type(CustomTypeResponseSchema).array(), 'next_page?': NextPageSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomTypesCustomTypeGid: t.procedure
    .input(
      type({
        custom_type_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'asana_created_type_identifier' | 'name' | 'status_options' | 'status_options.color' | 'status_options.completion_state' | 'status_options.enabled' | 'status_options.name'",
        ).array(),
      }),
    )
    .output(type({ 'data?': CustomTypeResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
