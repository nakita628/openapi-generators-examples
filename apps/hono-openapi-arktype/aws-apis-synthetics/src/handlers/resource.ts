import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListAssociatedGroupsResponseSchema,
} from '../components'

export const resourceHandler = new Hono().post(
  '/resource/:resourceArn/groups',
  describeRoute({
    operationId: 'ListAssociatedGroups',
    description:
      'Returns a list of the groups that the specified canary is associated with. The canary that you specify must be in the current Region.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListAssociatedGroupsResponseSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
    'param',
    type({
      resourceArn: type('string')
        .and(
          /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    }),
  ),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  validator(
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
  validator(
    'json',
    type({
      'NextToken?': type('string')
        .and(/^.+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 20').describe(
        'Specify this parameter to limit how many groups are returned each time you use the <code>ListAssociatedGroups</code> operation. If you omit this parameter, the default of 20 is used.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
