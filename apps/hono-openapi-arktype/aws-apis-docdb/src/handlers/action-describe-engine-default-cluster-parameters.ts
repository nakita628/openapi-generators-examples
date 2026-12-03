import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        DBParameterGroupFamily: 'string',
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                Name: type(StringSchema).and(
                  type('unknown').describe(
                    'The name of the filter. Filter names are case sensitive.',
                  ),
                ),
                Values: type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type(StringSchema).and('unknown')).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    'One or more filter values. Filter values are case sensitive.',
                  ),
                ),
              }).describe(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
            ).and('unknown'),
          ).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': 'string',
        Action: "'DescribeEngineDefaultClusterParameters'",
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
      type({ Action: "'DescribeEngineDefaultClusterParameters'", Version: "'2014-10-31'" }),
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
