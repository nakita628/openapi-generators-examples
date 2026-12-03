import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -1,
              () => 'must be >= -1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
        page: Type.Optional(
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
        groupBy: Type.Optional(Type.Array(Type.String())),
        export: Type.Optional(
          Type.Union([
            Type.Literal('csv'),
            Type.Literal('csv_utf8'),
            Type.Literal('json'),
            Type.Literal('xml'),
            Type.Literal('yaml'),
          ]),
        ),
        backlink: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        meta: Type.Optional(
          Type.Union([
            Type.String(),
            Type.Array(Type.Union([Type.Literal('total_count'), Type.Literal('filter_count')])),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles',
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(Type.String({ description: 'Description of the role.' })),
        enforce_tfa: Type.Optional(
          Type.Boolean({ description: 'Whether or not this role enforces the use of 2FA.' }),
        ),
        external_id: Type.Optional(
          Type.String({ description: 'ID used with external services in SCIM.' }),
        ),
        ip_access: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Array of IP addresses that are allowed to connect to the API as a user of this role.',
          }),
        ),
        module_listing: Type.Optional(
          Type.String({ description: 'Custom override for the admin app module bar navigation.' }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Name of the role.', examples: ['Interns'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/roles', (c) => { throw new Error('Not implemented') })
  .patch(
    '/roles',
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -1,
              () => 'must be >= -1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
        page: Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        keys: Type.Optional(Type.Array(Type.String())),
        data: Type.Optional(
          Type.Object({
            description: Type.Optional(Type.String({ description: 'Description of the role.' })),
            enforce_tfa: Type.Optional(
              Type.Boolean({ description: 'Whether or not this role enforces the use of 2FA.' }),
            ),
            external_id: Type.Optional(
              Type.String({ description: 'ID used with external services in SCIM.' }),
            ),
            ip_access: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Array of IP addresses that are allowed to connect to the API as a user of this role.',
              }),
            ),
            module_listing: Type.Optional(
              Type.String({
                description: 'Custom override for the admin app module bar navigation.',
              }),
            ),
            name: Type.Optional(
              Type.String({ description: 'Name of the role.', examples: ['Interns'] }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roles/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(Type.String({ description: 'Description of the role.' })),
        enforce_tfa: Type.Optional(
          Type.Boolean({ description: 'Whether or not this role enforces the use of 2FA.' }),
        ),
        external_id: Type.Optional(
          Type.String({ description: 'ID used with external services in SCIM.' }),
        ),
        ip_access: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Array of IP addresses that are allowed to connect to the API as a user of this role.',
          }),
        ),
        module_listing: Type.Optional(
          Type.String({ description: 'Custom override for the admin app module bar navigation.' }),
        ),
        name: Type.Optional(Type.String({ description: 'Name of the role.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
