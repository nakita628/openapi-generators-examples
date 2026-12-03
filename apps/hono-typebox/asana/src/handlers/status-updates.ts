import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StatusUpdateRequestSchema } from '../components'

export const statusUpdatesHandler = new Hono()
  .get(
    '/status_updates/:status_update_gid',
    tbValidator('param', Type.Object({ status_update_gid: Type.String() })),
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
              Type.Literal('author'),
              Type.Literal('author.name'),
              Type.Literal('created_at'),
              Type.Literal('created_by'),
              Type.Literal('created_by.name'),
              Type.Literal('hearted'),
              Type.Literal('hearts'),
              Type.Literal('hearts.user'),
              Type.Literal('hearts.user.name'),
              Type.Literal('html_text'),
              Type.Literal('liked'),
              Type.Literal('likes'),
              Type.Literal('likes.user'),
              Type.Literal('likes.user.name'),
              Type.Literal('modified_at'),
              Type.Literal('num_hearts'),
              Type.Literal('num_likes'),
              Type.Literal('parent'),
              Type.Literal('parent.name'),
              Type.Literal('parent.resource_subtype'),
              Type.Literal('reaction_summary'),
              Type.Literal('reaction_summary.count'),
              Type.Literal('reaction_summary.emoji_base'),
              Type.Literal('reaction_summary.reacted'),
              Type.Literal('reaction_summary.variant'),
              Type.Literal('resource_subtype'),
              Type.Literal('status_type'),
              Type.Literal('text'),
              Type.Literal('title'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_updates/:status_update_gid',
    tbValidator('param', Type.Object({ status_update_gid: Type.String() })),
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
    '/status_updates',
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
        created_since: Type.Optional(Type.String({ format: 'date-time' })),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('author'),
              Type.Literal('author.name'),
              Type.Literal('created_at'),
              Type.Literal('created_by'),
              Type.Literal('created_by.name'),
              Type.Literal('hearted'),
              Type.Literal('hearts'),
              Type.Literal('hearts.user'),
              Type.Literal('hearts.user.name'),
              Type.Literal('html_text'),
              Type.Literal('liked'),
              Type.Literal('likes'),
              Type.Literal('likes.user'),
              Type.Literal('likes.user.name'),
              Type.Literal('modified_at'),
              Type.Literal('num_hearts'),
              Type.Literal('num_likes'),
              Type.Literal('offset'),
              Type.Literal('parent'),
              Type.Literal('parent.name'),
              Type.Literal('parent.resource_subtype'),
              Type.Literal('path'),
              Type.Literal('reaction_summary'),
              Type.Literal('reaction_summary.count'),
              Type.Literal('reaction_summary.emoji_base'),
              Type.Literal('reaction_summary.reacted'),
              Type.Literal('reaction_summary.variant'),
              Type.Literal('resource_subtype'),
              Type.Literal('status_type'),
              Type.Literal('text'),
              Type.Literal('title'),
              Type.Literal('uri'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_updates',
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
              Type.Literal('author'),
              Type.Literal('author.name'),
              Type.Literal('created_at'),
              Type.Literal('created_by'),
              Type.Literal('created_by.name'),
              Type.Literal('hearted'),
              Type.Literal('hearts'),
              Type.Literal('hearts.user'),
              Type.Literal('hearts.user.name'),
              Type.Literal('html_text'),
              Type.Literal('liked'),
              Type.Literal('likes'),
              Type.Literal('likes.user'),
              Type.Literal('likes.user.name'),
              Type.Literal('modified_at'),
              Type.Literal('num_hearts'),
              Type.Literal('num_likes'),
              Type.Literal('parent'),
              Type.Literal('parent.name'),
              Type.Literal('parent.resource_subtype'),
              Type.Literal('reaction_summary'),
              Type.Literal('reaction_summary.count'),
              Type.Literal('reaction_summary.emoji_base'),
              Type.Literal('reaction_summary.reacted'),
              Type.Literal('reaction_summary.variant'),
              Type.Literal('resource_subtype'),
              Type.Literal('status_type'),
              Type.Literal('text'),
              Type.Literal('title'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(StatusUpdateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
