import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuditRecordResponseSchemaSchema,
  IpAllowListSchema,
  IpAllowListUpdateSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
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

export const ipAllowListsHandler = new Hono()
  .get(
    '/ip_allow_lists',
    describeRoute({
      tags: ['IP Allow Lists'],
      summary: 'List IP allow lists',
      operationId: 'listIpAllowLists',
      description:
        'Return all IP allow lists for the account.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.read`\n',
      responses: {
        '200': {
          description: 'IP allow lists retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ip_allow_lists: Type.Array(IpAllowListSchema, { maxItems: 1 }) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Example response',
                  value: {
                    ip_allow_lists: [
                      {
                        id: 'AGIS47HYOV6BDODBTMQKMPQPHU',
                        type: 'ip_allow_list',
                        state: 'enabled',
                        cidr_entries: [
                          { cidr: '192.168.1.0/24', description: 'Office VPN' },
                          { cidr: '10.0.0.0/24', description: 'Data Center' },
                        ],
                        targets: [
                          { type: 'surface', value: 'web' },
                          { type: 'surface', value: 'mobile' },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ip_allow_lists',
    describeRoute({
      tags: ['IP Allow Lists'],
      summary: 'Create an IP allow list',
      operationId: 'createIpAllowList',
      description:
        "Create the account's IP allow list.\n\n`targets` is required. A `400` is returned when `targets` is missing or empty, contains duplicates, or contains a value other than `web` or `mobile`.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.write`\n",
      responses: {
        '201': {
          description: 'IP allow list created.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ ip_allow_list: IpAllowListSchema })),
              ),
              examples: { response: { $ref: '#/components/examples/IpAllowListResponse' } },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ ip_allow_list: IpAllowListSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ip_allow_lists/:id',
    describeRoute({
      tags: ['IP Allow Lists'],
      summary: 'Get an IP allow list',
      operationId: 'getIpAllowList',
      description:
        'Return the IP allow list with the given `id`.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.read`\n',
      responses: {
        '200': {
          description: 'IP allow list retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ ip_allow_list: IpAllowListSchema })),
              ),
              examples: { response: { $ref: '#/components/examples/IpAllowListResponse' } },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ip_allow_lists/:id',
    describeRoute({
      tags: ['IP Allow Lists'],
      summary: 'Update an IP allow list',
      operationId: 'updateIpAllowList',
      description:
        'Update the IP allow list with the given `id`. Updates are applied per field: any field omitted from the request body is left unchanged, and a provided `cidr_entries` or `targets` array fully replaces the existing one.\n\nA `400` is returned when `targets` is empty, contains duplicates, or contains a value other than `web` or `mobile`.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.write`\n',
      responses: {
        '200': {
          description: 'IP allow list updated successfully.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ ip_allow_list: IpAllowListSchema })),
              ),
              examples: { response: { $ref: '#/components/examples/IpAllowListResponse' } },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ ip_allow_list: IpAllowListUpdateSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ip_allow_lists/:id',
    describeRoute({
      tags: ['IP Allow Lists'],
      summary: 'Delete an IP allow list',
      operationId: 'deleteIpAllowList',
      description:
        'Delete the IP allow list with the given `id`. Subsequent `GET` and `PUT` requests for the same `id` will return `404`. The list is no longer enforced once deleted.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.write`\n',
      responses: {
        '204': { description: 'IP allow list deleted successfully. No response body.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ip_allow_lists/:id/audit/records',
    describeRoute({
      tags: ['IP Allow Lists'],
      operationId: 'listIpAllowListAuditRecords',
      summary: 'List audit records for an IP allow list',
      description:
        'The response will include audit records with changes that are made to the given IP allow list.\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      responses: {
        '200': {
          description: 'Records matching the query criteria.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuditRecordResponseSchemaSchema)),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    records: [
                      {
                        id: 'kRm-tyP',
                        action: 'delete',
                        actors: [{ id: 'P8AC329', type: 'api_key_reference' }],
                        details: {
                          fields: [],
                          references: [],
                          resource: {
                            id: 'B2KTPSXM5L42BFCNYJ73HRDQML',
                            type: 'ip_allow_list_reference',
                          },
                        },
                        execution_context: { request_id: '4e8c2a1f9b3d7e6c5a8b2c9d1e4f7a3b' },
                        execution_time: '2026-04-20T18:09:47.563218Z',
                        method: { type: 'api_token' },
                        root_resource: {
                          id: 'B2KTPSXM5L42BFCNYJ73HRDQML',
                          type: 'ip_allow_list_reference',
                        },
                      },
                      {
                        id: 'xQ4nVbS',
                        action: 'update',
                        actors: [{ id: 'P8AC329', type: 'api_key_reference' }],
                        details: {
                          fields: [{ name: 'state', value: 'enabled', before_value: 'disabled' }],
                          references: [],
                          resource: {
                            id: 'B2KTPSXM5L42BFCNYJ73HRDQML',
                            type: 'ip_allow_list_reference',
                          },
                        },
                        execution_context: { request_id: '7b3a9c1d2e5f8a4b6c9d0e1f2a3b4c5d' },
                        execution_time: '2026-04-16T09:51:33.207614Z',
                        method: { type: 'api_token' },
                        root_resource: {
                          id: 'B2KTPSXM5L42BFCNYJ73HRDQML',
                          type: 'ip_allow_list_reference',
                        },
                      },
                      {
                        id: 'Hf8-zEm',
                        action: 'create',
                        actors: [{ id: 'P8AC329', type: 'api_key_reference' }],
                        details: {
                          fields: [{ name: 'state', value: 'disabled', before_value: null }],
                          references: [
                            {
                              name: 'cidr_entries',
                              added: [
                                {
                                  id: '192.0.2.0/24',
                                  summary: 'Example Office Network',
                                  type: 'cidr_entry',
                                },
                              ],
                              removed: [],
                            },
                          ],
                          resource: {
                            id: 'B2KTPSXM5L42BFCNYJ73HRDQML',
                            type: 'ip_allow_list_reference',
                          },
                        },
                        execution_context: { request_id: '2c9d1e4f7a3b6c5a8b2c9d1e4f7a3b6c' },
                        execution_time: '2026-04-15T14:22:18.412903Z',
                        method: { type: 'api_token' },
                        root_resource: {
                          id: 'B2KTPSXM5L42BFCNYJ73HRDQML',
                          type: 'ip_allow_list_reference',
                        },
                      },
                    ],
                    limit: 10,
                    next_cursor: null,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          since: Type.Optional(Type.String({ format: 'date-time' })),
          until: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
