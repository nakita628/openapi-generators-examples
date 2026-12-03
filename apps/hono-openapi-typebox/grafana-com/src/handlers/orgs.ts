import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorConflictSchema,
  ErrorForbiddenSchema,
  ErrorInvalidCredentialsSchema,
  ErrorNotFoundSchema,
  ErrorServiceUnavailableSchema,
  FormattedApiOrgPublicSchema,
  FormattedApiOrgSettingsSchema,
  FormattedOrgMembershipSchema,
  OrgBilledUsageHistorySchema,
  OrgMemberListResponseSchema,
  GetInstances200ResponseSchema,
  GetOrgBilledUsage200ResponseSchema,
  PostOrgMembersRequestSchema,
  PostOrgMemberRequestSchema,
  UpdateOrgSettingsRequestSchema,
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

export const orgsHandler = new Hono()
  .get(
    '/orgs/:orgSlugOrId/billed-usage',
    describeRoute({
      operationId: 'getOrgBilledUsage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetOrgBilledUsage200ResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: "Retrieve an org's billed usage for a specific month",
      tags: ['orgs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgSlugOrId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          month: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          year: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          format: Type.Optional(Type.Literal('csv')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlugOrId/billed-usage-history',
    describeRoute({
      operationId: 'getOrgBilledUsageHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrgBilledUsageHistorySchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: "Retrieve an org's billed usage items for the last 12 months",
      tags: ['orgs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgSlugOrId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlug/instances',
    describeRoute({
      operationId: 'getOrgInstances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetInstances200ResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get the list of instances belonging to the org',
      tags: ['orgs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgSlug: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cluster: Type.Optional(Type.String()),
          direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          id: Type.Optional(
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
          idIn: Type.Optional(
            Type.Array(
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
          ),
          name: Type.Optional(Type.String()),
          nameIn: Type.Optional(Type.Array(Type.String())),
          orderBy: Type.Optional(
            Type.Union([
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('version'),
              Type.Literal('createdAt'),
              Type.Literal('runningVersion'),
              Type.Literal('billingActiveUsers'),
              Type.Literal('billingGrafanaActiveUsers'),
              Type.Literal('billingOnCallActiveUsers'),
              Type.Literal('currentActiveUsers'),
              Type.Literal('currentActiveAdminUsers'),
              Type.Literal('currentActiveEditorUsers'),
              Type.Literal('currentActiveViewerUsers'),
            ]),
          ),
          plan: Type.Optional(
            Type.Union([
              Type.Literal('free'),
              Type.Literal('free-trial'),
              Type.Literal('gcloud'),
              Type.Literal('enterprise'),
              Type.Literal('advanced'),
              Type.Literal('payg'),
              Type.Literal('fedramp'),
              Type.Literal('trial'),
              Type.Literal('logsdemo'),
              Type.Literal('starter'),
              Type.Literal('starter-prom'),
              Type.Literal('basic'),
              Type.Literal('basic-prom'),
              Type.Literal('bundled'),
              Type.Literal('fog'),
            ]),
          ),
          planIn: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('free'),
                Type.Literal('free-trial'),
                Type.Literal('gcloud'),
                Type.Literal('enterprise'),
                Type.Literal('advanced'),
                Type.Literal('payg'),
                Type.Literal('fedramp'),
                Type.Literal('trial'),
                Type.Literal('logsdemo'),
                Type.Literal('starter'),
                Type.Literal('starter-prom'),
                Type.Literal('basic'),
                Type.Literal('basic-prom'),
                Type.Literal('bundled'),
                Type.Literal('fog'),
              ]),
            ),
          ),
          planNot: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
          slugIn: Type.Optional(Type.Array(Type.String())),
          url: Type.Optional(Type.String()),
          urlIn: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId',
    describeRoute({
      operationId: 'getOrg',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedApiOrgPublicSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['orgs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slugOrId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/check-visibility',
    describeRoute({
      description: 'Check visibility of the org',
      operationId: 'checkOrgVisibility',
      responses: {
        '200': { description: 'OK' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['orgs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slugOrId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members',
    describeRoute({
      operationId: 'getOrgMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrgMemberListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['orgs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slugOrId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          billing: Type.Optional(Type.String()),
          direction: Type.Optional(Type.String()),
          orderBy: Type.Optional(Type.String()),
          privacy: Type.Optional(Type.String()),
          privacyIn: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members',
    describeRoute({
      operationId: 'postOrgMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedOrgMembershipSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorServiceUnavailableSchema)),
            },
          },
          description: 'Service is currently unavailable',
        },
      },
      tags: ['orgs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slugOrId: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    validator('json', toStandardSchemaV1(PostOrgMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members/:usernameOrId',
    describeRoute({
      operationId: 'getOrgMember',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedOrgMembershipSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['orgs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ slugOrId: Type.String(), usernameOrId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members/:usernameOrId',
    describeRoute({
      operationId: 'postOrgMember',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedOrgMembershipSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorServiceUnavailableSchema)),
            },
          },
          description: 'Service is currently unavailable',
        },
      },
      tags: ['orgs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ slugOrId: Type.String(), usernameOrId: Type.String() })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    validator('json', toStandardSchemaV1(PostOrgMemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:slugOrId/members/:usernameOrId',
    describeRoute({
      operationId: 'deleteOrgMember',
      responses: {
        '200': { description: 'OK' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorServiceUnavailableSchema)),
            },
          },
          description: 'Service is currently unavailable',
        },
      },
      tags: ['orgs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ slugOrId: Type.String(), usernameOrId: Type.String() })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/settings',
    describeRoute({
      operationId: 'getOrgSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedApiOrgSettingsSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get org settings',
      tags: ['orgs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slugOrId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/settings',
    describeRoute({
      operationId: 'updateOrgSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedApiOrgSettingsSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorServiceUnavailableSchema)),
            },
          },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Update org settings',
      tags: ['orgs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slugOrId: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateOrgSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
