import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionEnableVolumeIoHandler = new Hono()
  .get(
    '/#Action=EnableVolumeIO',
    describeRoute({
      operationId: 'GET_EnableVolumeIO',
      description:
        'Enables I/O operations for a volume that had I/O operations disabled because the data on the volume was potentially inconsistent.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        VolumeId: 'string',
        Action: "'EnableVolumeIO'",
        Version: "'2016-11-15'",
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=EnableVolumeIO',
    describeRoute({
      operationId: 'POST_EnableVolumeIO',
      description:
        'Enables I/O operations for a volume that had I/O operations disabled because the data on the volume was potentially inconsistent.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'EnableVolumeIO'", Version: "'2016-11-15'" })),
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
    (c) => { throw new Error('Not implemented') },
  )
