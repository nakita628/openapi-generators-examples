import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddTagsResponseSchema,
  AddTagsRequestSchema,
  ResourceNotFoundExceptionSchema,
  CloudTrailARNInvalidExceptionSchema,
  ResourceTypeNotSupportedExceptionSchema,
  TagsLimitExceededExceptionSchema,
  InvalidTrailNameExceptionSchema,
  InvalidTagParameterExceptionSchema,
  InactiveEventDataStoreExceptionSchema,
  EventDataStoreNotFoundExceptionSchema,
  ChannelNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NotOrganizationMasterAccountExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  ConflictExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101AddTagsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.AddTags',
    describeRoute({
      operationId: 'AddTags',
      description:
        "Adds one or more tags to a trail, event data store, or channel, up to a limit of 50. Overwrites an existing tag's value when a new value is specified for an existing tag key. Tag key names must be unique; you cannot have two keys with the same name but different values. If you specify a key without a value, the tag will be created with the specified key and a value of null. You can tag a trail or event data store that applies to all Amazon Web Services Regions only from the Region in which the trail or event data store was created (also known as its home region).",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AddTagsResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'CloudTrailARNInvalidException',
          content: {
            'application/json': { schema: resolver(CloudTrailARNInvalidExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceTypeNotSupportedException',
          content: {
            'application/json': { schema: resolver(ResourceTypeNotSupportedExceptionSchema) },
          },
        },
        '483': {
          description: 'TagsLimitExceededException',
          content: { 'application/json': { schema: resolver(TagsLimitExceededExceptionSchema) } },
        },
        '484': {
          description: 'InvalidTrailNameException',
          content: { 'application/json': { schema: resolver(InvalidTrailNameExceptionSchema) } },
        },
        '485': {
          description: 'InvalidTagParameterException',
          content: { 'application/json': { schema: resolver(InvalidTagParameterExceptionSchema) } },
        },
        '486': {
          description: 'InactiveEventDataStoreException',
          content: {
            'application/json': { schema: resolver(InactiveEventDataStoreExceptionSchema) },
          },
        },
        '487': {
          description: 'EventDataStoreNotFoundException',
          content: {
            'application/json': { schema: resolver(EventDataStoreNotFoundExceptionSchema) },
          },
        },
        '488': {
          description: 'ChannelNotFoundException',
          content: { 'application/json': { schema: resolver(ChannelNotFoundExceptionSchema) } },
        },
        '489': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '490': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '491': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': { schema: resolver(NotOrganizationMasterAccountExceptionSchema) },
          },
        },
        '492': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': { schema: resolver(NoManagementAccountSLRExistsExceptionSchema) },
          },
        },
        '493': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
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
        'x-amz-target': z.literal('com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.AddTags'),
      }),
    ),
    validator('json', AddTagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
