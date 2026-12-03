import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NoSuchEntityExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceFailureExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InvalidAuthenticationCodeExceptionSchema,
} from '../components'

export const actionResyncMfaDeviceHandler = new Hono()
  .get(
    '/#Action=ResyncMFADevice',
    describeRoute({
      operationId: 'GET_ResyncMFADevice',
      description:
        '<p>Synchronizes the specified MFA device with its IAM resource object on the Amazon Web Services servers.</p> <p>For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Using a virtual MFA device</a> in the <i>IAM User Guide</i>.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidAuthenticationCodeException',
          content: { 'text/xml': { schema: resolver(InvalidAuthenticationCodeExceptionSchema) } },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
        '484': {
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
        Action: z.literal('ResyncMFADevice'),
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
    '/#Action=ResyncMFADevice',
    describeRoute({
      operationId: 'POST_ResyncMFADevice',
      description:
        '<p>Synchronizes the specified MFA device with its IAM resource object on the Amazon Web Services servers.</p> <p>For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Using a virtual MFA device</a> in the <i>IAM User Guide</i>.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidAuthenticationCodeException',
          content: { 'text/xml': { schema: resolver(InvalidAuthenticationCodeExceptionSchema) } },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: { 'text/xml': { schema: resolver(ConcurrentModificationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ResyncMFADevice'), Version: z.literal('2010-05-08') }),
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
