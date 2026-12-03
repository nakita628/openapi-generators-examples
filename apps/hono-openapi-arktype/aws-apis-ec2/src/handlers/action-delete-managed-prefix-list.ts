import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteManagedPrefixListResultSchema } from '../components'

export const actionDeleteManagedPrefixListHandler = new Hono()
  .get(
    '/#Action=DeleteManagedPrefixList',
    describeRoute({
      operationId: 'GET_DeleteManagedPrefixList',
      description:
        'Deletes the specified managed prefix list. You must first remove all references to the prefix list in your resources.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteManagedPrefixListResultSchema) } },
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
        Action: "'DeleteManagedPrefixList'",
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
    '/#Action=DeleteManagedPrefixList',
    describeRoute({
      operationId: 'POST_DeleteManagedPrefixList',
      description:
        'Deletes the specified managed prefix list. You must first remove all references to the prefix list in your resources.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteManagedPrefixListResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteManagedPrefixList'", Version: "'2016-11-15'" })),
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
