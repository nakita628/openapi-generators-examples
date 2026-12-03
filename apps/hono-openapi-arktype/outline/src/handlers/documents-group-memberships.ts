import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PermissionSchema,
  PaginationSchema,
  GroupSchema,
  CollectionGroupMembershipSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsGroupMembershipsHandler = new Hono().post(
  '/documents.group_memberships',
  describeRoute({
    tags: ['Documents'],
    summary: 'List document group memberships',
    description: "This method allows you to list a document's group memberships.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type({
                  'groups?': type(GroupSchema).array(),
                  'groupMemberships?': type(CollectionGroupMembershipSchema).array(),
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
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsGroupMemberships',
  }),
  validator(
    'json',
    type(PaginationSchema).and(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'query?': type('string').describe('Filter memberships by group names'),
        'permission?': PermissionSchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
