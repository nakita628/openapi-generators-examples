import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AmazonIdSchema,
  AppServerPrivateKeySchema,
  AssociateAwsAccountWithPartnerAccountResponseSchema,
  ConflictExceptionSchema,
  FingerprintSchema,
  InternalServerExceptionSchema,
  ListPartnerAccountsResponseSchema,
  NextTokenSchema,
  PartnerAccountArnSchema,
  ResourceNotFoundExceptionSchema,
  SidewalkAccountInfoSchema,
  SidewalkAccountInfoWithFingerprintSchema,
  SidewalkAccountListSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { PartnerAccountsModel } from './model'

export const partnerAccounts = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AmazonId: AmazonIdSchema,
    AppServerPrivateKey: AppServerPrivateKeySchema,
    AssociateAwsAccountWithPartnerAccountResponse:
      AssociateAwsAccountWithPartnerAccountResponseSchema,
    ConflictException: ConflictExceptionSchema,
    Fingerprint: FingerprintSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListPartnerAccountsResponse: ListPartnerAccountsResponseSchema,
    NextToken: NextTokenSchema,
    PartnerAccountArn: PartnerAccountArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SidewalkAccountInfo: SidewalkAccountInfoSchema,
    SidewalkAccountInfoWithFingerprint: SidewalkAccountInfoWithFingerprintSchema,
    SidewalkAccountList: SidewalkAccountListSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/partner-accounts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PartnerAccountsModel.ListPartnerAccountsQuery,
    headers: PartnerAccountsModel.ListPartnerAccountsHeaders,
    response: {
      200: 'ListPartnerAccountsResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Lists the partner accounts associated with your AWS account.',
      operationId: 'ListPartnerAccounts',
    },
  })
  .post('/partner-accounts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PartnerAccountsModel.AssociateAwsAccountWithPartnerAccountHeaders,
    body: PartnerAccountsModel.AssociateAwsAccountWithPartnerAccountBody,
    response: {
      200: 'AssociateAwsAccountWithPartnerAccountResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'ConflictException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Associates a partner account with your AWS account.',
      operationId: 'AssociateAwsAccountWithPartnerAccount',
    },
  })
