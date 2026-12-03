import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PaginationMetaSchema,
  PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema,
  PhoneNumberBlocksJobSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumberBlocksRouter = t.router({
  getPhoneNumberBlocksJobs: t.procedure
    .input(
      type({
        'filter[type]?': type("'delete_phone_number_block'").describe(
          'Identifies the type of the background job.',
        ),
        'filter[status]?': type("'pending' | 'in_progress' | 'completed' | 'failed'").describe(
          'Identifies the status of the background job.',
        ),
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'sort?': "'created_at'",
      }),
    )
    .output(
      type({ 'data?': type(PhoneNumberBlocksJobSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumberBlocksJobsDeletePhoneNumberBlock: t.procedure
    .input(PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema)
    .output(type({ 'data?': PhoneNumberBlocksJobSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumberBlocksJobsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': PhoneNumberBlocksJobSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
