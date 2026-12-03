import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { HTTPValidationErrorSchema, SpeakerInfoSchema } from '../components'

export const singerInfoHandler = new Hono().get(
  '/singer_info',
  describeRoute({
    tags: ['話者情報'],
    summary:
      'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
    operationId: 'singer_info',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(SpeakerInfoSchema)) },
        },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        speaker_uuid: Schema.String,
        resource_format: Schema.Literals(['base64', 'url']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('base64')),
        ),
        core_version: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
