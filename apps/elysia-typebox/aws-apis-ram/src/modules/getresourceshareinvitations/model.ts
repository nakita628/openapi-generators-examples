import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const GetresourceshareinvitationsModel = {
  GetResourceShareInvitationsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetResourceShareInvitationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetResourceShareInvitationsBody: t.Object({
    resourceShareInvitationArns: t.Optional(
      t.Array(StringSchema, {
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share invitations you want information about.',
      }),
    ),
    resourceShareArns: t.Optional(
      t.Array(StringSchema, {
        description:
          'Specifies that you want details about invitations only for the resource shares described by this list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> ',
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

export type GetresourceshareinvitationsModel = {
  [k in keyof typeof GetresourceshareinvitationsModel]: UnwrapSchema<
    (typeof GetresourceshareinvitationsModel)[k]
  >
}
