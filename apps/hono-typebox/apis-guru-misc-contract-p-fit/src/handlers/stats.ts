import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const statsHandler = new Hono()
  .get(
    '/stats/usage',
    tbValidator(
      'query',
      Type.Object({
        inbox_id: Type.Optional(Type.String()),
        start_date: Type.Optional(Type.String({ default: '2023-01-31T13:36:39' })),
        end_date: Type.Optional(Type.String({ default: '2023-03-02T13:36:39' })),
        excel_output: Type.Optional(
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
  .get(
    '/stats/:inbox_id',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        field_name: Type.Optional(Type.String()),
        start_date: Type.Optional(Type.String({ format: 'date-time' })),
        end_date: Type.Optional(Type.String({ format: 'date-time' })),
        version_name: Type.Optional(Type.String({ pattern: '^[A-z0-9_-]+$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/automation_blockers',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(
          Type.String({ format: 'date-time', default: '2023-02-02T13:36:39.252495' }),
        ),
        end_date: Type.Optional(
          Type.String({ format: 'date-time', default: '2023-03-02T13:36:39.252527' }),
        ),
        version_name: Type.Optional(
          Type.String({ pattern: '^[A-z0-9_-]+$', default: 'predicted' }),
        ),
        include_detail: Type.Optional(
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
    '/stats/:inbox_id/blue_dots',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        end_date: Type.Optional(
          Type.String({ format: 'date-time', default: '2023-03-02T13:36:39.250962' }),
        ),
        fields_to_exclude: Type.Optional(
          Type.String({ description: 'gross_amount,due_date', default: '' }),
        ),
        level: Type.Optional(
          Type.String({ description: 'possible values: file, field', default: 'file' }),
        ),
        option_level_fields: Type.Optional(
          Type.String({ description: 'invoice,receipt', default: '' }),
        ),
        start_date: Type.Optional(
          Type.String({ format: 'date-time', default: '2023-02-02T13:36:39.250933' }),
        ),
        version_name: Type.Optional(
          Type.String({
            pattern: '^[A-z0-9_-]+$',
            description: 'provide the version name to evaluate',
            default: 'submitted',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/evaluated_versions',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(
          Type.String({ format: 'date-time', default: '2023-02-02T13:36:39.251355' }),
        ),
        end_date: Type.Optional(
          Type.String({ format: 'date-time', default: '2023-03-02T13:36:39.251385' }),
        ),
        filter_versions: Type.Optional(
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
        last_one_only: Type.Optional(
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
        version_name: Type.Optional(Type.String({ pattern: '^[A-z0-9_-]+$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/processing',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(
          Type.String({ format: 'date-time', default: '2023-02-02T13:36:39.251761' }),
        ),
        end_date: Type.Optional(
          Type.String({ format: 'date-time', default: '2023-03-02T13:36:39.251794' }),
        ),
        group_by: Type.Optional(Type.String({ default: 'pages' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/volume',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(
          Type.String({ format: 'date-time', default: '2023-02-02T13:36:39.252098' }),
        ),
        end_date: Type.Optional(
          Type.String({ format: 'date-time', default: '2023-03-02T13:36:39.252127' }),
        ),
        status: Type.Optional(Type.String({ default: 'to_review' })),
        user: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:scope/accuracy',
    tbValidator('param', Type.Object({ scope: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(
          Type.String({ format: 'date-time', default: '2023-02-02T13:36:39.250494' }),
        ),
        end_date: Type.Optional(
          Type.String({ format: 'date-time', default: '2023-03-02T13:36:39.250527' }),
        ),
        stp_files_only: Type.Optional(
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
        stp_fields_only: Type.Optional(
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
        version_name: Type.Optional(Type.String({ pattern: '^[A-z0-9_-]+$' })),
        filter_by: Type.Optional(Type.String({ pattern: '^[A-z0-9_-]+$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:scope/stp',
    tbValidator('param', Type.Object({ scope: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(
          Type.String({ format: 'date-time', default: '2023-02-02T13:36:39.250021' }),
        ),
        end_date: Type.Optional(
          Type.String({ format: 'date-time', default: '2023-03-02T13:36:39.250091' }),
        ),
        version_name: Type.Optional(
          Type.String({ pattern: '^[A-z0-9_-]+$', default: 'predicted' }),
        ),
        filter_by: Type.Optional(Type.String({ pattern: '^[A-z0-9_-]+$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
