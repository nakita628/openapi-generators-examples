import { t, type UnwrapSchema } from 'elysia'
import {
  LearnerResponseSchema,
  OfferingMetadataResponseSchema,
  UserBadgeSchema,
} from '../../components/schemas'

export const UsersModel = {
  getUsersAllProgressQuery: t.Object({
    $top: t.Optional(t.String({ default: '50' })),
    $orderby: t.Optional(t.String()),
    $filter: t.Optional(t.String()),
  }),
  getUsersAllProgressResponse200: t.Object({
    data: t.Optional(
      t.Object({ progress: t.Optional(t.Array(LearnerResponseSchema, { title: 'Learners' })) }),
    ),
    top: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getUsersByUserEmailParams: t.Object({ userEmail: t.String({ format: 'email' }) }),
  patchUsersByUserEmailParams: t.Object({ userEmail: t.String({ format: 'email' }) }),
  getUsersByUserEmailBadgesParams: t.Object({ userEmail: t.String({ format: 'email' }) }),
  getUsersByUserEmailBadgesResponse200: t.Array(UserBadgeSchema, { title: 'Badges' }),
  postUsersByUserEmailInviteEmailParams: t.Object({ userEmail: t.String({ format: 'email' }) }),
  getUsersByUserEmailOfferingsParams: t.Object({ userEmail: t.String({ format: 'email' }) }),
  getUsersByUserEmailOfferingsResponse200: t.Array(OfferingMetadataResponseSchema, {
    title: 'Offerings',
  }),
  postUsersByUserEmailOfferingsParams: t.Object({ userEmail: t.String({ format: 'email' }) }),
  postUsersByUserEmailOfferingsBody: t.Array(t.String()),
  postUsersByUserEmailOfferingsResponse200: t.Array(OfferingMetadataResponseSchema, {
    title: 'Offerings',
  }),
  getUsersByUserEmailOfferingsByOfferingIdProgressParams: t.Object({
    userEmail: t.String({ format: 'email' }),
    offeringId: t.String(),
  }),
  getUsersByUserEmailOfferingsByOfferingIdProgressResponse200: t.Object({
    completion: t.Optional(t.String()),
    email: t.Optional(t.String()),
    firstName: t.Optional(t.String()),
    id: t.Optional(t.String()),
    lastName: t.Optional(t.String()),
  }),
  postUsersByUserEmailPermissionsByPermissionNameParams: t.Object({
    userEmail: t.String({ format: 'email' }),
    permissionName: t.UnionEnum(['builder', 'manager'], { default: undefined }),
  }),
  getUsersByUserEmailProgressParams: t.Object({ userEmail: t.String({ format: 'email' }) }),
  putUsersByUserEmailSuspendParams: t.Object({ userEmail: t.String({ format: 'email' }) }),
  patchUsersByUserEmailTransferParams: t.Object({ userEmail: t.String({ format: 'email' }) }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
