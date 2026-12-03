import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const propertiesRouter = t.router({
  getPropertiesAccounts: t.procedure
    .output(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(
        type({
          data: type(
            type({
              'group?': type({ id: 'string', name: 'string' }).describe('Property group details'),
              isComputed: 'boolean',
              label: 'string',
              name: 'string',
            }).describe('Properties details'),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesUsers: t.procedure
    .output(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(
        type({
          data: type(
            type({
              'group?': type({ id: 'string', name: 'string' }).describe('Property group details'),
              isComputed: 'boolean',
              label: 'string',
              name: 'string',
            }).describe('Properties details'),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
