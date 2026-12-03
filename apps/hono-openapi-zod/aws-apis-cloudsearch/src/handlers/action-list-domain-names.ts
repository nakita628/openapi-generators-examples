import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BaseExceptionSchema, ListDomainNamesResponseSchema } from '../components'

export const actionListDomainNamesHandler = new Hono()
  .get(
    '/#Action=ListDomainNames',
    describeRoute({
      operationId: 'GET_ListDomainNames',
      description: 'Lists all search domains owned by an account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListDomainNamesResponseSchema) } },
        },
        '480': {
          description: 'BaseException',
          content: { 'text/xml': { schema: resolver(BaseExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ListDomainNames'), Version: z.literal('2013-01-01') }),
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
    '/#Action=ListDomainNames',
    describeRoute({
      operationId: 'POST_ListDomainNames',
      description: 'Lists all search domains owned by an account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListDomainNamesResponseSchema) } },
        },
        '480': {
          description: 'BaseException',
          content: { 'text/xml': { schema: resolver(BaseExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ListDomainNames'), Version: z.literal('2013-01-01') }),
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
