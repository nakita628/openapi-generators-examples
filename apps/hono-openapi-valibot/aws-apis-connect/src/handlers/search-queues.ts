import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  SearchQueuesResponseSchema,
  ControlPlaneTagFilterSchema,
  QueueSearchConditionListSchema,
  StringConditionSchema,
  SearchableQueueTypeSchema,
} from '../components'

export const searchQueuesHandler = new Hono().post(
  '/search-queues',
  describeRoute({
    operationId: 'SearchQueues',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Searches queues in an Amazon Connect instance, with optional filtering.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SearchQueuesResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  validator(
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
  validator(
    'json',
    v.object({
      InstanceId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
      NextToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2500)),
          v.description(
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          ),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('The maximum number of results to return per page.'),
        ),
      ),
      SearchFilter: v.optional(
        v.pipe(
          v.partial(v.object({ TagFilter: ControlPlaneTagFilterSchema })),
          v.description('Filters to be applied to search results.'),
        ),
      ),
      SearchCriteria: v.optional(
        v.pipe(
          v.partial(
            v.object({
              OrConditions: v.intersect([
                QueueSearchConditionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of conditions which would be applied together with an OR condition.',
                  ),
                ),
              ]),
              AndConditions: v.intersect([
                QueueSearchConditionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of conditions which would be applied together with an AND condition.',
                  ),
                ),
              ]),
              StringCondition: StringConditionSchema,
              QueueTypeCondition: v.intersect([
                SearchableQueueTypeSchema,
                v.pipe(v.any(), v.description('The type of queue.')),
              ]),
            }),
          ),
          v.description(
            '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
