import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EeCreatePinResponseSchema,
  EeCreateTokenResponseSchema,
  EeOffersResponseSchema,
  EePlanListItemSchema,
  EePlansSchema,
  EeValidatePinResponseSchema,
} from '../components'

const t = initTRPC.create()

export const eeRouter = t.router({
  postEeMsisdn: t.procedure
    .input(
      type({
        'lang?': 'string',
        eeProductId: type('string').describe('Product id from /ee/offers'),
        msisdn: type('string').describe('The validated msisdn.'),
        profileToken: type('string').describe('The ITV profile token'),
        trackingHeader: type('string').describe('trackingHeader'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEeOffers: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        accessToken: type('string').describe(
          'EE API authorization Token received from GET /ee/token/create.',
        ),
        msisdn: type('string').describe('The msisdn.'),
        'trackingHeader?': type('string').describe('trackingHeader.'),
      }),
    )
    .output(EeOffersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEePin: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        accessToken: type('string').describe(
          'EE API authorization Token received from GET /ee/token/create.',
        ),
        msisdn: type('string').describe('The msisdn.'),
        'trackingHeader?': type('string').describe('trackingHeader'),
      }),
    )
    .output(EeCreatePinResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEePin: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        accessToken: type('string').describe(
          'EE API authorization Token received from GET /ee/token/create.',
        ),
        pin: type('string').describe('The pin entered by a user. 6 digits'),
        pinReference: type('string').describe('The pinReference.'),
        'trackingHeader?': type('string').describe(
          'Tracking header to be able to search logs for a specific user requests. If not provided it will be generated. FE should store it for later user.',
        ),
      }),
    )
    .output(EeValidatePinResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEePlans: t.procedure
    .input(type({ 'lang?': 'string' }))
    .output(EePlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEePlansId: t.procedure
    .input(type({ id: 'string', 'lang?': 'string' }))
    .output(EePlanListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEeTokenCreate: t.procedure.output(EeCreateTokenResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
