import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/cloud/shares',
    tbValidator(
      'header',
      Type.Object({
        'ocs-apirequest': Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        remote: Type.Optional(
          Type.Union([
            Type.String({ description: 'Address of the remote', default: null }),
            Type.Null(),
          ]),
        ),
        token: Type.Optional(
          Type.Union([
            Type.String({ description: 'Shared secret between servers', default: null }),
            Type.Null(),
          ]),
        ),
        name: Type.Optional(
          Type.Union([
            Type.String({ description: 'Name of the shared resource', default: null }),
            Type.Null(),
          ]),
        ),
        owner: Type.Optional(
          Type.Union([
            Type.String({ description: 'Display name of the receiver', default: null }),
            Type.Null(),
          ]),
        ),
        sharedBy: Type.Optional(
          Type.Union([
            Type.String({ description: 'Display name of the sender', default: null }),
            Type.Null(),
          ]),
        ),
        shareWith: Type.Optional(
          Type.Union([
            Type.String({ description: 'ID of the user that receives the share', default: null }),
            Type.Null(),
          ]),
        ),
        remoteId: Type.Optional(
          Type.Union([
            Type.String({ description: 'ID of the remote', default: null }),
            Type.Null(),
          ]),
        ),
        sharedByFederatedId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Federated ID of the sender', default: null }),
            Type.Null(),
          ]),
        ),
        ownerFederatedId: Type.Optional(
          Type.Union([
            Type.String({ description: 'Federated ID of the receiver', default: null }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/reshare',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'ocs-apirequest': Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        token: Type.Optional(
          Type.Union([
            Type.String({ description: 'Shared secret between servers', default: null }),
            Type.Null(),
          ]),
        ),
        shareWith: Type.Optional(
          Type.Union([
            Type.String({ description: 'ID of the user that receives the share', default: null }),
            Type.Null(),
          ]),
        ),
        remoteId: Type.Optional(
          Type.Union([Type.Integer({ description: 'ID of the remote', default: 0 }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/permissions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'ocs-apirequest': Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        token: Type.Optional(
          Type.Union([
            Type.String({ description: 'Shared secret between servers', default: null }),
            Type.Null(),
          ]),
        ),
        permissions: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'New permissions', default: null }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/accept',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'ocs-apirequest': Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        token: Type.Optional(
          Type.Union([
            Type.String({ description: 'Shared secret between servers', default: null }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/decline',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'ocs-apirequest': Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        token: Type.Optional(
          Type.Union([
            Type.String({ description: 'Shared secret between servers', default: null }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/unshare',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'ocs-apirequest': Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        token: Type.Optional(
          Type.Union([
            Type.String({ description: 'Shared secret between servers', default: null }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/revoke',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'ocs-apirequest': Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        token: Type.Optional(
          Type.Union([
            Type.String({ description: 'Shared secret between servers', default: null }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/move',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?\\d+$' }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'ocs-apirequest': Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        token: Type.Optional(
          Type.Union([
            Type.String({ description: 'Shared secret between servers', default: null }),
            Type.Null(),
          ]),
        ),
        remote: Type.Optional(
          Type.Union([
            Type.String({ description: 'Address of the remote', default: null }),
            Type.Null(),
          ]),
        ),
        remote_id: Type.Optional(
          Type.Union([
            Type.String({ description: 'ID of the remote', default: null }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
