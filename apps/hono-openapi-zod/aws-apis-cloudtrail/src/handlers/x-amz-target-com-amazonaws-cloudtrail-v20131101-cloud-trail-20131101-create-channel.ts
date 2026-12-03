import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagsLimitExceededExceptionSchema,
  InvalidTagParameterExceptionSchema,
  InactiveEventDataStoreExceptionSchema,
  EventDataStoreNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  EventDataStoreARNInvalidExceptionSchema,
  InvalidParameterExceptionSchema,
  CreateChannelResponseSchema,
  CreateChannelRequestSchema,
  ChannelMaxLimitExceededExceptionSchema,
  InvalidSourceExceptionSchema,
  ChannelAlreadyExistsExceptionSchema,
  InvalidEventDataStoreCategoryExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateChannelHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateChannel',
    describeRoute({
      operationId: 'CreateChannel',
      description:
        'Creates a channel for CloudTrail to ingest events from a partner or external source. After you create a channel, a CloudTrail Lake event data store can log events from the partner or source that you specify.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateChannelResponseSchema) } },
        },
        '480': {
          description: 'ChannelMaxLimitExceededException',
          content: {
            'application/json': { schema: resolver(ChannelMaxLimitExceededExceptionSchema) },
          },
        },
        '481': {
          description: 'InvalidSourceException',
          content: { 'application/json': { schema: resolver(InvalidSourceExceptionSchema) } },
        },
        '482': {
          description: 'ChannelAlreadyExistsException',
          content: {
            'application/json': { schema: resolver(ChannelAlreadyExistsExceptionSchema) },
          },
        },
        '483': {
          description: 'EventDataStoreARNInvalidException',
          content: {
            'application/json': { schema: resolver(EventDataStoreARNInvalidExceptionSchema) },
          },
        },
        '484': {
          description: 'EventDataStoreNotFoundException',
          content: {
            'application/json': { schema: resolver(EventDataStoreNotFoundExceptionSchema) },
          },
        },
        '485': {
          description: 'InvalidEventDataStoreCategoryException',
          content: {
            'application/json': { schema: resolver(InvalidEventDataStoreCategoryExceptionSchema) },
          },
        },
        '486': {
          description: 'InactiveEventDataStoreException',
          content: {
            'application/json': { schema: resolver(InactiveEventDataStoreExceptionSchema) },
          },
        },
        '487': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '488': {
          description: 'InvalidTagParameterException',
          content: { 'application/json': { schema: resolver(InvalidTagParameterExceptionSchema) } },
        },
        '489': {
          description: 'TagsLimitExceededException',
          content: { 'application/json': { schema: resolver(TagsLimitExceededExceptionSchema) } },
        },
        '490': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '491': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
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
        'x-amz-target': z.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateChannel',
        ),
      }),
    ),
    validator('json', CreateChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
