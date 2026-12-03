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

export const sessionsHandler = new Hono().get(
  '/sessions/data_series',
  describeRoute({
    description:
      'This endpoint allows you to retrieve a series of the number of sessions for your app over a designated time period.\n\n### Components Used\n- [Segment Identifier](https://www.braze.com/docs/api/identifier_types/)\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) point in time - as ISO 8601 extended when unit is "hour" and as ISO 8601 date when unit is "day",\n            "sessions" : (int)\n        },\n        ...\n    ]\n}\n```',
    operationId: 'appSessionsByTime',
    responses: { '200': { description: '' } },
    summary: 'App Sessions by Time',
    tags: ['Export', 'Session Analytics'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        length: Type.Optional(Type.String({ examples: ['14'] })),
        unit: Type.Optional(Type.String({ examples: ['day'] })),
        ending_at: Type.Optional(Type.String({ examples: ['2018-06-28T23:59:59-5:00'] })),
        app_id: Type.Optional(Type.String({ examples: ['{{app_identifier}}'] })),
        segment_id: Type.Optional(Type.String({ examples: ['{{segment_identifier}}'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
