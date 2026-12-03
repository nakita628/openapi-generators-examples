import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  LtiCredentialsCreationSchema,
  OrganizationInvitationCreationSchema,
  UserAdminUpdateSchema,
  UserCreationSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/invitations',
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(
          Type.Union([Type.Literal('user'), Type.Literal('teacher'), Type.Literal('admin')]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next: Type.Optional(Type.String()),
        previous: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/invitations',
    tbValidator('json', OrganizationInvitationCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/invitations/:invitation',
    tbValidator('param', Type.Object({ invitation: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organizations/lti/credentials', (c) => { throw new Error('Not implemented') })
  .post(
    '/organizations/lti/credentials',
    tbValidator('json', LtiCredentialsCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/lti/credentials/:credentials',
    tbValidator('param', Type.Object({ credentials: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/users',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(Type.String()),
        direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        next: Type.Optional(Type.String()),
        previous: Type.Optional(Type.String()),
        role: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('user'), Type.Literal('teacher'), Type.Literal('admin')]),
          ),
        ),
        q: Type.Optional(Type.String()),
        group: Type.Optional(Type.Array(Type.String())),
        noActiveLicense: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        licenseExpirationDate: Type.Optional(Type.Array(Type.String())),
        onlyIds: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/organizations/users', tbValidator('json', UserCreationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/users/count',
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('user'), Type.Literal('teacher'), Type.Literal('admin')]),
          ),
        ),
        q: Type.Optional(Type.String()),
        group: Type.Optional(Type.Array(Type.String())),
        noActiveLicense: Type.Optional(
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
  .put(
    '/organizations/users/:user',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator('json', UserAdminUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/users/:user',
    tbValidator('param', Type.Object({ user: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        convertToIndividual: Type.Optional(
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
