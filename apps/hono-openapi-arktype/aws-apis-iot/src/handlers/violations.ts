import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      violationId: type('string')
        .and(/[a-zA-Z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  ),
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
  validator(
    'json',
    type({
      verificationState: type(
        "'FALSE_POSITIVE' | 'BENIGN_POSITIVE' | 'TRUE_POSITIVE' | 'UNKNOWN'",
      ).describe('The verification state of the violation.'),
      'verificationStateDescription?': type('string')
        .and(/[^\p{Cntrl}]*/u)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The description of the verification state of the violation (detect alarm).'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
