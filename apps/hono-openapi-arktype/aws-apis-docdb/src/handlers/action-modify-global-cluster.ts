import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GlobalClusterNotFoundFaultSchema,
  InvalidGlobalClusterStateFaultSchema,
  ModifyGlobalClusterResultSchema,
} from '../components'

export const actionModifyGlobalClusterHandler = new Hono()
  .get(
    '/#Action=ModifyGlobalCluster',
    describeRoute({
      operationId: 'GET_ModifyGlobalCluster',
      description:
        '<p>Modify a setting for an Amazon DocumentDB global cluster. You can change one or more configuration parameters (for example: deletion protection), or the global cluster identifier by specifying these parameters and the new values in the request.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyGlobalClusterResultSchema) } },
        },
        '480': {
          description: 'GlobalClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidGlobalClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidGlobalClusterStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        GlobalClusterIdentifier: type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'NewGlobalClusterIdentifier?': type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'DeletionProtection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: "'ModifyGlobalCluster'",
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
    '/#Action=ModifyGlobalCluster',
    describeRoute({
      operationId: 'POST_ModifyGlobalCluster',
      description:
        '<p>Modify a setting for an Amazon DocumentDB global cluster. You can change one or more configuration parameters (for example: deletion protection), or the global cluster identifier by specifying these parameters and the new values in the request.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyGlobalClusterResultSchema) } },
        },
        '480': {
          description: 'GlobalClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidGlobalClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidGlobalClusterStateFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyGlobalCluster'", Version: "'2014-10-31'" })),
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
