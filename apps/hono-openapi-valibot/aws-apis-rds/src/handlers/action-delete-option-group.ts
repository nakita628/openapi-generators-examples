import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        OptionGroupName: v.string(),
        Action: v.literal('DeleteOptionGroup'),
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
    validator(
      'query',
      v.object({ Action: v.literal('DeleteOptionGroup'), Version: v.literal('2014-10-31') }),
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
