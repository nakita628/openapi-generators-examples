import { t, type UnwrapSchema } from 'elysia'

export const ArtifactModel = {
  uploadArtifactQuery: t.Object({ mainArtifact: t.Boolean() }),
  uploadArtifactBody: t.Form(
    { file: t.File({ description: 'The artifact to upload' }) },
    {
      description:
        'Artifact to be imported by Microcks.\nThis structure represents a mime-multipart file upload (as specified here: https://swagger.io/docs/specification/describing-request-body/file-upload/)',
    },
  ),
} as const

export type ArtifactModel = {
  [k in keyof typeof ArtifactModel]: UnwrapSchema<(typeof ArtifactModel)[k]>
}
