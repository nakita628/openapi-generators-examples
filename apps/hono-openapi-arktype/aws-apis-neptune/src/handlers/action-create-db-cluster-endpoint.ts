import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        DBClusterIdentifier: 'string',
        DBClusterEndpointIdentifier: 'string',
        EndpointType: 'string',
        'StaticMembers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'ExcludedMembers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: "'CreateDBClusterEndpoint'",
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
    validator('query', type({ Action: "'CreateDBClusterEndpoint'", Version: "'2014-10-31'" })),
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
