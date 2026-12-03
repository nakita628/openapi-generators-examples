import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GroupSchema,
  PolicySchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const groupsCreateHandler = new Hono().post(
  '/groups.create',
  describeRoute({
    tags: ['Groups'],
    summary: 'Create a group',
    description:
      'Create a new group with the specified name. Groups can be used to organize users and assign collection permissions to multiple users at once.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: GroupSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
              }),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'groupsCreate',
  }),
  validator(
    'json',
    z.object({
      name: z
        .string()
        .max(255)
        .meta({ examples: ['Designers'] }),
      description: z
        .string()
        .max(2000)
        .nullable()
        .meta({ description: 'A short description of the group.' })
        .exactOptional(),
      icon: z
        .string()
        .nullable()
        .meta({ description: 'An icon or emoji to use as the group icon.' })
        .exactOptional(),
      color: z
        .string()
        .regex(/^#[0-9A-Fa-f]{6}$/)
        .nullable()
        .meta({ description: 'The color of the group icon in hex format.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
