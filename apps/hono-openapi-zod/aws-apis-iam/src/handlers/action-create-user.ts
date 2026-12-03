import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  NoSuchEntityExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceFailureExceptionSchema,
  EntityAlreadyExistsExceptionSchema,
  ConcurrentModificationExceptionSchema,
  TagSchema,
  CreateUserResponseSchema,
} from '../components'

export const actionCreateUserHandler = new Hono()
  .get(
    '/#Action=CreateUser',
    describeRoute({
      operationId: 'GET_CreateUser',
      description:
        '<p>Creates a new IAM user for your Amazon Web Services account.</p> <p> For information about quotas for the number of IAM users you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateUserResponseSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(EntityAlreadyExistsExceptionSchema) } },
        },
        '482': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '483': {
          description: 'InvalidInputException',
          content: { 'text/xml': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: { 'text/xml': { schema: resolver(ConcurrentModificationExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Path: z
          .string()
          .regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
          .min(1)
          .max(512)
          .exactOptional(),
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64),
        PermissionsBoundary: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          })
          .exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagSchema).max(50),
          )
          .exactOptional(),
        Action: z.literal('CreateUser'),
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
    '/#Action=CreateUser',
    describeRoute({
      operationId: 'POST_CreateUser',
      description:
        '<p>Creates a new IAM user for your Amazon Web Services account.</p> <p> For information about quotas for the number of IAM users you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateUserResponseSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'EntityAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(EntityAlreadyExistsExceptionSchema) } },
        },
        '482': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '483': {
          description: 'InvalidInputException',
          content: { 'text/xml': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: { 'text/xml': { schema: resolver(ConcurrentModificationExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateUser'), Version: z.literal('2010-05-08') }),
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
