import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InactiveEventDataStoreExceptionSchema,
  EventDataStoreNotFoundExceptionSchema,
  ChannelNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  EventDataStoreARNInvalidExceptionSchema,
  InvalidParameterExceptionSchema,
  ChannelAlreadyExistsExceptionSchema,
  InvalidEventDataStoreCategoryExceptionSchema,
  ChannelARNInvalidExceptionSchema,
  UpdateChannelResponseSchema,
  UpdateChannelRequestSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateChannelHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateChannel',
    describeRoute({
      operationId: 'UpdateChannel',
      description: 'Updates a channel specified by a required channel ARN or UUID.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateChannelResponseSchema) } },
        },
        '480': {
          description: 'ChannelARNInvalidException',
          content: { 'application/json': { schema: resolver(ChannelARNInvalidExceptionSchema) } },
        },
        '481': {
          description: 'ChannelNotFoundException',
          content: { 'application/json': { schema: resolver(ChannelNotFoundExceptionSchema) } },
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
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '489': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateChannel',
        ),
      }),
    ),
    validator('json', UpdateChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
