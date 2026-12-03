import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        HsmConfigurationIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'DeleteHsmConfiguration'",
        Version: "'2012-12-01'",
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
    validator('query', type({ Action: "'DeleteHsmConfiguration'", Version: "'2012-12-01'" })),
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
