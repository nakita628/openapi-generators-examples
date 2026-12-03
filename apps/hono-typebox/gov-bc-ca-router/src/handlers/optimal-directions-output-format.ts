import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const optimalDirectionsOutputFormatHandler = new Hono()
  .get(
    '/optimalDirections.:outputFormat',
    tbValidator(
      'param',
      Type.Object({
        outputFormat: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('kml'), Type.Literal('html')], {
            default: 'json',
          }),
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        points: Type.String(),
        outputSRS: Type.Optional(
          Type.Union(
            [
              Type.Literal(4326),
              Type.Literal(4269),
              Type.Literal(3005),
              Type.Literal(26907),
              Type.Literal(26908),
              Type.Literal(26909),
              Type.Literal(26910),
              Type.Literal(26911),
            ],
            { default: 4326 },
          ),
        ),
        criteria: Type.Optional(
          Type.Union([Type.Literal('shortest'), Type.Literal('fastest')], { default: 'shortest' }),
        ),
        distanceUnit: Type.Optional(
          Type.Union([Type.Literal('km'), Type.Literal('mi')], { default: 'km' }),
        ),
        roundTrip: Type.Optional(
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
        departure: Type.Optional(Type.String({ format: 'date-time' })),
        correctSide: Type.Optional(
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
        disable: Type.Optional(Type.String({ default: 'sc,tf,ev,td' })),
        routeDescription: Type.Optional(Type.String({ default: 'Routing results' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/optimalDirections.:outputFormat',
    tbValidator(
      'param',
      Type.Object({
        outputFormat: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('kml'), Type.Literal('html')], {
            default: 'json',
          }),
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        points: Type.String(),
        outputSRS: Type.Optional(
          Type.Union(
            [
              Type.Literal(4326),
              Type.Literal(4269),
              Type.Literal(3005),
              Type.Literal(26907),
              Type.Literal(26908),
              Type.Literal(26909),
              Type.Literal(26910),
              Type.Literal(26911),
            ],
            { default: 4326 },
          ),
        ),
        criteria: Type.Optional(
          Type.Union([Type.Literal('shortest'), Type.Literal('fastest')], { default: 'shortest' }),
        ),
        distanceUnit: Type.Optional(
          Type.Union([Type.Literal('km'), Type.Literal('mi')], { default: 'km' }),
        ),
        roundTrip: Type.Optional(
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
        departure: Type.Optional(Type.String({ format: 'date-time' })),
        correctSide: Type.Optional(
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
        disable: Type.Optional(Type.String({ default: 'sc,tf,ev,td' })),
        routeDescription: Type.Optional(Type.String({ default: 'Routing results' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
