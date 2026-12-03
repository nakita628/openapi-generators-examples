import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidDBClusterStateFaultSchema,
  DBInstanceNotFoundFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  StringSchema,
  DBClusterEndpointSchema,
  InvalidDBClusterEndpointStateFaultSchema,
  DBClusterEndpointNotFoundFaultSchema,
} from '../components'

export const actionModifyDbClusterEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyDBClusterEndpoint',
    describeRoute({
      operationId: 'GET_ModifyDBClusterEndpoint',
      description:
        '<p>Modifies the properties of an endpoint in an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBClusterEndpointSchema) } },
        },
        '480': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBClusterEndpointStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterEndpointStateFaultSchema) } },
        },
        '482': {
          description: 'DBClusterEndpointNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterEndpointNotFoundFaultSchema) } },
        },
        '483': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '484': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBClusterEndpointIdentifier: v.string(),
        EndpointType: v.optional(v.string()),
        StaticMembers: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        ExcludedMembers: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        Action: v.literal('ModifyDBClusterEndpoint'),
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
    '/#Action=ModifyDBClusterEndpoint',
    describeRoute({
      operationId: 'POST_ModifyDBClusterEndpoint',
      description:
        '<p>Modifies the properties of an endpoint in an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBClusterEndpointSchema) } },
        },
        '480': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBClusterEndpointStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterEndpointStateFaultSchema) } },
        },
        '482': {
          description: 'DBClusterEndpointNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterEndpointNotFoundFaultSchema) } },
        },
        '483': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '484': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ModifyDBClusterEndpoint'), Version: v.literal('2014-10-31') }),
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
