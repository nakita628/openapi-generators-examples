import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateAuthenticationProfileResultSchema,
  AuthenticationProfileAlreadyExistsFaultSchema,
  AuthenticationProfileQuotaExceededFaultSchema,
  InvalidAuthenticationProfileRequestFaultSchema,
} from '../components'

export const actionCreateAuthenticationProfileHandler = new Hono()
  .get(
    '/#Action=CreateAuthenticationProfile',
    describeRoute({
      operationId: 'GET_CreateAuthenticationProfile',
      description: 'Creates an authentication profile with the specified parameters.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateAuthenticationProfileResultSchema) } },
        },
        '480': {
          description: 'AuthenticationProfileAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(AuthenticationProfileAlreadyExistsFaultSchema) },
          },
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
        Action: z.literal('CreateAuthenticationProfile'),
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
    '/#Action=CreateAuthenticationProfile',
    describeRoute({
      operationId: 'POST_CreateAuthenticationProfile',
      description: 'Creates an authentication profile with the specified parameters.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateAuthenticationProfileResultSchema) } },
        },
        '480': {
          description: 'AuthenticationProfileAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(AuthenticationProfileAlreadyExistsFaultSchema) },
          },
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
        Action: z.literal('CreateAuthenticationProfile'),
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
