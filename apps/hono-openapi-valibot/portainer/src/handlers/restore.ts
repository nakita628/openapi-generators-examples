import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('header', v.partial(v.object({ 'x-setup-token': v.string() }))),
  validator('json', BackupRestorePayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
