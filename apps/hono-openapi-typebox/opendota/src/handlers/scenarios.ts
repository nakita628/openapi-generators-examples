import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ScenarioItemTimingsResponseSchema,
  ScenarioLaneRolesResponseSchema,
  ScenarioMiscResponseSchema,
} from '../components'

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

export const scenariosHandler = new Hono()
  .get(
    '/scenarios/itemTimings',
    describeRoute({
      operationId: 'get_scenarios_item_timings',
      summary: 'GET /scenarios/itemTimings',
      description:
        'Win rates for certain item timings on a hero for items that cost at least 1400 gold',
      tags: ['scenarios'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScenarioItemTimingsResponseSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          item: Type.Optional(Type.String()),
          hero_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scenarios/laneRoles',
    describeRoute({
      operationId: 'get_scenarios_lane_roles',
      summary: 'GET /scenarios/laneRoles',
      description: 'Win rates for heroes in certain lane roles',
      tags: ['scenarios'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScenarioLaneRolesResponseSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          lane_role: Type.Optional(Type.String()),
          hero_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scenarios/misc',
    describeRoute({
      operationId: 'get_scenarios_misc',
      summary: 'GET /scenarios/misc',
      description: 'Miscellaneous team scenarios',
      tags: ['scenarios'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScenarioMiscResponseSchema))),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ scenario: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
