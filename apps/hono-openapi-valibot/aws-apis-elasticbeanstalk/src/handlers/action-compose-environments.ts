import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InsufficientPrivilegesExceptionSchema,
  EnvironmentDescriptionsMessageSchema,
  VersionLabelSchema,
  TooManyEnvironmentsExceptionSchema,
} from '../components'

export const actionComposeEnvironmentsHandler = new Hono()
  .get(
    '/#Action=ComposeEnvironments',
    describeRoute({
      operationId: 'GET_ComposeEnvironments',
      description:
        'Create or update a group of environments that each run a separate component of a single application. Takes a list of version labels that specify application source bundles for each of the environments to create or update. The name of each environment and other required information must be included in the source bundles in an environment manifest named <code>env.yaml</code>. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-mgmt-compose.html">Compose Environments</a> for details.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EnvironmentDescriptionsMessageSchema) } },
        },
        '480': {
          description: 'TooManyEnvironmentsException',
          content: { 'text/xml': { schema: resolver(TooManyEnvironmentsExceptionSchema) } },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        GroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
        VersionLabels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VersionLabelSchema),
          ),
        ),
        Action: v.literal('ComposeEnvironments'),
        Version: v.literal('2010-12-01'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ComposeEnvironments',
    describeRoute({
      operationId: 'POST_ComposeEnvironments',
      description:
        'Create or update a group of environments that each run a separate component of a single application. Takes a list of version labels that specify application source bundles for each of the environments to create or update. The name of each environment and other required information must be included in the source bundles in an environment manifest named <code>env.yaml</code>. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-mgmt-compose.html">Compose Environments</a> for details.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EnvironmentDescriptionsMessageSchema) } },
        },
        '480': {
          description: 'TooManyEnvironmentsException',
          content: { 'text/xml': { schema: resolver(TooManyEnvironmentsExceptionSchema) } },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ComposeEnvironments'), Version: v.literal('2010-12-01') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
