import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetPhoneNumberResponseSchema,
  ListPhoneNumbersResponseSchema,
  RestorePhoneNumberResponseSchema,
  UpdatePhoneNumberResponseSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumbersRouter = t.router({
  getPhoneNumbersPhoneNumberId: t.procedure
    .input(type({ phoneNumberId: 'string' }))
    .output(GetPhoneNumberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersPhoneNumberId: t.procedure
    .input(
      type({
        phoneNumberId: 'string',
        'ProductType?': type(
          "'BusinessCalling' | 'VoiceConnector' | 'SipMediaApplicationDialIn'",
        ).describe('The product type.'),
        'CallingName?': type('string')
          .and(/^$|^[a-zA-Z0-9 ]{2,15}$/)
          .describe('The outbound calling name associated with the phone number.'),
      }),
    )
    .output(UpdatePhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneNumbersPhoneNumberId: t.procedure
    .input(type({ phoneNumberId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbers: t.procedure
    .input(
      type({
        'status?':
          "'AcquireInProgress' | 'AcquireFailed' | 'Unassigned' | 'Assigned' | 'ReleaseInProgress' | 'DeleteInProgress' | 'ReleaseFailed' | 'DeleteFailed'",
        'product-type?': "'BusinessCalling' | 'VoiceConnector' | 'SipMediaApplicationDialIn'",
        'filter-name?':
          "'AccountId' | 'UserId' | 'VoiceConnectorId' | 'VoiceConnectorGroupId' | 'SipRuleId'",
        'filter-value?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 99',
        'next-token?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListPhoneNumbersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersPhoneNumberIdOperationRestore: t.procedure
    .input(type({ phoneNumberId: type('string').and(/.*\S.*/), operation: "'restore'" }))
    .output(RestorePhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
