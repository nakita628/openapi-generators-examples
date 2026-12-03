import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        SerialNumber: z
          .string()
          .regex(/[\w+=\/:,.@-]+/)
          .min(9)
          .max(256),
        AuthenticationCode1: z.string().regex(/[\d]+/).length(6),
        AuthenticationCode2: z.string().regex(/[\d]+/).length(6),
        Action: z.literal('EnableMFADevice'),
        Version: z.literal('2010-05-08'),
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
      z.object({ Action: z.literal('EnableMFADevice'), Version: z.literal('2010-05-08') }),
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
    (c) => { throw new Error('Not implemented') },
  )
