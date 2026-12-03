import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listpermissionassociationsHandler = new Hono().post(
  '/listpermissionassociations',
  tbValidator(
    'query',
    Type.Object({
      maxResults: Type.Optional(Type.String()),
      nextToken: Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      permissionArn: Type.Optional(
        Type.String({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission.',
        }),
      ),
      permissionVersion: Type.Optional(
        Type.Integer({
          description:
            "Specifies that you want to list only those associations with resource shares that use this version of the managed permission. If you don't provide a value for this parameter, then the operation returns information about associations with resource shares that use any version of the managed permission.",
        }),
      ),
      associationStatus: Type.Optional(
        Type.Union(
          [
            Type.Literal('ASSOCIATING'),
            Type.Literal('ASSOCIATED'),
            Type.Literal('FAILED'),
            Type.Literal('DISASSOCIATING'),
            Type.Literal('DISASSOCIATED'),
          ],
          {
            description:
              'Specifies that you want to list only those associations with resource shares that match this status.',
          },
        ),
      ),
      resourceType: Type.Optional(
        Type.String({
          description:
            'Specifies that you want to list only those associations with resource shares that include at least one resource of this resource type.',
        }),
      ),
      featureSet: Type.Optional(
        Type.Union(
          [
            Type.Literal('CREATED_FROM_POLICY'),
            Type.Literal('PROMOTING_TO_STANDARD'),
            Type.Literal('STANDARD'),
          ],
          {
            description:
              'Specifies that you want to list only those associations with resource shares that have a <code>featureSet</code> with this value.',
          },
        ),
      ),
      defaultVersion: Type.Optional(
        Type.Boolean({
          description:
            '<p>When <code>true</code>, specifies that you want to list only those associations with resource shares that use the default version of the specified managed permission.</p> <p>When <code>false</code> (the default value), lists associations with resource shares that use any version of the specified managed permission.</p>',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
      ),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 500,
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
