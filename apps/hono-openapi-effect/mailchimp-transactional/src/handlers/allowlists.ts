import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AllowlistsAddRequestSchema,
  AllowlistsAddResponseSchema,
  AllowlistsDeleteRequestSchema,
  AllowlistsDeleteResponseSchema,
  AllowlistsListRequestSchema,
  AllowlistsListResponseSchema,
  UnauthorizedResponse,
  ServerErrorResponse,
  ValidationErrorResponse,
} from '../components'

export const allowlistsHandler = new Hono()
  .post(
    '/allowlists/add',
    describeRoute({
      tags: ['Allowlist'],
      summary: 'Add email to allowlist',
      description:
        'Adds an email to your email rejection allowlist. If the address is currently on your denylist, that denylist entry will be removed automatically.',
      operationId: 'allowlists/add',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AllowlistsAddResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '422': ValidationErrorResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AllowlistsAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/allowlists/list',
    describeRoute({
      tags: ['Allowlist'],
      summary: 'List allowlist entries',
      description:
        'Retrieves your email rejection allowlist. You can provide an email address or search prefix to limit the results. Returns up to 1000 results.',
      operationId: 'allowlists/list',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AllowlistsListResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AllowlistsListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/allowlists/delete',
    describeRoute({
      tags: ['Allowlist'],
      summary: 'Remove email from allowlist',
      description: 'Removes an email address from the allowlist.',
      operationId: 'allowlists/delete',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AllowlistsDeleteResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '422': ValidationErrorResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AllowlistsDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
