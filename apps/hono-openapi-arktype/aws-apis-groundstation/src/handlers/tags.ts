import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  DependencyExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ListTagsForResourceResponseSchema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
  UnboundedStringSchema,
} from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags/:resourceArn',
    describeRoute({
      operationId: 'ListTagsForResource',
      description: 'Returns a list of tags for a specified resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTagsForResourceResponseSchema) } },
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
      type({
        resourceArn: type('string')
          .and(/^(arn:aws:)[\s\S]{0,1024}$/)
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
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
  .post(
    '/tags/:resourceArn',
    describeRoute({
      operationId: 'TagResource',
      description: 'Assigns a tag to a resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TagResourceResponseSchema) } },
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
      type({
        resourceArn: type('string')
          .and(/^(arn:aws:)[\s\S]{0,1024}$/)
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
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
    validator(
      'json',
      type({ tags: type({ '[string]': StringSchema }).describe('Tags assigned to a resource.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:resourceArn#tagKeys',
    describeRoute({
      operationId: 'UntagResource',
      description: 'Deassigns a resource tag.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UntagResourceResponseSchema) } },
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
      type({
        resourceArn: type('string')
          .and(/^(arn:aws:)[\s\S]{0,1024}$/)
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      }),
    ),
    validator(
      'query',
      type({
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UnboundedStringSchema).array()).and(type('0 <= unknown[] <= 500')),
        ),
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
