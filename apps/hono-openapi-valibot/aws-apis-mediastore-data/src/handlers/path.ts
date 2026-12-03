import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        Path: v.pipe(
          v.string(),
          v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
          v.minCodePoints(1),
          v.maxCodePoints(900),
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
          range: v.pipe(v.string(), v.regex(/^bytes=(?:\d+\-\d*|\d*\-\d+)$/)),
        }),
      ),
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
      v.object({
        Path: v.pipe(
          v.string(),
          v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
          v.minCodePoints(1),
          v.maxCodePoints(900),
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
          'content-type': v.pipe(v.string(), v.regex(/^[\w\-\/\.\+]{1,255}$/)),
          'cache-control': v.string(),
          'x-amz-storage-class': v.literal('TEMPORAL'),
          'x-amz-upload-availability': v.picklist(['STANDARD', 'STREAMING']),
        }),
      ),
    ),
    validator(
      'json',
      v.object({ Body: v.pipe(v.string(), v.description('The bytes to be stored. ')) }),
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
      v.object({
        Path: v.pipe(
          v.string(),
          v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
          v.minCodePoints(1),
          v.maxCodePoints(900),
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
      v.object({
        Path: v.pipe(
          v.string(),
          v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
          v.minCodePoints(1),
          v.maxCodePoints(900),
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
