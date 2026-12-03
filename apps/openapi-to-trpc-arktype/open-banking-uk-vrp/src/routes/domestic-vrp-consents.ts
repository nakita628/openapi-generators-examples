import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OBActiveOrHistoricCurrencyAndAmountSchema,
  OBDomesticVRPConsentRequestSchema,
  OBDomesticVRPConsentResponseSchema,
  OBDomesticVRPControlParametersSchema,
  OBDomesticVRPInitiationSchema,
  OBRisk1Schema,
  OBVRPFundsConfirmationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const domesticVrpConsentsRouter = t.router({
  postDomesticVrpConsents: t.procedure
    .input(OBDomesticVRPConsentRequestSchema)
    .output(OBDomesticVRPConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticVrpConsentsConsentId: t.procedure
    .input(type({ ConsentId: 'string' }))
    .output(OBDomesticVRPConsentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomesticVrpConsentsConsentId: t.procedure
    .input(
      type({
        ConsentId: 'string',
        Data: type({
          'ReadRefundAccount?': type("'Yes' | 'No'").describe(
            'Indicates whether the `RefundAccount` object should be included in the response\n',
          ),
          ControlParameters: OBDomesticVRPControlParametersSchema,
          Initiation: OBDomesticVRPInitiationSchema,
        }),
        Risk: OBRisk1Schema,
      }),
    )
    .output(OBDomesticVRPConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomesticVrpConsentsConsentId: t.procedure
    .input(type({ ConsentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomesticVrpConsentsConsentId: t.procedure
    .input(
      type({
        ConsentId: 'string',
        body: type(
          type({
            op: type("'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'").describe(
              'The operation to perform',
            ),
            path: type('string').describe(
              'The path to the element to operate on as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
            ),
            'from?': type('string').describe(
              'The path to move or copy from as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
            ),
            'value?': type('unknown').describe(
              'The value to add, replace, or test against. This may be a single string or an array of strings',
            ),
            '+': 'reject',
          }),
        ).array(),
      }),
    )
    .output(OBDomesticVRPConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomesticVrpConsentsConsentIdFundsConfirmation: t.procedure
    .input(
      type({
        ConsentId: 'string',
        Data: type({
          ConsentId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
            .describe(
              'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
            ),
          'Reference?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
            .describe(
              'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction. This must be the same value as the `Reference` field in the consent.',
            ),
          InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
        }),
      }),
    )
    .output(OBVRPFundsConfirmationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
