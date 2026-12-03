import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  MembershipSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const userMembershipsUpdateHandler = new Hono().post(
  '/userMemberships.update',
  describeRoute({
    tags: ['UserMemberships'],
    summary: 'Update a document membership',
    description:
      "Update the authenticated user's membership of a shared document, used to reorder documents in the sidebar.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: MembershipSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
              }),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'userMembershipsUpdate',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the membership.' }),
      index: z
        .string()
        .meta({ description: 'The fractional index to move the document to in the sidebar.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
