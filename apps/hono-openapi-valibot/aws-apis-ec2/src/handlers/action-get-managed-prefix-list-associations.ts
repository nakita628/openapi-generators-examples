import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GetManagedPrefixListAssociationsResultSchema } from '../components'

export const actionGetManagedPrefixListAssociationsHandler = new Hono()
  .get(
    '/#Action=GetManagedPrefixListAssociations',
    describeRoute({
      operationId: 'GET_GetManagedPrefixListAssociations',
      description:
        'Gets information about the resources that are associated with the specified managed prefix list.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetManagedPrefixListAssociationsResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        PrefixListId: v.string(),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 5, maximum: 255 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(5),
            v.maxValue(255),
          ),
        ),
        NextToken: v.optional(v.string()),
        Action: v.literal('GetManagedPrefixListAssociations'),
        Version: v.literal('2016-11-15'),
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
    '/#Action=GetManagedPrefixListAssociations',
    describeRoute({
      operationId: 'POST_GetManagedPrefixListAssociations',
      description:
        'Gets information about the resources that are associated with the specified managed prefix list.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetManagedPrefixListAssociationsResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('GetManagedPrefixListAssociations'),
        Version: v.literal('2016-11-15'),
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
