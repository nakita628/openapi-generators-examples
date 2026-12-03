import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { GoalRelationshipRequestSchema } from '../components'

export const goalRelationshipsHandler = new Hono()
  .get(
    '/goal_relationships/:goal_relationship_gid',
    tbValidator('param', Type.Object({ goal_relationship_gid: Type.String() })),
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
              Type.Literal('contribution_weight'),
              Type.Literal('resource_subtype'),
              Type.Literal('supported_goal'),
              Type.Literal('supported_goal.name'),
              Type.Literal('supported_goal.owner'),
              Type.Literal('supported_goal.owner.name'),
              Type.Literal('supporting_resource'),
              Type.Literal('supporting_resource.name'),
              Type.Literal('supporting_resource.resource_subtype'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/goal_relationships/:goal_relationship_gid',
    tbValidator('param', Type.Object({ goal_relationship_gid: Type.String() })),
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
              Type.Literal('contribution_weight'),
              Type.Literal('resource_subtype'),
              Type.Literal('supported_goal'),
              Type.Literal('supported_goal.name'),
              Type.Literal('supported_goal.owner'),
              Type.Literal('supported_goal.owner.name'),
              Type.Literal('supporting_resource'),
              Type.Literal('supporting_resource.name'),
              Type.Literal('supporting_resource.resource_subtype'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(GoalRelationshipRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/goal_relationships',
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
        supported_goal: Type.String(),
        resource_subtype: Type.Optional(Type.String()),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contribution_weight'),
              Type.Literal('offset'),
              Type.Literal('path'),
              Type.Literal('resource_subtype'),
              Type.Literal('supported_goal'),
              Type.Literal('supported_goal.name'),
              Type.Literal('supported_goal.owner'),
              Type.Literal('supported_goal.owner.name'),
              Type.Literal('supporting_resource'),
              Type.Literal('supporting_resource.name'),
              Type.Literal('supporting_resource.resource_subtype'),
              Type.Literal('uri'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
