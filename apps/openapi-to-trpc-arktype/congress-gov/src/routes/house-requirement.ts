import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  HouseRequirementSchema,
  HouseRequirementsSchema,
  MatchCommunicationsSchema,
} from '../components'

const t = initTRPC.create()

export const houseRequirementRouter = t.router({
  getHouseRequirement: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(HouseRequirementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHouseRequirementRequirementNumber: t.procedure
    .input(type({ requirementNumber: 'number.integer', 'format?': "'xml' | 'json'" }))
    .output(HouseRequirementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHouseRequirementRequirementNumberMatchingCommunications: t.procedure
    .input(
      type({
        requirementNumber: 'number.integer',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(MatchCommunicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
