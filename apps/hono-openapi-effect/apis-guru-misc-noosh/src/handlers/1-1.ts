import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  FileResponseVOSchema,
  FileTagResponseVOSchema,
  HTTPStatusVOSchema,
  SpecHTTPStatusVOSchema,
  SpecTypeFieldsListVOSchema,
  TeamMemberPOSchema,
  V1X1SpecUpdatingPOSchema,
  V1x1InvitedTeamMemberResultsVOSchema,
  V1x1SpecExpandVOSchema,
} from '../components'

export const _11Handler = new Hono()
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/fileTags',
    describeRoute({
      description: 'List Tags from Workgroup and Project.',
      operationId: 'getFileTags',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(FileTagResponseVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileTagResponseVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(FileTagResponseVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(FileTagResponseVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(FileTagResponseVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(FileTagResponseVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(FileTagResponseVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(FileTagResponseVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List Tags from Workgroup and Project.',
      tags: ['File'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files',
    describeRoute({
      description: 'List Files from Project.  Works for Regular and Remote Files',
      operationId: 'getFiles',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List Files from Project.  Works for Regular and Remote Files',
      tags: ['File'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files',
    describeRoute({
      description: 'Upload File to Project.  A multipart/form-data request with a name "file"',
      operationId: 'uploadFile',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Upload File to Project.  A multipart/form-data request with a name "file"',
      tags: ['File'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    validator('form', Schema.toStandardSchemaV1(Schema.instanceOf(File))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/files/:file_id',
    describeRoute({
      description: 'Get File from Project.  Works for Regular and Remote Files',
      operationId: 'getFile',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(FileResponseVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get File from Project.  Works for Regular and Remote Files',
      tags: ['File'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          file_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    describeRoute({
      description: 'List a specific spec of project Level',
      operationId: 'getSpec',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(V1x1SpecExpandVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V1x1SpecExpandVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(V1x1SpecExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(V1x1SpecExpandVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(V1x1SpecExpandVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(V1x1SpecExpandVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(V1x1SpecExpandVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(V1x1SpecExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List a specific spec of project Level',
      tags: ['Spec'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          spec_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    describeRoute({
      description: 'Update a specific Spec',
      operationId: 'putSpec',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)) },
          },
          description: 'Successful updated',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update a specific Spec',
      tags: ['Spec'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          spec_id: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(V1X1SpecUpdatingPOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    describeRoute({
      description:
        'Invite a team member or all the members of team template for the specific project.',
      operationId: 'postTeamMemberOfProject',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Invite a team member or all the members of team template for the specific project.',
      tags: ['Team Member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TeamMemberPOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1.1/workgroups/:workgroup_id/specTypes/:spec_type_id/specTypeFields',
    describeRoute({
      description: 'Get Spec Type Fields',
      operationId: 'getSpecTypeFields',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(SpecTypeFieldsListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpecTypeFieldsListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(SpecTypeFieldsListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(SpecTypeFieldsListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SpecTypeFieldsListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(SpecTypeFieldsListVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(SpecTypeFieldsListVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SpecTypeFieldsListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get Spec Type Fields',
      tags: ['Spec'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, spec_type_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
