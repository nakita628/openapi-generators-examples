import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeClusterTracks'),
        Version: z.literal('2012-12-01'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeClusterTracks'),
        Version: z.literal('2012-12-01'),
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
