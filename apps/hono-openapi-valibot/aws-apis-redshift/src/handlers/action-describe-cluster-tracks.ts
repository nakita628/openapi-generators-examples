import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UnauthorizedOperationSchema,
  InvalidClusterTrackFaultSchema,
  TrackListMessageSchema,
} from '../components'

export const actionDescribeClusterTracksHandler = new Hono()
  .get(
    '/#Action=DescribeClusterTracks',
    describeRoute({
      operationId: 'GET_DescribeClusterTracks',
      description: 'Returns a list of all the available maintenance tracks.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(TrackListMessageSchema) } },
        },
        '480': {
          description: 'InvalidClusterTrackFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterTrackFaultSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        MaintenanceTrackName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('DescribeClusterTracks'),
        Version: v.literal('2012-12-01'),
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
    '/#Action=DescribeClusterTracks',
    describeRoute({
      operationId: 'POST_DescribeClusterTracks',
      description: 'Returns a list of all the available maintenance tracks.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(TrackListMessageSchema) } },
        },
        '480': {
          description: 'InvalidClusterTrackFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterTrackFaultSchema) } },
        },
        '481': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeClusterTracks'),
        Version: v.literal('2012-12-01'),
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
