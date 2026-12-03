import { Elysia, t } from 'elysia'
import {
  ApiExceptionSchema,
  ApiResponseSchema,
  ArticleDTOSchema,
  ArticleSearchDTOSchema,
  DefaultResponseDTOOfArticleDTOSchema,
  DefaultResponseDTOOfBooleanSchema,
  DefaultResponseDTOOfGymDTOSchema,
  DefaultResponseDTOOfIntegerSchema,
  DefaultResponseDTOOfListOfArticleSearchDTOSchema,
  DefaultResponseDTOOfListOfPackageSearchDTOSchema,
  DefaultResponseDTOOfPackageDTOSchema,
  DefaultResponseDTOOfPackageSearchDTOSchema,
  DefaultResponseDTOOfStatusDTOSchema,
  DefaultResponseDTOOfStringSchema,
  ExceptionSchema,
  GymArticleDetailsDTOSchema,
  GymDTOSchema,
  LoginDTOSchema,
  MeasureUnitDTOSchema,
  MemberDTOSchema,
  MessageStatusSchema,
  PackageDTOSchema,
  PackageItemDTOSchema,
  PackageSearchDTOSchema,
  ProblemDetailsSchema,
  StatusDTOSchema,
  TestDTOSchema,
  UserDTOSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ApiException: ApiExceptionSchema,
    ApiResponse: ApiResponseSchema,
    ArticleDTO: ArticleDTOSchema,
    ArticleSearchDTO: ArticleSearchDTOSchema,
    DefaultResponseDTOOfArticleDTO: DefaultResponseDTOOfArticleDTOSchema,
    DefaultResponseDTOOfBoolean: DefaultResponseDTOOfBooleanSchema,
    DefaultResponseDTOOfGymDTO: DefaultResponseDTOOfGymDTOSchema,
    DefaultResponseDTOOfInteger: DefaultResponseDTOOfIntegerSchema,
    DefaultResponseDTOOfListOfArticleSearchDTO: DefaultResponseDTOOfListOfArticleSearchDTOSchema,
    DefaultResponseDTOOfListOfPackageSearchDTO: DefaultResponseDTOOfListOfPackageSearchDTOSchema,
    DefaultResponseDTOOfPackageDTO: DefaultResponseDTOOfPackageDTOSchema,
    DefaultResponseDTOOfPackageSearchDTO: DefaultResponseDTOOfPackageSearchDTOSchema,
    DefaultResponseDTOOfStatusDTO: DefaultResponseDTOOfStatusDTOSchema,
    DefaultResponseDTOOfString: DefaultResponseDTOOfStringSchema,
    Exception: ExceptionSchema,
    GymArticleDetailsDTO: GymArticleDetailsDTOSchema,
    GymDTO: GymDTOSchema,
    LoginDTO: LoginDTOSchema,
    MeasureUnitDTO: MeasureUnitDTOSchema,
    MemberDTO: MemberDTOSchema,
    MessageStatus: MessageStatusSchema,
    PackageDTO: PackageDTOSchema,
    PackageItemDTO: PackageItemDTOSchema,
    PackageSearchDTO: PackageSearchDTOSchema,
    ProblemDetails: ProblemDetailsSchema,
    StatusDTO: StatusDTOSchema,
    TestDTO: TestDTOSchema,
    UserDTO: UserDTOSchema,
    ValidationError: ValidationErrorSchema,
  })
  .put('/api/Article', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ArticleDTO',
    response: { 202: 'DefaultResponseDTOOfStatusDTO', 500: 'ApiException' },
    detail: {
      tags: ['Article'],
      summary: 'update existing article\n            ',
      operationId: 'Article_Put',
    },
  })
  .post('/api/Article', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ArticleDTO',
    response: { 202: 'DefaultResponseDTOOfStatusDTO', 500: 'ApiResponse' },
    detail: {
      tags: ['Article'],
      summary: 'Add new article\n            ',
      operationId: 'Article_Post',
    },
  })
  .delete('/api/Article', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Article_DeleteQuery,
    response: {
      200: 'DefaultResponseDTOOfInteger',
      404: 'DefaultResponseDTOOfInteger',
      500: 'ApiException',
    },
    detail: {
      tags: ['Article'],
      summary: 'Delete article from the system\n            ',
      operationId: 'Article_Delete',
    },
  })
  .put('/api/Article/ArticleGymDetails', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.Article_UpdateArticleGymDetailsBody,
    response: { 202: 'DefaultResponseDTOOfStatusDTO', 500: 'ApiResponse' },
    detail: {
      tags: ['Article'],
      summary: 'Add article details that associate with a Gym\n            ',
      operationId: 'Article_UpdateArticleGymDetails',
    },
  })
  .get('/api/Article/GetAddons', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Article_GetAddonsQuery,
    response: {
      200: 'DefaultResponseDTOOfListOfArticleSearchDTO',
      404: 'DefaultResponseDTOOfListOfArticleSearchDTO',
      500: 'ApiResponse',
    },
    detail: { tags: ['Article'], operationId: 'Article_GetAddons' },
  })
  .get('/api/Article/GymArticle/:articleId/:gymId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Article_GymArticleDetailsParams,
    response: {
      200: 'GymArticleDetailsDTO',
      404: 'DefaultResponseDTOOfListOfArticleSearchDTO',
      500: 'ApiResponse',
    },
    detail: {
      tags: ['Article'],
      summary: 'Get Gym specific properties for article\n            ',
      operationId: 'Article_GymArticleDetails',
    },
  })
  .post('/api/Article/MeasureUnit', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.Article_AddMeasureUnitBody,
    response: { 202: 'DefaultResponseDTOOfStatusDTO', 500: 'ApiResponse' },
    detail: {
      tags: ['Article'],
      summary: 'Add measure unit',
      operationId: 'Article_AddMeasureUnit',
    },
  })
  .get('/api/Article/MeasureUnits', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Article_GetMeasureUnitsQuery,
    response: { 202: 'DefaultResponseDTOOfStatusDTO', 500: 'ApiResponse' },
    detail: {
      tags: ['Article'],
      summary: 'Get mesure units',
      operationId: 'Article_GetMeasureUnits',
    },
  })
  .get('/api/Article/RevenueAccounts', () => { throw new Error('Not implemented') }, {
    response: { 202: 'DefaultResponseDTOOfStatusDTO', 500: 'ApiResponse' },
    detail: {
      tags: ['Article'],
      summary: 'Get Revenue Accounts ',
      operationId: 'Article_GetRevenueAccounts',
    },
  })
  .get('/api/Article/Search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Article_SearchQuery,
    response: {
      200: 'DefaultResponseDTOOfListOfArticleSearchDTO',
      404: 'DefaultResponseDTOOfListOfArticleSearchDTO',
      500: 'ApiResponse',
    },
    detail: {
      tags: ['Article'],
      summary: 'Search articles\nIt will only return basic information of article\n            ',
      operationId: 'Article_Search',
    },
  })
  .put('/api/Article/UpdateStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Article_UpdateStatusQuery,
    response: {
      200: 'DefaultResponseDTOOfInteger',
      404: 'DefaultResponseDTOOfInteger',
      500: 'ApiException',
    },
    detail: {
      tags: ['Article'],
      summary: 'Deactivate existing article ',
      operationId: 'Article_UpdateStatus',
    },
  })
  .get('/api/Article/:articleID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Article_getParams,
    response: { 200: 'DefaultResponseDTOOfArticleDTO', 404: 'ApiResponse' },
    detail: {
      tags: ['Article'],
      summary:
        'Get article details\nThis will return all properties related to article entity\n            ',
      operationId: 'Article_get',
    },
  })
  .post('/api/Auth/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoginDTO',
    response: { 200: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'Authenticate and provide token for autherizations.\n            ',
      operationId: 'Auth_Login',
    },
  })
  .get('/api/Gym/:gymID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Gym_getParams,
    response: { 200: 'DefaultResponseDTOOfGymDTO', 404: 'ApiResponse' },
    detail: {
      tags: ['Gym'],
      summary:
        'Get gym details\nThis will return all properties related to gym entity\n            ',
      operationId: 'Gym_get',
    },
  })
  .get('/api/Membership', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.Membership_GetResponse200, 404: 'ProblemDetails' },
    detail: {
      tags: ['Membership'],
      summary:
        'Get all of the members details\nThis will return all properties related to member entity\n            ',
      operationId: 'Membership_Get',
      security: [{ bearer: [] }],
    },
  })
  .post('/api/Membership', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MemberDTO',
    response: { 200: ApiModel.Membership_PostResponse200, 404: 'ProblemDetails' },
    detail: {
      tags: ['Membership'],
      summary: 'Add new Member\n            ',
      operationId: 'Membership_Post',
    },
  })
  .get('/api/Package', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Package_GetQuery,
    response: {
      200: 'DefaultResponseDTOOfPackageDTO',
      404: 'DefaultResponseDTOOfPackageDTO',
      500: 'ApiException',
    },
    detail: {
      tags: ['Package'],
      summary: 'Get package details by packageId\n            ',
      operationId: 'Package_Get',
    },
  })
  .put('/api/Package', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PackageDTO',
    response: { 202: 'DefaultResponseDTOOfStatusDTO', 500: 'ApiException' },
    detail: {
      tags: ['Package'],
      summary: 'Update existing package by its ID\n            ',
      operationId: 'Package_Put',
    },
  })
  .post('/api/Package', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PackageDTO',
    response: { 202: 'DefaultResponseDTOOfStatusDTO', 500: 'ApiException' },
    detail: {
      tags: ['Package'],
      summary: 'Insert new package into the system\n            ',
      operationId: 'Package_Post',
    },
  })
  .delete('/api/Package', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Package_DeleteQuery,
    response: {
      200: 'DefaultResponseDTOOfBoolean',
      400: 'DefaultResponseDTOOfString',
      404: 'DefaultResponseDTOOfString',
      500: 'ApiException',
    },
    detail: {
      tags: ['Package'],
      summary: 'Delete existing package\n            ',
      operationId: 'Package_Delete',
    },
  })
  .get('/api/Package/Search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Package_SearchQuery,
    response: {
      200: ApiModel.Package_SearchResponse200,
      404: 'DefaultResponseDTOOfListOfPackageSearchDTO',
      500: 'ApiException',
    },
    detail: {
      tags: ['Package'],
      summary: 'Search packages\n            ',
      operationId: 'Package_Search',
    },
  })
  .put('/api/Package/UpdateStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Package_UpdateStatusQuery,
    response: {
      200: 'DefaultResponseDTOOfBoolean',
      400: 'DefaultResponseDTOOfString',
      404: 'DefaultResponseDTOOfString',
      500: 'ApiException',
    },
    detail: {
      tags: ['Package'],
      summary: 'Status update of existing package ',
      operationId: 'Package_UpdateStatus',
    },
  })
  .get('/api/Status', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Status_GetQuery,
    response: { 200: 'MessageStatus', 404: 'ProblemDetails' },
    detail: {
      tags: ['Status'],
      summary: 'Get the current status of message',
      operationId: 'Status_Get',
    },
  })
  .get('/api/Test', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TestDTO' },
    detail: {
      tags: ['Test'],
      summary: 'Get the all Test objects.\n            ',
      operationId: 'Test_get',
    },
  })
  .get('/api/User', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserDTO' },
    detail: {
      tags: ['User'],
      summary:
        'Get all Users detail\nThis will return all properties related to User entity\n            ',
      operationId: 'User_Get',
    },
  })
  .post('/api/User/registerUser', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.User_registerUserQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'Register a new User\n            ',
      operationId: 'User_registerUser',
    },
  })
  .put('/api/User/updateuser', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.User_updateUserQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'Update an exsisting User\n            ',
      operationId: 'User_updateUser',
    },
  })
