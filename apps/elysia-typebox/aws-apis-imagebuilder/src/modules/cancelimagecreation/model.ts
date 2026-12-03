import { t, type UnwrapSchema } from 'elysia'

export const CancelimagecreationModel = {
  CancelImageCreationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelImageCreationBody: t.Object({
    imageBuildVersionArn: t.String({
      pattern:
        '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+$',
      description:
        'The Amazon Resource Name (ARN) of the image that you want to cancel creation for.',
    }),
    clientToken: t.String({
      minLength: 1,
      maxLength: 36,
      description:
        'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
    }),
  }),
} as const

export type CancelimagecreationModel = {
  [k in keyof typeof CancelimagecreationModel]: UnwrapSchema<(typeof CancelimagecreationModel)[k]>
}
