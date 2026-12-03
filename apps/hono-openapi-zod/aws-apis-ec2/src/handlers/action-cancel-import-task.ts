import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        CancelReason: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        ImportTaskId: z.string().exactOptional(),
        Action: z.literal('CancelImportTask'),
        Version: z.literal('2016-11-15'),
      }),
    ),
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
    validator(
      'query',
      z.object({ Action: z.literal('CancelImportTask'), Version: z.literal('2016-11-15') }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
