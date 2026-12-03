import { Elysia } from 'elysia'
import {
  AddressSchema,
  BillingAddressSchema,
  ErrorSchema,
  FilterContentsSchema,
  FilterDatesSchema,
  HrefSchema,
  LanguagePairSchema,
  LanguagePairsReportSchema,
  LanguageScoreSchema,
  LinksMetaSchema,
  PagingLinksMetaSchema,
  PagingMetaSchema,
  ProfileSurveySchema,
  ProjectSchema,
  ProjectLinksSchema,
  ProjectListSchema,
  ProjectSourceSchema,
  ProjectStatusSchema,
  QaEntrySchema,
  QaFilterSchema,
  QaWarningsSchema,
  ReportFilterSchema,
  SimpleModelSchema,
  SocialMediaSchema,
  TagSchema,
  UserSchema,
  UserGroupSchema,
  UserLinksSchema,
  UsersReportSchema,
  VendorProjectPairSchema,
  VendorProjectRoleSchema,
} from '../../components/schemas'
import { ReportsModel } from './model'

export const reports = new Elysia()
  .model({
    Address: AddressSchema,
    BillingAddress: BillingAddressSchema,
    Error: ErrorSchema,
    FilterContents: FilterContentsSchema,
    FilterDates: FilterDatesSchema,
    Href: HrefSchema,
    LanguagePair: LanguagePairSchema,
    LanguagePairsReport: LanguagePairsReportSchema,
    LanguageScore: LanguageScoreSchema,
    LinksMeta: LinksMetaSchema,
    PagingLinksMeta: PagingLinksMetaSchema,
    PagingMeta: PagingMetaSchema,
    ProfileSurvey: ProfileSurveySchema,
    Project: ProjectSchema,
    ProjectLinks: ProjectLinksSchema,
    ProjectList: ProjectListSchema,
    ProjectSource: ProjectSourceSchema,
    ProjectStatus: ProjectStatusSchema,
    QaEntry: QaEntrySchema,
    QaFilter: QaFilterSchema,
    QaWarnings: QaWarningsSchema,
    ReportFilter: ReportFilterSchema,
    SimpleModel: SimpleModelSchema,
    SocialMedia: SocialMediaSchema,
    Tag: TagSchema,
    User: UserSchema,
    UserGroup: UserGroupSchema,
    UserLinks: UserLinksSchema,
    UsersReport: UsersReportSchema,
    VendorProjectPair: VendorProjectPairSchema,
    VendorProjectRole: VendorProjectRoleSchema,
  })
  .post('/reports/filter', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FilterDates',
    response: { 200: 'FilterContents', 404: 'Error' },
    detail: {
      tags: ['Report'],
      summary: 'Returns available options for selected timeframe.',
      operationId: 'getFilterContents',
    },
  })
  .post('/reports/language-pairs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportFilter',
    response: { 200: 'LanguagePairsReport', 404: 'Error' },
    detail: {
      tags: ['Report'],
      summary: 'Language pairs report',
      description:
        'View translation reports for each language pair with translations under your account. You can view company-wide language pairs if you have the user permission.',
      operationId: 'getLanguagePairsReport',
    },
  })
  .post('/reports/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportFilter',
    response: { 200: 'ProjectList', 404: 'Error' },
    detail: {
      tags: ['Report'],
      summary: 'Projects report',
      description:
        'View projects under your account, with advanced filtering. You can view company-wide projects if you have the user permission.',
      operationId: 'getProjectsReport',
    },
  })
  .post('/reports/qa', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QaFilter',
    response: { 200: 'QaWarnings', 400: 'Error' },
    detail: {
      tags: ['Report'],
      summary: 'Generate a QA report for given filter',
      description: 'Generate a QA report for given filter',
      operationId: 'generateQAReport',
    },
  })
  .post('/reports/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReportFilter',
    response: { 200: 'UsersReport', 404: 'Error' },
    detail: {
      tags: ['Report'],
      summary: 'Company users report',
      description:
        'View translation reports for each user under your company account. You need the permission to view users in your company.',
      operationId: 'getUsersReport',
    },
  })
