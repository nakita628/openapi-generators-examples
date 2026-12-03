import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DBInstanceNotFoundFaultSchema,
  DownloadDBLogFilePortionDetailsSchema,
  DBLogFileNotFoundFaultSchema,
} from '../components'

export const actionDownloadDbLogFilePortionHandler = new Hono()
  .get(
    '/#Action=DownloadDBLogFilePortion',
    describeRoute({
      operationId: 'GET_DownloadDBLogFilePortion',
      description:
        "<p>Downloads all or a portion of the specified log file, up to 1 MB in size.</p> <p>This command doesn't apply to RDS Custom.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DownloadDBLogFilePortionDetailsSchema) } },
        },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBLogFileNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBLogFileNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBInstanceIdentifier: v.string(),
        LogFileName: v.string(),
        Marker: v.optional(v.string()),
        NumberOfLines: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Action: v.literal('DownloadDBLogFilePortion'),
        Version: v.literal('2014-10-31'),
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
    '/#Action=DownloadDBLogFilePortion',
    describeRoute({
      operationId: 'POST_DownloadDBLogFilePortion',
      description:
        "<p>Downloads all or a portion of the specified log file, up to 1 MB in size.</p> <p>This command doesn't apply to RDS Custom.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DownloadDBLogFilePortionDetailsSchema) } },
        },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBLogFileNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBLogFileNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        NumberOfLines: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DownloadDBLogFilePortion'),
        Version: v.literal('2014-10-31'),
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
