import { t, type UnwrapSchema } from 'elysia'
import { ControlErrorResponseSchema, ControlResponseSchema } from '../../components/schemas'

export const ControlModel = {
  verifyControlParams: t.Object({ format: t.UnionEnum(['json', 'xml'], { default: undefined }) }),
  verifyControlBody: t.Object({
    api_key: t.String({
      example: 'abcd1234',
      description:
        'You can find your API key in your [account dashboard](https://dashboard.nexmo.com)',
    }),
    api_secret: t.String({
      example: 'Sup3rS3cr3t!!',
      description:
        'You can find your API secret in your [account dashboard](https://dashboard.nexmo.com)',
    }),
    cmd: t.UnionEnum(['cancel', 'trigger_next_event'], {
      example: 'cancel',
      description:
        'The possible commands are `cancel` to request cancellation of the verification process, or `trigger_next_event` to advance  to the next verification event (if any). Cancellation is only possible 30 seconds after the start of the verification request and before the second event (either TTS or SMS) has taken place.',
      default: undefined,
    }),
    request_id: t.String({
      example: 'abcdef0123456789abcdef0123456789',
      description: 'The `request_id` you received in the response to the Verify request.',
    }),
  }),
  verifyControlResponse200: t.Union([ControlResponseSchema, ControlErrorResponseSchema]),
} as const

export type ControlModel = {
  [k in keyof typeof ControlModel]: UnwrapSchema<(typeof ControlModel)[k]>
}
