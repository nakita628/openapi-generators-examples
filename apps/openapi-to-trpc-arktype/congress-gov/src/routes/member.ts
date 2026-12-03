import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MemberSchema, MemberSponsoredLegislationSchema, MembersSchema } from '../components'

const t = initTRPC.create()

export const memberRouter = t.router({
  getMember: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
        'currentMember?': 'boolean',
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberBioguideId: t.procedure
    .input(type({ bioguideId: 'string', 'format?': "'xml' | 'json'" }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberBioguideIdSponsoredLegislation: t.procedure
    .input(
      type({
        bioguideId: 'string',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(MemberSponsoredLegislationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberBioguideIdCosponsoredLegislation: t.procedure
    .input(
      type({
        bioguideId: 'string',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(MemberSponsoredLegislationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberCongressCongress: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'currentMember?': 'boolean',
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberStateCode: t.procedure
    .input(
      type({
        stateCode: 'string',
        'format?': "'xml' | 'json'",
        'limit?': 'number.integer',
        'currentMember?': 'boolean',
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberStateCodeDistrict: t.procedure
    .input(
      type({
        stateCode: 'string',
        district: 'number.integer',
        'format?': "'xml' | 'json'",
        'currentMember?': 'boolean',
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberCongressCongressStateCodeDistrict: t.procedure
    .input(
      type({
        stateCode: 'string',
        district: 'number.integer',
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        'format?': "'xml' | 'json'",
        'currentMember?': 'boolean',
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
