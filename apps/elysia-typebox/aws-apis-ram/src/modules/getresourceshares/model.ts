import { t, type UnwrapSchema } from 'elysia'
import { StringSchema, TagFilterSchema } from '../../components/schemas'

export const GetresourcesharesModel = {
  GetResourceSharesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetResourceSharesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetResourceSharesBody: t.Object({
    resourceShareArns: t.Optional(
      t.Array(StringSchema, {
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
      }),
    ),
    resourceShareStatus: t.Optional(
      t.UnionEnum(['PENDING', 'ACTIVE', 'FAILED', 'DELETING', 'DELETED'], {
        description:
          'Specifies that you want to retrieve details of only those resource shares that have this status.',
        default: undefined,
      }),
    ),
    resourceOwner: t.UnionEnum(['SELF', 'OTHER-ACCOUNTS'], {
      description:
        '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
      default: undefined,
    }),
    name: t.Optional(
      t.String({
        description:
          'Specifies the name of an individual resource share that you want to retrieve details about.',
      }),
    ),
    tagFilters: t.Optional(
      t.Array(TagFilterSchema, {
        description:
          'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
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
    permissionArn: t.Optional(
      t.String({
        description:
          'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
      }),
    ),
    permissionVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
      }),
    ),
  }),
} as const

export type GetresourcesharesModel = {
  [k in keyof typeof GetresourcesharesModel]: UnwrapSchema<(typeof GetresourcesharesModel)[k]>
}
