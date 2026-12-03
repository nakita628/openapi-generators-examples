import { Elysia } from 'elysia'
import {
  ComplyWithGuidelinesSchema,
  GenerateVerificationTokenRequestSchema,
  GenerateVerificationTokenResponseSchema,
  ListVerificationsResponseSchema,
  LocationSchema,
  PostalAddressSchema,
  ResolveOwnershipConflictSchema,
  VerificationSchema,
  VerificationTokenSchema,
  VerifySchema,
  VoiceOfMerchantStateSchema,
  WaitForVoiceOfMerchantSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ComplyWithGuidelines: ComplyWithGuidelinesSchema,
    GenerateVerificationTokenRequest: GenerateVerificationTokenRequestSchema,
    GenerateVerificationTokenResponse: GenerateVerificationTokenResponseSchema,
    ListVerificationsResponse: ListVerificationsResponseSchema,
    Location: LocationSchema,
    PostalAddress: PostalAddressSchema,
    ResolveOwnershipConflict: ResolveOwnershipConflictSchema,
    Verification: VerificationSchema,
    VerificationToken: VerificationTokenSchema,
    Verify: VerifySchema,
    VoiceOfMerchantState: VoiceOfMerchantStateSchema,
    WaitForVoiceOfMerchant: WaitForVoiceOfMerchantSchema,
  })
  .post('/v1/verificationTokens:generate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.mybusinessverificationsVerificationTokensGenerateQuery,
    body: 'GenerateVerificationTokenRequest',
    response: { 200: 'GenerateVerificationTokenResponse' },
    detail: {
      tags: ['verificationTokens'],
      description:
        "Generates a token for the provided location data as a vetted [partner](https://support.google.com/business/answer/7674102). Throws PERMISSION_DENIED if the caller is not a vetted partner account. Throws FAILED_PRECONDITION if the caller's VettedStatus is INVALID.",
      operationId: 'mybusinessverifications.verificationTokens.generate',
    },
  })
  .get('/v1/:parent/VoiceOfMerchantState', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessverificationsLocationsGetVoiceOfMerchantStateParams,
    query: V1Model.mybusinessverificationsLocationsGetVoiceOfMerchantStateQuery,
    response: { 200: 'VoiceOfMerchantState' },
    detail: {
      tags: ['locations'],
      description: 'Gets the VoiceOfMerchant state.',
      operationId: 'mybusinessverifications.locations.getVoiceOfMerchantState',
    },
  })
  .get('/v1/:parent/verifications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessverificationsLocationsVerificationsListParams,
    query: V1Model.mybusinessverificationsLocationsVerificationsListQuery,
    response: { 200: 'ListVerificationsResponse' },
    detail: {
      tags: ['locations'],
      description: 'List verifications of a location, ordered by create time.',
      operationId: 'mybusinessverifications.locations.verifications.list',
    },
  })
