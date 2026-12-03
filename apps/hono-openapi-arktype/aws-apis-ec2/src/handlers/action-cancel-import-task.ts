import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CancelImportTaskResultSchema } from '../components'

export const actionCancelImportTaskHandler = new Hono()
  .get(
    '/#Action=CancelImportTask',
    describeRoute({
      operationId: 'GET_CancelImportTask',
      description: 'Cancels an in-process import virtual machine or import snapshot task.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CancelImportTaskResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'CancelReason?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ImportTaskId?': 'string',
        Action: "'CancelImportTask'",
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
    '/#Action=CancelImportTask',
    describeRoute({
      operationId: 'POST_CancelImportTask',
      description: 'Cancels an in-process import virtual machine or import snapshot task.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CancelImportTaskResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CancelImportTask'", Version: "'2016-11-15'" })),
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
