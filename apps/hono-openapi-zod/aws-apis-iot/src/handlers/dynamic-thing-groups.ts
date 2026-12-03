import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  VersionConflictExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  TagSchema,
  CreateDynamicThingGroupResponseSchema,
  ThingGroupDescriptionSchema,
  AttributePayloadSchema,
  InvalidQueryExceptionSchema,
  DeleteDynamicThingGroupResponseSchema,
  UpdateDynamicThingGroupResponseSchema,
} from '../components'

export const dynamicThingGroupsHandler = new Hono()
  .post(
    '/dynamic-thing-groups/:thingGroupName',
    describeRoute({
      operationId: 'CreateDynamicThingGroup',
      description:
        '<p>Creates a dynamic thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateDynamicThingGroup</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateDynamicThingGroupResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) },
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
        '485': {
          description: 'InvalidQueryException',
          content: { 'application/json': { schema: resolver(InvalidQueryExceptionSchema) } },
        },
        '486': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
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
        thingGroupProperties: z
          .object({
            thingGroupDescription: z
              .intersection(
                ThingGroupDescriptionSchema,
                z.any().meta({ description: 'The thing group description.' }),
              )
              .exactOptional(),
            attributePayload: z
              .intersection(
                AttributePayloadSchema,
                z.any().meta({ description: 'The thing group attributes in JSON format.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Thing group properties.' })
          .exactOptional(),
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
          })
          .exactOptional(),
        queryString: z
          .string()
          .min(1)
          .meta({
            description:
              '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
          }),
        queryVersion: z
          .string()
          .meta({
            description:
              '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata which can be used to manage the dynamic thing group.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dynamic-thing-groups/:thingGroupName',
    describeRoute({
      operationId: 'DeleteDynamicThingGroup',
      description:
        '<p>Deletes a dynamic thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteDynamicThingGroup</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteDynamicThingGroupResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'VersionConflictException',
          content: { 'application/json': { schema: resolver(VersionConflictExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'query',
      z.object({
        expectedVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dynamic-thing-groups/:thingGroupName',
    describeRoute({
      operationId: 'UpdateDynamicThingGroup',
      description:
        '<p>Updates a dynamic thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateDynamicThingGroup</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateDynamicThingGroupResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'VersionConflictException',
          content: { 'application/json': { schema: resolver(VersionConflictExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'InvalidQueryException',
          content: { 'application/json': { schema: resolver(InvalidQueryExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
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
        thingGroupProperties: z
          .object({
            thingGroupDescription: z
              .intersection(
                ThingGroupDescriptionSchema,
                z.any().meta({ description: 'The thing group description.' }),
              )
              .exactOptional(),
            attributePayload: z
              .intersection(
                AttributePayloadSchema,
                z.any().meta({ description: 'The thing group attributes in JSON format.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Thing group properties.' }),
        expectedVersion: z
          .int()
          .meta({ description: 'The expected version of the dynamic thing group to update.' })
          .exactOptional(),
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
          })
          .exactOptional(),
        queryString: z
          .string()
          .min(1)
          .meta({ description: 'The dynamic thing group search query string to update.' })
          .exactOptional(),
        queryVersion: z
          .string()
          .meta({
            description:
              '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
