import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DBProxyEndpointName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        NewDBProxyEndpointName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
        ),
        VpcSecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        Action: v.literal('ModifyDBProxyEndpoint'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({ Action: v.literal('ModifyDBProxyEndpoint'), Version: v.literal('2014-10-31') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
