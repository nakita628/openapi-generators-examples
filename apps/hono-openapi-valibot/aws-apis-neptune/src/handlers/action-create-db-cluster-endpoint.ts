import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DBClusterNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  TagSchema,
  DBInstanceNotFoundFaultSchema,
  StringSchema,
  InvalidDBInstanceStateFaultSchema,
  CreateDBClusterEndpointOutputSchema,
  DBClusterEndpointQuotaExceededFaultSchema,
  DBClusterEndpointAlreadyExistsFaultSchema,
} from '../components'

export const actionCreateDbClusterEndpointHandler = new Hono()
  .get(
    '/#Action=CreateDBClusterEndpoint',
    describeRoute({
      operationId: 'GET_CreateDBClusterEndpoint',
      description:
        'Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDBClusterEndpointOutputSchema) } },
        },
        '480': {
          description: 'DBClusterEndpointQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBClusterEndpointQuotaExceededFaultSchema) } },
        },
        '481': {
          description: 'DBClusterEndpointAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBClusterEndpointAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '483': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '484': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '485': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBClusterIdentifier: v.string(),
        DBClusterEndpointIdentifier: v.string(),
        EndpointType: v.string(),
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
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateDBClusterEndpoint'),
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
    '/#Action=CreateDBClusterEndpoint',
    describeRoute({
      operationId: 'POST_CreateDBClusterEndpoint',
      description:
        'Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDBClusterEndpointOutputSchema) } },
        },
        '480': {
          description: 'DBClusterEndpointQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBClusterEndpointQuotaExceededFaultSchema) } },
        },
        '481': {
          description: 'DBClusterEndpointAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBClusterEndpointAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '483': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '484': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '485': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateDBClusterEndpoint'), Version: v.literal('2014-10-31') }),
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
