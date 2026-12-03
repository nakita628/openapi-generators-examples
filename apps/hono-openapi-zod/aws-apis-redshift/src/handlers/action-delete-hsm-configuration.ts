import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  HsmConfigurationNotFoundFaultSchema,
  InvalidHsmConfigurationStateFaultSchema,
} from '../components'

export const actionDeleteHsmConfigurationHandler = new Hono()
  .get(
    '/#Action=DeleteHsmConfiguration',
    describeRoute({
      operationId: 'GET_DeleteHsmConfiguration',
      description: 'Deletes the specified Amazon Redshift HSM configuration.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidHsmConfigurationStateFault',
          content: { 'text/xml': { schema: resolver(InvalidHsmConfigurationStateFaultSchema) } },
        },
        '481': {
          description: 'HsmConfigurationNotFoundFault',
          content: { 'text/xml': { schema: resolver(HsmConfigurationNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        HsmConfigurationIdentifier: z.string().max(2147483647),
        Action: z.literal('DeleteHsmConfiguration'),
        Version: z.literal('2012-12-01'),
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
    '/#Action=DeleteHsmConfiguration',
    describeRoute({
      operationId: 'POST_DeleteHsmConfiguration',
      description: 'Deletes the specified Amazon Redshift HSM configuration.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidHsmConfigurationStateFault',
          content: { 'text/xml': { schema: resolver(InvalidHsmConfigurationStateFaultSchema) } },
        },
        '481': {
          description: 'HsmConfigurationNotFoundFault',
          content: { 'text/xml': { schema: resolver(HsmConfigurationNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteHsmConfiguration'), Version: z.literal('2012-12-01') }),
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
