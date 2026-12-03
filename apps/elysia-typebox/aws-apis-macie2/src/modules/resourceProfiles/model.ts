import { t, type UnwrapSchema } from 'elysia'
import { SuppressDataIdentifierSchema } from '../../components/schemas'

export const ResourceProfilesModel = {
  ListResourceProfileArtifactsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    resourceArn: t.String(),
  }),
  ListResourceProfileArtifactsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListResourceProfileDetectionsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 25 })),
    nextToken: t.Optional(t.String()),
    resourceArn: t.String(),
  }),
  ListResourceProfileDetectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateResourceProfileDetectionsQuery: t.Object({ resourceArn: t.String() }),
  UpdateResourceProfileDetectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateResourceProfileDetectionsBody: t.Object({
    suppressDataIdentifiers: t.Optional(
      t.Array(SuppressDataIdentifierSchema, {
        description:
          "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
      }),
    ),
  }),
} as const

export type ResourceProfilesModel = {
  [k in keyof typeof ResourceProfilesModel]: UnwrapSchema<(typeof ResourceProfilesModel)[k]>
}
