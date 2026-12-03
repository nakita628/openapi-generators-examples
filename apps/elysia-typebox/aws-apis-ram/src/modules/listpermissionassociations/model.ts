import { t, type UnwrapSchema } from 'elysia'

export const ListpermissionassociationsModel = {
  ListPermissionAssociationsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListPermissionAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPermissionAssociationsBody: t.Object({
    permissionArn: t.Optional(
      t.String({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission.',
      }),
    ),
    permissionVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Specifies that you want to list only those associations with resource shares that use this version of the managed permission. If you don't provide a value for this parameter, then the operation returns information about associations with resource shares that use any version of the managed permission.",
      }),
    ),
    associationStatus: t.Optional(
      t.UnionEnum(['ASSOCIATING', 'ASSOCIATED', 'FAILED', 'DISASSOCIATING', 'DISASSOCIATED'], {
        description:
          'Specifies that you want to list only those associations with resource shares that match this status.',
        default: undefined,
      }),
    ),
    resourceType: t.Optional(
      t.String({
        description:
          'Specifies that you want to list only those associations with resource shares that include at least one resource of this resource type.',
      }),
    ),
    featureSet: t.Optional(
      t.UnionEnum(['CREATED_FROM_POLICY', 'PROMOTING_TO_STANDARD', 'STANDARD'], {
        description:
          'Specifies that you want to list only those associations with resource shares that have a <code>featureSet</code> with this value.',
        default: undefined,
      }),
    ),
    defaultVersion: t.Optional(
      t.Boolean({
        description:
          '<p>When <code>true</code>, specifies that you want to list only those associations with resource shares that use the default version of the specified managed permission.</p> <p>When <code>false</code> (the default value), lists associations with resource shares that use any version of the specified managed permission.</p>',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 500,
        description:
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      }),
    ),
  }),
} as const

export type ListpermissionassociationsModel = {
  [k in keyof typeof ListpermissionassociationsModel]: UnwrapSchema<
    (typeof ListpermissionassociationsModel)[k]
  >
}
