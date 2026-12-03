import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  TagValueSchema,
  LimitExceededExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  CreateRobotApplicationResponseSchema,
  SourceConfigSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  RepositoryUrlSchema,
} from '../components'

export const createRobotApplicationHandler = new Hono().post(
  '/createRobotApplication',
  describeRoute({
    operationId: 'CreateRobotApplication',
    description: 'Creates a robot application. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateRobotApplicationResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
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
      '485': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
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
      name: z
        .string()
        .regex(/[a-zA-Z0-9_\-]*/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the robot application.' }),
      sources: z
        .array(SourceConfigSchema)
        .meta({ description: 'The sources of the robot application.' })
        .exactOptional(),
      robotSoftwareSuite: z
        .object({
          name: z
            .intersection(
              RobotSoftwareSuiteTypeSchema,
              z
                .any()
                .meta({ description: 'The name of the robot software suite (ROS distribution).' }),
            )
            .exactOptional(),
          version: z
            .intersection(
              RobotSoftwareSuiteVersionTypeSchema,
              z
                .any()
                .meta({
                  description: 'The version of the robot software suite (ROS distribution).',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Information about a robot software suite (ROS distribution).' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the robot application.',
        })
        .exactOptional(),
      environment: z
        .object({
          uri: z
            .intersection(
              RepositoryUrlSchema,
              z
                .any()
                .meta({
                  description:
                    'The Docker image URI for either your robot or simulation applications.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The object that contains the Docker image URI for either your robot or simulation applications.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
