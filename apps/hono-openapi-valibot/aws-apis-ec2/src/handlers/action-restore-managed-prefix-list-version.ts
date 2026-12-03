import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { RestoreManagedPrefixListVersionResultSchema } from '../components'

export const actionRestoreManagedPrefixListVersionHandler = new Hono()
  .get(
    '/#Action=RestoreManagedPrefixListVersion',
    describeRoute({
      operationId: 'GET_RestoreManagedPrefixListVersion',
      description:
        'Restores the entries from a previous version of a managed prefix list to a new version of the prefix list.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(RestoreManagedPrefixListVersionResultSchema) },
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
        PreviousVersion: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        CurrentVersion: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        Action: v.literal('RestoreManagedPrefixListVersion'),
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
    '/#Action=RestoreManagedPrefixListVersion',
    describeRoute({
      operationId: 'POST_RestoreManagedPrefixListVersion',
      description:
        'Restores the entries from a previous version of a managed prefix list to a new version of the prefix list.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(RestoreManagedPrefixListVersionResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('RestoreManagedPrefixListVersion'),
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
