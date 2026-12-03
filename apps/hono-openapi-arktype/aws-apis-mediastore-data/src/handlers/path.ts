import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        Path: type('string')
          .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'range?': type('string').and(/^bytes=(?:\d+\-\d*|\d*\-\d+)$/),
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
      type({
        Path: type('string')
          .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'content-type?': type('string').and(/^[\w\-\/\.\+]{1,255}$/),
        'cache-control?': 'string',
        'x-amz-storage-class?': "'TEMPORAL'",
        'x-amz-upload-availability?': "'STANDARD' | 'STREAMING'",
      }),
    ),
    validator('json', type({ Body: type('string').describe('The bytes to be stored. ') })),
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
      type({
        Path: type('string')
          .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
      type({
        Path: type('string')
          .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
