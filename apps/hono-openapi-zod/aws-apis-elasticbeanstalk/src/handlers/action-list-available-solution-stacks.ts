import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        Action: z.literal('ListAvailableSolutionStacks'),
        Version: z.literal('2010-12-01'),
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
      z.object({
        Action: z.literal('ListAvailableSolutionStacks'),
        Version: z.literal('2010-12-01'),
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
