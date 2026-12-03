import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  InternalFailureExceptionSchema,
  PutVerificationStateOnViolationResponseSchema,
} from '../components'

export const violationsHandler = new Hono().post(
  '/violations/verification-state/:violationId',
  describeRoute({
    operationId: 'PutVerificationStateOnViolation',
    description:
      'Set a verification state and provide a description of that verification state on a violation (detect alarm).',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(PutVerificationStateOnViolationResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
    },
  }),
  validator(
    'param',
    z.object({
      violationId: z
        .string()
        .regex(/[a-zA-Z0-9\-]+/)
        .min(1)
        .max(128),
    }),
  ),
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
  validator(
    'json',
    z.object({
      verificationState: z
        .enum(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'])
        .meta({ description: 'The verification state of the violation.' }),
      verificationStateDescription: z
        .string()
        .regex(/[^\p{Cntrl}]*/u)
        .max(1000)
        .meta({
          description: 'The description of the verification state of the violation (detect alarm).',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
