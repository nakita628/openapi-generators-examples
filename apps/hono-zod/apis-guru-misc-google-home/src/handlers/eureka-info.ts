import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eurekaInfoHandler = new Hono().get(
  '/eureka_info',
  sValidator(
    'query',
    z.object({
      params: z
        .string()
        .meta({
          examples: [
            'version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh',
          ],
        }),
      options: z.string().meta({ examples: ['detail,sign'] }),
      nonce: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [1234512345] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
