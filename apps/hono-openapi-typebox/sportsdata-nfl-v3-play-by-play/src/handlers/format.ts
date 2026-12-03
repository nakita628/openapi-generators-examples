import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PlayByPlaySchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const formatHandler = new Hono()
  .get(
    '/:format/PlayByPlay/:season/:week/:hometeam',
    describeRoute({
      operationId: 'PlayByPlay',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlayByPlaySchema)) },
          },
          description: '',
        },
      },
      summary: 'Play By Play',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          season: Type.String(),
          week: Type.String(),
          hometeam: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayByPlayDelta/:season/:week/:minutes',
    describeRoute({
      operationId: 'PlayByPlayDelta',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayByPlaySchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Play By Play Delta',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          season: Type.String(),
          week: Type.String(),
          minutes: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedPlayByPlay/:numberofplays',
    describeRoute({
      description:
        'Gets simulated live play-by-play of NFL games, covering the Conference Championship games on January 21, 2018.',
      operationId: 'PlayByPlaySimulation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayByPlaySchema))),
            },
          },
          description: '',
        },
      },
      summary: 'Play By Play Simulation',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
          ),
          numberofplays: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
