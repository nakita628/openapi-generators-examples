import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const attachmentsHandler = new Hono()
  .get(
    '/attachments/:attachment_gid',
    tbValidator('param', Type.Object({ attachment_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('connected_to_app'),
              Type.Literal('created_at'),
              Type.Literal('download_url'),
              Type.Literal('host'),
              Type.Literal('name'),
              Type.Literal('parent'),
              Type.Literal('parent.created_by'),
              Type.Literal('parent.name'),
              Type.Literal('parent.resource_subtype'),
              Type.Literal('permanent_url'),
              Type.Literal('resource_subtype'),
              Type.Literal('size'),
              Type.Literal('view_url'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/attachments/:attachment_gid',
    tbValidator('param', Type.Object({ attachment_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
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
  .get(
    '/attachments',
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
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
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
        offset: Type.Optional(Type.String()),
        parent: Type.String(),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('connected_to_app'),
              Type.Literal('created_at'),
              Type.Literal('download_url'),
              Type.Literal('host'),
              Type.Literal('name'),
              Type.Literal('offset'),
              Type.Literal('parent'),
              Type.Literal('parent.created_by'),
              Type.Literal('parent.name'),
              Type.Literal('parent.resource_subtype'),
              Type.Literal('path'),
              Type.Literal('permanent_url'),
              Type.Literal('resource_subtype'),
              Type.Literal('size'),
              Type.Literal('uri'),
              Type.Literal('view_url'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attachments',
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('connected_to_app'),
              Type.Literal('created_at'),
              Type.Literal('download_url'),
              Type.Literal('host'),
              Type.Literal('name'),
              Type.Literal('parent'),
              Type.Literal('parent.created_by'),
              Type.Literal('parent.name'),
              Type.Literal('parent.resource_subtype'),
              Type.Literal('permanent_url'),
              Type.Literal('resource_subtype'),
              Type.Literal('size'),
              Type.Literal('view_url'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        resource_subtype: Type.Optional(
          Type.Union([Type.Literal('asana'), Type.Literal('external')], {
            description:
              'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
            examples: ['external'],
          }),
        ),
        file: Type.Optional(Type.String({ description: 'Required for `asana` attachments.\n' })),
        parent: Type.String({
          description:
            'Required identifier of the parent task, project, or project_brief, as a string.\n',
        }),
        url: Type.Optional(
          Type.String({
            description:
              'The URL of the external resource being attached. Required for attachments of type `external`.\n',
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'The name of the external resource being attached. Required for attachments of type `external`.\n',
          }),
        ),
        connect_to_app: Type.Optional(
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
