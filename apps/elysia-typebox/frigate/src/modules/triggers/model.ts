import { t, type UnwrapSchema } from 'elysia'

export const TriggersModel = {
  get_triggers_status_triggers_status__camera_name__getParams: t.Object({
    camera_name: t.String({ title: 'Camera Name' }),
  }),
  get_triggers_status_triggers_status__camera_name__getResponse200: t.Object(
    {},
    { title: 'Response Get Triggers Status Triggers Status  Camera Name Get' },
  ),
} as const

export type TriggersModel = {
  [k in keyof typeof TriggersModel]: UnwrapSchema<(typeof TriggersModel)[k]>
}
