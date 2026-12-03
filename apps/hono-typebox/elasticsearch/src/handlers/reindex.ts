import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesScriptSchema,
  TypesWaitForActiveShardOptionsSchema,
  TypesTaskIdSchema,
  TypesConflictsSchema,
  TypesSlicesCalculationSchema,
  GlobalReindexDestinationSchema,
  GlobalReindexSourceSchema,
  TasksTypesGroupBySchema,
} from '../components'

export const reindexHandler = new Hono()
  .post(
    '/_reindex/:task_id/_cancel',
    tbValidator('param', Type.Object({ task_id: TypesTaskIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        wait_for_completion: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_reindex/:task_id',
    tbValidator('param', Type.Object({ task_id: TypesTaskIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        wait_for_completion: Type.Optional(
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
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_reindex',
    tbValidator(
      'query',
      Type.Object({
        detailed: Type.Optional(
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
  .post(
    '/_reindex',
    tbValidator(
      'query',
      Type.Object({
        refresh: Type.Optional(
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
        requests_per_second: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '-1',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        scroll: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '5m' })),
        slices: Type.Optional(
          Type.Intersect(
            [
              Type.Union(
                [
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  TypesSlicesCalculationSchema,
                ],
                { description: 'Slices configuration used to parallelize a process.' },
              ),
            ],
            { default: '1' },
          ),
        ),
        max_docs: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '1m' })),
        wait_for_active_shards: Type.Optional(
          Type.Intersect(
            [
              Type.Union([
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                TypesWaitForActiveShardOptionsSchema,
              ]),
            ],
            { default: '1' },
          ),
        ),
        wait_for_completion: Type.Optional(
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
        require_alias: Type.Optional(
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
      'json',
      Type.Object({
        conflicts: Type.Optional(
          Type.Intersect([TypesConflictsSchema], {
            default: 'abort',
            description: 'Indicates whether to continue reindexing even when there are conflicts.',
          }),
        ),
        dest: GlobalReindexDestinationSchema,
        max_docs: Type.Optional(
          Type.Number({
            description:
              'The maximum number of documents to reindex.\nBy default, all documents are reindexed.\nIf it is a value less then or equal to `scroll_size`, a scroll will not be used to retrieve the results for the operation.\n\nIf `conflicts` is set to `proceed`, the reindex operation could attempt to reindex more documents from the source than `max_docs` until it has successfully indexed `max_docs` documents into the target or it has gone through every document in the source query.',
          }),
        ),
        script: Type.Optional(TypesScriptSchema),
        source: GlobalReindexSourceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_reindex/:task_id/_rethrottle',
    tbValidator('param', Type.Object({ task_id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        requests_per_second: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        group_by: Type.Optional(Type.Intersect([TasksTypesGroupBySchema], { default: 'nodes' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
