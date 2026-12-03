import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const eurekaInfoHandler = new Hono().get(
  '/eureka_info',
  tbValidator(
    'query',
    Type.Object({
      params: Type.String({
        examples: [
          'version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh',
        ],
      }),
      options: Type.String({ examples: ['detail,sign'] }),
      nonce: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
