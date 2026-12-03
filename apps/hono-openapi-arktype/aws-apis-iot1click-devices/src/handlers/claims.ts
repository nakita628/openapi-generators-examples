import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClaimDevicesByClaimCodeResponseSchema,
  InvalidRequestExceptionSchema,
  InternalFailureExceptionSchema,
  ForbiddenExceptionSchema,
} from '../components'

export const claimsHandler = new Hono().put(
  '/claims/:claimCode',
  describeRoute({
    operationId: 'ClaimDevicesByClaimCode',
    description:
      'Adds device(s) to your account (i.e., claim one or more devices) if and only if you\n received a claim code with the device(s).',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ClaimDevicesByClaimCodeResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
      '482': {
        description: 'ForbiddenException',
        content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
      },
    },
  }),
  validator('param', type({ claimCode: 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
