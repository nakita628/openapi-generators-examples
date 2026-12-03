import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PermissionSchema,
  PaginationSchema,
  UserSchema,
  MembershipSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsMembershipsHandler = new Hono().post(
  '/documents.memberships',
  describeRoute({
    tags: ['Documents'],
    summary: 'List document memberships',
    description:
      'Users with direct membership to a document. To list all users with access to a document use `documents.users`.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.Struct({
                      users: Schema.optionalKey(Schema.Array(UserSchema)),
                      memberships: Schema.optionalKey(Schema.Array(MembershipSchema)),
                    }),
                  ),
                  pagination: Schema.optionalKey(PaginationSchema),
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
    operationId: 'documentsMemberships',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          jsonSchemaExamples: ['hDYep1TPAM'],
        }),
        query: Schema.optionalKey(
          Schema.String.annotate({ description: 'If set, will filter the results by user name' }),
        ),
        permission: Schema.optionalKey(PermissionSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
