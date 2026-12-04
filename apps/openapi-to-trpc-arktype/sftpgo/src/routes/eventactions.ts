import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiResponseSchema,
  BaseEventActionOptionsSchema,
  BaseEventActionSchema,
  EventActionTypesSchema,
} from '../components'

const t = initTRPC.create()

export const eventactionsRouter = t.router({
  getEventactions: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'order?': "'ASC' | 'DESC'",
      }),
    )
    .output(type(BaseEventActionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventactions: t.procedure
    .input(
      type({
        'confidential_data?': 'number.integer',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'name?': type('string').describe('unique name'),
        'description?': type('string').describe('optional description'),
        'type?': EventActionTypesSchema,
        'options?': BaseEventActionOptionsSchema,
        'rules?': type('string[]').describe(
          'list of event rules names associated with this action',
        ),
      }),
    )
    .output(BaseEventActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventactionsName: t.procedure
    .input(type({ name: 'string', 'confidential_data?': 'number.integer' }))
    .output(BaseEventActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventactionsName: t.procedure
    .input(
      type({
        name: 'string',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'description?': type('string').describe('optional description'),
        'type?': EventActionTypesSchema,
        'options?': BaseEventActionOptionsSchema,
        'rules?': type('string[]').describe(
          'list of event rules names associated with this action',
        ),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventactionsName: t.procedure
    .input(type({ name: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
