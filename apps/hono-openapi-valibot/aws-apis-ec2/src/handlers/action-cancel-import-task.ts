import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        CancelReason: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ImportTaskId: v.optional(v.string()),
        Action: v.literal('CancelImportTask'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
    validator(
      'query',
      v.object({ Action: v.literal('CancelImportTask'), Version: v.literal('2016-11-15') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
