import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchConfigurationRecorderExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('StarlingDoveService.DeleteConfigurationRecorder'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteConfigurationRecorderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
