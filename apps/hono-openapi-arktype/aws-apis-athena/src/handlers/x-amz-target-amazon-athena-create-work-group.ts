import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  CreateWorkGroupOutputSchema,
  CreateWorkGroupInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaCreateWorkGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.CreateWorkGroup',
  describeRoute({
    operationId: 'CreateWorkGroup',
    description:
      'Creates a workgroup with the specified name. A workgroup can be an Apache Spark enabled workgroup or an Athena SQL workgroup.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateWorkGroupOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': "'AmazonAthena.CreateWorkGroup'",
    }),
  ),
  validator('json', CreateWorkGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
