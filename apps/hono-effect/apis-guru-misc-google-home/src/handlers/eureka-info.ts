import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const eurekaInfoHandler = new Hono().get(
  '/eureka_info',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        params: Schema.String.annotate({
          jsonSchemaExamples: [
            'version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh',
          ],
        }),
        options: Schema.String.annotate({ jsonSchemaExamples: ['detail,sign'] }),
        nonce: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [1234512345] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
