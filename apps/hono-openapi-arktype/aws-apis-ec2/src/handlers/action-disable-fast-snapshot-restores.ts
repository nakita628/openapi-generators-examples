import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StringSchema,
  SnapshotIdSchema,
  DisableFastSnapshotRestoresResultSchema,
} from '../components'

export const actionDisableFastSnapshotRestoresHandler = new Hono()
  .get(
    '/#Action=DisableFastSnapshotRestores',
    describeRoute({
      operationId: 'GET_DisableFastSnapshotRestores',
      description:
        'Disables fast snapshot restores for the specified snapshots in the specified Availability Zones.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DisableFastSnapshotRestoresResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        AvailabilityZone: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        SourceSnapshotId: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(SnapshotIdSchema).and('unknown')).array(),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DisableFastSnapshotRestores'",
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
    '/#Action=DisableFastSnapshotRestores',
    describeRoute({
      operationId: 'POST_DisableFastSnapshotRestores',
      description:
        'Disables fast snapshot restores for the specified snapshots in the specified Availability Zones.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DisableFastSnapshotRestoresResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DisableFastSnapshotRestores'", Version: "'2016-11-15'" })),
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
