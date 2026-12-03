import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorSchema,
  LineProtocolErrorSchema,
  LineProtocolLengthErrorSchema,
  WritePrecisionSchema,
} from '../components'

export const writeHandler = new Hono().post(
  '/write',
  describeRoute({
    operationId: 'PostWrite',
    responses: {
      '204': {
        description: 'Write data is correctly formatted and accepted for writing to the bucket.',
      },
      '400': {
        content: { 'application/json': { schema: resolver(LineProtocolErrorSchema) } },
        description:
          'Line protocol poorly formed and no points were written.  Response can be used to determine the first malformed line in the body line-protocol. All data in body was rejected and not written.',
      },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description:
          'Token does not have sufficient permissions to write to this organization and bucket or the organization and bucket do not exist.',
      },
      '403': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'No token was sent and they are required.',
      },
      '413': {
        content: { 'application/json': { schema: resolver(LineProtocolLengthErrorSchema) } },
        description:
          'Write has been rejected because the payload is too large. Error message returns max size supported. All data in body was rejected and not written.',
      },
      '429': {
        description:
          'Token is temporarily over quota. The Retry-After header describes when to try the write again.',
        headers: {
          'Retry-After': {
            description:
              'A non-negative decimal integer indicating the seconds to delay after the response is received.',
            schema: { format: 'int32', type: 'integer' },
          },
        },
      },
      '503': {
        description:
          'Server is temporarily unavailable to accept writes.  The Retry-After header describes when to try the write again.',
        headers: {
          'Retry-After': {
            description:
              'A non-negative decimal integer indicating the seconds to delay after the response is received.',
            schema: { format: 'int32', type: 'integer' },
          },
        },
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Internal server error',
      },
    },
    summary: 'Write time series data into InfluxDB',
    tags: ['Write'],
  }),
  validator(
    'query',
    v.object({
      org: v.pipe(
        v.string(),
        v.description('All points within batch are written to this organization.'),
      ),
      orgID: v.optional(v.string()),
      bucket: v.pipe(
        v.string(),
        v.description('All points within batch are written to this bucket.'),
      ),
      precision: v.optional(WritePrecisionSchema),
    }),
  ),
  validator(
    'header',
    v.object({
      'zap-trace-span': v.optional(v.string()),
      'content-encoding': v.pipe(
        v.optional(v.picklist(['gzip', 'identity']), 'identity'),
        v.description(
          'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
        ),
      ),
      'content-type': v.pipe(
        v.optional(
          v.picklist(['text/plain', 'text/plain; charset=utf-8', 'application/vnd.influx.arrow']),
          'text/plain; charset=utf-8',
        ),
        v.description(
          'Text/plain specifies the text line protocol; charset is assumed to be utf-8.',
        ),
      ),
      'content-length': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('The length in decimal number of octets.'),
        ),
      ),
      accept: v.pipe(
        v.optional(v.literal('application/json'), 'application/json'),
        v.description('The return format for errors.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
