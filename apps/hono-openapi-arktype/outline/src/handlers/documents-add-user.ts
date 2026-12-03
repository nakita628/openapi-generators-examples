import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'data?': type({
                  'users?': type(UserSchema).array(),
                  'memberships?': type(MembershipSchema).array(),
                }),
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
    operationId: 'documentsAddUser',
  }),
  validator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      userId: 'string.uuid',
      'permission?': PermissionSchema,
      'owner?': type('boolean').describe(
        'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
