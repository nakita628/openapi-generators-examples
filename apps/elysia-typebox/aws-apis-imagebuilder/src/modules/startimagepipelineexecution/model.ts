import { t, type UnwrapSchema } from 'elysia'

export const StartimagepipelineexecutionModel = {
  StartImagePipelineExecutionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartImagePipelineExecutionBody: t.Object({
    imagePipelineArn: t.String({
      pattern: '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline/[a-z0-9-_]+$',
      description:
        'The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke.',
    }),
    clientToken: t.String({
      minLength: 1,
      maxLength: 36,
      description: 'The idempotency token used to make this request idempotent.',
    }),
  }),
} as const

export type StartimagepipelineexecutionModel = {
  [k in keyof typeof StartimagepipelineexecutionModel]: UnwrapSchema<
    (typeof StartimagepipelineexecutionModel)[k]
  >
}
