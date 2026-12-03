import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagIdSchema,
  ApplicationCreateSchema,
  ApplicationReadListSchema,
  ApplicationReadSchema,
  ApplicationTokenRequestWithGrantSchema,
  PublicAccessTokenResponseSchema,
  JobResponseSchema,
  JobsResponseSchema,
  ConnectionCreateRequestSchema,
  ConnectionPatchRequestSchema,
  JobCreateRequestSchema,
  JobStatusEnumSchema,
  JobTypeEnumSchema,
  SourceCreateRequestSchema,
  SourcePutRequestSchema,
  SourcePatchRequestSchema,
  TagCreateRequestSchema,
  TagPatchRequestSchema,
  InitiateOauthRequestSchema,
  WorkspaceOAuthCredentialsRequestSchema,
  OrganizationOAuthCredentialsRequestSchema,
  ConnectionResponseSchema,
  DestinationResponseSchema,
  SourceResponseSchema,
  ConnectorTypeSchema,
  TagResponseSchema,
  DestinationCreateRequestSchema,
  DestinationPatchRequestSchema,
  DestinationPutRequestSchema,
  WorkspaceCreateRequestSchema,
  WorkspaceUpdateRequestSchema,
  WorkspaceResponseSchema,
  UsersResponseSchema,
  PermissionCreateRequestSchema,
  PermissionUpdateRequestSchema,
  PermissionResponseSchema,
  PermissionsResponseSchema,
  GroupResponseSchema,
  GroupsResponseSchema,
  GroupCreateRequestSchema,
  GroupUpdateRequestSchema,
  GroupMemberResponseSchema,
  GroupMembersResponseSchema,
  GroupMemberAddRequestSchema,
  GroupPermissionResponseSchema,
  GroupPermissionsResponseSchema,
  GroupPermissionCreateRequestSchema,
  OrganizationsResponseSchema,
  ConnectionsResponseSchema,
  SourcesResponseSchema,
  DestinationsResponseSchema,
  ConnectorDefinitionsResponseSchema,
  CreateDeclarativeSourceDefinitionRequestSchema,
  UpdateDeclarativeSourceDefinitionRequestSchema,
  DeclarativeSourceDefinitionsResponseSchema,
  DeclarativeSourceDefinitionResponseSchema,
  CreateDefinitionRequestSchema,
  UpdateDefinitionRequestSchema,
  DefinitionsResponseSchema,
  DefinitionResponseSchema,
  WorkspacesResponseSchema,
  TagsResponseSchema,
  StreamPropertiesResponseSchema,
  ActorTypeEnumSchema,
  RegionCreateRequestSchema,
  RegionPatchRequestSchema,
  RegionResponseSchema,
  RegionsResponseSchema,
  DataplaneCreateRequestSchema,
  DataplaneCreateResponseBodySchema,
  DataplanePatchRequestSchema,
  DataplaneResponseSchema,
  DataplanesResponseSchema,
  EmbeddedWidgetRequestSchema,
  EmbeddedWidgetResponseSchema,
  EmbeddedScopedTokenRequestSchema,
  EmbeddedScopedTokenResponseSchema,
  EmbeddedOrganizationsListSchema,
  ForbiddenResponseResponse,
  InitiateOauthResponseResponse,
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

export const publicHandler = new Hono()
  .get(
    '/public',
    describeRoute({
      tags: ['public_root', 'public'],
      responses: {
        '200': { content: { 'text/html': {} }, description: 'Redirects to documentation' },
      },
      operationId: 'getDocumentation',
      summary: 'Root path, currently returns a redirect to the documentation',
      security: [],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/health',
    describeRoute({
      tags: ['public_health', 'public'],
      responses: { '200': { description: 'Successful operation' } },
      operationId: 'publicGetHealthCheck',
      summary: 'Health Check',
      security: [],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/applications',
    describeRoute({
      tags: ['public_applications', 'public', 'Applications'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApplicationReadListSchema)),
              examples: {
                'Application List Response Example': {
                  value: {
                    applications: [
                      {
                        id: '780d5bd9-a8a0-43cf-8b35-cc2061ad8319',
                        name: 'test application',
                        clientId: 'b6b159ce-07f4-4699-94b3-3e85b318852e',
                        clientSecret:
                          'TG9yZW0gaXBzdW0gZG9sb3Igc2l0IGFtZXQsIGNvbnNlY3RldHVyIGFkaXBpc2NpbmcgZWxpdC4gU2VkIGNvbmRpbWVudHVtIG5lYyBsaWJlcm8gc2VkIGxvYm9ydGlzLg==',
                        createdAt: '2024-06-09T21:50:30Z',
                      },
                    ],
                  },
                },
              },
            },
          },
          description: 'List all Applications a User has permission to view.',
        },
        '403': { description: 'Not allowed' },
      },
      operationId: 'publicListApplications',
      summary: 'List Applications',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/applications',
    describeRoute({
      tags: ['public_applications', 'public', 'Applications'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApplicationReadSchema)),
              examples: {
                'Application Creation Response Example': {
                  value: {
                    id: '780d5bd9-a8a0-43cf-8b35-cc2061ad8319',
                    name: 'test application',
                    clientId: 'b6b159ce-07f4-4699-94b3-3e85b318852e',
                    clientSecret:
                      'TG9yZW0gaXBzdW0gZG9sb3Igc2l0IGFtZXQsIGNvbnNlY3RldHVyIGFkaXBpc2NpbmcgZWxpdC4gU2VkIGNvbmRpbWVudHVtIG5lYyBsaWJlcm8gc2VkIGxvYm9ydGlzLg==',
                    createdAt: '2024-06-09T21:50:30Z',
                  },
                },
              },
            },
          },
          description: 'Creates a new Application.',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
      },
      operationId: 'publicCreateApplication',
      summary: 'Create an Application',
    }),
    validator('json', toStandardSchemaV1(ApplicationCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/applications/:applicationId',
    describeRoute({
      tags: ['public_applications', 'public', 'Applications'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApplicationReadSchema)),
              examples: {
                'Application Get Response Example': {
                  value: {
                    id: '780d5bd9-a8a0-43cf-8b35-cc2061ad8319',
                    name: 'test application',
                    clientId: 'b6b159ce-07f4-4699-94b3-3e85b318852e',
                    clientSecret:
                      'TG9yZW0gaXBzdW0gZG9sb3Igc2l0IGFtZXQsIGNvbnNlY3RldHVyIGFkaXBpc2NpbmcgZWxpdC4gU2VkIGNvbmRpbWVudHVtIG5lYyBsaWJlcm8gc2VkIGxvYm9ydGlzLg==',
                    createdAt: '2024-06-09T21:50:30Z',
                  },
                },
              },
            },
          },
          description: 'Get an Application by the id in the path.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicGetApplication',
      summary: 'Get an Application detail',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ applicationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/applications/:applicationId',
    describeRoute({
      tags: ['public_applications', 'public', 'Applications'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApplicationReadSchema)),
              examples: {
                'Application Delete Response Example': {
                  value: {
                    id: '780d5bd9-a8a0-43cf-8b35-cc2061ad8319',
                    name: 'test application',
                    clientId: 'b6b159ce-07f4-4699-94b3-3e85b318852e',
                    clientSecret:
                      'TG9yZW0gaXBzdW0gZG9sb3Igc2l0IGFtZXQsIGNvbnNlY3RldHVyIGFkaXBpc2NpbmcgZWxpdC4gU2VkIGNvbmRpbWVudHVtIG5lYyBsaWJlcm8gc2VkIGxvYm9ydGlzLg==',
                    createdAt: '2024-06-09T21:50:30Z',
                  },
                },
              },
            },
          },
          description: 'Delete an Application.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicDeleteApplication',
      summary: 'Deletes an Application',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ applicationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/applications/token',
    describeRoute({
      tags: ['public_applications', 'public', 'Applications'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicAccessTokenResponseSchema)),
              examples: {
                'Application Creation Response Example': {
                  value: {
                    access_token:
                      'TG9yZW0gaXBzdW0gZG9sb3Igc2l0IGFtZXQsIGNvbnNlY3RldHVyIGFkaXBpc2NpbmcgZWxpdC4gU2VkIGNvbmRpbWVudHVtIG5lYyBsaWJlcm8gc2VkIGxvYm9ydGlzLg==',
                  },
                },
              },
            },
          },
          description: 'Creates an Access Token.',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
      },
      operationId: 'publicGetAccessToken',
      summary: 'Get an Access Token',
      security: [],
    }),
    validator('json', toStandardSchemaV1(ApplicationTokenRequestWithGrantSchema)),
    validator('form', toStandardSchemaV1(ApplicationTokenRequestWithGrantSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/jobs',
    describeRoute({
      tags: ['public_jobs', 'public', 'Jobs'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(JobsResponseSchema)),
              examples: {
                'Job List Response Example': {
                  value: {
                    next: 'https://api.airbyte.com/v1/jobs?limit=5&offset=10',
                    previous: 'https://api.airbyte.com/v1/jobs?limit=5&offset=0',
                    data: [
                      {
                        id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
                        status: 'running',
                        jobType: 'sync',
                      },
                    ],
                  },
                },
              },
            },
          },
          description: 'List all the Jobs by connectionId.',
        },
        '403': { description: 'Not allowed' },
      },
      operationId: 'listJobs',
      summary: 'List Jobs by sync type',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          connectionId: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          jobType: Type.Optional(JobTypeEnumSchema),
          workspaceIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          status: Type.Optional(JobStatusEnumSchema),
          createdAtStart: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtEnd: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtStart: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtEnd: Type.Optional(Type.String({ format: 'date-time' })),
          orderBy: Type.Optional(Type.String({ pattern: '\\w+|(ASC|DESC)' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/jobs',
    describeRoute({
      tags: ['public_jobs', 'public', 'Jobs'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(JobResponseSchema)),
              examples: {
                'Job Creation Response Example': {
                  value: { jobId: 1234, status: 'running', jobType: 'sync' },
                },
              },
            },
          },
          description:
            'Kicks off a new Job based on the JobType. The connectionId is the resource that Job will be run for.',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
      },
      operationId: 'publicCreateJob',
      summary: 'Trigger a sync or reset job of a connection',
    }),
    validator('json', toStandardSchemaV1(JobCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/jobs/:jobId',
    describeRoute({
      tags: ['public_jobs', 'public', 'Jobs'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(JobResponseSchema)),
              examples: {
                'Job Get Response Example': {
                  value: {
                    id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
                    status: 'running',
                    jobType: 'sync',
                  },
                },
              },
            },
          },
          description: 'Get a Job by the id in the path.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'getJob',
      summary: 'Get Job status and details',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/jobs/:jobId',
    describeRoute({
      tags: ['public_jobs', 'public', 'Jobs'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JobResponseSchema)) },
          },
          description: 'Cancel a Job.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicCancelJob',
      summary: 'Cancel a running Job',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/regions',
    describeRoute({
      tags: ['public_regions', 'public', 'Regions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RegionsResponseSchema)) },
          },
          description: 'List all regions for the organization',
        },
        '403': { description: 'Not allowed' },
      },
      operationId: 'publicListRegions',
      summary: 'List regions',
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ organizationId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/regions',
    describeRoute({
      tags: ['public_regions', 'public', 'Regions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RegionResponseSchema)) },
          },
          description: 'Successfully created region',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
      },
      operationId: 'publicCreateRegion',
      summary: 'Create a region',
    }),
    validator('json', toStandardSchemaV1(RegionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/regions/:regionId',
    describeRoute({
      tags: ['public_regions', 'public', 'Regions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RegionResponseSchema)) },
          },
          description: 'Get a region by the id in the path',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicGetRegion',
      summary: 'Get a region',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ regionId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/regions/:regionId',
    describeRoute({
      tags: ['public_regions', 'public', 'Regions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RegionResponseSchema)) },
          },
          description: 'Successfully deleted region',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicDeleteRegion',
      summary: 'Delete a region',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ regionId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/regions/:regionId',
    describeRoute({
      tags: ['public_regions', 'public', 'Regions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RegionResponseSchema)) },
          },
          description: 'Successfully updated region',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicUpdateRegion',
      summary: 'Update a region',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ regionId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(RegionPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/dataplanes',
    describeRoute({
      tags: ['public_dataplanes', 'public', 'Dataplanes'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DataplanesResponseSchema)) },
          },
          description: 'List dataplanes accessible to the current user',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListDataplanes',
      summary: 'List dataplanes',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ regionIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/dataplanes',
    describeRoute({
      tags: ['public_dataplanes', 'public', 'Dataplanes'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DataplaneCreateResponseBodySchema)),
            },
          },
          description: 'Successfully created dataplane',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicCreateDataplane',
      summary: 'Create a dataplane',
    }),
    validator('json', toStandardSchemaV1(DataplaneCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/dataplanes/:dataplaneId',
    describeRoute({
      tags: ['public_dataplanes', 'public', 'Dataplanes'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DataplaneResponseSchema)) },
          },
          description: 'Get a dataplane by the id in the path',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicGetDataplane',
      summary: 'Get a dataplane',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dataplaneId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/dataplanes/:dataplaneId',
    describeRoute({
      tags: ['public_dataplanes', 'public', 'Dataplanes'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DataplaneResponseSchema)) },
          },
          description: 'Successfully deleted dataplane',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicDeleteDataplane',
      summary: 'Delete a dataplane',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dataplaneId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/dataplanes/:dataplaneId',
    describeRoute({
      tags: ['public_dataplanes', 'public', 'Dataplanes'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DataplaneResponseSchema)) },
          },
          description: 'Successfully updated dataplane',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicUpdateDataplane',
      summary: 'Update a dataplane',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dataplaneId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(DataplanePatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/connector_definitions',
    describeRoute({
      tags: ['public_connector_definitions', 'public', 'ConnectorDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectorDefinitionsResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'listConnectorDefinitions',
      summary: 'List connector definitions',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: ConnectorTypeSchema,
          workspaceId: Type.Optional(Type.String({ format: 'uuid' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources',
    describeRoute({
      tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeclarativeSourceDefinitionsResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListDeclarativeSourceDefinitions',
      summary: 'List declarative source definitions.',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspaceId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources',
    describeRoute({
      summary: 'Create a declarative source definition.',
      operationId: 'publicCreateDeclarativeSourceDefinition',
      tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeclarativeSourceDefinitionResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspaceId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(CreateDeclarativeSourceDefinitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    describeRoute({
      tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeclarativeSourceDefinitionResponseSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicGetDeclarativeSourceDefinition',
      summary: 'Get declarative source definition details.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspaceId: Type.String({ format: 'uuid' }),
          definitionId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    describeRoute({
      tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeclarativeSourceDefinitionResponseSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicUpdateDeclarativeSourceDefinition',
      summary: 'Update declarative source definition details.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspaceId: Type.String({ format: 'uuid' }),
          definitionId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateDeclarativeSourceDefinitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    describeRoute({
      tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeclarativeSourceDefinitionResponseSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicDeleteDeclarativeSourceDefinition',
      summary: 'Delete a declarative source definition.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspaceId: Type.String({ format: 'uuid' }),
          definitionId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/sources',
    describeRoute({
      tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefinitionsResponseSchema)) },
          },
          description: 'Successful operation',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListSourceDefinitions',
      summary: 'List source definitions.',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspaceId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/sources',
    describeRoute({
      operationId: 'publicCreateSourceDefinition',
      summary: 'Create a source definition.',
      tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefinitionResponseSchema)) },
          },
          description: 'Success',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspaceId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(CreateDefinitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    describeRoute({
      tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefinitionResponseSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicGetSourceDefinition',
      summary: 'Get source definition details.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspaceId: Type.String({ format: 'uuid' }),
          definitionId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    describeRoute({
      tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefinitionResponseSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicUpdateSourceDefinition',
      summary: 'Update source definition details.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspaceId: Type.String({ format: 'uuid' }),
          definitionId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateDefinitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    describeRoute({
      tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefinitionResponseSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicDeleteSourceDefinition',
      summary: 'Delete a source definition.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspaceId: Type.String({ format: 'uuid' }),
          definitionId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/destinations',
    describeRoute({
      tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefinitionsResponseSchema)) },
          },
          description: 'Successful operation',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListDestinationDefinitions',
      summary: 'List destination definitions.',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspaceId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/destinations',
    describeRoute({
      operationId: 'publicCreateDestinationDefinition',
      summary: 'Create a destination definition.',
      tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefinitionResponseSchema)) },
          },
          description: 'Success',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspaceId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(CreateDefinitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    describeRoute({
      tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefinitionResponseSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicGetDestinationDefinition',
      summary: 'Get destination definition details.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspaceId: Type.String({ format: 'uuid' }),
          definitionId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    describeRoute({
      tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefinitionResponseSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicUpdateDestinationDefinition',
      summary: 'Update destination definition details.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspaceId: Type.String({ format: 'uuid' }),
          definitionId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateDefinitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    describeRoute({
      tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefinitionResponseSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicDeleteDestinationDefinition',
      summary: 'Delete a destination definition.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspaceId: Type.String({ format: 'uuid' }),
          definitionId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/sources',
    describeRoute({
      tags: ['public_sources', 'public', 'Sources'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SourcesResponseSchema)) },
          },
          description: 'Successful operation',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'listSources',
      summary: 'List sources',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          workspaceIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/sources',
    describeRoute({
      tags: ['public_sources', 'public', 'Sources'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SourceResponseSchema)),
              examples: {
                'Source Creation Response Example': {
                  value: { sourceId: '0c31738c-0b2d-4887-b506-e2cd1c39cc35' },
                },
              },
            },
          },
          description: 'Successful operation',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
      },
      operationId: 'publicCreateSource',
      summary: 'Create a source',
      description:
        'Creates a source given a name, workspace id, and a json blob containing the configuration for the source.',
    }),
    validator('json', toStandardSchemaV1(SourceCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/sources/:sourceId',
    describeRoute({
      tags: ['public_sources', 'public', 'Sources'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SourceResponseSchema)),
              examples: {
                'Source Get Response Example': {
                  value: {
                    sourceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
                    name: 'running',
                    sourceType: 'postgres',
                    workspaceId: '744cc0ed-7f05-4949-9e60-2a814f90c035',
                  },
                },
              },
            },
          },
          description: 'Get a Source by the id in the path.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicGetSource',
      summary: 'Get Source details',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sourceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeSecretCoordinates: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/sources/:sourceId',
    describeRoute({
      tags: ['public_sources', 'public', 'Sources'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SourceResponseSchema)),
              examples: {
                'Source Update Response Example': {
                  value: {
                    sourceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
                    name: 'running',
                    sourceType: 'postgres',
                    workspaceId: '744cc0ed-7f05-4949-9e60-2a814f90c035',
                  },
                },
              },
            },
          },
          description: 'Update a source and fully overwrite it',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'putSource',
      summary: 'Update a Source and fully overwrite it',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sourceId: Type.String() }))),
    validator('json', toStandardSchemaV1(SourcePutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/sources/:sourceId',
    describeRoute({
      tags: ['public_sources', 'public', 'Sources'],
      responses: {
        '204': { description: 'The resource was deleted successfully' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicDeleteSource',
      summary: 'Delete a Source',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sourceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/sources/:sourceId',
    describeRoute({
      tags: ['public_sources', 'public', 'Sources'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SourceResponseSchema)),
              examples: {
                'Source Update Response Example': {
                  value: {
                    sourceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
                    name: 'running',
                    sourceType: 'postgres',
                    workspaceId: '744cc0ed-7f05-4949-9e60-2a814f90c035',
                  },
                },
              },
            },
          },
          description: 'Update a Source',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'patchSource',
      summary: 'Update a Source',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sourceId: Type.String() }))),
    validator('json', toStandardSchemaV1(SourcePatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/destinations',
    describeRoute({
      tags: ['public_destinations', 'public', 'Destinations'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DestinationsResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'listDestinations',
      summary: 'List destinations',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          workspaceIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/destinations',
    describeRoute({
      tags: ['public_destinations', 'public', 'Destinations'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DestinationResponseSchema)),
              examples: {
                'Destination Creation Response Example': {
                  value: { destinationId: 'af0c3c67-aa61-419f-8922-95b0bf840e86' },
                },
              },
            },
          },
          description: 'Successful operation',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicCreateDestination',
      summary: 'Create a destination',
      description:
        'Creates a destination given a name, workspace id, and a json blob containing the configuration for the source.',
    }),
    validator('json', toStandardSchemaV1(DestinationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/destinations/:destinationId',
    describeRoute({
      tags: ['public_destinations', 'public', 'Destinations'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DestinationResponseSchema)),
              examples: {
                'Destination Get Response Example': {
                  value: {
                    destinationId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
                    name: 'My Destination',
                    sourceType: 'postgres',
                    workspaceId: '744cc0ed-7f05-4949-9e60-2a814f90c035',
                    configuration: {
                      conversion_window_days: 14,
                      customer_id: '1234567890',
                      start_date: '2023-01-01',
                      end_date: '2024-01-01',
                    },
                  },
                },
              },
            },
          },
          description: 'Get a Destination by the id in the path.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicGetDestination',
      summary: 'Get Destination details',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ destinationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeSecretCoordinates: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/destinations/:destinationId',
    describeRoute({
      tags: ['public_destinations', 'public', 'Destinations'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DestinationResponseSchema)),
              examples: {
                'Destination Update Response Example': {
                  value: {
                    destinationId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
                    name: 'running',
                    sourceType: 'postgres',
                    workspaceId: '744cc0ed-7f05-4949-9e60-2a814f90c035',
                    configuration: {
                      conversion_window_days: 14,
                      customer_id: '1234567890',
                      start_date: '2023-01-01',
                      end_date: '2024-01-01',
                    },
                  },
                },
              },
            },
          },
          description: 'Update a Destination and fully overwrite it',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'putDestination',
      summary: 'Update a Destination and fully overwrite it',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ destinationId: Type.String() }))),
    validator('json', toStandardSchemaV1(DestinationPutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/destinations/:destinationId',
    describeRoute({
      tags: ['public_destinations', 'public', 'Destinations'],
      responses: {
        '204': { description: 'The resource was deleted successfully' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicDeleteDestination',
      summary: 'Delete a Destination',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ destinationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/destinations/:destinationId',
    describeRoute({
      tags: ['public_destinations', 'public', 'Destinations'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DestinationResponseSchema)),
              examples: {
                'Destination Update Response Example': {
                  value: {
                    destinationId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
                    name: 'running',
                    sourceType: 'postgres',
                    workspaceId: '744cc0ed-7f05-4949-9e60-2a814f90c035',
                    configuration: {
                      conversion_window_days: 14,
                      customer_id: '1234567890',
                      start_date: '2023-01-01',
                      end_date: '2024-01-01',
                    },
                  },
                },
              },
            },
          },
          description: 'Update a Destination',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'patchDestination',
      summary: 'Update a Destination',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ destinationId: Type.String() }))),
    validator('json', toStandardSchemaV1(DestinationPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/oauth/callback',
    describeRoute({
      tags: ['public_oauth', 'public', 'OAuth'],
      responses: {
        '302': {
          description:
            'Redirect to the URL requested in the initiate call. In api mode, includes secret_id and internal IDs. In webapp mode, forwards provider callback query params.',
        },
      },
      operationId: 'oauthCallback',
      summary: 'Receive OAuth callbacks',
      description: 'Redirected to by identity providers after authentication.',
      security: [],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ queryParams: Type.Optional(Type.Record(Type.String(), Type.String())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/sources/initiateOAuth',
    describeRoute({
      tags: ['public_sources', 'public', 'Sources'],
      responses: {
        '200': InitiateOauthResponseResponse,
        '400': { description: 'A field in the body has not been set appropriately.' },
        '403': { description: 'API key is invalid.' },
      },
      operationId: 'initiateOAuth',
      summary: 'Initiate OAuth for a source',
      description:
        'Given a source ID, workspace ID, and redirect URL, initiates OAuth for the source.\n\nThis returns a fully formed URL for performing user authentication against the relevant source identity provider (IdP). Once authentication has been completed, the IdP will redirect to an Airbyte endpoint which will save the access and refresh tokens off as a secret and return the secret ID to the redirect URL specified in the `secret_id` query string parameter.\n\nThat secret ID can be used to create a source with credentials in place of actual tokens. By default (`clientType=api` or omitted), callback behavior is unchanged. If `clientType=webapp`, callback redirects with provider callback query params and does not create a secret during callback.',
    }),
    validator('json', toStandardSchemaV1(InitiateOauthRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/connections',
    describeRoute({
      tags: ['public_connections', 'public', 'Connections'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionsResponseSchema)) },
          },
          description: 'Successful operation',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'listConnections',
      summary: 'List connections',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          workspaceIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          tagIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/connections',
    describeRoute({
      tags: ['public_connections', 'public', 'Connections'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectionResponseSchema)),
              examples: {
                'Connection Creation Response Example': {
                  value: { connectionId: '9924bcd0-99be-453d-ba47-c2c9766f7da5' },
                },
              },
            },
          },
          description: 'Successful operation',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
      },
      operationId: 'publicCreateConnection',
      summary: 'Create a connection',
    }),
    validator('json', toStandardSchemaV1(ConnectionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/connections/:connectionId',
    describeRoute({
      tags: ['public_connections', 'public', 'Connections'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectionResponseSchema)),
              examples: {
                'Connection Get Response Example': {
                  value: {
                    workspaceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
                    name: 'Postgres To Snowflake',
                    sourceId: '9924bcd0-99be-453d-ba47-c2c9766f7da5',
                    destinationId: '744cc0ed-7f05-4949-9e60-2a814f90c035',
                  },
                },
              },
            },
          },
          description: 'Get a Connection by the id in the path.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicGetConnection',
      summary: 'Get Connection details',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connectionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/connections/:connectionId',
    describeRoute({
      tags: ['public_connections', 'public', 'Connections'],
      responses: {
        '204': { description: 'The resource was deleted successfully' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicDeleteConnection',
      summary: 'Delete a Connection',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connectionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/connections/:connectionId',
    describeRoute({
      tags: ['public_connections', 'public', 'Connections'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectionResponseSchema)),
              examples: {
                'Connection Get Response Example': {
                  value: {
                    workspaceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
                    name: 'Postgres To Snowflake',
                    sourceId: '9924bcd0-99be-453d-ba47-c2c9766f7da5',
                    destinationId: '744cc0ed-7f05-4949-9e60-2a814f90c035',
                  },
                },
              },
            },
          },
          description: 'Update a Connection by the id in the path.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'patchConnection',
      summary: 'Update Connection details',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ connectionId: Type.String() }))),
    validator('json', toStandardSchemaV1(ConnectionPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/streams',
    describeRoute({
      tags: ['public_streams', 'public', 'Streams'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StreamPropertiesResponseSchema)),
            },
          },
          description: 'Get the available streams properties for a source/destination pair.',
        },
        '400': { description: 'Required parameters are missing' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'getStreamProperties',
      summary: 'Get stream properties',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sourceId: Type.String(),
          destinationId: Type.Optional(Type.String()),
          ignoreCache: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces',
    describeRoute({
      tags: ['public_workspaces', 'public', 'Workspaces'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WorkspacesResponseSchema)) },
          },
          description: 'Successful operation',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListWorkspaces',
      summary: 'List workspaces',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          workspaceIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces',
    describeRoute({
      tags: ['public_workspaces', 'public', 'Workspaces'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WorkspaceResponseSchema)),
              examples: {
                'Workspace Creation Response Example': {
                  value: { workspaceId: '9924bcd0-99be-453d-ba47-c2c9766f7da5' },
                },
              },
            },
          },
          description: 'Successful operation',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
      },
      operationId: 'publicCreateWorkspace',
      summary: 'Create a workspace',
    }),
    validator('json', toStandardSchemaV1(WorkspaceCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId',
    describeRoute({
      tags: ['public_workspaces', 'public', 'Workspaces'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WorkspaceResponseSchema)),
              examples: {
                'Workspace Get Response Example': {
                  value: {
                    workspaceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
                    name: 'Acme Company',
                    dataResidency: 'auto',
                  },
                },
              },
            },
          },
          description: 'Get a Workspace by the id in the path.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicGetWorkspace',
      summary: 'Get Workspace details',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspaceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId',
    describeRoute({
      tags: ['public_workspaces', 'public', 'Workspaces'],
      responses: {
        '204': { description: 'The resource was deleted successfully' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicDeleteWorkspace',
      summary: 'Delete a Workspace',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspaceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/workspaces/:workspaceId',
    describeRoute({
      tags: ['public_workspaces', 'public', 'Workspaces'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WorkspaceResponseSchema)),
              examples: {
                'Workspace Update Response Example': {
                  value: { workspaceId: '9924bcd0-99be-453d-ba47-c2c9766f7da5' },
                },
              },
            },
          },
          description: 'Successful operation',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
      },
      operationId: 'publicUpdateWorkspace',
      summary: 'Update a workspace',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspaceId: Type.String() }))),
    validator('json', toStandardSchemaV1(WorkspaceUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/oauthCredentials',
    describeRoute({
      tags: ['public_workspaces', 'public', 'Workspaces'],
      responses: {
        '200': { description: 'OAuth credential override was successful.' },
        '400': { description: 'A field in the body has not been set appropriately.' },
        '403': { description: 'API key is invalid.' },
      },
      operationId: 'createOrUpdateWorkspaceOAuthCredentials',
      summary: 'Create OAuth override credentials for a workspace and source type.',
      description:
        'Create/update a set of OAuth credentials to override the Airbyte-provided OAuth credentials used for source/destination OAuth.\nIn order to determine what the credential configuration needs to be, please see the connector specification of the relevant source/destination.',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspaceId: Type.String() }))),
    validator('json', toStandardSchemaV1(WorkspaceOAuthCredentialsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/oauthCredentials/:actorType/:name',
    describeRoute({
      tags: ['public_workspaces', 'public', 'Workspaces'],
      responses: {
        '204': { description: 'OAuth credential override was deleted successfully.' },
        '400': { description: 'A field in the path has not been set appropriately.' },
        '403': { description: 'API key is invalid.' },
      },
      operationId: 'deleteWorkspaceOAuthCredentials',
      summary: 'Delete OAuth override credentials for a workspace and source/destination type.',
      description:
        'Delete a set of OAuth credentials that overrides the Airbyte-provided OAuth credentials used for source/destination OAuth.\n\n> 🚧Warning > > Deleting an override that is actively used by existing sources or destinations will cause those connectors to fail on their next sync and require re-authentication.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspaceId: Type.String(),
          actorType: ActorTypeEnumSchema,
          name: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/permissions/:permissionId',
    describeRoute({
      tags: ['public_permissions', 'public', 'Permissions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PermissionResponseSchema)) },
          },
          description: 'Get a Permission by the id in the path.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
        '422': { description: 'Data issue' },
      },
      operationId: 'publicGetPermission',
      summary: 'Get Permission details',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ permissionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/permissions/:permissionId',
    describeRoute({
      tags: ['public_permissions', 'public', 'Permissions'],
      responses: {
        '204': { description: 'The resource was deleted successfully' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
        '422': { description: 'Data issue' },
      },
      operationId: 'publicDeletePermission',
      summary: 'Delete a Permission',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ permissionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/permissions/:permissionId',
    describeRoute({
      tags: ['public_permissions', 'public', 'Permissions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PermissionResponseSchema)) },
          },
          description: 'Successful updated',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
        '422': { description: 'Data issue' },
      },
      operationId: 'publicUpdatePermission',
      summary: 'Update a permission',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ permissionId: Type.String() }))),
    validator('json', toStandardSchemaV1(PermissionUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/permissions',
    describeRoute({
      tags: ['public_permissions', 'public', 'Permissions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PermissionsResponseSchema)) },
          },
          description: 'List Permissions.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListPermissionsByUserId',
      summary: 'List Permissions by user id',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(Type.String()),
          organizationId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/permissions',
    describeRoute({
      tags: ['public_permissions', 'public', 'Permissions'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PermissionResponseSchema)),
              examples: {
                'Permission Creation Response Example': {
                  value: {
                    permissionId: '9924bcd0-99be-453d-ba47-c2c9766f7da5',
                    permissionType: 'workspace_admin',
                    userId: '7d08fd6c-531e-4a00-937e-3d355f253e63',
                  },
                },
              },
            },
          },
          description: 'Successful operation',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
      },
      operationId: 'publicCreatePermission',
      summary: 'Create a permission',
    }),
    validator('json', toStandardSchemaV1(PermissionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/organizations',
    describeRoute({
      tags: ['public_organizations', 'public', 'Organizations'],
      summary: 'List all organizations for a user',
      description: 'Lists users organizations.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrganizationsResponseSchema)),
            },
          },
          description: "List user's organizations.",
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListOrganizationsForUser',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/organizations/:organizationId/oauthCredentials',
    describeRoute({
      tags: ['public_organizations', 'public', 'Organizations'],
      responses: {
        '200': { description: 'OAuth credential override was successful.' },
        '400': { description: 'A field in the body has not been set appropriately.' },
        '403': { description: 'API key is invalid.' },
      },
      operationId: 'createOrUpdateOrganizationOAuthCredentials',
      summary: 'Create OAuth override credentials for an organization and source type.',
      description:
        'Create/update a set of OAuth credentials to override the Airbyte-provided OAuth credentials used for source/destination OAuth.\nIn order to determine what the credential configuration needs to be, please see the connector specification of the relevant source/destination.',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator('json', toStandardSchemaV1(OrganizationOAuthCredentialsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/organizations/:organizationId/oauthCredentials/:actorType/:name',
    describeRoute({
      tags: ['public_organizations', 'public', 'Organizations'],
      responses: {
        '204': { description: 'OAuth credential override was deleted successfully.' },
        '400': { description: 'A field in the path has not been set appropriately.' },
        '403': { description: 'API key is invalid.' },
      },
      operationId: 'deleteOrganizationOAuthCredentials',
      summary: 'Delete OAuth override credentials for an organization and source/destination type.',
      description:
        'Delete a set of OAuth credentials that overrides the Airbyte-provided OAuth credentials used for source/destination OAuth.\n\n> 🚧Warning > > Deleting an override that is actively used by existing sources or destinations will cause those connectors to fail on their next sync and require re-authentication.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.String(),
          actorType: ActorTypeEnumSchema,
          name: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/users',
    describeRoute({
      tags: ['public_users', 'public', 'Users'],
      summary: 'List all users within an organization',
      description:
        'Organization Admin user can list all users within the same organization. Also provide filtering on a list of user IDs or/and a list of user emails.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UsersResponseSchema)) },
          },
          description: 'List Users.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListUsersWithinAnOrganization',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.String(),
          ids: Type.Optional(Type.Array(Type.String())),
          emails: Type.Optional(Type.Array(Type.String({ format: 'email' }))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups',
    describeRoute({
      tags: ['public_groups', 'public', 'Groups'],
      summary: 'List groups',
      description: 'List all groups, optionally filtered by organization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupsResponseSchema)) },
          },
          description: 'List Groups.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListGroups',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.Optional(Type.String({ format: 'uuid' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/groups',
    describeRoute({
      tags: ['public_groups', 'public', 'Groups'],
      summary: 'Create group',
      description: 'Create a new group within an organization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupResponseSchema)) },
          },
          description: 'Group created successfully.',
        },
        '400': { description: 'Invalid input' },
        '403': { description: 'Not allowed' },
        '409': { description: 'Group with this name already exists in the organization' },
      },
      operationId: 'publicCreateGroup',
    }),
    validator('json', toStandardSchemaV1(GroupCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups/:groupId',
    describeRoute({
      tags: ['public_groups', 'public', 'Groups'],
      summary: 'Get group details',
      description: 'Get a specific group by ID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupResponseSchema)) },
          },
          description: 'Get a Group by the id in the path.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicGetGroup',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/groups/:groupId',
    describeRoute({
      tags: ['public_groups', 'public', 'Groups'],
      summary: 'Delete group',
      description: 'Delete a group and remove all associated memberships',
      responses: {
        '204': { description: 'Group deleted successfully' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
        '409': { description: 'Group is managed by SCIM' },
      },
      operationId: 'publicDeleteGroup',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/groups/:groupId',
    describeRoute({
      tags: ['public_groups', 'public', 'Groups'],
      summary: 'Update group',
      description: 'Update an existing group',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupResponseSchema)) },
          },
          description: 'Group updated successfully.',
        },
        '400': { description: 'Invalid input' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
        '409': { description: 'Group name conflict or group is managed by SCIM' },
      },
      operationId: 'publicUpdateGroup',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(GroupUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups/:groupId/members',
    describeRoute({
      tags: ['public_group_members', 'public', 'Groups'],
      summary: 'List group members',
      description: 'Get all members of a specific group',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GroupMembersResponseSchema)),
            },
          },
          description: 'List Group members.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListGroupMembers',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/groups/:groupId/members',
    describeRoute({
      tags: ['public_group_members', 'public', 'Groups'],
      summary: 'Add member to group',
      description: 'Add a user to a group',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupMemberResponseSchema)) },
          },
          description: 'Member added successfully.',
        },
        '400': { description: 'Invalid input' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
        '409': {
          description: 'User is already a member of this group or group is managed by SCIM',
        },
      },
      operationId: 'publicAddGroupMember',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(GroupMemberAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/groups/:groupId/members/:userId',
    describeRoute({
      tags: ['public_group_members', 'public', 'Groups'],
      summary: 'Remove member from group',
      description: 'Remove a user from a group',
      responses: {
        '204': { description: 'Member removed successfully' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
        '409': { description: 'Group is managed by SCIM' },
      },
      operationId: 'publicRemoveGroupMember',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          groupId: Type.String({ format: 'uuid' }),
          userId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups/:groupId/permissions',
    describeRoute({
      tags: ['public_group_permissions', 'public', 'Groups'],
      summary: 'List group permissions',
      description: 'Get all permissions assigned to a group',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GroupPermissionsResponseSchema)),
            },
          },
          description: 'List Group permissions.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListGroupPermissions',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/groups/:groupId/permissions',
    describeRoute({
      tags: ['public_group_permissions', 'public', 'Groups'],
      summary: 'Create group permission',
      description: 'Assign a permission to a group',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GroupPermissionResponseSchema)),
            },
          },
          description: 'Permission created successfully.',
        },
        '400': { description: 'Invalid input' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
        '409': { description: 'Permission already exists for this group' },
      },
      operationId: 'publicCreateGroupPermission',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(GroupPermissionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/groups/:groupId/permissions/:permissionId',
    describeRoute({
      tags: ['public_group_permissions', 'public', 'Groups'],
      summary: 'Delete group permission',
      description: 'Remove a permission from a group',
      responses: {
        '204': { description: 'Permission deleted successfully' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicDeleteGroupPermission',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          groupId: Type.String({ format: 'uuid' }),
          permissionId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/tags',
    describeRoute({
      tags: ['public_tags', 'public', 'Tags'],
      summary: 'List all tags',
      description: 'Lists all tags',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagsResponseSchema)) },
          },
          description: 'List Tags.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListTags',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ workspaceIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/tags',
    describeRoute({
      tags: ['public_tags', 'public', 'Tags'],
      summary: 'Create a tag',
      description: 'Create a tag',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagResponseSchema)) },
          },
          description: 'Successful operation',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
        '409': { description: 'Tag with same name already exists' },
      },
      operationId: 'publicCreateTag',
    }),
    validator('json', toStandardSchemaV1(TagCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/tags/:tagId',
    describeRoute({
      tags: ['public_tags', 'public', 'Tags'],
      summary: 'Get a tag',
      description: 'Get a tag',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagResponseSchema)) },
          },
          description: 'Successful operation',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicGetTag',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tagId: TagIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/tags/:tagId',
    describeRoute({
      tags: ['public_tags', 'public', 'Tags'],
      summary: 'Delete a tag',
      description: 'Delete a tag',
      responses: {
        '204': { description: 'The resource was deleted successfully' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicDeleteTag',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tagId: TagIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/tags/:tagId',
    describeRoute({
      tags: ['public_tags', 'public', 'Tags'],
      summary: 'Update a tag',
      description: 'Update a tag',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagResponseSchema)) },
          },
          description: 'Successful operation',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicUpdateTag',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tagId: TagIdSchema }))),
    validator('json', toStandardSchemaV1(TagPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/embedded/widget_token',
    describeRoute({
      description:
        'Get a token for the embedded widget. This endpoint is only available when Airbyte Embedded is enabled.',
      operationId: 'getEmbeddedWidget',
      summary: 'Get a widget token for Airbyte Embedded',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EmbeddedWidgetResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      tags: ['public', 'embedded_widget'],
    }),
    validator('json', toStandardSchemaV1(EmbeddedWidgetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/embedded/scoped_token',
    describeRoute({
      description: 'Generate a token scoped to an end-user workspace.',
      operationId: 'generateEmbeddedScopedToken',
      summary: 'Generate a scoped token for Airbyte Embedded',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EmbeddedScopedTokenResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      tags: ['public', 'embedded_widget'],
    }),
    validator('json', toStandardSchemaV1(EmbeddedScopedTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/embedded/organizations',
    describeRoute({
      summary: 'List organizations that a user has access to that have embedded enabled.',
      tags: ['public', 'embedded_widget'],
      operationId: 'listEmbeddedOrganizationsByUser',
      responses: {
        '200': {
          description: 'Successfully retrieved organizations',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EmbeddedOrganizationsListSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
