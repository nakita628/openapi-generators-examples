import { t, type UnwrapSchema } from 'elysia'

export const EurekaInfoModel = {
  EurekaInfoQuery: t.Object({
    params: t.String({
      example:
        'version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh',
    }),
    options: t.String({ example: 'detail,sign' }),
    nonce: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1234512345,
    }),
  }),
} as const

export type EurekaInfoModel = {
  [k in keyof typeof EurekaInfoModel]: UnwrapSchema<(typeof EurekaInfoModel)[k]>
}
