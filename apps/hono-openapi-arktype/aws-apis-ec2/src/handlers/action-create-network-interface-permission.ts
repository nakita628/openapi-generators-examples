import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CreateNetworkInterfacePermissionResultSchema } from '../components'

export const actionCreateNetworkInterfacePermissionHandler = new Hono()
  .get(
    '/#Action=CreateNetworkInterfacePermission',
    describeRoute({
      operationId: 'GET_CreateNetworkInterfacePermission',
      description:
        '<p>Grants an Amazon Web Services-authorized account permission to attach the specified network interface to an instance in their account.</p> <p>You can grant permission to a single Amazon Web Services account only, and only one account at a time.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateNetworkInterfacePermissionResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        NetworkInterfaceId: 'string',
        'AwsAccountId?': 'string',
        'AwsService?': 'string',
        Permission: "'INSTANCE-ATTACH' | 'EIP-ASSOCIATE'",
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'CreateNetworkInterfacePermission'",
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
    '/#Action=CreateNetworkInterfacePermission',
    describeRoute({
      operationId: 'POST_CreateNetworkInterfacePermission',
      description:
        '<p>Grants an Amazon Web Services-authorized account permission to attach the specified network interface to an instance in their account.</p> <p>You can grant permission to a single Amazon Web Services account only, and only one account at a time.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateNetworkInterfacePermissionResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'CreateNetworkInterfacePermission'", Version: "'2016-11-15'" }),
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
