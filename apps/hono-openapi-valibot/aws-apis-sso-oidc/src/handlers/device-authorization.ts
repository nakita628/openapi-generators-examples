import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator(
    'json',
    v.object({
      clientId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier string for the client that is registered with IAM Identity Center. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
        ),
      ),
      clientSecret: v.pipe(
        v.string(),
        v.description(
          'A secret string that is generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
        ),
      ),
      startUrl: v.pipe(
        v.string(),
        v.description(
          'The URL for the AWS access portal. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/using-the-portal.html">Using the AWS access portal</a> in the <i>IAM Identity Center User Guide</i>.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
