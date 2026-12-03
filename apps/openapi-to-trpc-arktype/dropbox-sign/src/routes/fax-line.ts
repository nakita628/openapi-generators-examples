import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FaxLineAddUserRequestSchema,
  FaxLineAreaCodeGetResponseSchema,
  FaxLineCreateRequestSchema,
  FaxLineDeleteRequestSchema,
  FaxLineListResponseSchema,
  FaxLineRemoveUserRequestSchema,
  FaxLineResponseSchema,
} from '../components'

const t = initTRPC.create()

export const faxLineRouter = t.router({
  putFaxLineAddUser: t.procedure
    .input(FaxLineAddUserRequestSchema)
    .output(FaxLineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxLineAreaCodes: t.procedure
    .input(
      type({
        country: "'CA' | 'US' | 'UK'",
        'state?': type.enumerated(
          'AK',
          'AL',
          'AR',
          'AZ',
          'CA',
          'CO',
          'CT',
          'DC',
          'DE',
          'FL',
          'GA',
          'HI',
          'IA',
          'ID',
          'IL',
          'IN',
          'KS',
          'KY',
          'LA',
          'MA',
          'MD',
          'ME',
          'MI',
          'MN',
          'MO',
          'MS',
          'MT',
          'NC',
          'ND',
          'NE',
          'NH',
          'NJ',
          'NM',
          'NV',
          'NY',
          'OH',
          'OK',
          'OR',
          'PA',
          'RI',
          'SC',
          'SD',
          'TN',
          'TX',
          'UT',
          'VA',
          'VT',
          'WA',
          'WI',
          'WV',
          'WY',
        ),
        'province?':
          "'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NT' | 'NS' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT'",
        'city?': 'string',
      }),
    )
    .output(FaxLineAreaCodeGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFaxLineCreate: t.procedure
    .input(FaxLineCreateRequestSchema)
    .output(FaxLineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxLine: t.procedure
    .input(type({ number: 'string' }))
    .output(FaxLineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFaxLine: t.procedure.input(FaxLineDeleteRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFaxLineList: t.procedure
    .input(
      type({
        'account_id?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'show_team_lines?': 'boolean',
      }),
    )
    .output(FaxLineListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFaxLineRemoveUser: t.procedure
    .input(FaxLineRemoveUserRequestSchema)
    .output(FaxLineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
