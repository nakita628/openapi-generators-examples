import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DeleteObjectResponseSchema,
  ContainerNotFoundExceptionSchema,
  ObjectNotFoundExceptionSchema,
  InternalServerErrorSchema,
  DescribeObjectResponseSchema,
  GetObjectResponseSchema,
  RequestedRangeNotSatisfiableExceptionSchema,
  PutObjectResponseSchema,
} from '../components'

export const pathHandler = new Hono()
  .get(
    '/:Path',
    describeRoute({
      operationId: 'GetObject',
      description:
        'Downloads the object at the specified path. If the object’s upload availability is set to <code>streaming</code>, AWS Elemental MediaStore downloads the object even if it’s still uploading the object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetObjectResponseSchema) } },
        },
        '480': {
          description: 'ContainerNotFoundException',
          content: { 'application/json': { schema: resolver(ContainerNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ObjectNotFoundException',
          content: { 'application/json': { schema: resolver(ObjectNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'RequestedRangeNotSatisfiableException',
          content: {
            'application/json': { schema: resolver(RequestedRangeNotSatisfiableExceptionSchema) },
          },
        },
        '483': {
          description: 'InternalServerError',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        Path: z
          .string()
          .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .min(1)
          .max(900),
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
        range: z
          .string()
          .regex(/^bytes=(?:\d+\-\d*|\d*\-\d+)$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Path',
    describeRoute({
      operationId: 'PutObject',
      description:
        'Uploads an object to the specified path. Object sizes are limited to 25 MB for standard upload availability and 10 MB for streaming upload availability.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PutObjectResponseSchema) } },
        },
        '480': {
          description: 'ContainerNotFoundException',
          content: { 'application/json': { schema: resolver(ContainerNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerError',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        Path: z
          .string()
          .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .min(1)
          .max(900),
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
        'content-type': z
          .string()
          .regex(/^[\w\-\/\.\+]{1,255}$/)
          .exactOptional(),
        'cache-control': z.string().exactOptional(),
        'x-amz-storage-class': z.literal('TEMPORAL').exactOptional(),
        'x-amz-upload-availability': z.enum(['STANDARD', 'STREAMING']).exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({ Body: z.string().meta({ description: 'The bytes to be stored. ' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Path',
    describeRoute({
      operationId: 'DeleteObject',
      description: 'Deletes an object at the specified path.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteObjectResponseSchema) } },
        },
        '480': {
          description: 'ContainerNotFoundException',
          content: { 'application/json': { schema: resolver(ContainerNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ObjectNotFoundException',
          content: { 'application/json': { schema: resolver(ObjectNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerError',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        Path: z
          .string()
          .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .min(1)
          .max(900),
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
  .on(
    'HEAD',
    '/:Path',
    describeRoute({
      operationId: 'DescribeObject',
      description: 'Gets the headers for an object at the specified path.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeObjectResponseSchema) } },
        },
        '480': {
          description: 'ContainerNotFoundException',
          content: { 'application/json': { schema: resolver(ContainerNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ObjectNotFoundException',
          content: { 'application/json': { schema: resolver(ObjectNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerError',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        Path: z
          .string()
          .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .min(1)
          .max(900),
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
