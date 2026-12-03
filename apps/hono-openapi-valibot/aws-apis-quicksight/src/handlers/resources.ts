import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  InternalFailureExceptionSchema,
  TagSchema,
  LimitExceededExceptionSchema,
  ListTagsForResourceResponseSchema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
  TagKeySchema,
} from '../components'

export const resourcesHandler = new Hono()
  .get(
    '/resources/:ResourceArn/tags',
    describeRoute({
      operationId: 'ListTagsForResource',
      description: 'Lists the tags assigned to a resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTagsForResourceResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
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
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ ResourceArn: v.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/:ResourceArn/tags',
    describeRoute({
      operationId: 'TagResource',
      description:
        "<p>Assigns one or more tags (key-value pairs) to the specified Amazon QuickSight resource. </p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only resources with certain tag values. You can use the <code>TagResource</code> operation with a resource that already has tags. If you specify a new tag key for the resource, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value that you specify replaces the previous value for that tag.</p> <p>You can associate as many as 50 tags with a resource. Amazon QuickSight supports tagging on data set, data source, dashboard, and template. </p> <p>Tagging for Amazon QuickSight works in a similar way to tagging for other Amazon Web Services services, except for the following:</p> <ul> <li> <p>You can't use tags to track costs for Amazon QuickSight. This isn't possible because you can't tag the resources that Amazon QuickSight costs are based on, for example Amazon QuickSight storage capacity (SPICE), number of users, type of users, and usage metrics.</p> </li> <li> <p>Amazon QuickSight doesn't currently support the tag editor for Resource Groups.</p> </li> </ul>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TagResourceResponseSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ ResourceArn: v.string() })),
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
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
          v.description(
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/resources/:ResourceArn/tags#keys',
    describeRoute({
      operationId: 'UntagResource',
      description: 'Removes a tag or tags from a resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UntagResourceResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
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
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ ResourceArn: v.string() })),
    validator(
      'query',
      v.object({
        keys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(200),
        ),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
