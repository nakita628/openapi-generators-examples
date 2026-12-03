import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InvalidClientExceptionSchema,
  UnauthorizedClientExceptionSchema,
  SlowDownExceptionSchema,
  InternalServerExceptionSchema,
  StartDeviceAuthorizationResponseSchema,
} from '../components'

export const deviceAuthorizationHandler = new Hono().post(
  '/device_authorization',
  describeRoute({
    operationId: 'StartDeviceAuthorization',
    description:
      'Initiates device authorization by requesting a pair of verification codes from the authorization service.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(StartDeviceAuthorizationResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InvalidClientException',
        content: { 'application/json': { schema: resolver(InvalidClientExceptionSchema) } },
      },
      '482': {
        description: 'UnauthorizedClientException',
        content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
      },
      '483': {
        description: 'SlowDownException',
        content: { 'application/json': { schema: resolver(SlowDownExceptionSchema) } },
      },
      '484': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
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
      clientId: z
        .string()
        .meta({
          description:
            'The unique identifier string for the client that is registered with IAM Identity Center. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
        }),
      clientSecret: z
        .string()
        .meta({
          description:
            'A secret string that is generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
        }),
      startUrl: z
        .string()
        .meta({
          description:
            'The URL for the AWS access portal. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/using-the-portal.html">Using the AWS access portal</a> in the <i>IAM Identity Center User Guide</i>.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
