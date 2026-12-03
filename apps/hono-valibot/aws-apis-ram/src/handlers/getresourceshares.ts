import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema, TagFilterSchema } from '../components'

export const getresourcesharesHandler = new Hono().post(
  '/getresourceshares',
  sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      resourceShareArns: v.optional(
        v.pipe(
          v.array(StringSchema),
          v.description(
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
          ),
        ),
      ),
      resourceShareStatus: v.optional(
        v.pipe(
          v.picklist(['PENDING', 'ACTIVE', 'FAILED', 'DELETING', 'DELETED']),
          v.description(
            'Specifies that you want to retrieve details of only those resource shares that have this status.',
          ),
        ),
      ),
      resourceOwner: v.pipe(
        v.picklist(['SELF', 'OTHER-ACCOUNTS']),
        v.description(
          '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the name of an individual resource share that you want to retrieve details about.',
          ),
        ),
      ),
      tagFilters: v.optional(
        v.pipe(
          v.array(TagFilterSchema),
          v.description(
            'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
          ),
        ),
      ),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
          ),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          v.description(
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ),
      permissionArn: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
          ),
        ),
      ),
      permissionVersion: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
