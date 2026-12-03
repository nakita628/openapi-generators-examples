import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  DescribeContactResponseSchema,
  ReferenceSchema,
  UpdateContactResponseSchema,
} from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts/:InstanceId/:ContactId',
    describeRoute({
      operationId: 'DescribeContact',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the specified contact. </p> <important> <p>Contact information remains available in Amazon Connect for 24 months, and then it is deleted.</p> <p>Only data from November 12, 2021, and later is returned by this API.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeContactResponseSchema) } },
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
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), ContactId: z.string().min(1).max(256) }),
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
    '/contacts/:InstanceId/:ContactId',
    describeRoute({
      operationId: 'UpdateContact',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Adds or updates user-defined contact information associated with the specified contact. At least one field to be updated must be present in the request.</p> <important> <p>You can add or update user-defined contact information for both ongoing and completed contacts.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateContactResponseSchema) } },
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
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), ContactId: z.string().min(1).max(256) }),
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
        Name: z
          .string()
          .min(0)
          .max(512)
          .meta({ description: 'The name of the contact.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(4096)
          .meta({ description: 'The description of the contact.' })
          .exactOptional(),
        References: z
          .record(z.string(), ReferenceSchema)
          .meta({
            description:
              'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
