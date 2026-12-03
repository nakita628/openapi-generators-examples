import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AuthenticationProfileQuotaExceededFaultSchema,
  InvalidAuthenticationProfileRequestFaultSchema,
  AuthenticationProfileNotFoundFaultSchema,
  ModifyAuthenticationProfileResultSchema,
} from '../components'

export const actionModifyAuthenticationProfileHandler = new Hono()
  .get(
    '/#Action=ModifyAuthenticationProfile',
    describeRoute({
      operationId: 'GET_ModifyAuthenticationProfile',
      description: 'Modifies an authentication profile.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyAuthenticationProfileResultSchema) } },
        },
        '480': {
          description: 'AuthenticationProfileNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthenticationProfileNotFoundFaultSchema) } },
        },
        '481': {
          description: 'AuthenticationProfileQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(AuthenticationProfileQuotaExceededFaultSchema) },
          },
        },
        '482': {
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
          .max(63),
        AuthenticationProfileContent: z.string().max(2147483647),
        Action: z.literal('ModifyAuthenticationProfile'),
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
    '/#Action=ModifyAuthenticationProfile',
    describeRoute({
      operationId: 'POST_ModifyAuthenticationProfile',
      description: 'Modifies an authentication profile.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyAuthenticationProfileResultSchema) } },
        },
        '480': {
          description: 'AuthenticationProfileNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthenticationProfileNotFoundFaultSchema) } },
        },
        '481': {
          description: 'AuthenticationProfileQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(AuthenticationProfileQuotaExceededFaultSchema) },
          },
        },
        '482': {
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
        Action: z.literal('ModifyAuthenticationProfile'),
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
