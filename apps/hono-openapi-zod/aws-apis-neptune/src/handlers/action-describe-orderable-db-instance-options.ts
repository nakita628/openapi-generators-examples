import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StringSchema, OrderableDBInstanceOptionsMessageSchema } from '../components'

export const actionDescribeOrderableDbInstanceOptionsHandler = new Hono()
  .get(
    '/#Action=DescribeOrderableDBInstanceOptions',
    describeRoute({
      operationId: 'GET_DescribeOrderableDBInstanceOptions',
      description: 'Returns a list of orderable DB instance options for the specified engine.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(OrderableDBInstanceOptionsMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Engine: z.string(),
        EngineVersion: z.string().exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        LicenseModel: z.string().exactOptional(),
        Vpc: z.stringbool().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    Name: z.intersection(
                      StringSchema,
                      z.any().meta({ description: 'This parameter is not currently supported.' }),
                    ),
                    Values: z.intersection(
                      z.preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.intersection(StringSchema, z.any())),
                      ),
                      z.any().meta({ description: 'This parameter is not currently supported.' }),
                    ),
                  })
                  .meta({ description: 'This type is not currently supported.' }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeOrderableDBInstanceOptions'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=DescribeOrderableDBInstanceOptions',
    describeRoute({
      operationId: 'POST_DescribeOrderableDBInstanceOptions',
      description: 'Returns a list of orderable DB instance options for the specified engine.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(OrderableDBInstanceOptionsMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeOrderableDBInstanceOptions'),
        Version: z.literal('2014-10-31'),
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
