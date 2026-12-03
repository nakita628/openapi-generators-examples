import { Elysia } from 'elysia'
import {
  ClaimDevicesByClaimCodeResponseSchema,
  ForbiddenExceptionSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  IntegerSchema,
  StringMin12Max40Schema,
} from '../../components/schemas'
import { ClaimsModel } from './model'

export const claims = new Elysia()
  .model({
    ClaimDevicesByClaimCodeResponse: ClaimDevicesByClaimCodeResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Integer: IntegerSchema,
    StringMin12Max40: StringMin12Max40Schema,
  })
  .put('/claims/:claimCode', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ClaimsModel.ClaimDevicesByClaimCodeParams,
    headers: ClaimsModel.ClaimDevicesByClaimCodeHeaders,
    response: {
      200: 'ClaimDevicesByClaimCodeResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ForbiddenException',
    },
    detail: {
      tags: [],
      description:
        'Adds device(s) to your account (i.e., claim one or more devices) if and only if you\n received a claim code with the device(s).',
      operationId: 'ClaimDevicesByClaimCode',
    },
  })
