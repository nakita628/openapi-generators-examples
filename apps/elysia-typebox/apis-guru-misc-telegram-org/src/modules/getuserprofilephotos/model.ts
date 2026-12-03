import { t, type UnwrapSchema } from 'elysia'
import { UserProfilePhotosSchema } from '../../components/schemas'

export const GetuserprofilephotosModel = {
  postGetUserProfilePhotosBody: t.Object({
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
        default: 100,
      }),
    ),
    offset: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Sequential number of the first photo to be returned. By default, all photos are returned.',
      }),
    ),
    user_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Unique identifier of the target user',
    }),
  }),
  postGetUserProfilePhotosResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: UserProfilePhotosSchema,
  }),
} as const

export type GetuserprofilephotosModel = {
  [k in keyof typeof GetuserprofilephotosModel]: UnwrapSchema<(typeof GetuserprofilephotosModel)[k]>
}
