import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  NextPageSchema,
  StatusUpdateCompactSchema,
  StatusUpdateRequestSchema,
  StatusUpdateResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const statusUpdatesHandler = new Hono()
  .get(
    '/status_updates/:status_update_gid',
    describeRoute({
      summary: 'Get a status update',
      description: 'Returns the complete record for a single status update.',
      tags: ['Status updates'],
      operationId: 'getStatus',
      responses: {
        '200': {
          description: "Successfully retrieved the specified object's status updates.",
          content: {
            'application/json': {
              schema: resolver(z.object({ data: StatusUpdateResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ status_update_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'author',
                'author.name',
                'created_at',
                'created_by',
                'created_by.name',
                'hearted',
                'hearts',
                'hearts.user',
                'hearts.user.name',
                'html_text',
                'liked',
                'likes',
                'likes.user',
                'likes.user.name',
                'modified_at',
                'num_hearts',
                'num_likes',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'reaction_summary',
                'reaction_summary.count',
                'reaction_summary.emoji_base',
                'reaction_summary.reacted',
                'reaction_summary.variant',
                'resource_subtype',
                'status_type',
                'text',
                'title',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_updates/:status_update_gid',
    describeRoute({
      summary: 'Delete a status update',
      description: 'Deletes a specific, existing status update.\n\nReturns an empty data record.',
      tags: ['Status updates'],
      operationId: 'deleteStatus',
      responses: {
        '200': {
          description: 'Successfully deleted the specified status.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ status_update_gid: z.string() })),
    validator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_updates',
    describeRoute({
      summary: 'Get status updates from an object',
      description: 'Returns the compact status update records for all updates on the object.',
      tags: ['Status updates'],
      operationId: 'getStatusesForObject',
      responses: {
        '200': {
          description: "Successfully retrieved the specified object's status updates.",
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(StatusUpdateCompactSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        parent: z.string(),
        created_since: z.iso.datetime({ offset: true }).exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'author',
                'author.name',
                'created_at',
                'created_by',
                'created_by.name',
                'hearted',
                'hearts',
                'hearts.user',
                'hearts.user.name',
                'html_text',
                'liked',
                'likes',
                'likes.user',
                'likes.user.name',
                'modified_at',
                'num_hearts',
                'num_likes',
                'offset',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'path',
                'reaction_summary',
                'reaction_summary.count',
                'reaction_summary.emoji_base',
                'reaction_summary.reacted',
                'reaction_summary.variant',
                'resource_subtype',
                'status_type',
                'text',
                'title',
                'uri',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_updates',
    describeRoute({
      summary: 'Create a status update',
      description:
        'Creates a new status update on an object.\nReturns the full record of the newly created status update.',
      tags: ['Status updates'],
      operationId: 'createStatusForObject',
      responses: {
        '201': {
          description: 'Successfully created a new status update.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: StatusUpdateResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'author',
                'author.name',
                'created_at',
                'created_by',
                'created_by.name',
                'hearted',
                'hearts',
                'hearts.user',
                'hearts.user.name',
                'html_text',
                'liked',
                'likes',
                'likes.user',
                'likes.user.name',
                'modified_at',
                'num_hearts',
                'num_likes',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'reaction_summary',
                'reaction_summary.count',
                'reaction_summary.emoji_base',
                'reaction_summary.reacted',
                'reaction_summary.variant',
                'resource_subtype',
                'status_type',
                'text',
                'title',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: StatusUpdateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
