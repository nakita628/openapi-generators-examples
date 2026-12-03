import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const entityTypeHandler = new Hono()
  .post(
    '/:entity_type/:id/change_tags',
    tbValidator(
      'param',
      Type.Object({
        entity_type: Type.Union([
          Type.Literal('users'),
          Type.Literal('teams'),
          Type.Literal('escalation_policies'),
        ]),
        id: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          add: Type.Optional(
            Type.Array(
              Type.Object({
                type: Type.Union([Type.Literal('tag'), Type.Literal('tag_reference')]),
                label: Type.Optional(
                  Type.String({
                    maxLength: 191,
                    description: 'The label of the tag. Should be used when type is "tag".',
                  }),
                ),
                id: Type.Optional(
                  Type.String({
                    description: 'The id of the tag. Should be used when type is "tag_reference".',
                    readOnly: true,
                  }),
                ),
              }),
              {
                description:
                  'Array of tags and/or tag references to add to the entity.\nFor elements with type `tag_reference`, the tag with the corresponding `id` is added to the entity.\nFor elements with type `tag`, if there is an existing tag with the given\nlabel that tag is added to the entity. If there is no existing tag with that label and the user has permission\nto create tags, a new tag is created with that label and assigned to the entity.\n',
              },
            ),
          ),
          remove: Type.Optional(
            Type.Array(
              Type.Object({
                type: Type.Literal('tag_reference'),
                id: Type.String({ description: 'The id of the tag', readOnly: true }),
              }),
              { description: 'Array of tag references to remove from the entity.' },
            ),
          ),
        },
        { description: 'Tags to add to or remove from the entity.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:entity_type/:id/tags',
    tbValidator(
      'param',
      Type.Object({
        entity_type: Type.Union([
          Type.Literal('users'),
          Type.Literal('teams'),
          Type.Literal('escalation_policies'),
        ]),
        id: Type.String(),
      }),
    ),
    tbValidator(
      'query',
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
        offset: Type.Optional(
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
        total: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
