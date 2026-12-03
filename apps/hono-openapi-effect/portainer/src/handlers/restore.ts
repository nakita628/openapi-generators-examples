import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BackupRestorePayloadSchema } from '../components'

export const restoreHandler = new Hono().post(
  '/restore',
  describeRoute({
    description:
      'Triggers a system restore using provided backup file\n**Access policy**: public (requires the X-Setup-Token header on an uninitialized instance unless --no-setup-token is set)',
    operationId: 'Restore',
    responses: {
      '200': { description: 'Success' },
      '400': { description: 'Invalid request' },
      '403': { description: 'Access denied - invalid or missing setup token' },
      '500': { description: 'Server error' },
    },
    summary: 'Triggers a system restore using provided backup file',
    tags: ['backup'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-setup-token': Schema.optionalKey(Schema.String) }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BackupRestorePayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
