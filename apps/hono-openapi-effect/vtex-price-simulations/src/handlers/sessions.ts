import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const sessionsHandler = new Hono().post(
  '/sessions/',
  describeRoute({
    description:
      'Updates the Order Configuration. You should use this route every time you edit a configuration value',
    responses: { '200': { content: { 'application/json': { schema: {} } }, description: 'OK' } },
    summary: 'Update Order Configuration',
    tags: ['Session Management'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        public: Schema.Struct({
          customSessionKeys: Schema.Struct({
            value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
              description: 'Order Configuration criteria',
            }),
          })
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed({ value: '{"state":"ES","orderType":"res"}' }),
              ),
            )
            .annotate({
              description: 'Contains every schema criteria. This is a serialized JSON object',
            }),
        }).annotate({ description: 'Object to register session criteria' }),
      }).annotate({ description: '' }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
