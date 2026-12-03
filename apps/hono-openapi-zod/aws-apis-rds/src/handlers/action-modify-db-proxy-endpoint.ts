import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  DBProxyEndpointAlreadyExistsFaultSchema,
  InvalidDBProxyStateFaultSchema,
  DBProxyEndpointNotFoundFaultSchema,
  InvalidDBProxyEndpointStateFaultSchema,
  ModifyDBProxyEndpointResponseSchema,
} from '../components'

export const actionModifyDbProxyEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyDBProxyEndpoint',
    describeRoute({
      operationId: 'GET_ModifyDBProxyEndpoint',
      description: 'Changes the settings for an existing DB proxy endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyDBProxyEndpointResponseSchema) } },
        },
        '480': {
          description: 'DBProxyEndpointNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyEndpointNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBProxyEndpointAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBProxyEndpointAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBProxyEndpointStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyEndpointStateFaultSchema) } },
        },
        '483': {
          description: 'InvalidDBProxyStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DBProxyEndpointName: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .min(1)
          .max(63),
        NewDBProxyEndpointName: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .min(1)
          .max(63)
          .exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        Action: z.literal('ModifyDBProxyEndpoint'),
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
    '/#Action=ModifyDBProxyEndpoint',
    describeRoute({
      operationId: 'POST_ModifyDBProxyEndpoint',
      description: 'Changes the settings for an existing DB proxy endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyDBProxyEndpointResponseSchema) } },
        },
        '480': {
          description: 'DBProxyEndpointNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBProxyEndpointNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBProxyEndpointAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBProxyEndpointAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBProxyEndpointStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyEndpointStateFaultSchema) } },
        },
        '483': {
          description: 'InvalidDBProxyStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBProxyStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ModifyDBProxyEndpoint'), Version: z.literal('2014-10-31') }),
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
