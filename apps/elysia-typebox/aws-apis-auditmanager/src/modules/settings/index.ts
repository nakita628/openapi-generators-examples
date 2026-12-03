import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AssessmentReportDestinationTypeSchema,
  AssessmentReportsDestinationSchema,
  BooleanSchema,
  CloudTrailArnSchema,
  DeleteResourcesSchema,
  DeregistrationPolicySchema,
  ErrorMessageSchema,
  EvidenceFinderBackfillStatusSchema,
  EvidenceFinderEnablementSchema,
  EvidenceFinderEnablementStatusSchema,
  GetSettingsResponseSchema,
  IamArnSchema,
  InternalServerExceptionSchema,
  KmsKeySchema,
  RoleSchema,
  RoleTypeSchema,
  RolesSchema,
  S3UrlSchema,
  SNSTopicSchema,
  SettingsSchema,
  UpdateSettingsResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssessmentReportDestinationType: AssessmentReportDestinationTypeSchema,
    AssessmentReportsDestination: AssessmentReportsDestinationSchema,
    Boolean: BooleanSchema,
    CloudTrailArn: CloudTrailArnSchema,
    DeleteResources: DeleteResourcesSchema,
    DeregistrationPolicy: DeregistrationPolicySchema,
    ErrorMessage: ErrorMessageSchema,
    EvidenceFinderBackfillStatus: EvidenceFinderBackfillStatusSchema,
    EvidenceFinderEnablement: EvidenceFinderEnablementSchema,
    EvidenceFinderEnablementStatus: EvidenceFinderEnablementStatusSchema,
    GetSettingsResponse: GetSettingsResponseSchema,
    IamArn: IamArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    KmsKey: KmsKeySchema,
    Role: RoleSchema,
    RoleType: RoleTypeSchema,
    Roles: RolesSchema,
    S3Url: S3UrlSchema,
    SNSTopic: SNSTopicSchema,
    Settings: SettingsSchema,
    UpdateSettingsResponse: UpdateSettingsResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/settings/:attribute', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.GetSettingsParams,
    headers: SettingsModel.GetSettingsHeaders,
    response: {
      200: 'GetSettingsResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: ' Returns the settings for the specified Amazon Web Services account. ',
      operationId: 'GetSettings',
    },
  })
  .put('/settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SettingsModel.UpdateSettingsHeaders,
    body: SettingsModel.UpdateSettingsBody,
    response: {
      200: 'UpdateSettingsResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: ' Updates Audit Manager settings for the current account. ',
      operationId: 'UpdateSettings',
    },
  })
