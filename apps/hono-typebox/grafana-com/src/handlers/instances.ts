import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateServiceAccountBodySchema,
  CreateServiceAccountTokenBodySchema,
  PostInstancesRequestSchema,
  PostInstanceRequestSchema,
  PostInstancePluginsRequestSchema,
  PostInstancePluginRequestSchema,
} from '../components'

export const instancesHandler = new Hono()
  .get(
    '/instances',
    tbValidator(
      'query',
      Type.Object({
        cluster: Type.Optional(Type.String()),
        clusterIdIn: Type.Optional(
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
        cursor: Type.Optional(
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
        direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        hosted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        id: Type.Optional(Type.String()),
        idIn: Type.Optional(Type.String()),
        idMin: Type.Optional(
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
        includeLabels: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includePromCurrentActiveSeries: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        labels: Type.Optional(Type.Array(Type.String())),
        name: Type.Optional(Type.String()),
        nameIn: Type.Optional(Type.String()),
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
        orgId: Type.Optional(Type.String()),
        orgIdIn: Type.Optional(Type.String()),
        orgSlug: Type.Optional(Type.String()),
        orgSlugIn: Type.Optional(Type.String()),
        page: Type.Optional(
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
        pageSize: Type.Optional(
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
        plan: Type.Optional(Type.String()),
        planIn: Type.Optional(Type.String()),
        planNot: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        regionIn: Type.Optional(Type.Array(Type.String())),
        slug: Type.Optional(Type.String()),
        slugIn: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        updatedOrCreatedAtMin: Type.Optional(Type.String({ format: 'date-time' })),
        url: Type.Optional(Type.String()),
        version: Type.Optional(Type.String()),
        versionIn: Type.Optional(Type.Array(Type.String())),
        versionNot: Type.Optional(Type.String()),
        versionNotIn: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances',
    tbValidator('header', Type.Object({ 'x-request-id': Type.String() })),
    tbValidator('json', PostInstancesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId',
    tbValidator('param', Type.Object({ instanceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        config: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId',
    tbValidator('param', Type.Object({ instanceId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-request-id': Type.String() })),
    tbValidator('json', PostInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId',
    tbValidator('param', Type.Object({ instanceId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-request-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/plugins',
    tbValidator('param', Type.Object({ instanceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        orderBy: Type.Optional(
          Type.Union([
            Type.Literal('instanceId'),
            Type.Literal('pluginId'),
            Type.Literal('pluginSlug'),
            Type.Literal('pluginName'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/plugins',
    tbValidator('param', Type.Object({ instanceId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-request-id': Type.String() })),
    tbValidator('json', PostInstancePluginsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    tbValidator('param', Type.Object({ instanceId: Type.String(), pluginSlugOrId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    tbValidator('param', Type.Object({ instanceId: Type.String(), pluginSlugOrId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-request-id': Type.String() })),
    tbValidator('json', PostInstancePluginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    tbValidator('param', Type.Object({ instanceId: Type.String(), pluginSlugOrId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        noRestart: Type.Optional(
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
    tbValidator('header', Type.Object({ 'x-request-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/readiness',
    tbValidator('param', Type.Object({ instanceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/connections',
    tbValidator(
      'param',
      Type.Object({ instanceId: Type.String({ description: 'id or slug of the instance' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts',
    tbValidator(
      'param',
      Type.Object({ instanceId: Type.String({ description: 'id or slug of the instance' }) }),
    ),
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    tbValidator('json', CreateServiceAccountBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/search',
    tbValidator(
      'param',
      Type.Object({ instanceId: Type.String({ description: 'id or slug of the instance' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        perpage: Type.Optional(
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
        page: Type.Optional(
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
        query: Type.Optional(
          Type.String({ description: 'filter by service account name or login' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId',
    tbValidator(
      'param',
      Type.Object({
        instanceId: Type.String({ description: 'id or slug of the instance' }),
        serviceAccountId: Type.String({ description: 'id of the service account' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId',
    tbValidator(
      'param',
      Type.Object({
        instanceId: Type.String({ description: 'id or slug of the instance' }),
        serviceAccountId: Type.String({ description: 'id of the service account' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    tbValidator(
      'param',
      Type.Object({
        instanceId: Type.String({ description: 'id or slug of the instance' }),
        serviceAccountId: Type.String({ description: 'id of the service account' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    tbValidator(
      'param',
      Type.Object({
        instanceId: Type.String({ description: 'id or slug of the instance' }),
        serviceAccountId: Type.String({ description: 'id of the service account' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    tbValidator('json', CreateServiceAccountTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens/:tokenId',
    tbValidator(
      'param',
      Type.Object({
        instanceId: Type.String({ description: 'id or slug of the instance' }),
        serviceAccountId: Type.String({ description: 'id of the service account' }),
        tokenId: Type.String({ description: 'id of the service account token' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/users',
    tbValidator(
      'param',
      Type.Object({ instanceId: Type.String({ description: 'id or slug of the instance' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        active: Type.Optional(
          Type.String({
            description:
              'only return users seen in the last month, ignored when activeSince is set',
          }),
        ),
        activeSince: Type.Optional(
          Type.String({ description: 'only return users seen since this timestamp' }),
        ),
        includeInternal: Type.Optional(
          Type.String({ description: 'include Grafana Labs internal users' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
