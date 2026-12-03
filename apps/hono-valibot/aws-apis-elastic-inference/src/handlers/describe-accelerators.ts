import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AcceleratorIdSchema, FilterSchema } from '../components'

export const describeAcceleratorsHandler = new Hono().post(
  '/describe-accelerators',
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
    v.partial(
      v.object({
        acceleratorIds: v.pipe(
          v.pipe(v.array(AcceleratorIdSchema), v.minLength(0), v.maxLength(1000)),
          v.description(' The IDs of the accelerators to describe. '),
        ),
        filters: v.pipe(
          v.pipe(v.array(FilterSchema), v.minLength(0), v.maxLength(100)),
          v.description(
            ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
          ),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          v.description(
            " The total number of items to return in the command's output. If the total number of items available is more than the value specified, a NextToken is provided in the command's output. To resume pagination, provide the NextToken value in the starting-token argument of a subsequent command. Do not use the NextToken response element directly outside of the AWS CLI. ",
          ),
        ),
        nextToken: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9+\/]+={0,2}$/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
          v.description(
            ' A token to specify where to start paginating. This is the NextToken from a previously truncated response. ',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
