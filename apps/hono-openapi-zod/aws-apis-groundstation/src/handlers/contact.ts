import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ContactIdResponseSchema,
  InvalidParameterExceptionSchema,
  DependencyExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  DescribeContactResponseSchema,
} from '../components'

export const contactHandler = new Hono()
  .get(
    '/contact/:contactId',
    describeRoute({
      operationId: 'DescribeContact',
      description: 'Describes an existing contact.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeContactResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        contactId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contact/:contactId',
    describeRoute({
      operationId: 'CancelContact',
      description: 'Cancels a contact with a specified contact ID.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ContactIdResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        contactId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact',
    describeRoute({
      operationId: 'ReserveContact',
      description: 'Reserves a contact using specified parameters.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ContactIdResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      }),
    ),
    validator(
      'json',
      z.object({
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'End time of a contact in UTC.' }),
        groundStation: z
          .string()
          .regex(/^[ a-zA-Z0-9-._:=]{4,256}$/)
          .min(4)
          .max(500)
          .meta({ description: 'Name of a ground station.' }),
        missionProfileArn: z.string().meta({ description: 'ARN of a mission profile.' }),
        satelliteArn: z.string().meta({ description: 'ARN of a satellite' }),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Start time of a contact in UTC.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Tags assigned to a contact.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
