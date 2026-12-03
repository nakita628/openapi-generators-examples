import { t, type UnwrapSchema } from 'elysia'

export const GetimagepipelineImagepipelinearnModel = {
  GetImagePipelineQuery: t.Object({
    imagePipelineArn: t.String({
      pattern: '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline/[a-z0-9-_]+$',
    }),
  }),
  GetImagePipelineHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type GetimagepipelineImagepipelinearnModel = {
  [k in keyof typeof GetimagepipelineImagepipelinearnModel]: UnwrapSchema<
    (typeof GetimagepipelineImagepipelinearnModel)[k]
  >
}
