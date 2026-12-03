import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListAvailableSolutionStacksResultMessageSchema } from '../components'

export const actionListAvailableSolutionStacksHandler = new Hono()
  .get(
    '/#Action=ListAvailableSolutionStacks',
    describeRoute({
      operationId: 'GET_ListAvailableSolutionStacks',
      description:
        'Returns a list of the available solution stack names, with the public version first and then in reverse chronological order.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ListAvailableSolutionStacksResultMessageSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('ListAvailableSolutionStacks'),
        Version: v.literal('2010-12-01'),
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
    '/#Action=ListAvailableSolutionStacks',
    describeRoute({
      operationId: 'POST_ListAvailableSolutionStacks',
      description:
        'Returns a list of the available solution stack names, with the public version first and then in reverse chronological order.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ListAvailableSolutionStacksResultMessageSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('ListAvailableSolutionStacks'),
        Version: v.literal('2010-12-01'),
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
