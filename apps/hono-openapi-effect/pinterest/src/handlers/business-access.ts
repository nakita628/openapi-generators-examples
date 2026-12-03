import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BrandAccountSchema,
  BrandAccountCreateSchema,
  BrandAccountUpdateSchema,
  PinterestLibErrorSchema,
  PinterestLibIntegerFormatTypeSchema,
  RmnBusinessRelationshipInviteActionSchema,
  RmnBusinessRelationshipInviteActionCreateSchema,
} from '../components'

export const businessAccessHandler = new Hono()
  .post(
    '/business_access/business_hierarchy/:business_hierarchy_id/brand_accounts',
    describeRoute({
      operationId: 'brand_accounts/create',
      summary: 'Create a Brand Account',
      description:
        'Create a Brand Account that will be a child business of a business hierarchy. Request must contain name, username, and country.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BrandAccountSchema)) },
          },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BrandAccountSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read', 'biz_access:write'] }],
      tags: ['business_access_relationships'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_hierarchy_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BrandAccountCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/business_access/business_hierarchy/:business_hierarchy_id/brand_accounts/:brand_account_id',
    describeRoute({
      operationId: 'brand_accounts/update',
      summary: 'Update a Brand Account',
      description: 'Update an existing Brand Account',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BrandAccountSchema)) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be processed because of a conflict in the current state of the resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read', 'biz_access:write'] }],
      tags: ['business_access_relationships'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_account_id: Schema.String,
          business_hierarchy_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BrandAccountUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_access/business_rmn_invites/:business_relationship_invite_id/auth_process_action',
    describeRoute({
      operationId: 'rmn_business_relationship_invites/process_action',
      summary: 'Process RMN business relationship invite action',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nProcess an RMN business relationship invite based on requested actions, such as accept, reject, resend, or cancel.',
      responses: {
        '200': { description: 'The request has succeeded.' },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(RmnBusinessRelationshipInviteActionSchema),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PinterestLibErrorSchema)),
            },
          },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['business_access_invite'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ business_relationship_invite_id: PinterestLibIntegerFormatTypeSchema }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RmnBusinessRelationshipInviteActionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
