import { t, type UnwrapSchema } from 'elysia'
import { CheckErrorResponseSchema, CheckResponseSchema } from '../../components/schemas'

export const CheckModel = {
  verifyCheckParams: t.Object({ format: t.UnionEnum(['json', 'xml'], { default: undefined }) }),
  verifyCheckBody: t.Object({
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
    code: t.String({
      minLength: 4,
      maxLength: 6,
      example: '1234',
      description: 'The verification code entered by your user.',
    }),
    ip_address: t.Optional(
      t.String({
        example: '123.0.0.255',
        description: '(This field is no longer used)',
        deprecated: true,
      }),
    ),
    request_id: t.String({
      maxLength: 32,
      example: 'abcdef0123456789abcdef0123456789',
      description:
        'The Verify request to check. This is the `request_id` you received in the response to the Verify request.',
    }),
  }),
  verifyCheckResponse200: t.Union([CheckResponseSchema, CheckErrorResponseSchema]),
} as const

export type CheckModel = { [k in keyof typeof CheckModel]: UnwrapSchema<(typeof CheckModel)[k]> }
