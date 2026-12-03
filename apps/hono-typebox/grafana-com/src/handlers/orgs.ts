import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  PostOrgMembersRequestSchema,
  PostOrgMemberRequestSchema,
  UpdateOrgSettingsRequestSchema,
} from '../components'

export const orgsHandler = new Hono()
  .get(
    '/orgs/:orgSlugOrId/billed-usage',
    tbValidator('param', Type.Object({ orgSlugOrId: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlugOrId/billed-usage-history',
    tbValidator('param', Type.Object({ orgSlugOrId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlug/instances',
    tbValidator('param', Type.Object({ orgSlug: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/orgs/:slugOrId', tbValidator('param', Type.Object({ slugOrId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/orgs/:slugOrId/check-visibility',
    tbValidator('param', Type.Object({ slugOrId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members',
    tbValidator('param', Type.Object({ slugOrId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        billing: Type.Optional(Type.String()),
        direction: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        privacy: Type.Optional(Type.String()),
        privacyIn: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members',
    tbValidator('param', Type.Object({ slugOrId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-request-id': Type.String() })),
    tbValidator('json', PostOrgMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members/:usernameOrId',
    tbValidator('param', Type.Object({ slugOrId: Type.String(), usernameOrId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members/:usernameOrId',
    tbValidator('param', Type.Object({ slugOrId: Type.String(), usernameOrId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-request-id': Type.String() })),
    tbValidator('json', PostOrgMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:slugOrId/members/:usernameOrId',
    tbValidator('param', Type.Object({ slugOrId: Type.String(), usernameOrId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-request-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/settings',
    tbValidator('param', Type.Object({ slugOrId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/settings',
    tbValidator('param', Type.Object({ slugOrId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-request-id': Type.String() })),
    tbValidator('json', UpdateOrgSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
