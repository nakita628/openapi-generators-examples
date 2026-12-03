import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({ 'data?': MembershipSchema, 'policies?': type(PolicySchema).array() }),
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
    type({
      id: type('string.uuid').describe('Unique identifier for the membership.'),
      index: type('string').describe(
        'The fractional index to move the document to in the sidebar.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
