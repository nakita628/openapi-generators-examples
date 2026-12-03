import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(GroupsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'page-token': Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(GroupSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.annotate({ description: 'Name of the group' }),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'Description to describe the group' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['name', 'description'].includes(key)),
          ),
        ),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(GroupSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String, group_id: Schema.String.check(Schema.isUUID()) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      message: Schema.String.pipe(
                        Schema.withDecodingDefault(Effect.succeed('Group deleted.')),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['message'].includes(key)),
                    ),
                  ),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String, group_id: Schema.String.check(Schema.isUUID()) }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UsageExportJobSchema)),
            },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            start: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
            }),
            end: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
            }),
            shared_org_ids: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(Schema.isUUID()).annotate({
                  description:
                    'Additional shared org IDs to to include data for in the generated usage export.',
                }),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['start', 'end', 'shared_org_ids'].includes(key)),
          ),
        ),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUsageExportJobStatusSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String,
          usage_export_job_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
