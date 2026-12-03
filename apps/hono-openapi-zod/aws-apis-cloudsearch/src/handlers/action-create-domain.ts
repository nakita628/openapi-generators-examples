import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BaseExceptionSchema,
  InternalExceptionSchema,
  ValidationExceptionSchema,
  CreateDomainResponseSchema,
  LimitExceededExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
} from '../components'

export const actionCreateDomainHandler = new Hono()
  .get(
    '/#Action=CreateDomain',
    describeRoute({
      operationId: 'GET_CreateDomain',
      description:
        'Creates a new search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/creating-domains.html" target="_blank">Creating a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDomainResponseSchema) } },
        },
        '480': {
          description: 'BaseException',
          content: { 'text/xml': { schema: resolver(BaseExceptionSchema) } },
        },
        '481': {
          description: 'InternalException',
          content: { 'text/xml': { schema: resolver(InternalExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'ResourceAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
        },
        '484': {
          description: 'ValidationException',
          content: { 'text/xml': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        Action: z.literal('CreateDomain'),
        Version: z.literal('2013-01-01'),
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
    '/#Action=CreateDomain',
    describeRoute({
      operationId: 'POST_CreateDomain',
      description:
        'Creates a new search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/creating-domains.html" target="_blank">Creating a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDomainResponseSchema) } },
        },
        '480': {
          description: 'BaseException',
          content: { 'text/xml': { schema: resolver(BaseExceptionSchema) } },
        },
        '481': {
          description: 'InternalException',
          content: { 'text/xml': { schema: resolver(InternalExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'ResourceAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
        },
        '484': {
          description: 'ValidationException',
          content: { 'text/xml': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateDomain'), Version: z.literal('2013-01-01') }),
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
