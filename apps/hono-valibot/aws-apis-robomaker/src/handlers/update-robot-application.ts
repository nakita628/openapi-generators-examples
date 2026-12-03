import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  SourceConfigSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  RepositoryUrlSchema,
} from '../components'

export const updateRobotApplicationHandler = new Hono().post(
  '/updateRobotApplication',
  sValidator(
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
  sValidator(
    'json',
    v.object({
      application: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The application information for the robot application.'),
      ),
      sources: v.optional(
        v.pipe(v.array(SourceConfigSchema), v.description('The sources of the robot application.')),
      ),
      robotSoftwareSuite: v.pipe(
        v.partial(
          v.object({
            name: v.intersect([
              RobotSoftwareSuiteTypeSchema,
              v.pipe(
                v.any(),
                v.description('The name of the robot software suite (ROS distribution).'),
              ),
            ]),
            version: v.intersect([
              RobotSoftwareSuiteVersionTypeSchema,
              v.pipe(
                v.any(),
                v.description('The version of the robot software suite (ROS distribution).'),
              ),
            ]),
          }),
        ),
        v.description('Information about a robot software suite (ROS distribution).'),
      ),
      currentRevisionId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-]*/), v.minCodePoints(1), v.maxCodePoints(40)),
          v.description('The revision id for the robot application.'),
        ),
      ),
      environment: v.optional(
        v.pipe(
          v.partial(
            v.object({
              uri: v.intersect([
                RepositoryUrlSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Docker image URI for either your robot or simulation applications.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The object that contains the Docker image URI for either your robot or simulation applications.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
