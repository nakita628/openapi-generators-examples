import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        Visibility: v.optional(v.picklist(['PUBLIC', 'PRIVATE'])),
        ProvisioningType: v.optional(
          v.picklist(['NON_PROVISIONABLE', 'IMMUTABLE', 'FULLY_MUTABLE']),
        ),
        DeprecatedStatus: v.optional(v.picklist(['LIVE', 'DEPRECATED'])),
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        Filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Category: v.intersect([
                  CategorySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
                    ),
                  ),
                ]),
                PublisherId: v.intersect([
                  PublisherIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
                    ),
                  ),
                ]),
                TypeNamePrefix: v.intersect([
                  TypeNamePrefixSchema,
                  v.pipe(v.any(), v.description('A prefix to use as a filter for results.')),
                ]),
              }),
            ),
            v.description('Filter criteria to use in determining which extensions to return.'),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('ListTypes'),
        Version: v.literal('2010-05-15'),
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListTypes'),
        Version: v.literal('2010-05-15'),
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
