import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const eurekaInfoHandler = new Hono().get(
  '/eureka_info',
  sValidator(
    'query',
    v.object({
      params: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh',
          ],
        }),
      ),
      options: v.pipe(v.string(), v.metadata({ examples: ['detail,sign'] })),
      nonce: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [1234512345] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
