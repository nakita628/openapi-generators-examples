import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  DeleteNamespaceResponseSchema,
  DeleteNamespaceRequestSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace',
  describeRoute({
    deprecated: true,
    operationId: 'DeleteNamespace',
    description:
      'Deletes the specified namespace. This action deletes all of the entities in the namespace. Delete the systems and flows that use entities in the namespace before performing this action. This action takes no request parameters.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteNamespaceResponseSchema) } },
      },
      '480': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.DeleteNamespace'),
    }),
  ),
  validator('json', DeleteNamespaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
