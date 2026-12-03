import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  SourceConfigSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  RepositoryUrlSchema,
  SimulationSoftwareSuiteTypeSchema,
  SimulationSoftwareSuiteVersionTypeSchema,
  RenderingEngineTypeSchema,
  RenderingEngineVersionTypeSchema,
} from '../components'

export const updateSimulationApplicationHandler = new Hono().post(
  '/updateSimulationApplication',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      application: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The application information for the simulation application.'),
      'sources?': type(SourceConfigSchema)
        .array()
        .describe('The sources of the simulation application.'),
      simulationSoftwareSuite: type({
        'name?': type(SimulationSoftwareSuiteTypeSchema).and(
          type('unknown').describe('The name of the simulation software suite.'),
        ),
        'version?': type(SimulationSoftwareSuiteVersionTypeSchema).and(
          type('unknown').describe('The version of the simulation software suite.'),
        ),
      }).describe('Information about a simulation software suite.'),
      robotSoftwareSuite: type({
        'name?': type(RobotSoftwareSuiteTypeSchema).and(
          type('unknown').describe('The name of the robot software suite (ROS distribution).'),
        ),
        'version?': type(RobotSoftwareSuiteVersionTypeSchema).and(
          type('unknown').describe('The version of the robot software suite (ROS distribution).'),
        ),
      }).describe('Information about a robot software suite (ROS distribution).'),
      'renderingEngine?': type({
        'name?': type(RenderingEngineTypeSchema).and(
          type('unknown').describe('The name of the rendering engine.'),
        ),
        'version?': type(RenderingEngineVersionTypeSchema).and(
          type('unknown').describe('The version of the rendering engine.'),
        ),
      }).describe('Information about a rendering engine.'),
      'currentRevisionId?': type('string')
        .and(/[a-zA-Z0-9_.\-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('The revision id for the robot application.'),
      'environment?': type({
        'uri?': type(RepositoryUrlSchema).and(
          type('unknown').describe(
            'The Docker image URI for either your robot or simulation applications.',
          ),
        ),
      }).describe(
        'The object that contains the Docker image URI for either your robot or simulation applications.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
