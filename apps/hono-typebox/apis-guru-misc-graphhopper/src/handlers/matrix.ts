import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  MatrixRequestSchema,
  SymmetricalMatrixRequestSchema,
  VehicleProfileIdSchema,
} from '../components'

export const matrixHandler = new Hono()
  .get(
    '/matrix',
    tbValidator(
      'query',
      Type.Object({
        point: Type.Optional(Type.Array(Type.String())),
        from_point: Type.Optional(Type.Array(Type.String())),
        to_point: Type.Optional(Type.Array(Type.String())),
        point_hint: Type.Optional(Type.Array(Type.String())),
        from_point_hint: Type.Optional(Type.Array(Type.String())),
        to_point_hint: Type.Optional(Type.Array(Type.String())),
        snap_prevention: Type.Optional(Type.Array(Type.String())),
        curbside: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('any'), Type.Literal('right'), Type.Literal('left')]),
          ),
        ),
        from_curbside: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('any'), Type.Literal('right'), Type.Literal('left')]),
          ),
        ),
        to_curbside: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('any'), Type.Literal('right'), Type.Literal('left')]),
          ),
        ),
        out_array: Type.Optional(Type.Array(Type.String())),
        vehicle: Type.Optional(VehicleProfileIdSchema),
        fail_fast: Type.Optional(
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
        turn_costs: Type.Optional(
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
    '/matrix',
    tbValidator('json', Type.Union([MatrixRequestSchema, SymmetricalMatrixRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/matrix/calculate',
    tbValidator('json', Type.Union([MatrixRequestSchema, SymmetricalMatrixRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/matrix/solution/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
