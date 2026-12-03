import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const usersResendInviteHandler = new Hono().post(
  '/users.resendInvite',
  describeRoute({
    tags: ['Users'],
    summary: 'Resend a user invite',
    description:
      'Resend the invitation email to a user who has been invited but has not yet signed in. Only applies to users in the invited state.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  success: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                  ),
                }),
              ),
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
    operationId: 'usersResendInvite',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the invited user.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
