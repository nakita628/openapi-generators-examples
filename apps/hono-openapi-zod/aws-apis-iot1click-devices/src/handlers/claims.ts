import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('param', z.object({ claimCode: z.string() })),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
