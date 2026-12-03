import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        Visibility: z.enum(['PUBLIC', 'PRIVATE']).exactOptional(),
        ProvisioningType: z
          .enum(['NON_PROVISIONABLE', 'IMMUTABLE', 'FULLY_MUTABLE'])
          .exactOptional(),
        DeprecatedStatus: z.enum(['LIVE', 'DEPRECATED']).exactOptional(),
        Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
        Filters: z
          .object({
            Category: z
              .intersection(
                CategorySchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            PublisherId: z
              .intersection(
                PublisherIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
                  }),
              )
              .exactOptional(),
            TypeNamePrefix: z
              .intersection(
                TypeNamePrefixSchema,
                z.any().meta({ description: 'A prefix to use as a filter for results.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Filter criteria to use in determining which extensions to return.',
          })
          .exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        NextToken: z.string().min(1).max(1024).exactOptional(),
        Action: z.literal('ListTypes'),
        Version: z.literal('2010-05-15'),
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListTypes'),
        Version: z.literal('2010-05-15'),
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
