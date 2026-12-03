import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NoSuchEntityExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceFailureExceptionSchema,
  EntityAlreadyExistsExceptionSchema,
  EntityTemporarilyUnmodifiableExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InvalidAuthenticationCodeExceptionSchema,
} from '../components'

export const actionEnableMfaDeviceHandler = new Hono()
  .get(
    '/#Action=EnableMFADevice',
    describeRoute({
      operationId: 'GET_EnableMFADevice',
      description:
        'Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'EntityAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(EntityAlreadyExistsExceptionSchema) } },
        },
        '481': {
          description: 'EntityTemporarilyUnmodifiableException',
          content: {
            'text/xml': { schema: resolver(EntityTemporarilyUnmodifiableExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidAuthenticationCodeException',
          content: { 'text/xml': { schema: resolver(InvalidAuthenticationCodeExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '484': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
        '486': {
          description: 'ConcurrentModificationException',
          content: { 'text/xml': { schema: resolver(ConcurrentModificationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        UserName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        SerialNumber: v.pipe(
          v.string(),
          v.regex(/[\w+=\/:,.@-]+/),
          v.minCodePoints(9),
          v.maxCodePoints(256),
        ),
        AuthenticationCode1: v.pipe(v.string(), v.regex(/[\d]+/), v.codePoints(6)),
        AuthenticationCode2: v.pipe(v.string(), v.regex(/[\d]+/), v.codePoints(6)),
        Action: v.literal('EnableMFADevice'),
        Version: v.literal('2010-05-08'),
      }),
    ),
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
  .post(
    '/#Action=EnableMFADevice',
    describeRoute({
      operationId: 'POST_EnableMFADevice',
      description:
        'Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'EntityAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(EntityAlreadyExistsExceptionSchema) } },
        },
        '481': {
          description: 'EntityTemporarilyUnmodifiableException',
          content: {
            'text/xml': { schema: resolver(EntityTemporarilyUnmodifiableExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidAuthenticationCodeException',
          content: { 'text/xml': { schema: resolver(InvalidAuthenticationCodeExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '484': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
        '486': {
          description: 'ConcurrentModificationException',
          content: { 'text/xml': { schema: resolver(ConcurrentModificationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('EnableMFADevice'), Version: v.literal('2010-05-08') }),
    ),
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
