import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const specsHandler = new Hono()
  .get(
    '/specs/car/auto-complete',
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.Optional(Type.String()),
        field: Type.Union([
          Type.Literal('make'),
          Type.Literal('model'),
          Type.Literal('trim'),
          Type.Literal('body_type'),
          Type.Literal('body_subtype'),
          Type.Literal('vehicle_type'),
          Type.Literal('transmission'),
          Type.Literal('drivetrain'),
          Type.Literal('fuel_type'),
          Type.Literal('engine'),
          Type.Literal('engine_size'),
          Type.Literal('engine_block'),
        ]),
        input: Type.String(),
        year: Type.Optional(Type.String({ minLength: 4 })),
        make: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        trim: Type.Optional(Type.String()),
        body_type: Type.Optional(Type.String()),
        body_subtype: Type.Optional(Type.String()),
        vehicle_type: Type.Optional(Type.String()),
        transmission: Type.Optional(Type.String()),
        drivetrain: Type.Optional(Type.String()),
        fuel_type: Type.Optional(Type.String()),
        engine: Type.Optional(Type.String()),
        engine_size: Type.Optional(Type.String()),
        engine_block: Type.Optional(Type.String()),
        ignore_case: Type.Optional(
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
        facet_min_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '1',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
    '/specs/car/terms',
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.Optional(Type.String()),
        field: Type.String(),
        year: Type.Optional(Type.String({ minLength: 4 })),
        make: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        trim: Type.Optional(Type.String()),
        body_type: Type.Optional(Type.String()),
        body_subtype: Type.Optional(Type.String()),
        vehicle_type: Type.Optional(Type.String()),
        transmission: Type.Optional(Type.String()),
        drivetrain: Type.Optional(Type.String()),
        fuel_type: Type.Optional(Type.String()),
        engine: Type.Optional(Type.String()),
        engine_size: Type.Optional(Type.String()),
        engine_block: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
