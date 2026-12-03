import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        DBProxyEndpointName: type('string')
          .and(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'NewDBProxyEndpointName?': type('string')
          .and(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        Action: "'ModifyDBProxyEndpoint'",
        Version: "'2014-10-31'",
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
    validator('query', type({ Action: "'ModifyDBProxyEndpoint'", Version: "'2014-10-31'" })),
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
