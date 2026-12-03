import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CacheEngineVersionMessageSchema } from '../components'

export const actionDescribeCacheEngineVersionsHandler = new Hono()
  .get(
    '/#Action=DescribeCacheEngineVersions',
    describeRoute({
      operationId: 'GET_DescribeCacheEngineVersions',
      description: 'Returns a list of the available cache engines and their versions.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CacheEngineVersionMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Engine: z.string().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        CacheParameterGroupFamily: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        DefaultOnly: z.stringbool().exactOptional(),
        Action: z.literal('DescribeCacheEngineVersions'),
        Version: z.literal('2015-02-02'),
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
    '/#Action=DescribeCacheEngineVersions',
    describeRoute({
      operationId: 'POST_DescribeCacheEngineVersions',
      description: 'Returns a list of the available cache engines and their versions.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CacheEngineVersionMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeCacheEngineVersions'),
        Version: z.literal('2015-02-02'),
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
