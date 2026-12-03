import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CFNRegistryExceptionSchema,
  ListTypesOutputSchema,
  CategorySchema,
  PublisherIdSchema,
  TypeNamePrefixSchema,
} from '../components'

export const actionListTypesHandler = new Hono()
  .get(
    '/#Action=ListTypes',
    describeRoute({
      operationId: 'GET_ListTypes',
      description:
        'Returns summary information about extension that have been registered with CloudFormation.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListTypesOutputSchema) } },
        },
        '480': {
          description: 'CFNRegistryException',
          content: { 'text/xml': { schema: resolver(CFNRegistryExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'Visibility?': "'PUBLIC' | 'PRIVATE'",
        'ProvisioningType?': "'NON_PROVISIONABLE' | 'IMMUTABLE' | 'FULLY_MUTABLE'",
        'DeprecatedStatus?': "'LIVE' | 'DEPRECATED'",
        'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
        'Filters?': type({
          'Category?': type(CategorySchema).and(
            type('unknown').describe(
              '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
            ),
          ),
          'PublisherId?': type(PublisherIdSchema).and(
            type('unknown').describe(
              "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
            ),
          ),
          'TypeNamePrefix?': type(TypeNamePrefixSchema).and(
            type('unknown').describe('A prefix to use as a filter for results.'),
          ),
        }).describe('Filter criteria to use in determining which extensions to return.'),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Action: "'ListTypes'",
        Version: "'2010-05-15'",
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
    '/#Action=ListTypes',
    describeRoute({
      operationId: 'POST_ListTypes',
      description:
        'Returns summary information about extension that have been registered with CloudFormation.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListTypesOutputSchema) } },
        },
        '480': {
          description: 'CFNRegistryException',
          content: { 'text/xml': { schema: resolver(CFNRegistryExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'ListTypes'",
        Version: "'2010-05-15'",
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
