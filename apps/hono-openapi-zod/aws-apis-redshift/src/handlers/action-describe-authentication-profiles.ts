import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidAuthenticationProfileRequestFaultSchema,
  AuthenticationProfileNotFoundFaultSchema,
  DescribeAuthenticationProfilesResultSchema,
} from '../components'

export const actionDescribeAuthenticationProfilesHandler = new Hono()
  .get(
    '/#Action=DescribeAuthenticationProfiles',
    describeRoute({
      operationId: 'GET_DescribeAuthenticationProfiles',
      description: 'Describes an authentication profile.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeAuthenticationProfilesResultSchema) } },
        },
        '480': {
          description: 'AuthenticationProfileNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthenticationProfileNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidAuthenticationProfileRequestFault',
          content: {
            'text/xml': { schema: resolver(InvalidAuthenticationProfileRequestFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        AuthenticationProfileName: z
          .string()
          .regex(/^[a-zA-Z0-9\-]+$/)
          .max(63)
          .exactOptional(),
        Action: z.literal('DescribeAuthenticationProfiles'),
        Version: z.literal('2012-12-01'),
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
    '/#Action=DescribeAuthenticationProfiles',
    describeRoute({
      operationId: 'POST_DescribeAuthenticationProfiles',
      description: 'Describes an authentication profile.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeAuthenticationProfilesResultSchema) } },
        },
        '480': {
          description: 'AuthenticationProfileNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthenticationProfileNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidAuthenticationProfileRequestFault',
          content: {
            'text/xml': { schema: resolver(InvalidAuthenticationProfileRequestFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DescribeAuthenticationProfiles'),
        Version: z.literal('2012-12-01'),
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
