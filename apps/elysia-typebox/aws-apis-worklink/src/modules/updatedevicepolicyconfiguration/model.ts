import { t, type UnwrapSchema } from 'elysia'

export const UpdatedevicepolicyconfigurationModel = {
  UpdateDevicePolicyConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDevicePolicyConfigurationBody: t.Object({
    FleetArn: t.String({ minLength: 20, maxLength: 2048, description: 'The ARN of the fleet.' }),
    DeviceCaCertificate: t.Optional(
      t.String({
        pattern:
          '(-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}\\u000D?\\u000A)*-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?',
        minLength: 1,
        maxLength: 32768,
        description:
          'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
      }),
    ),
  }),
} as const

export type UpdatedevicepolicyconfigurationModel = {
  [k in keyof typeof UpdatedevicepolicyconfigurationModel]: UnwrapSchema<
    (typeof UpdatedevicepolicyconfigurationModel)[k]
  >
}
