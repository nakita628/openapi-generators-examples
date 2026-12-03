import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UninitializedAccountExceptionSchema,
  ConflictExceptionSchema,
  SourceServerIDSchema,
  ValidationExceptionSchema,
  TagValueSchema,
  StartCutoverResponseSchema,
} from '../components'

export const startCutoverHandler = new Hono().post(
  '/StartCutover',
  describeRoute({
    operationId: 'StartCutover',
    description:
      'Launches a Cutover Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartCutover and changes the SourceServer.lifeCycle.state property to CUTTING_OVER.',
    responses: {
      '202': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartCutoverResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
    },
  }),
  validator(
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
  validator(
    'json',
    type({
      sourceServerIDs: type(type(SourceServerIDSchema).array())
        .and(type('1 <= unknown[] <= 200'))
        .describe('Start Cutover by Source Server IDs.'),
      'tags?': type({ '[string]': TagValueSchema }).describe('Start Cutover by Tags.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
