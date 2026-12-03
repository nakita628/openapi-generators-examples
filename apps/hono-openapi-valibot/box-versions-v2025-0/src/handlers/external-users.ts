import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClientErrorSchema,
  ExternalUsersSubmitDeleteJobRequestSchema,
  ExternalUsersSubmitDeleteJobResponseSchema,
} from '../components'

export const externalUsersHandler = new Hono().post(
  '/external_users/submit_delete_job',
  describeRoute({
    operationId: 'post_external_users_submit_delete_job_v2025.0',
    summary: 'Submit job to delete external users',
    description:
      'Delete external users from current user enterprise. This will remove each\nexternal user from all invited collaborations within the current enterprise.',
    responses: {
      '207': {
        description:
          'Multi-status response containing the result for each external user deletion request.',
        content: {
          'application/json': { schema: resolver(ExternalUsersSubmitDeleteJobResponseSchema) },
        },
      },
      '404': {
        description:
          'Returns an error if the listed external users are not found, or the authenticated\nuser does not have the right permissions to delete external users.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      default: {
        description: 'An unexpected client error.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
    },
    tags: ['External Users'],
  }),
  validator('header', v.object({ 'box-version': v.literal('2025.0') })),
  validator('json', ExternalUsersSubmitDeleteJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
