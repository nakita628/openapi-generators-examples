import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmptyResponseSchema,
  OrgApiKeyCreateRequestSchema,
  OrgApiKeyCreateResponseSchema,
  OrgApiKeyRevokeResponseSchema,
  OrgApiKeysListResponseItemSchema,
  VPCEndpointsResponseSchema,
  VPCEndpointDetailsSchema,
  VPCEndpointAssignmentSchema,
  MemberSchema,
  OrganizationSchema,
  OrganizationInvitationsResponseSchema,
  OrganizationInvitesCreateRequestSchema,
  OrganizationMemberUpdateRequestSchema,
  OrganizationMembersResponseSchema,
  GeneralErrorResponse,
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

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:org_id',
    describeRoute({
      summary: 'Get organization details',
      description: 'Retrieves information about the specified organization.\n',
      tags: ['Organizations'],
      operationId: 'getOrganization',
      responses: {
        '200': {
          description: 'Returned information about the organization',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrganizationSchema)),
              example: {
                id: 'my-organization-morning-bread-81040908',
                name: 'my-organization',
                handle: 'my-organization-my-organization-morning-bread-81040908',
                plan: 'scale',
                managed_by: 'console',
                created_at: '2024-02-23T17:42:25Z',
                updated_at: '2024-02-26T20:41:25Z',
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/api_keys',
    describeRoute({
      summary: 'Get a list of organization API keys',
      description:
        'Retrieves the API keys for the specified organization.\nThe response does not include API key tokens. A token is only provided when creating an API key.\nAPI keys can also be managed in the Neon Console.\nFor more information, see [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      tags: ['Organizations'],
      operationId: 'listOrgApiKeys',
      responses: {
        '200': {
          description: 'Returned the API keys for the specified organization',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(OrgApiKeysListResponseItemSchema, {
                    examples: [
                      [
                        {
                          id: 165432,
                          name: 'orgkey_1',
                          created_at: '2022-11-15T20:13:35Z',
                          created_by: {
                            id: '629982cc-de05-43db-ae16-28f2399c4910',
                            name: 'John Smith',
                            image: 'http://link.to.image',
                          },
                          last_used_at: '2022-11-15T20:22:51Z',
                          last_used_from_addr: '192.0.2.255',
                        },
                        {
                          id: 165433,
                          name: 'orgkey_2',
                          created_at: '2022-11-15T20:12:36Z',
                          created_by: {
                            id: '629982cc-de05-43db-ae16-28f2399c4910',
                            name: 'John Smith',
                            image: 'http://link.to.image',
                          },
                          last_used_at: '2022-11-15T20:15:04Z',
                          last_used_from_addr: '192.0.2.255',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/api_keys',
    describeRoute({
      summary: 'Create an organization API key',
      description:
        'Creates an API key for the specified organization.\nThe `key_name` is a user-specified name for the key.\nThis method returns an `id` and `key`. The `key` is a randomly generated, 64-bit token required to access the Neon API.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      tags: ['Organizations'],
      operationId: 'createOrgApiKey',
      responses: {
        '200': {
          description: 'Created an organization API key',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrgApiKeyCreateResponseSchema)),
              example: {
                id: 165434,
                key: '9v1faketcjbl4sn1013keyd43n2a8qlfakeog8yvp40hx16keyjo1bpds4y2dfms3',
                name: 'orgkey',
                created_at: '2022-11-15T20:13:35Z',
                created_by: '629982cc-de05-43db-ae16-28f2399c4910',
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) })),
    ),
    validator('json', toStandardSchemaV1(OrgApiKeyCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/api_keys/:key_id',
    describeRoute({
      summary: 'Revoke an organization API key',
      description:
        'Revokes the specified organization API key.\nAn API key that is no longer needed can be revoked.\nThis action cannot be reversed.\nYou can obtain `key_id` values by listing the API keys for an organization.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      tags: ['Organizations'],
      operationId: 'revokeOrgApiKey',
      responses: {
        '200': {
          description: 'Revoked the specified organization API key',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrgApiKeyRevokeResponseSchema)),
              example: {
                id: 165435,
                name: 'orgkey',
                created_at: '2022-11-15T20:13:35Z',
                created_by: '629982cc-de05-43db-ae16-28f2399c4910',
                last_used_at: '2022-11-15T20:15:04Z',
                last_used_from_addr: '192.0.2.255',
                revoked: true,
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
          key_id: Codec(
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
    '/organizations/:org_id/members',
    describeRoute({
      summary: 'Get organization members details',
      description: 'Retrieves information about the specified organization members.\n',
      tags: ['Organizations'],
      operationId: 'getOrganizationMembers',
      responses: {
        '200': {
          description: 'Returned information about organization members',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrganizationMembersResponseSchema)),
              example: {
                members: [
                  {
                    member: {
                      id: 'd57833f2-d308-4ede-9d2e-468d9d013d1b',
                      user_id: 'b107d689-6dd2-4c9a-8b9e-0b25e457cf56',
                      org_id: 'my-organization-morning-bread-81040908',
                      role: 'admin',
                      joined_at: '2024-02-23T17:42:25Z',
                    },
                    user: { email: 'user1@email.com' },
                  },
                  {
                    member: {
                      id: '5fee13ac-957b-40cd-8de0-4d494cc28e28',
                      user_id: '6df052ac-ca9a-4321-8963-b6507b2d7dee',
                      org_id: 'my-organization-morning-bread-81040908',
                      role: 'member',
                      joined_at: '2024-02-21T16:42:25Z',
                    },
                    user: { email: 'user2@email.com' },
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/members/:member_id',
    describeRoute({
      summary: 'Get organization member details',
      description: 'Retrieves information about the specified organization member.\n',
      tags: ['Organizations'],
      operationId: 'getOrganizationMember',
      responses: {
        '200': {
          description: 'Returned information about the organization member',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MemberSchema)),
              example: {
                id: 'd57833f2-d308-4ede-9d2e-468d9d013d1b',
                user_id: 'b107d689-6dd2-4c9a-8b9e-0b25e457cf56',
                org_id: 'my-organization-morning-bread-81040908',
                role: 'admin',
                joined_at: '2024-02-23T17:42:25Z',
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
          member_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/members/:member_id',
    describeRoute({
      summary: 'Remove member from the organization',
      description:
        'Remove member from the organization.\nOnly an admin of the organization can perform this action.\nIf another admin is being removed, it will not be allows in case it is the only admin left in the organization.\n',
      tags: ['Organizations'],
      operationId: 'removeOrganizationMember',
      responses: {
        '200': {
          description: 'Removed organization member',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmptyResponseSchema)) },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
          member_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:org_id/members/:member_id',
    describeRoute({
      summary: 'Update the role for an organization member',
      description: 'Only an admin can perform this action.\n',
      tags: ['Organizations'],
      operationId: 'updateOrganizationMember',
      responses: {
        '200': {
          description: 'The updated organization member',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MemberSchema)) } },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
          member_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OrganizationMemberUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/invitations',
    describeRoute({
      summary: 'Get organization invitation details',
      description:
        'Retrieves information about extended invitations for the specified organization\n',
      tags: ['Organizations'],
      operationId: 'getOrganizationInvitations',
      responses: {
        '200': {
          description: 'Returned information about the organization invitations',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrganizationInvitationsResponseSchema)),
              example: {
                invitations: [
                  {
                    id: 'db8faf32-b07f-4b0f-94c8-5c288909f5d3',
                    email: 'invited1@email.com',
                    org_id: 'my-organization-morning-bread-81040908',
                    invited_by: 'some@email.com',
                    role: 'admin',
                    invited_at: '2024-02-23T17:42:25Z',
                  },
                  {
                    id: 'c52f0d22-ebd9-4708-ae44-2872cae49a83',
                    email: 'invited2@email.com',
                    org_id: 'my-organization-morning-bread-81040908',
                    invited_by: 'some@email.com',
                    role: 'member',
                    invited_at: '2024-02-23T12:42:25Z',
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/invitations',
    describeRoute({
      summary: 'Create organization invitations',
      description:
        "Creates invitations for a specific organization.\nIf the invited user has an existing account, they automatically join as a member.\nIf they don't yet have an account, they are invited to create one, after which they become a member.\nEach invited user receives an email notification.\n",
      tags: ['Organizations'],
      operationId: 'createOrganizationInvitations',
      responses: {
        '200': {
          description: 'The created organization invitation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrganizationInvitationsResponseSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) })),
    ),
    validator('json', toStandardSchemaV1(OrganizationInvitesCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints',
    describeRoute({
      summary: 'Get the list of VPC endpoints',
      description:
        'Retrieves the list of VPC endpoints for the specified organization.\nThis endpoint is under active development and its semantics may change in the future.\n',
      tags: ['Organizations'],
      operationId: 'listOrganizationVPCEndpoints',
      responses: {
        '200': {
          description: 'The list of configured VPC endpoint IDs for the specified organization',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VPCEndpointsResponseSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
          region_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    describeRoute({
      summary: 'Retrieve the state of a VPC endpoint configuration',
      description:
        'Retrieves detailed information about the VPC endpoint.\nThis endpoint is under active development and its semantics may change in the future.\n',
      tags: ['Organizations'],
      operationId: 'getOrganizationVPCEndpointDetails',
      responses: {
        '200': {
          description: 'The detailed state of the VPC endpoint',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VPCEndpointDetailsSchema)) },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
          region_id: Type.String(),
          vpc_endpoint_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    describeRoute({
      summary: 'Assign or update a VPC endpoint',
      description:
        'Assigns the specified VPC endpoint to the specified organization\nor updates the existing assignment.\nThis endpoint is under active development and its semantics may change in the future.\n',
      tags: ['Organizations'],
      operationId: 'assignOrganizationVPCEndpoint',
      responses: {
        '200': { description: 'Assigned the specified VPC endpoint to the specified organization' },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
          region_id: Type.String(),
          vpc_endpoint_id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VPCEndpointAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    describeRoute({
      summary: 'Delete a VPC endpoint',
      description:
        'Deletes the specified VPC endpoint from the specified organization.\nThis endpoint is under active development and its semantics may change in the future.\n',
      tags: ['Organizations'],
      operationId: 'deleteOrganizationVPCEndpoint',
      responses: {
        '200': {
          description: 'Deleted the specified VPC endpoint from the specified organization',
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
          region_id: Type.String(),
          vpc_endpoint_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
