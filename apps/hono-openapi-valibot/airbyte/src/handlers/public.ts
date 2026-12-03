import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(ApplicationReadListSchema),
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
              schema: resolver(ApplicationReadSchema),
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
    validator('json', ApplicationCreateSchema),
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
              schema: resolver(ApplicationReadSchema),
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
    validator('param', v.object({ applicationId: v.string() })),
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
              schema: resolver(ApplicationReadSchema),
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
    validator('param', v.object({ applicationId: v.string() })),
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
              schema: resolver(PublicAccessTokenResponseSchema),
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
    validator('json', ApplicationTokenRequestWithGrantSchema),
    validator('form', ApplicationTokenRequestWithGrantSchema),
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
              schema: resolver(JobsResponseSchema),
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
      v.object({
        connectionId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        jobType: v.optional(JobTypeEnumSchema),
        workspaceIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        status: v.optional(JobStatusEnumSchema),
        createdAtStart: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtEnd: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtStart: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtEnd: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        orderBy: v.optional(v.pipe(v.string(), v.regex(/\w+|(ASC|DESC)/))),
      }),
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
              schema: resolver(JobResponseSchema),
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
    validator('json', JobCreateRequestSchema),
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
              schema: resolver(JobResponseSchema),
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
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/jobs/:jobId',
    describeRoute({
      tags: ['public_jobs', 'public', 'Jobs'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JobResponseSchema) } },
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
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/regions',
    describeRoute({
      tags: ['public_regions', 'public', 'Regions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegionsResponseSchema) } },
          description: 'List all regions for the organization',
        },
        '403': { description: 'Not allowed' },
      },
      operationId: 'publicListRegions',
      summary: 'List regions',
    }),
    validator(
      'query',
      v.object({
        organizationId: v.pipe(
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
    '/public/v1/regions',
    describeRoute({
      tags: ['public_regions', 'public', 'Regions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegionResponseSchema) } },
          description: 'Successfully created region',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
      },
      operationId: 'publicCreateRegion',
      summary: 'Create a region',
    }),
    validator('json', RegionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/regions/:regionId',
    describeRoute({
      tags: ['public_regions', 'public', 'Regions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegionResponseSchema) } },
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
      v.object({
        regionId: v.pipe(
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
    '/public/v1/regions/:regionId',
    describeRoute({
      tags: ['public_regions', 'public', 'Regions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegionResponseSchema) } },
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
      v.object({
        regionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/regions/:regionId',
    describeRoute({
      tags: ['public_regions', 'public', 'Regions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegionResponseSchema) } },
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
      v.object({
        regionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', RegionPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/dataplanes',
    describeRoute({
      tags: ['public_dataplanes', 'public', 'Dataplanes'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DataplanesResponseSchema) } },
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
      v.partial(
        v.object({
          regionIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        }),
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
          content: { 'application/json': { schema: resolver(DataplaneCreateResponseBodySchema) } },
          description: 'Successfully created dataplane',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicCreateDataplane',
      summary: 'Create a dataplane',
    }),
    validator('json', DataplaneCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/dataplanes/:dataplaneId',
    describeRoute({
      tags: ['public_dataplanes', 'public', 'Dataplanes'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DataplaneResponseSchema) } },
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
      v.object({
        dataplaneId: v.pipe(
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
    '/public/v1/dataplanes/:dataplaneId',
    describeRoute({
      tags: ['public_dataplanes', 'public', 'Dataplanes'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DataplaneResponseSchema) } },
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
      v.object({
        dataplaneId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/dataplanes/:dataplaneId',
    describeRoute({
      tags: ['public_dataplanes', 'public', 'Dataplanes'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DataplaneResponseSchema) } },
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
      v.object({
        dataplaneId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', DataplanePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/connector_definitions',
    describeRoute({
      tags: ['public_connector_definitions', 'public', 'ConnectorDefinitions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorDefinitionsResponseSchema) } },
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
      v.object({
        type: ConnectorTypeSchema,
        workspaceId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(DeclarativeSourceDefinitionsResponseSchema) },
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
      v.object({
        workspaceId: v.pipe(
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
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources',
    describeRoute({
      summary: 'Create a declarative source definition.',
      operationId: 'publicCreateDeclarativeSourceDefinition',
      tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeclarativeSourceDefinitionResponseSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', CreateDeclarativeSourceDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    describeRoute({
      tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DeclarativeSourceDefinitionResponseSchema) },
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
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        definitionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
            'application/json': { schema: resolver(DeclarativeSourceDefinitionResponseSchema) },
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
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        definitionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', UpdateDeclarativeSourceDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    describeRoute({
      tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DeclarativeSourceDefinitionResponseSchema) },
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
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        definitionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/sources',
    describeRoute({
      tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefinitionsResponseSchema) } },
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
      v.object({
        workspaceId: v.pipe(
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
    '/public/v1/workspaces/:workspaceId/definitions/sources',
    describeRoute({
      operationId: 'publicCreateSourceDefinition',
      summary: 'Create a source definition.',
      tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefinitionResponseSchema) } },
          description: 'Success',
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', CreateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    describeRoute({
      tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefinitionResponseSchema) } },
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
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        definitionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    describeRoute({
      tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefinitionResponseSchema) } },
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
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        definitionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', UpdateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    describeRoute({
      tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefinitionResponseSchema) } },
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
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        definitionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/destinations',
    describeRoute({
      tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefinitionsResponseSchema) } },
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
      v.object({
        workspaceId: v.pipe(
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
    '/public/v1/workspaces/:workspaceId/definitions/destinations',
    describeRoute({
      operationId: 'publicCreateDestinationDefinition',
      summary: 'Create a destination definition.',
      tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefinitionResponseSchema) } },
          description: 'Success',
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', CreateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    describeRoute({
      tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefinitionResponseSchema) } },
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
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        definitionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    describeRoute({
      tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefinitionResponseSchema) } },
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
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        definitionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', UpdateDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    describeRoute({
      tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefinitionResponseSchema) } },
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
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        definitionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/sources',
    describeRoute({
      tags: ['public_sources', 'public', 'Sources'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourcesResponseSchema) } },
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
      v.object({
        workspaceIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        includeDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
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
              schema: resolver(SourceResponseSchema),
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
    validator('json', SourceCreateRequestSchema),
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
              schema: resolver(SourceResponseSchema),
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
    validator(
      'param',
      v.object({
        sourceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          includeSecretCoordinates: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              schema: resolver(SourceResponseSchema),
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
    validator(
      'param',
      v.object({
        sourceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', SourcePutRequestSchema),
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
    validator(
      'param',
      v.object({
        sourceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
              schema: resolver(SourceResponseSchema),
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
    validator(
      'param',
      v.object({
        sourceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', SourcePatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/destinations',
    describeRoute({
      tags: ['public_destinations', 'public', 'Destinations'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DestinationsResponseSchema) } },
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
      v.object({
        workspaceIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        includeDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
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
              schema: resolver(DestinationResponseSchema),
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
    validator('json', DestinationCreateRequestSchema),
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
              schema: resolver(DestinationResponseSchema),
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
    validator(
      'param',
      v.object({
        destinationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          includeSecretCoordinates: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              schema: resolver(DestinationResponseSchema),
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
    validator(
      'param',
      v.object({
        destinationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', DestinationPutRequestSchema),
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
    validator(
      'param',
      v.object({
        destinationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
              schema: resolver(DestinationResponseSchema),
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
    validator(
      'param',
      v.object({
        destinationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', DestinationPatchRequestSchema),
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
    validator('query', v.partial(v.object({ queryParams: v.record(v.string(), v.string()) }))),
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
    validator('json', InitiateOauthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/connections',
    describeRoute({
      tags: ['public_connections', 'public', 'Connections'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionsResponseSchema) } },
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
      v.object({
        workspaceIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        tagIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        includeDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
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
              schema: resolver(ConnectionResponseSchema),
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
    validator('json', ConnectionCreateRequestSchema),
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
              schema: resolver(ConnectionResponseSchema),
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
    validator(
      'param',
      v.object({
        connectionId: v.pipe(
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
    validator(
      'param',
      v.object({
        connectionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
              schema: resolver(ConnectionResponseSchema),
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
    validator(
      'param',
      v.object({
        connectionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', ConnectionPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/streams',
    describeRoute({
      tags: ['public_streams', 'public', 'Streams'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StreamPropertiesResponseSchema) } },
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
      v.object({
        sourceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        destinationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ignoreCache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces',
    describeRoute({
      tags: ['public_workspaces', 'public', 'Workspaces'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WorkspacesResponseSchema) } },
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
      v.object({
        workspaceIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        includeDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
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
              schema: resolver(WorkspaceResponseSchema),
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
    validator('json', WorkspaceCreateRequestSchema),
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
              schema: resolver(WorkspaceResponseSchema),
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
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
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
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
              schema: resolver(WorkspaceResponseSchema),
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
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', WorkspaceUpdateRequestSchema),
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
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', WorkspaceOAuthCredentialsRequestSchema),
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
      v.object({
        workspaceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        actorType: ActorTypeEnumSchema,
        name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/permissions/:permissionId',
    describeRoute({
      tags: ['public_permissions', 'public', 'Permissions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PermissionResponseSchema) } },
          description: 'Get a Permission by the id in the path.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
        '422': { description: 'Data issue' },
      },
      operationId: 'publicGetPermission',
      summary: 'Get Permission details',
    }),
    validator(
      'param',
      v.object({
        permissionId: v.pipe(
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
    validator(
      'param',
      v.object({
        permissionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/permissions/:permissionId',
    describeRoute({
      tags: ['public_permissions', 'public', 'Permissions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PermissionResponseSchema) } },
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
    validator(
      'param',
      v.object({
        permissionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', PermissionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/permissions',
    describeRoute({
      tags: ['public_permissions', 'public', 'Permissions'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PermissionsResponseSchema) } },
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
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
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
              schema: resolver(PermissionResponseSchema),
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
    validator('json', PermissionCreateRequestSchema),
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
          content: { 'application/json': { schema: resolver(OrganizationsResponseSchema) } },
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
    validator(
      'param',
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', OrganizationOAuthCredentialsRequestSchema),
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
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        actorType: ActorTypeEnumSchema,
        name: v.string(),
      }),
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
          content: { 'application/json': { schema: resolver(UsersResponseSchema) } },
          description: 'List Users.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListUsersWithinAnOrganization',
    }),
    validator(
      'query',
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        emails: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.email())),
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(GroupsResponseSchema) } },
          description: 'List Groups.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListGroups',
    }),
    validator(
      'query',
      v.object({
        organizationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(GroupResponseSchema) } },
          description: 'Group created successfully.',
        },
        '400': { description: 'Invalid input' },
        '403': { description: 'Not allowed' },
        '409': { description: 'Group with this name already exists in the organization' },
      },
      operationId: 'publicCreateGroup',
    }),
    validator('json', GroupCreateRequestSchema),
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
          content: { 'application/json': { schema: resolver(GroupResponseSchema) } },
          description: 'Get a Group by the id in the path.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicGetGroup',
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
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
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(GroupResponseSchema) } },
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
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', GroupUpdateRequestSchema),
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
          content: { 'application/json': { schema: resolver(GroupMembersResponseSchema) } },
          description: 'List Group members.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListGroupMembers',
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(GroupMemberResponseSchema) } },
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
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', GroupMemberAddRequestSchema),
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
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(GroupPermissionsResponseSchema) } },
          description: 'List Group permissions.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListGroupPermissions',
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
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
    '/public/v1/groups/:groupId/permissions',
    describeRoute({
      tags: ['public_group_permissions', 'public', 'Groups'],
      summary: 'Create group permission',
      description: 'Assign a permission to a group',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupPermissionResponseSchema) } },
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
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', GroupPermissionCreateRequestSchema),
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
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        permissionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(TagsResponseSchema) } },
          description: 'List Tags.',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicListTags',
    }),
    validator(
      'query',
      v.partial(
        v.object({
          workspaceIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        }),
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
          content: { 'application/json': { schema: resolver(TagResponseSchema) } },
          description: 'Successful operation',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
        '409': { description: 'Tag with same name already exists' },
      },
      operationId: 'publicCreateTag',
    }),
    validator('json', TagCreateRequestSchema),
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
          content: { 'application/json': { schema: resolver(TagResponseSchema) } },
          description: 'Successful operation',
        },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicGetTag',
    }),
    validator('param', v.object({ tagId: TagIdSchema })),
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
    validator('param', v.object({ tagId: TagIdSchema })),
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
          content: { 'application/json': { schema: resolver(TagResponseSchema) } },
          description: 'Successful operation',
        },
        '400': { description: 'Invalid data' },
        '403': { description: 'Not allowed' },
        '404': { description: 'Not found' },
      },
      operationId: 'publicUpdateTag',
    }),
    validator('param', v.object({ tagId: TagIdSchema })),
    validator('json', TagPatchRequestSchema),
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
          content: { 'application/json': { schema: resolver(EmbeddedWidgetResponseSchema) } },
          description: 'Success',
        },
      },
      tags: ['public', 'embedded_widget'],
    }),
    validator('json', EmbeddedWidgetRequestSchema),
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
          content: { 'application/json': { schema: resolver(EmbeddedScopedTokenResponseSchema) } },
          description: 'Success',
        },
      },
      tags: ['public', 'embedded_widget'],
    }),
    validator('json', EmbeddedScopedTokenRequestSchema),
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
          content: { 'application/json': { schema: resolver(EmbeddedOrganizationsListSchema) } },
        },
        '403': ForbiddenResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
