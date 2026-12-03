import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            '*/*': { schema: resolver(FileTagResponseVOSchema) },
            'application/json': { schema: resolver(FileTagResponseVOSchema) },
            'application/x-json-smile': { schema: resolver(FileTagResponseVOSchema) },
            'application/x-yaml': { schema: resolver(FileTagResponseVOSchema) },
            'application/xml': { schema: resolver(FileTagResponseVOSchema) },
            'text/csv': { schema: resolver(FileTagResponseVOSchema) },
            'text/x-yaml': { schema: resolver(FileTagResponseVOSchema) },
            'text/xml': { schema: resolver(FileTagResponseVOSchema) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(HTTPStatusVOSchema) },
            'application/json': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-json-smile': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'application/xml': { schema: resolver(HTTPStatusVOSchema) },
            'text/csv': { schema: resolver(HTTPStatusVOSchema) },
            'text/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'text/xml': { schema: resolver(HTTPStatusVOSchema) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List Tags from Workgroup and Project.',
      tags: ['File'],
    }),
    validator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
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
            '*/*': { schema: resolver(FileResponseVOSchema) },
            'application/json': { schema: resolver(FileResponseVOSchema) },
            'application/x-json-smile': { schema: resolver(FileResponseVOSchema) },
            'application/x-yaml': { schema: resolver(FileResponseVOSchema) },
            'application/xml': { schema: resolver(FileResponseVOSchema) },
            'text/csv': { schema: resolver(FileResponseVOSchema) },
            'text/x-yaml': { schema: resolver(FileResponseVOSchema) },
            'text/xml': { schema: resolver(FileResponseVOSchema) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(HTTPStatusVOSchema) },
            'application/json': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-json-smile': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'application/xml': { schema: resolver(HTTPStatusVOSchema) },
            'text/csv': { schema: resolver(HTTPStatusVOSchema) },
            'text/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'text/xml': { schema: resolver(HTTPStatusVOSchema) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List Files from Project.  Works for Regular and Remote Files',
      tags: ['File'],
    }),
    validator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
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
            '*/*': { schema: resolver(FileResponseVOSchema) },
            'application/json': { schema: resolver(FileResponseVOSchema) },
            'application/x-json-smile': { schema: resolver(FileResponseVOSchema) },
            'application/x-yaml': { schema: resolver(FileResponseVOSchema) },
            'application/xml': { schema: resolver(FileResponseVOSchema) },
            'text/csv': { schema: resolver(FileResponseVOSchema) },
            'text/x-yaml': { schema: resolver(FileResponseVOSchema) },
            'text/xml': { schema: resolver(FileResponseVOSchema) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(HTTPStatusVOSchema) },
            'application/json': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-json-smile': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'application/xml': { schema: resolver(HTTPStatusVOSchema) },
            'text/csv': { schema: resolver(HTTPStatusVOSchema) },
            'text/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'text/xml': { schema: resolver(HTTPStatusVOSchema) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Upload File to Project.  A multipart/form-data request with a name "file"',
      tags: ['File'],
    }),
    validator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    validator('form', v.file()),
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
            '*/*': { schema: resolver(FileResponseVOSchema) },
            'application/json': { schema: resolver(FileResponseVOSchema) },
            'application/x-json-smile': { schema: resolver(FileResponseVOSchema) },
            'application/x-yaml': { schema: resolver(FileResponseVOSchema) },
            'application/xml': { schema: resolver(FileResponseVOSchema) },
            'text/csv': { schema: resolver(FileResponseVOSchema) },
            'text/x-yaml': { schema: resolver(FileResponseVOSchema) },
            'text/xml': { schema: resolver(FileResponseVOSchema) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(HTTPStatusVOSchema) },
            'application/json': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-json-smile': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'application/xml': { schema: resolver(HTTPStatusVOSchema) },
            'text/csv': { schema: resolver(HTTPStatusVOSchema) },
            'text/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'text/xml': { schema: resolver(HTTPStatusVOSchema) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get File from Project.  Works for Regular and Remote Files',
      tags: ['File'],
    }),
    validator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), file_id: v.string() }),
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
            '*/*': { schema: resolver(V1x1SpecExpandVOSchema) },
            'application/json': { schema: resolver(V1x1SpecExpandVOSchema) },
            'application/x-json-smile': { schema: resolver(V1x1SpecExpandVOSchema) },
            'application/x-yaml': { schema: resolver(V1x1SpecExpandVOSchema) },
            'application/xml': { schema: resolver(V1x1SpecExpandVOSchema) },
            'text/csv': { schema: resolver(V1x1SpecExpandVOSchema) },
            'text/x-yaml': { schema: resolver(V1x1SpecExpandVOSchema) },
            'text/xml': { schema: resolver(V1x1SpecExpandVOSchema) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(HTTPStatusVOSchema) },
            'application/json': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-json-smile': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'application/xml': { schema: resolver(HTTPStatusVOSchema) },
            'text/csv': { schema: resolver(HTTPStatusVOSchema) },
            'text/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'text/xml': { schema: resolver(HTTPStatusVOSchema) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(HTTPStatusVOSchema) },
            'application/json': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-json-smile': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'application/xml': { schema: resolver(HTTPStatusVOSchema) },
            'text/csv': { schema: resolver(HTTPStatusVOSchema) },
            'text/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'text/xml': { schema: resolver(HTTPStatusVOSchema) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List a specific spec of project Level',
      tags: ['Spec'],
    }),
    validator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), spec_id: v.string() }),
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
            '*/*': { schema: resolver(SpecHTTPStatusVOSchema) },
            'application/json': { schema: resolver(SpecHTTPStatusVOSchema) },
            'application/x-json-smile': { schema: resolver(SpecHTTPStatusVOSchema) },
            'application/x-yaml': { schema: resolver(SpecHTTPStatusVOSchema) },
            'application/xml': { schema: resolver(SpecHTTPStatusVOSchema) },
            'text/csv': { schema: resolver(SpecHTTPStatusVOSchema) },
            'text/x-yaml': { schema: resolver(SpecHTTPStatusVOSchema) },
            'text/xml': { schema: resolver(SpecHTTPStatusVOSchema) },
          },
          description: 'Successful updated',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(HTTPStatusVOSchema) },
            'application/json': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-json-smile': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'application/xml': { schema: resolver(HTTPStatusVOSchema) },
            'text/csv': { schema: resolver(HTTPStatusVOSchema) },
            'text/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'text/xml': { schema: resolver(HTTPStatusVOSchema) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(HTTPStatusVOSchema) },
            'application/json': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-json-smile': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'application/xml': { schema: resolver(HTTPStatusVOSchema) },
            'text/csv': { schema: resolver(HTTPStatusVOSchema) },
            'text/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'text/xml': { schema: resolver(HTTPStatusVOSchema) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update a specific Spec',
      tags: ['Spec'],
    }),
    validator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), spec_id: v.string() }),
    ),
    validator('json', V1X1SpecUpdatingPOSchema),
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
            '*/*': { schema: resolver(V1x1InvitedTeamMemberResultsVOSchema) },
            'application/json': { schema: resolver(V1x1InvitedTeamMemberResultsVOSchema) },
            'application/x-json-smile': { schema: resolver(V1x1InvitedTeamMemberResultsVOSchema) },
            'application/x-yaml': { schema: resolver(V1x1InvitedTeamMemberResultsVOSchema) },
            'application/xml': { schema: resolver(V1x1InvitedTeamMemberResultsVOSchema) },
            'text/csv': { schema: resolver(V1x1InvitedTeamMemberResultsVOSchema) },
            'text/x-yaml': { schema: resolver(V1x1InvitedTeamMemberResultsVOSchema) },
            'text/xml': { schema: resolver(V1x1InvitedTeamMemberResultsVOSchema) },
          },
          description: 'Successful retrieval',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(HTTPStatusVOSchema) },
            'application/json': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-json-smile': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'application/xml': { schema: resolver(HTTPStatusVOSchema) },
            'text/csv': { schema: resolver(HTTPStatusVOSchema) },
            'text/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'text/xml': { schema: resolver(HTTPStatusVOSchema) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(HTTPStatusVOSchema) },
            'application/json': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-json-smile': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'application/xml': { schema: resolver(HTTPStatusVOSchema) },
            'text/csv': { schema: resolver(HTTPStatusVOSchema) },
            'text/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'text/xml': { schema: resolver(HTTPStatusVOSchema) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Invite a team member or all the members of team template for the specific project.',
      tags: ['Team Member'],
    }),
    validator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    validator('json', TeamMemberPOSchema),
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
            '*/*': { schema: resolver(SpecTypeFieldsListVOSchema) },
            'application/json': { schema: resolver(SpecTypeFieldsListVOSchema) },
            'application/x-json-smile': { schema: resolver(SpecTypeFieldsListVOSchema) },
            'application/x-yaml': { schema: resolver(SpecTypeFieldsListVOSchema) },
            'application/xml': { schema: resolver(SpecTypeFieldsListVOSchema) },
            'text/csv': { schema: resolver(SpecTypeFieldsListVOSchema) },
            'text/x-yaml': { schema: resolver(SpecTypeFieldsListVOSchema) },
            'text/xml': { schema: resolver(SpecTypeFieldsListVOSchema) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(HTTPStatusVOSchema) },
            'application/json': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-json-smile': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'application/xml': { schema: resolver(HTTPStatusVOSchema) },
            'text/csv': { schema: resolver(HTTPStatusVOSchema) },
            'text/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'text/xml': { schema: resolver(HTTPStatusVOSchema) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(HTTPStatusVOSchema) },
            'application/json': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-json-smile': { schema: resolver(HTTPStatusVOSchema) },
            'application/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'application/xml': { schema: resolver(HTTPStatusVOSchema) },
            'text/csv': { schema: resolver(HTTPStatusVOSchema) },
            'text/x-yaml': { schema: resolver(HTTPStatusVOSchema) },
            'text/xml': { schema: resolver(HTTPStatusVOSchema) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get Spec Type Fields',
      tags: ['Spec'],
    }),
    validator('param', v.object({ workgroup_id: v.string(), spec_type_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
