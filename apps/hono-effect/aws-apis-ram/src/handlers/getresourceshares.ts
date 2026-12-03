import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StringSchema, TagFilterSchema } from '../components'

export const getresourcesharesHandler = new Hono().post(
  '/getresourceshares',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        maxResults: Schema.optionalKey(Schema.String),
        nextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        resourceShareArns: Schema.optionalKey(
          Schema.Array(StringSchema).annotate({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
          }),
        ),
        resourceShareStatus: Schema.optionalKey(
          Schema.Literals(['PENDING', 'ACTIVE', 'FAILED', 'DELETING', 'DELETED']).annotate({
            description:
              'Specifies that you want to retrieve details of only those resource shares that have this status.',
          }),
        ),
        resourceOwner: Schema.Literals(['SELF', 'OTHER-ACCOUNTS']).annotate({
          description:
            '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
        }),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Specifies the name of an individual resource share that you want to retrieve details about.',
          }),
        ),
        tagFilters: Schema.optionalKey(
          Schema.Array(TagFilterSchema).annotate({
            description:
              'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
          }),
        ),
        nextToken: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
          }),
        ),
        maxResults: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).annotate({
            description:
              'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          }),
        ),
        permissionArn: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
          }),
        ),
        permissionVersion: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
