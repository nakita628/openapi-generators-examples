import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  ResolveRoomResponseSchema,
  ResolveRoomRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessResolveRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ResolveRoom',
  describeRoute({
    operationId: 'ResolveRoom',
    description:
      '<p>Determines the details for the room from which a skill request was invoked. This operation is used by skill developers.</p> <p>To query ResolveRoom from an Alexa skill, the skill ID needs to be authorized. When the skill is using an AWS Lambda function, the skill is automatically authorized when you publish your skill as a private skill to your AWS account. Skills that are hosted using a custom web service must be manually authorized. To get your skill authorized, contact AWS Support with your AWS account ID that queries the ResolveRoom API and skill ID. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ResolveRoomResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.ResolveRoom'",
    }),
  ),
  validator('json', ResolveRoomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
