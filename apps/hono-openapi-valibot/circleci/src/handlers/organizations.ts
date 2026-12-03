import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GroupSchema,
  GroupsSchema,
  UsageExportJobSchema,
  GetUsageExportJobStatusSchema,
  _401InvalidTokenResponse,
  _404EntityNotFoundResponse,
  _429RateLimitExceededResponse,
  _500InternalServerErrorResponse,
  _400UnexpectedRequestBodyResponse,
  _403PermissionDeniedResponse,
  _409GroupConflictResponse,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:org_id/groups',
    describeRoute({
      operationId: 'getOrganizationGroups',
      summary: 'Groups in an organization',
      description:
        '**CircleCI Server:** Use this endpoint to get the ID of a security group (a GitHub Enterprise team) for a context restriction. Pass the returned `id` as `restriction_value`, with `restriction_type` set to `group`, to [Create context restriction](https://circleci.com/docs/api/v2/index.html#tag/Context/operation/createContextRestriction).\n\nGet all the groups in an organization.',
      tags: ['Groups'],
      responses: {
        '200': {
          description: 'Successfully get all the groups in an organization. Results are paginated.',
          content: {
            'application/json': {
              schema: resolver(GroupsSchema),
              examples: {
                groups: {
                  summary: 'A list of sample groups',
                  value: {
                    items: [
                      {
                        id: 'bdbe5e8d-50a5-4f73-a917-074592949844',
                        name: 'Project B Editors',
                        description: 'This group has the ability to edit settings on Project B.',
                      },
                      {
                        id: '70dbc16f-a6b9-4c32-b258-4a61a861c24f',
                        name: 'Project MLOps Editors',
                        description:
                          'This group has the ability to edit settings on ML Ops Projects.',
                      },
                    ],
                    next_page_token: 'CiRkNjVjY2ZiMy04OGFlLTQ3YjUtYWFjNi0wZDRkNDYwNmQ5ZjYQChoDbmls',
                  },
                },
              },
            },
          },
        },
        '403': _403PermissionDeniedResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', v.object({ org_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'page-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/groups',
    describeRoute({
      operationId: 'createOrganizationGroup',
      summary: 'Create Groups',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nCreate a new group under the organization. Currently only supported for standalone organizations.',
      tags: ['Groups'],
      responses: {
        '201': {
          description: 'Successful creation of a group.',
          content: {
            'application/json': {
              schema: resolver(GroupSchema),
              examples: {
                group: {
                  summary: 'A sample group',
                  value: {
                    id: '9e5e5f87-3e87-47ea-be0f-37265b965d6e',
                    name: 'Project A Editors',
                    description: 'Users in this group have edit access to Project A',
                  },
                },
              },
            },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '403': _403PermissionDeniedResponse,
        '404': _404EntityNotFoundResponse,
        '409': _409GroupConflictResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', v.object({ org_id: v.string() })),
    validator(
      'json',
      v.strictObject({
        name: v.pipe(v.string(), v.description('Name of the group')),
        description: v.optional(
          v.pipe(v.string(), v.description('Description to describe the group')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/groups/:group_id',
    describeRoute({
      operationId: 'getGroup',
      summary: 'A group in an organization',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet details for a group in an organization. Currently only supported for standalone organizations.',
      tags: ['Groups'],
      responses: {
        '200': {
          description: 'Successfully gets a group. Members not included.',
          content: {
            'application/json': {
              schema: resolver(GroupSchema),
              examples: {
                group: {
                  summary: 'A sample group',
                  value: {
                    id: 'bdbe5e8d-50a5-4f73-a917-074592949844',
                    name: 'Project A Editors',
                    description: 'Users can edit Project A settings.',
                  },
                },
              },
            },
          },
        },
        '403': _403PermissionDeniedResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        org_id: v.string(),
        group_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/groups/:group_id',
    describeRoute({
      operationId: 'deleteGroup',
      summary: 'Delete a group',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDelete a group in an organization. This will remove all members from the group as well, and the subsequent role grants tied to the group. Currently only supported for standalone organizations.',
      tags: ['Groups'],
      responses: {
        '200': {
          description: 'Successful deletion of a group.',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({ message: v.optional(v.string(), 'Group deleted.') }),
              ),
            },
          },
        },
        '401': _401InvalidTokenResponse,
        '403': _403PermissionDeniedResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        org_id: v.string(),
        group_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/usage_export_job',
    describeRoute({
      operationId: 'createUsageExport',
      summary: 'Create a usage export',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server. On Server 4.8 and later, requests return a 500 error.\n\nSubmits a request to create a usage export for an organization.',
      tags: ['Usage'],
      responses: {
        '201': {
          description: 'Usage export created successfully',
          content: { 'application/json': { schema: resolver(UsageExportJobSchema) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', v.object({ org_id: v.string() })),
    validator(
      'json',
      v.strictObject({
        start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
          ),
        ),
        end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
          ),
        ),
        shared_org_ids: v.optional(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Additional shared org IDs to to include data for in the generated usage export.',
              ),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/usage_export_job/:usage_export_job_id',
    describeRoute({
      operationId: 'getUsageExport',
      summary: 'Get a usage export',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server. On Server 4.8 and later, requests return a 500 error.\n\nGets a usage export for an organization.',
      tags: ['Usage'],
      responses: {
        '200': {
          description: 'Usage export fetched successfully',
          content: { 'application/json': { schema: resolver(GetUsageExportJobStatusSchema) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        org_id: v.string(),
        usage_export_job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
