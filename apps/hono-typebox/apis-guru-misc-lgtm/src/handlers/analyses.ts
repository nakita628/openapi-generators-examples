import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const analysesHandler = new Hono()
  .get(
    '/analyses/:analysis-id',
    tbValidator(
      'param',
      Type.Object({
        'analysis-id': Type.String({ pattern: '[a-f0-9]+', minLength: 40, maxLength: 40 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:analysis-id/alerts',
    tbValidator('param', Type.Object({ 'analysis-id': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'sarif-version': Type.Optional(Type.String()),
        'excluded-files': Type.Optional(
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
    '/analyses/:project-id',
    tbValidator(
      'param',
      Type.Object({
        'project-id': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        commit: Type.String(),
        language: Type.Optional(Type.Array(Type.String(), { maxItems: 10 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:project-id/commits/:commit-id',
    tbValidator(
      'param',
      Type.Object({
        'project-id': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'commit-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
