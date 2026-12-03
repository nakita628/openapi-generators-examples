import { t, type UnwrapSchema } from 'elysia'
import {
  DefaultResponseDTOOfPackageSearchDTOSchema,
  GymArticleDetailsDTOSchema,
  MeasureUnitDTOSchema,
  MemberDTOSchema,
} from '../../components/schemas'

export const ApiModel = {
  Article_DeleteQuery: t.Object({
    ArticleId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  Article_UpdateArticleGymDetailsBody: t.Array(GymArticleDetailsDTOSchema),
  Article_GetAddonsQuery: t.Object({
    searchText: t.Optional(t.Union([t.String(), t.Null()])),
    gymIds: t.Optional(t.Union([t.String({ default: '-1' }), t.Null()])),
    type: t.Optional(t.Union([t.String({ default: 'all' }), t.Null()])),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
  }),
  Article_GymArticleDetailsParams: t.Object({
    articleId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    gymId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Article_AddMeasureUnitBody: t.Array(MeasureUnitDTOSchema),
  Article_GetMeasureUnitsQuery: t.Object({ type: t.Optional(t.Union([t.String(), t.Null()])) }),
  Article_SearchQuery: t.Object({
    searchText: t.Optional(t.Union([t.String(), t.Null()])),
    gymId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -1 }),
    ),
    type: t.Optional(t.Union([t.String({ default: 'all' }), t.Null()])),
    orderBy: t.Optional(t.Union([t.String({ default: '1' }), t.Null()])),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    activeStatus: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  Article_UpdateStatusQuery: t.Object({
    ArticleId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    userName: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  Article_getParams: t.Object({
    articleID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Gym_getParams: t.Object({
    gymID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Membership_GetResponse200: t.Array(MemberDTOSchema),
  Membership_PostResponse200: t.Boolean(),
  Package_GetQuery: t.Object({
    packageId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  Package_DeleteQuery: t.Object({
    PackageId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  Package_SearchQuery: t.Object({
    searchText: t.Optional(t.Union([t.String(), t.Null()])),
    gymId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -1 }),
    ),
    type: t.Optional(t.Union([t.String({ default: 'all' }), t.Null()])),
    orderBy: t.Optional(t.Union([t.String({ default: '1' }), t.Null()])),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    activeStatus: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    categoryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -1 }),
    ),
    startpPrice: t.Optional(t.Number({ format: 'decimal', default: 0 })),
    endPrice: t.Optional(t.Number({ format: 'decimal', default: 9999999 })),
    requestSource: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  Package_SearchResponse200: t.Array(DefaultResponseDTOOfPackageSearchDTOSchema),
  Package_UpdateStatusQuery: t.Object({
    packageId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    status: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    userName: t.Optional(t.Union([t.String({ default: 'system' }), t.Null()])),
  }),
  Status_GetQuery: t.Object({ messageId: t.Optional(t.Union([t.String(), t.Null()])) }),
  User_registerUserQuery: t.Object({
    UserId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    AccountNumber: t.Optional(t.Union([t.String(), t.Null()])),
    GymNumber: t.Optional(t.Union([t.String(), t.Null()])),
    ExternalEntityNumber: t.Optional(t.Union([t.String(), t.Null()])),
    Name: t.Optional(t.Union([t.String(), t.Null()])),
    Number: t.Optional(t.Union([t.String(), t.Null()])),
    IntroduceBy: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Guardian: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    TypeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  User_updateUserQuery: t.Object({
    UserId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    AccountNumber: t.Optional(t.Union([t.String(), t.Null()])),
    GymNumber: t.Optional(t.Union([t.String(), t.Null()])),
    ExternalEntityNumber: t.Optional(t.Union([t.String(), t.Null()])),
    Name: t.Optional(t.Union([t.String(), t.Null()])),
    Number: t.Optional(t.Union([t.String(), t.Null()])),
    IntroduceBy: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Guardian: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    TypeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
