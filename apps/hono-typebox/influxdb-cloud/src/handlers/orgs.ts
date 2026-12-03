import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  PostOrganizationRequestSchema,
  PatchOrganizationRequestSchema,
  SecretsSchema,
  SecretKeysSchema,
  AddResourceMemberRequestBodySchema,
} from '../components'

export const orgsHandler = new Hono()
  .get(
    '/orgs',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
        descending: Type.Optional(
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
        org: Type.Optional(Type.String()),
        orgID: Type.Optional(Type.String()),
        userID: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs',
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', PostOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID',
    tbValidator('param', Type.Object({ orgID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID',
    tbValidator('param', Type.Object({ orgID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:orgID',
    tbValidator('param', Type.Object({ orgID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', PatchOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/secrets',
    tbValidator('param', Type.Object({ orgID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:orgID/secrets',
    tbValidator('param', Type.Object({ orgID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', SecretsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/members',
    tbValidator('param', Type.Object({ orgID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/members',
    tbValidator('param', Type.Object({ orgID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/members/:userID',
    tbValidator('param', Type.Object({ userID: Type.String(), orgID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/owners',
    tbValidator('param', Type.Object({ orgID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/owners',
    tbValidator('param', Type.Object({ orgID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/owners/:userID',
    tbValidator('param', Type.Object({ userID: Type.String(), orgID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/secrets/delete',
    tbValidator('param', Type.Object({ orgID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', SecretKeysSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/secrets/:secretID',
    tbValidator('param', Type.Object({ orgID: Type.String(), secretID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/limits',
    tbValidator('param', Type.Object({ orgID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/usage',
    tbValidator('param', Type.Object({ orgID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        stop: Type.Optional(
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
        raw: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
