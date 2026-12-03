import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PermissionSchema,
  UserSchema,
  MembershipSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsAddUserHandler = new Hono().post(
  '/documents.add_user',
  describeRoute({
    tags: ['Documents'],
    summary: 'Add a document user',
    description: 'This method allows you to add a user membership to the specified document.',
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
    operationId: 'documentsAddUser',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
        userId: Schema.String.check(Schema.isUUID()),
        permission: Schema.optionalKey(PermissionSchema),
        owner: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
