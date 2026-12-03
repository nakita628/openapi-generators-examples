import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServiceExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  PutResourcePolicyResponseSchema,
} from '../components'

export const putResourcePolicyHandler = new Hono().post(
  '/PutResourcePolicy',
  describeRoute({
    operationId: 'PutResourcePolicy',
    description:
      'Attaches a resource-based policy to an Entity. Examples of an entity include: <code>AmiProduct</code> and <code>ContainerProduct</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutResourcePolicyResponseSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      ResourceArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
        ),
      ),
      Policy: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(10240),
        ),
        v.description('The policy document to set; formatted in JSON.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
