import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagSchema,
  TagQuotaPerResourceExceededSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  StringSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  UserSchema,
  InputAuthenticationTypeSchema,
  UserAlreadyExistsFaultSchema,
  UserQuotaExceededFaultSchema,
  DuplicateUserNameFaultSchema,
} from '../components'

export const actionCreateUserHandler = new Hono()
  .get(
    '/#Action=CreateUser',
    describeRoute({
      operationId: 'GET_CreateUser',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UserSchema) } },
        },
        '480': {
          description: 'UserAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(UserAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'UserQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(UserQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'DuplicateUserNameFault',
          content: { 'text/xml': { schema: resolver(DuplicateUserNameFaultSchema) } },
        },
        '483': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '485': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
        '486': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        UserId: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .min(1),
        UserName: z.string().min(1),
        Engine: z.string().regex(/[a-zA-Z]*/),
        Passwords: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema).min(1),
          )
          .exactOptional(),
        AccessString: z.string().regex(/.*\S.*/),
        NoPasswordRequired: z.stringbool().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        AuthenticationMode: z
          .object({
            Type: z
              .intersection(
                InputAuthenticationTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
                  }),
              )
              .exactOptional(),
            Passwords: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(StringSchema).min(1),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the authentication mode to use.' })
          .exactOptional(),
        Action: z.literal('CreateUser'),
        Version: z.literal('2015-02-02'),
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
    '/#Action=CreateUser',
    describeRoute({
      operationId: 'POST_CreateUser',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UserSchema) } },
        },
        '480': {
          description: 'UserAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(UserAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'UserQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(UserQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'DuplicateUserNameFault',
          content: { 'text/xml': { schema: resolver(DuplicateUserNameFaultSchema) } },
        },
        '483': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '485': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
        '486': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateUser'), Version: z.literal('2015-02-02') }),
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
