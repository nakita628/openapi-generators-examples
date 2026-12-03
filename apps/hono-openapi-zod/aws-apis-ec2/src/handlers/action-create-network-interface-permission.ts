import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        NetworkInterfaceId: z.string(),
        AwsAccountId: z.string().exactOptional(),
        AwsService: z.string().exactOptional(),
        Permission: z.enum(['INSTANCE-ATTACH', 'EIP-ASSOCIATE']),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('CreateNetworkInterfacePermission'),
        Version: z.literal('2016-11-15'),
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
      z.object({
        Action: z.literal('CreateNetworkInterfacePermission'),
        Version: z.literal('2016-11-15'),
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
