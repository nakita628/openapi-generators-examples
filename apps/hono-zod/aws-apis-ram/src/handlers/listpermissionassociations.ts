import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listpermissionassociationsHandler = new Hono().post(
  '/listpermissionassociations',
  sValidator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  sValidator(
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
  sValidator(
    'json',
    z.object({
      permissionArn: z
        .string()
        .meta({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission.',
        })
        .exactOptional(),
      permissionVersion: z
        .int()
        .meta({
          description:
            "Specifies that you want to list only those associations with resource shares that use this version of the managed permission. If you don't provide a value for this parameter, then the operation returns information about associations with resource shares that use any version of the managed permission.",
        })
        .exactOptional(),
      associationStatus: z
        .enum(['ASSOCIATING', 'ASSOCIATED', 'FAILED', 'DISASSOCIATING', 'DISASSOCIATED'])
        .meta({
          description:
            'Specifies that you want to list only those associations with resource shares that match this status.',
        })
        .exactOptional(),
      resourceType: z
        .string()
        .meta({
          description:
            'Specifies that you want to list only those associations with resource shares that include at least one resource of this resource type.',
        })
        .exactOptional(),
      featureSet: z
        .enum(['CREATED_FROM_POLICY', 'PROMOTING_TO_STANDARD', 'STANDARD'])
        .meta({
          description:
            'Specifies that you want to list only those associations with resource shares that have a <code>featureSet</code> with this value.',
        })
        .exactOptional(),
      defaultVersion: z
        .boolean()
        .meta({
          description:
            '<p>When <code>true</code>, specifies that you want to list only those associations with resource shares that use the default version of the specified managed permission.</p> <p>When <code>false</code> (the default value), lists associations with resource shares that use any version of the specified managed permission.</p>',
        })
        .exactOptional(),
      nextToken: z
        .string()
        .meta({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(500)
        .meta({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
