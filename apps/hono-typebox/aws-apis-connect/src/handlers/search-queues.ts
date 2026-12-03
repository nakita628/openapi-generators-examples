import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ControlPlaneTagFilterSchema,
  QueueSearchConditionListSchema,
  StringConditionSchema,
  SearchableQueueTypeSchema,
} from '../components'

export const searchQueuesHandler = new Hono().post(
  '/search-queues',
  tbValidator(
    'query',
    Type.Object({
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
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
      InstanceId: Type.String({
        minLength: 1,
        maxLength: 100,
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
      NextToken: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 2500,
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        }),
      ),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description: 'The maximum number of results to return per page.',
        }),
      ),
      SearchFilter: Type.Optional(
        Type.Object(
          { TagFilter: Type.Optional(ControlPlaneTagFilterSchema) },
          { description: 'Filters to be applied to search results.' },
        ),
      ),
      SearchCriteria: Type.Optional(
        Type.Object(
          {
            OrConditions: Type.Optional(
              Type.Intersect([
                QueueSearchConditionListSchema,
                Type.Any({
                  description:
                    'A list of conditions which would be applied together with an OR condition.',
                }),
              ]),
            ),
            AndConditions: Type.Optional(
              Type.Intersect([
                QueueSearchConditionListSchema,
                Type.Any({
                  description:
                    'A list of conditions which would be applied together with an AND condition.',
                }),
              ]),
            ),
            StringCondition: Type.Optional(StringConditionSchema),
            QueueTypeCondition: Type.Optional(
              Type.Intersect([
                SearchableQueueTypeSchema,
                Type.Any({ description: 'The type of queue.' }),
              ]),
            ),
          },
          {
            description:
              '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
          },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
