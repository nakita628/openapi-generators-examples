import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OptionGroupNotFoundFaultSchema, InvalidOptionGroupStateFaultSchema } from '../components'

export const actionDeleteOptionGroupHandler = new Hono()
  .get(
    '/#Action=DeleteOptionGroup',
    describeRoute({
      operationId: 'GET_DeleteOptionGroup',
      description: 'Deletes an existing option group.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'OptionGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(OptionGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidOptionGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidOptionGroupStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ OptionGroupName: 'string', Action: "'DeleteOptionGroup'", Version: "'2014-10-31'" }),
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
    '/#Action=DeleteOptionGroup',
    describeRoute({
      operationId: 'POST_DeleteOptionGroup',
      description: 'Deletes an existing option group.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'OptionGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(OptionGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidOptionGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidOptionGroupStateFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteOptionGroup'", Version: "'2014-10-31'" })),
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
