import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DBProxyNotFoundFaultSchema,
  StringSchema,
  UserAuthConfigSchema,
  DBProxyAlreadyExistsFaultSchema,
  InvalidDBProxyStateFaultSchema,
  ModifyDBProxyResponseSchema,
} from '../components'

export const actionModifyDbProxyHandler = new Hono()
  .get(
    '/#Action=ModifyDBProxy',
    describeRoute({
      operationId: 'GET_ModifyDBProxy',
      description: 'Changes the settings for an existing DB proxy.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyDBProxyResponseSchema) } },
        },
        '480': {
          description: 'DBProxyNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBProxyAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBProxyAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBProxyStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DBProxyName: z.string(),
        NewDBProxyName: z.string().exactOptional(),
        Auth: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UserAuthConfigSchema),
          )
          .exactOptional(),
        RequireTLS: z.stringbool().exactOptional(),
        IdleClientTimeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DebugLogging: z.stringbool().exactOptional(),
        RoleArn: z.string().exactOptional(),
        SecurityGroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        Action: z.literal('ModifyDBProxy'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=ModifyDBProxy',
    describeRoute({
      operationId: 'POST_ModifyDBProxy',
      description: 'Changes the settings for an existing DB proxy.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyDBProxyResponseSchema) } },
        },
        '480': {
          description: 'DBProxyNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBProxyAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBProxyAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBProxyStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ModifyDBProxy'), Version: z.literal('2014-10-31') }),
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
