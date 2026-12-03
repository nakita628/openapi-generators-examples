import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListUserProfilesResultSchema,
  ListUserProfilesRequestSchema,
} from '../components'

export const xAmzTargetCodeStar20170419ListUserProfilesHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.ListUserProfiles',
  describeRoute({
    operationId: 'ListUserProfiles',
    description: 'Lists all the user profiles configured for your AWS account in AWS CodeStar.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListUserProfilesResultSchema) } },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': "'CodeStar_20170419.ListUserProfiles'",
    }),
  ),
  validator('json', ListUserProfilesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
