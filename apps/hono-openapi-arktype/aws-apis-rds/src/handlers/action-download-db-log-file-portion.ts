import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        DBInstanceIdentifier: 'string',
        LogFileName: 'string',
        'Marker?': 'string',
        'NumberOfLines?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: "'DownloadDBLogFilePortion'",
        Version: "'2014-10-31'",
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
      type({
        'NumberOfLines?': 'string',
        'Marker?': 'string',
        Action: "'DownloadDBLogFilePortion'",
        Version: "'2014-10-31'",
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
