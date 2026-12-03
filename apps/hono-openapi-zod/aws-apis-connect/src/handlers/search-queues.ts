import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      InstanceId: z
        .string()
        .min(1)
        .max(100)
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
      NextToken: z
        .string()
        .min(1)
        .max(2500)
        .meta({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        })
        .exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'The maximum number of results to return per page.' })
        .exactOptional(),
      SearchFilter: z
        .object({ TagFilter: ControlPlaneTagFilterSchema.exactOptional() })
        .meta({ description: 'Filters to be applied to search results.' })
        .exactOptional(),
      SearchCriteria: z
        .object({
          OrConditions: z
            .intersection(
              QueueSearchConditionListSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of conditions which would be applied together with an OR condition.',
                }),
            )
            .exactOptional(),
          AndConditions: z
            .intersection(
              QueueSearchConditionListSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of conditions which would be applied together with an AND condition.',
                }),
            )
            .exactOptional(),
          StringCondition: StringConditionSchema.exactOptional(),
          QueueTypeCondition: z
            .intersection(
              SearchableQueueTypeSchema,
              z.any().meta({ description: 'The type of queue.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
