import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  SourceConfigSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  RepositoryUrlSchema,
} from '../components'

export const updateRobotApplicationHandler = new Hono().post(
  '/updateRobotApplication',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      application: Type.String({
        pattern: 'arn:.*',
        minLength: 1,
        maxLength: 1224,
        description: 'The application information for the robot application.',
      }),
      sources: Type.Optional(
        Type.Array(SourceConfigSchema, { description: 'The sources of the robot application.' }),
      ),
      robotSoftwareSuite: Type.Object(
        {
          name: Type.Optional(
            Type.Intersect([
              RobotSoftwareSuiteTypeSchema,
              Type.Any({ description: 'The name of the robot software suite (ROS distribution).' }),
            ]),
          ),
          version: Type.Optional(
            Type.Intersect([
              RobotSoftwareSuiteVersionTypeSchema,
              Type.Any({
                description: 'The version of the robot software suite (ROS distribution).',
              }),
            ]),
          ),
        },
        { description: 'Information about a robot software suite (ROS distribution).' },
      ),
      currentRevisionId: Type.Optional(
        Type.String({
          pattern: '[a-zA-Z0-9_.\\-]*',
          minLength: 1,
          maxLength: 40,
          description: 'The revision id for the robot application.',
        }),
      ),
      environment: Type.Optional(
        Type.Object(
          {
            uri: Type.Optional(
              Type.Intersect([
                RepositoryUrlSchema,
                Type.Any({
                  description:
                    'The Docker image URI for either your robot or simulation applications.',
                }),
              ]),
            ),
          },
          {
            description:
              'The object that contains the Docker image URI for either your robot or simulation applications.',
          },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
