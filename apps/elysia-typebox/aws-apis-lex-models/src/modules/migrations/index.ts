import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BadRequestExceptionSchema,
  BotNameSchema,
  GetMigrationResponseSchema,
  GetMigrationsResponseSchema,
  IamRoleArnSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  LocaleSchema,
  MigrationAlertSchema,
  MigrationAlertDetailSchema,
  MigrationAlertDetailsSchema,
  MigrationAlertMessageSchema,
  MigrationAlertReferenceURLSchema,
  MigrationAlertReferenceURLsSchema,
  MigrationAlertTypeSchema,
  MigrationAlertsSchema,
  MigrationIdSchema,
  MigrationStatusSchema,
  MigrationStrategySchema,
  MigrationSummarySchema,
  MigrationSummaryListSchema,
  NextTokenSchema,
  NotFoundExceptionSchema,
  StartMigrationResponseSchema,
  TimestampSchema,
  V2BotIdSchema,
  VersionSchema,
} from '../../components/schemas'
import { MigrationsModel } from './model'

export const migrations = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BadRequestException: BadRequestExceptionSchema,
    BotName: BotNameSchema,
    GetMigrationResponse: GetMigrationResponseSchema,
    GetMigrationsResponse: GetMigrationsResponseSchema,
    IamRoleArn: IamRoleArnSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Locale: LocaleSchema,
    MigrationAlert: MigrationAlertSchema,
    MigrationAlertDetail: MigrationAlertDetailSchema,
    MigrationAlertDetails: MigrationAlertDetailsSchema,
    MigrationAlertMessage: MigrationAlertMessageSchema,
    MigrationAlertReferenceURL: MigrationAlertReferenceURLSchema,
    MigrationAlertReferenceURLs: MigrationAlertReferenceURLsSchema,
    MigrationAlertType: MigrationAlertTypeSchema,
    MigrationAlerts: MigrationAlertsSchema,
    MigrationId: MigrationIdSchema,
    MigrationStatus: MigrationStatusSchema,
    MigrationStrategy: MigrationStrategySchema,
    MigrationSummary: MigrationSummarySchema,
    MigrationSummaryList: MigrationSummaryListSchema,
    NextToken: NextTokenSchema,
    NotFoundException: NotFoundExceptionSchema,
    StartMigrationResponse: StartMigrationResponseSchema,
    Timestamp: TimestampSchema,
    V2BotId: V2BotIdSchema,
    Version: VersionSchema,
  })
  .get('/migrations/:migrationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MigrationsModel.GetMigrationParams,
    headers: MigrationsModel.GetMigrationHeaders,
    response: {
      200: 'GetMigrationResponse',
      480: 'LimitExceededException',
      481: 'InternalFailureException',
      482: 'BadRequestException',
      483: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Provides details about an ongoing or complete migration from an Amazon Lex V1 bot to an Amazon Lex V2 bot. Use this operation to view the migration alerts and warnings related to the migration.',
      operationId: 'GetMigration',
    },
  })
  .get('/migrations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: MigrationsModel.GetMigrationsQuery,
    headers: MigrationsModel.GetMigrationsHeaders,
    response: {
      200: 'GetMigrationsResponse',
      480: 'LimitExceededException',
      481: 'InternalFailureException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Gets a list of migrations between Amazon Lex V1 and Amazon Lex V2.',
      operationId: 'GetMigrations',
    },
  })
  .post('/migrations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MigrationsModel.StartMigrationHeaders,
    body: MigrationsModel.StartMigrationBody,
    response: {
      202: 'StartMigrationResponse',
      480: 'LimitExceededException',
      481: 'InternalFailureException',
      482: 'BadRequestException',
      483: 'AccessDeniedException',
      484: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Starts migrating a bot from Amazon Lex V1 to Amazon Lex V2. Migrate your bot when you want to take advantage of the new features of Amazon Lex V2.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/migrate.html">Migrating a bot</a> in the <i>Amazon Lex developer guide</i>.</p>',
      operationId: 'StartMigration',
    },
  })
