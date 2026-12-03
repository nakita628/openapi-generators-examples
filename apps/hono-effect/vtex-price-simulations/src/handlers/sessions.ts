import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const sessionsHandler = new Hono().post(
  '/sessions/',
  sValidator(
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
  sValidator(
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
