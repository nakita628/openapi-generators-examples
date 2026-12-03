import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  LimitExceededExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  S3EtagSchema,
  CreateSimulationApplicationVersionResponseSchema,
} from '../components'

export const createSimulationApplicationVersionHandler = new Hono().post(
  '/createSimulationApplicationVersion',
  describeRoute({
    operationId: 'CreateSimulationApplicationVersion',
    description: 'Creates a simulation application with a specific revision id.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(CreateSimulationApplicationVersionResponseSchema),
          },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      application: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The application information for the simulation application.' }),
      currentRevisionId: z
        .string()
        .regex(/[a-zA-Z0-9_.\-]*/)
        .min(1)
        .max(40)
        .meta({
          description:
            'The current revision id for the simulation application. If you provide a value and it matches the latest revision ID, a new version will be created.',
        })
        .exactOptional(),
      s3Etags: z
        .array(S3EtagSchema)
        .meta({
          description:
            'The Amazon S3 eTag identifier for the zip file bundle that you use to create the simulation application.',
        })
        .exactOptional(),
      imageDigest: z
        .string()
        .regex(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/)
        .min(0)
        .max(72)
        .meta({
          description:
            'The SHA256 digest used to identify the Docker image URI used to created the simulation application.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
