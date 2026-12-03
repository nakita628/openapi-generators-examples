import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const _11Handler = new Hono()
  .get(
    '/1.1/workgroups/:workgroup_id/projects/:project_id/fileTags',
    describeRoute({
      description: 'List Tags from Workgroup and Project.',
      operationId: 'getFileTags',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(FileTagResponseVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(FileTagResponseVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(FileTagResponseVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(FileTagResponseVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(FileTagResponseVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(FileTagResponseVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(FileTagResponseVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(FileTagResponseVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List Tags from Workgroup and Project.',
      tags: ['File'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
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
            '*/*': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(FileResponseVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List Files from Project.  Works for Regular and Remote Files',
      tags: ['File'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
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
            '*/*': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(FileResponseVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Upload File to Project.  A multipart/form-data request with a name "file"',
      tags: ['File'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    ),
    validator('form', toStandardSchemaV1(Type.String())),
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
            '*/*': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(FileResponseVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(FileResponseVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get File from Project.  Works for Regular and Remote Files',
      tags: ['File'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workgroup_id: Type.String(),
          project_id: Type.String(),
          file_id: Type.String(),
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
            '*/*': { schema: resolver(toStandardSchemaV1(V1x1SpecExpandVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(V1x1SpecExpandVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(V1x1SpecExpandVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(V1x1SpecExpandVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(V1x1SpecExpandVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(V1x1SpecExpandVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(V1x1SpecExpandVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(V1x1SpecExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List a specific spec of project Level',
      tags: ['Spec'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workgroup_id: Type.String(),
          project_id: Type.String(),
          spec_id: Type.String(),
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
            '*/*': { schema: resolver(toStandardSchemaV1(SpecHTTPStatusVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(SpecHTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(SpecHTTPStatusVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(SpecHTTPStatusVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SpecHTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(SpecHTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(SpecHTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SpecHTTPStatusVOSchema)) },
          },
          description: 'Successful updated',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update a specific Spec',
      tags: ['Spec'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workgroup_id: Type.String(),
          project_id: Type.String(),
          spec_id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(V1X1SpecUpdatingPOSchema)),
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
            '*/*': { schema: resolver(toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)) },
            'application/json': {
              schema: resolver(toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)),
            },
            'text/csv': {
              schema: resolver(toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Invite a team member or all the members of team template for the specific project.',
      tags: ['Team Member'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(TeamMemberPOSchema)),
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
            '*/*': { schema: resolver(toStandardSchemaV1(SpecTypeFieldsListVOSchema)) },
            'application/json': {
              schema: resolver(toStandardSchemaV1(SpecTypeFieldsListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(SpecTypeFieldsListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(toStandardSchemaV1(SpecTypeFieldsListVOSchema)),
            },
            'application/xml': { schema: resolver(toStandardSchemaV1(SpecTypeFieldsListVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(SpecTypeFieldsListVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(SpecTypeFieldsListVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SpecTypeFieldsListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get Spec Type Fields',
      tags: ['Spec'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workgroup_id: Type.String(), spec_type_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
