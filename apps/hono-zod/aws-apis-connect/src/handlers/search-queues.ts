import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ControlPlaneTagFilterSchema,
  QueueSearchConditionListSchema,
  StringConditionSchema,
  SearchableQueueTypeSchema,
} from '../components'

export const searchQueuesHandler = new Hono().post(
  '/search-queues',
  sValidator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  sValidator(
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
  sValidator(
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
