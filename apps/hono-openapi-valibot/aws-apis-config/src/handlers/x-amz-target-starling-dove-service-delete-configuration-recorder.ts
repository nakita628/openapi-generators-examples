import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DeleteConfigurationRecorderRequestSchema,
  NoSuchConfigurationRecorderExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteConfigurationRecorderHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder',
  describeRoute({
    operationId: 'DeleteConfigurationRecorder',
    description:
      '<p>Deletes the configuration recorder.</p> <p>After the configuration recorder is deleted, Config will not record resource configuration changes until you create a new configuration recorder.</p> <p>This action does not delete the configuration information that was previously recorded. You will be able to access the previously recorded information by using the <code>GetResourceConfigHistory</code> action, but you will not be able to access this information in the Config console until you create a new configuration recorder.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'NoSuchConfigurationRecorderException',
        content: {
          'application/json': { schema: resolver(NoSuchConfigurationRecorderExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StarlingDoveService.DeleteConfigurationRecorder'),
    }),
  ),
  validator('json', DeleteConfigurationRecorderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
