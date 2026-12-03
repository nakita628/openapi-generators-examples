import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const flowRunsHandler = new Hono()
  .get(
    '/flow-runs',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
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
        flowId: Type.Optional(Type.Array(Type.String())),
        status: Type.Optional(
          Type.Array(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('running'),
                Type.Literal('succeeded'),
                Type.Literal('failed'),
                Type.Literal('canceled'),
                Type.Literal('paused'),
                Type.Literal('suspended'),
                Type.Literal('sleeping'),
              ],
              { description: 'The status of a flow run.' },
            ),
          ),
        ),
        ownerId: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flow-runs',
    tbValidator(
      'json',
      Type.Object({
        flow: Type.String({
          pattern: '\\S',
          description:
            'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
          examples: ['my-workflow-slug/my-flow'],
        }),
        input: Type.Union(
          [
            Type.Array(Type.Any(), {
              description: 'Positional arguments passed to the flow function',
            }),
            Type.Record(Type.String(), Type.Any(), {
              description: 'Named parameters passed to the flow function as keyword arguments',
            }),
          ],
          {
            description:
              'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
          },
        ),
        idempotencyKey: Type.Optional(
          Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId',
    tbValidator('param', Type.Object({ flowRunId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flow-runs/:flowRunId',
    tbValidator('param', Type.Object({ flowRunId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flow-runs/:flowRunId/signals/:channelName',
    tbValidator(
      'param',
      Type.Object({
        channelName: Type.String({ pattern: '^[A-Za-z0-9 ._-]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        payload: Type.Optional(
          Type.Union([
            Type.Any({
              description:
                'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId/steps',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId/steps/:stepSeq',
    tbValidator(
      'param',
      Type.Object({
        stepSeq: Codec(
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
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        stepKey: Type.Optional(Type.String()),
        includeAttempts: Type.Optional(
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
    '/flow-runs/:flowRunId/steps/:stepSeq/attempts/:attempt',
    tbValidator(
      'param',
      Type.Object({
        attempt: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 4294967295,
            () => 'must be <= 4294967295',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
