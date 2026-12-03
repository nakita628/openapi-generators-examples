import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MedicalConditionBaseResponseSchema,
  MedicalConditionFullResponseSchema,
} from '../components'

const t = initTRPC.create()

export const medicalConditionRouter = t.router({
  getMedicalCondition: t.procedure
    .input(type({ uid: 'string', 'apiKey?': 'string' }))
    .output(MedicalConditionFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMedicalConditionSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(MedicalConditionBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMedicalConditionSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    )
    .output(MedicalConditionBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
