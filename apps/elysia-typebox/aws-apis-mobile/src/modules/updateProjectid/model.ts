import { t, type UnwrapSchema } from 'elysia'

export const UpdateProjectidModel = {
  UpdateProjectQuery: t.Object({
    projectId: t.String({ description: ' Unique project identifier. ' }),
  }),
  UpdateProjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateProjectBody: t.Object({
    contents: t.Optional(t.String({ description: ' Binary file data. ' })),
  }),
} as const

export type UpdateProjectidModel = {
  [k in keyof typeof UpdateProjectidModel]: UnwrapSchema<(typeof UpdateProjectidModel)[k]>
}
