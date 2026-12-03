import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  CreateEndpointResponseSchema,
  CreateEndpointMessageSchema,
  KMSKeyNotAccessibleFaultSchema,
  ResourceAlreadyExistsFaultSchema,
  ResourceQuotaExceededFaultSchema,
  S3AccessDeniedFaultSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101CreateEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint',
  describeRoute({
    operationId: 'CreateEndpoint',
    description:
      "<p>Creates an endpoint using the provided settings.</p> <note> <p>For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on the <code>CreateEndpoint</code> API call. Specifying <code>DatabaseName</code> when you create a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateEndpointResponseSchema) } },
      },
      '480': {
        description: 'KMSKeyNotAccessibleFault',
        content: { 'application/json': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
      },
      '481': {
        description: 'ResourceAlreadyExistsFault',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsFaultSchema) } },
      },
      '482': {
        description: 'ResourceQuotaExceededFault',
        content: { 'application/json': { schema: resolver(ResourceQuotaExceededFaultSchema) } },
      },
      '483': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
      '484': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '485': {
        description: 'AccessDeniedFault',
        content: { 'application/json': { schema: resolver(AccessDeniedFaultSchema) } },
      },
      '486': {
        description: 'S3AccessDeniedFault',
        content: { 'application/json': { schema: resolver(S3AccessDeniedFaultSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('AmazonDMSv20160101.CreateEndpoint'),
    }),
  ),
  validator('json', CreateEndpointMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
