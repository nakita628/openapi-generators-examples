import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PermissionSchema,
  PaginationSchema,
  GroupSchema,
  CollectionGroupMembershipSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const collectionsGroupMembershipsHandler = new Hono().post(
  '/collections.group_memberships',
  describeRoute({
    tags: ['Collections'],
    summary: 'List all collection group members',
    description:
      'This method allows you to list a collections group memberships. This is the list of groups that have been given access to the collection.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type({
                  'groups?': type(GroupSchema).array(),
                  'collectionGroupMemberships?': type(CollectionGroupMembershipSchema).array(),
                }),
                'pagination?': PaginationSchema,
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
    operationId: 'collectionsGroupMemberships',
  }),
  validator(
    'json',
    type(PaginationSchema).and(
      type({
        id: type('string.uuid').describe('Identifier for the collection'),
        'query?': type('string').describe('Filter memberships by group names'),
        'permission?': PermissionSchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
