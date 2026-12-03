import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DocReqsRequirementListSchema,
  DocReqsRequirementSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const requirementsRouter = t.router({
  getRequirements: t.procedure
    .input(
      type({
        'filter[country_code]?': 'string',
        'filter[phone_number_type]?': "'local' | 'national' | 'toll-free'",
        'filter[action]?': "'ordering' | 'porting'",
        'sort[]?': "'action' | 'country_code' | 'locality' | 'phone_number_type'",
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': DocReqsRequirementListSchema, 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequirementsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': DocReqsRequirementSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
