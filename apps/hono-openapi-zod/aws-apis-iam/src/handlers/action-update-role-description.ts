import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NoSuchEntityExceptionSchema,
  ServiceFailureExceptionSchema,
  UnmodifiableEntityExceptionSchema,
  UpdateRoleDescriptionResponseSchema,
} from '../components'

export const actionUpdateRoleDescriptionHandler = new Hono()
  .get(
    '/#Action=UpdateRoleDescription',
    describeRoute({
      operationId: 'GET_UpdateRoleDescription',
      description:
        '<p>Use <a>UpdateRole</a> instead.</p> <p>Modifies only the description of a role. This operation performs the same function as the <code>Description</code> parameter in the <code>UpdateRole</code> operation.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateRoleDescriptionResponseSchema) } },
        },
        '480': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '481': {
          description: 'UnmodifiableEntityException',
          content: { 'text/xml': { schema: resolver(UnmodifiableEntityExceptionSchema) } },
        },
        '482': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        RoleName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64),
        Description: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
          .max(1000),
        Action: z.literal('UpdateRoleDescription'),
        Version: z.literal('2010-05-08'),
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
    '/#Action=UpdateRoleDescription',
    describeRoute({
      operationId: 'POST_UpdateRoleDescription',
      description:
        '<p>Use <a>UpdateRole</a> instead.</p> <p>Modifies only the description of a role. This operation performs the same function as the <code>Description</code> parameter in the <code>UpdateRole</code> operation.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateRoleDescriptionResponseSchema) } },
        },
        '480': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '481': {
          description: 'UnmodifiableEntityException',
          content: { 'text/xml': { schema: resolver(UnmodifiableEntityExceptionSchema) } },
        },
        '482': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('UpdateRoleDescription'), Version: z.literal('2010-05-08') }),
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
