import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ claimCode: v.string() })),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
