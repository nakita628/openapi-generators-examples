import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const eventsHandler = new Hono().get(
  '/events',
  describeRoute({
    description:
      'The events resource provides information about road events (e.g. accidents, construction, special events). The response is a list of event elements matching the filtering parameters if any are provided. ',
    responses: { '200': { description: 'List of packages' } },
    summary: 'Lists road events',
    tags: ['resources'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('ALL'), Type.Literal('ACTIVE'), Type.Literal('ARCHIVED')], {
            default: 'ALL',
          }),
        ),
        severity: Type.Optional(Type.String({ default: 'MAJOR' })),
        jurisdiction: Type.Optional(Type.String({ default: 'drivebc.ca' })),
        event_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('CONSTRUCTION'),
              Type.Literal('SPECIAL_EVENT'),
              Type.Literal('INCIDENT'),
              Type.Literal('WEATHER_CONDITION'),
              Type.Literal('ROAD_CONDITION'),
            ],
            { default: 'INCIDENT' },
          ),
        ),
        created: Type.Optional(Type.String({ default: '>2015-09-01T12:00:00Z' })),
        updated: Type.Optional(Type.String({ default: '>2015-09-01T12:00:00Z' })),
        road_name: Type.Optional(Type.String({ default: 'Highway 99' })),
        area_id: Type.Optional(Type.String({ default: 'drivebc.ca/1' })),
        bbox: Type.Optional(Type.String({ default: '-130,48,-116,60' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
