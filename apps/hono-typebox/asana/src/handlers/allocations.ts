import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AllocationRequestSchema } from '../components'

export const allocationsHandler = new Hono()
  .get(
    '/allocations/:allocation_gid',
    tbValidator('param', Type.Object({ allocation_gid: Type.String() })),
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
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('created_by'),
              Type.Literal('created_by.name'),
              Type.Literal('effort'),
              Type.Literal('effort.type'),
              Type.Literal('effort.value'),
              Type.Literal('end_date'),
              Type.Literal('parent'),
              Type.Literal('parent.name'),
              Type.Literal('parent.resource_subtype'),
              Type.Literal('resource_subtype'),
              Type.Literal('start_date'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/allocations/:allocation_gid',
    tbValidator('param', Type.Object({ allocation_gid: Type.String() })),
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
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('created_by'),
              Type.Literal('created_by.name'),
              Type.Literal('effort'),
              Type.Literal('effort.type'),
              Type.Literal('effort.value'),
              Type.Literal('end_date'),
              Type.Literal('parent'),
              Type.Literal('parent.name'),
              Type.Literal('parent.resource_subtype'),
              Type.Literal('resource_subtype'),
              Type.Literal('start_date'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(AllocationRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/allocations/:allocation_gid',
    tbValidator('param', Type.Object({ allocation_gid: Type.String() })),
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
    '/allocations',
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
        parent: Type.Optional(Type.String()),
        assignee: Type.Optional(Type.String()),
        workspace: Type.Optional(Type.String()),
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
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('created_by'),
              Type.Literal('created_by.name'),
              Type.Literal('effort'),
              Type.Literal('effort.type'),
              Type.Literal('effort.value'),
              Type.Literal('end_date'),
              Type.Literal('offset'),
              Type.Literal('parent'),
              Type.Literal('parent.name'),
              Type.Literal('parent.resource_subtype'),
              Type.Literal('path'),
              Type.Literal('resource_subtype'),
              Type.Literal('start_date'),
              Type.Literal('uri'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/allocations',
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
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('created_by'),
              Type.Literal('created_by.name'),
              Type.Literal('effort'),
              Type.Literal('effort.type'),
              Type.Literal('effort.value'),
              Type.Literal('end_date'),
              Type.Literal('parent'),
              Type.Literal('parent.name'),
              Type.Literal('parent.resource_subtype'),
              Type.Literal('resource_subtype'),
              Type.Literal('start_date'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        data: Type.Optional(
          Type.Intersect([
            AllocationRequestSchema,
            Type.Object({}, { required: ['assignee', 'end_date', 'parent', 'start_date'] }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
