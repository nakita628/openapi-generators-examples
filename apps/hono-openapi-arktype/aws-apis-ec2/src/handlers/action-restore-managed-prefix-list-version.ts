import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        PrefixListId: 'string',
        PreviousVersion: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        CurrentVersion: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: "'RestoreManagedPrefixListVersion'",
        Version: "'2016-11-15'",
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
      type({ Action: "'RestoreManagedPrefixListVersion'", Version: "'2016-11-15'" }),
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
