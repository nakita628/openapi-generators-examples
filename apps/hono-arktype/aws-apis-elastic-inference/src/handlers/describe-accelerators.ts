import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AcceleratorIdSchema, FilterSchema } from '../components'

export const describeAcceleratorsHandler = new Hono().post(
  '/describe-accelerators',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
  sValidator(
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
  sValidator(
    'json',
    type({
      'acceleratorIds?': type(type(AcceleratorIdSchema).array())
        .and(type('0 <= unknown[] <= 1000'))
        .describe(' The IDs of the accelerators to describe. '),
      'filters?': type(type(FilterSchema).array())
        .and(type('0 <= unknown[] <= 100'))
        .describe(
          ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
        ),
      'maxResults?': type('number.integer >= 0 & number.integer <= 100').describe(
        " The total number of items to return in the command's output. If the total number of items available is more than the value specified, a NextToken is provided in the command's output. To resume pagination, provide the NextToken value in the starting-token argument of a subsequent command. Do not use the NextToken response element directly outside of the AWS CLI. ",
      ),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/]+={0,2}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          ' A token to specify where to start paginating. This is the NextToken from a previously truncated response. ',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
