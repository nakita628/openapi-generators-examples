import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { StringSchema, DescribeEngineDefaultClusterParametersResultSchema } from '../components'

export const actionDescribeEngineDefaultClusterParametersHandler = new Hono()
  .get(
    '/#Action=DescribeEngineDefaultClusterParameters',
    describeRoute({
      operationId: 'GET_DescribeEngineDefaultClusterParameters',
      description:
        'Returns the default engine and system parameter information for the cluster database engine.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DescribeEngineDefaultClusterParametersResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBParameterGroupFamily: v.string(),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.object({
                    Name: v.intersect([
                      StringSchema,
                      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                    ]),
                    Values: v.intersect([
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.intersect([StringSchema, v.any()])),
                      ),
                      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                    ]),
                  }),
                  v.description('This type is not currently supported.'),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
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
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeEngineDefaultClusterParameters'),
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
    '/#Action=DescribeEngineDefaultClusterParameters',
    describeRoute({
      operationId: 'POST_DescribeEngineDefaultClusterParameters',
      description:
        'Returns the default engine and system parameter information for the cluster database engine.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DescribeEngineDefaultClusterParametersResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('DescribeEngineDefaultClusterParameters'),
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
