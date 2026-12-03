import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AuthorizationErrorExceptionSchema,
  NotFoundExceptionSchema,
  InvalidSecurityExceptionSchema,
  GetTopicAttributesResponseSchema,
} from '../components'

export const actionGetTopicAttributesHandler = new Hono()
  .get(
    '/#Action=GetTopicAttributes',
    describeRoute({
      operationId: 'GET_GetTopicAttributes',
      description:
        'Returns all of the properties of a topic. Topic properties returned might differ based on the authorization of the user.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetTopicAttributesResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'text/xml': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '484': {
          description: 'InvalidSecurityException',
          content: { 'text/xml': { schema: resolver(InvalidSecurityExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        TopicArn: z.string(),
        Action: z.literal('GetTopicAttributes'),
        Version: z.literal('2010-03-31'),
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
  .post(
    '/#Action=GetTopicAttributes',
    describeRoute({
      operationId: 'POST_GetTopicAttributes',
      description:
        'Returns all of the properties of a topic. Topic properties returned might differ based on the authorization of the user.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetTopicAttributesResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'text/xml': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '484': {
          description: 'InvalidSecurityException',
          content: { 'text/xml': { schema: resolver(InvalidSecurityExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('GetTopicAttributes'), Version: z.literal('2010-03-31') }),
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
