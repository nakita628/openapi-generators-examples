import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  EnableUserResultSchema,
  EnableUserRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceEnableUserHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.EnableUser',
  describeRoute({
    operationId: 'EnableUser',
    description:
      'Enables a user in the user pool. After being enabled, users can sign in to AppStream 2.0 and open applications from the stacks to which they are assigned.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(EnableUserResultSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidAccountStatusException',
        content: { 'application/json': { schema: resolver(InvalidAccountStatusExceptionSchema) } },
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
      'x-amz-target': z.literal('PhotonAdminProxyService.EnableUser'),
    }),
  ),
  validator('json', EnableUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
