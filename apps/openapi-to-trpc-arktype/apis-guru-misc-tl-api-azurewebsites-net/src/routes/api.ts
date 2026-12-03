import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArticleDTOSchema,
  DefaultResponseDTOOfArticleDTOSchema,
  DefaultResponseDTOOfBooleanSchema,
  DefaultResponseDTOOfGymDTOSchema,
  DefaultResponseDTOOfIntegerSchema,
  DefaultResponseDTOOfListOfArticleSearchDTOSchema,
  DefaultResponseDTOOfPackageDTOSchema,
  DefaultResponseDTOOfPackageSearchDTOSchema,
  DefaultResponseDTOOfStatusDTOSchema,
  GymArticleDetailsDTOSchema,
  LoginDTOSchema,
  MeasureUnitDTOSchema,
  MemberDTOSchema,
  MessageStatusSchema,
  PackageDTOSchema,
  TestDTOSchema,
  UserDTOSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  putApiArticle: t.procedure
    .input(ArticleDTOSchema)
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticle: t.procedure
    .input(ArticleDTOSchema)
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiArticle: t.procedure
    .input(type({ 'ArticleId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(DefaultResponseDTOOfIntegerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticleArticleGymDetails: t.procedure
    .input(type(GymArticleDetailsDTOSchema).array())
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleGetAddons: t.procedure
    .input(
      type({
        'searchText?': 'string | null',
        'gymIds?': 'string | null',
        'type?': 'string | null',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(DefaultResponseDTOOfListOfArticleSearchDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleGymArticleArticleIdGymId: t.procedure
    .input(
      type({
        articleId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        gymId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(GymArticleDetailsDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticleMeasureUnit: t.procedure
    .input(type(MeasureUnitDTOSchema).array())
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleMeasureUnits: t.procedure
    .input(type({ 'type?': 'string | null' }))
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleRevenueAccounts: t.procedure
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleSearch: t.procedure
    .input(
      type({
        'searchText?': 'string | null',
        'gymId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'type?': 'string | null',
        'orderBy?': 'string | null',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'activeStatus?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(DefaultResponseDTOOfListOfArticleSearchDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticleUpdateStatus: t.procedure
    .input(
      type({
        'ArticleId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userName?': 'string | null',
      }),
    )
    .output(DefaultResponseDTOOfIntegerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticleArticleID: t.procedure
    .input(type({ articleID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(DefaultResponseDTOOfArticleDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthLogin: t.procedure.input(LoginDTOSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiGymGymID: t.procedure
    .input(type({ gymID: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(DefaultResponseDTOOfGymDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembership: t.procedure.output(type(MemberDTOSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiMembership: t.procedure
    .input(MemberDTOSchema)
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPackage: t.procedure
    .input(type({ 'packageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(DefaultResponseDTOOfPackageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPackage: t.procedure
    .input(PackageDTOSchema)
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPackage: t.procedure
    .input(PackageDTOSchema)
    .output(DefaultResponseDTOOfStatusDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPackage: t.procedure
    .input(type({ 'PackageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(DefaultResponseDTOOfBooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPackageSearch: t.procedure
    .input(
      type({
        'searchText?': 'string | null',
        'gymId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'type?': 'string | null',
        'orderBy?': 'string | null',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'activeStatus?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'categoryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'startpPrice?': 'number',
        'endPrice?': 'number',
        'requestSource?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(DefaultResponseDTOOfPackageSearchDTOSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPackageUpdateStatus: t.procedure
    .input(
      type({
        'packageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userName?': 'string | null',
      }),
    )
    .output(DefaultResponseDTOOfBooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatus: t.procedure
    .input(type({ 'messageId?': 'string | null' }))
    .output(MessageStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTest: t.procedure.output(TestDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUser: t.procedure.output(UserDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserRegisterUser: t.procedure
    .input(
      type({
        'UserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'AccountNumber?': 'string | null',
        'GymNumber?': 'string | null',
        'ExternalEntityNumber?': 'string | null',
        'Name?': 'string | null',
        'Number?': 'string | null',
        'IntroduceBy?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Guardian?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'TypeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserUpdateuser: t.procedure
    .input(
      type({
        'UserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'AccountNumber?': 'string | null',
        'GymNumber?': 'string | null',
        'ExternalEntityNumber?': 'string | null',
        'Name?': 'string | null',
        'Number?': 'string | null',
        'IntroduceBy?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Guardian?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'TypeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
