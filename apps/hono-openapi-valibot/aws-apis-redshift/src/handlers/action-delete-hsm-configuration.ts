import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        HsmConfigurationIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('DeleteHsmConfiguration'),
        Version: v.literal('2012-12-01'),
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
      v.object({ Action: v.literal('DeleteHsmConfiguration'), Version: v.literal('2012-12-01') }),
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
