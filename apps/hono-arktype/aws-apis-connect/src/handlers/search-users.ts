import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ControlPlaneTagFilterSchema,
  StringConditionSchema,
  UserSearchConditionListSchema,
  HierarchyGroupConditionSchema,
} from '../components'

export const searchUsersHandler = new Hono().post(
  '/search-users',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'InstanceId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'))
        .describe(
          'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return per page.',
      ),
      'SearchFilter?': type({ 'TagFilter?': ControlPlaneTagFilterSchema }).describe(
        'Filters to be applied to search results.',
      ),
      'SearchCriteria?': type({
        'OrConditions?': type(UserSearchConditionListSchema).and(
          type('unknown').describe(
            'A list of conditions which would be applied together with an <code>OR</code> condition.',
          ),
        ),
        'AndConditions?': type(UserSearchConditionListSchema).and(
          type('unknown').describe(
            'A list of conditions which would be applied together with an <code>AND</code> condition. ',
          ),
        ),
        'StringCondition?': type(StringConditionSchema).and(
          type('unknown').describe(
            'A leaf node condition which can be used to specify a string condition.',
          ),
        ),
        'HierarchyGroupCondition?': type(HierarchyGroupConditionSchema).and(
          type('unknown').describe(
            'A leaf node condition which can be used to specify a hierarchy group condition.',
          ),
        ),
      }).describe(
        '<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
