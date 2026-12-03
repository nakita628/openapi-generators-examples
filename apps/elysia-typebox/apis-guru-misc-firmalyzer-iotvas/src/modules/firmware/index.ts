import { Elysia } from 'elysia'
import {
  ConfigIssueSchema,
  CryptoKeySchema,
  DefaultAccountSchema,
  ExpiredCertSchema,
  FirmwareRiskSchema,
  HTTPValidationErrorSchema,
  PublicKeySchema,
  RiskSummarySchema,
  ValidationErrorSchema,
  VulnerabilitySchema,
  VulnerableComponentSchema,
  WeakCertSchema,
} from '../../components/schemas'
import { FirmwareModel } from './model'

export const firmware = new Elysia()
  .model({
    ConfigIssue: ConfigIssueSchema,
    CryptoKey: CryptoKeySchema,
    DefaultAccount: DefaultAccountSchema,
    ExpiredCert: ExpiredCertSchema,
    FirmwareRisk: FirmwareRiskSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    PublicKey: PublicKeySchema,
    RiskSummary: RiskSummarySchema,
    ValidationError: ValidationErrorSchema,
    Vulnerability: VulnerabilitySchema,
    VulnerableComponent: VulnerableComponentSchema,
    WeakCert: WeakCertSchema,
  })
  .get('/firmware/:firmware_hash/accounts', ({ params }) => { throw new Error('Not implemented') }, {
    params: FirmwareModel.get_accountsParams,
    response: { 200: FirmwareModel.get_accountsResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['firmware'],
      summary: 'Get default accounts and password hashes of a firmware',
      operationId: 'get_accounts',
      security: [{ 'api-key-header': [] }],
    },
  })
  .get('/firmware/:firmware_hash/config-issues', ({ params }) => { throw new Error('Not implemented') }, {
    params: FirmwareModel.get_config_issuesParams,
    response: { 200: FirmwareModel.get_config_issuesResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['firmware'],
      summary: 'Get default OS configuration issues of a device firmware',
      operationId: 'get_config_issues',
      security: [{ 'api-key-header': [] }],
    },
  })
  .get('/firmware/:firmware_hash/expired-certs', ({ params }) => { throw new Error('Not implemented') }, {
    params: FirmwareModel.get_expired_certsParams,
    response: { 200: FirmwareModel.get_expired_certsResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['firmware'],
      summary: 'Get expired digital certificates embedded in a device firmware',
      operationId: 'get_expired_certs',
      security: [{ 'api-key-header': [] }],
    },
  })
  .get('/firmware/:firmware_hash/private-keys', ({ params }) => { throw new Error('Not implemented') }, {
    params: FirmwareModel.get_private_keysParams,
    response: { 200: FirmwareModel.get_private_keysResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['firmware'],
      summary: 'Get private crypto keys embedded in a device firmware',
      operationId: 'get_private_keys',
      security: [{ 'api-key-header': [] }],
    },
  })
  .get('/firmware/:firmware_hash/risk', ({ params }) => { throw new Error('Not implemented') }, {
    params: FirmwareModel.get_riskParams,
    response: { 200: 'FirmwareRisk', 422: 'HTTPValidationError' },
    detail: {
      tags: ['firmware'],
      summary: 'Get iot device firmware risk analysis',
      operationId: 'get_risk',
      security: [{ 'api-key-header': [] }],
    },
  })
  .get('/firmware/:firmware_hash/weak-certs', ({ params }) => { throw new Error('Not implemented') }, {
    params: FirmwareModel.get_weak_certsParams,
    response: { 200: FirmwareModel.get_weak_certsResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['firmware'],
      summary:
        'Get certificates with weak fingerprinting algorithms that are mebedded in a device firmware',
      operationId: 'get_weak_certs',
      security: [{ 'api-key-header': [] }],
    },
  })
  .get('/firmware/:firmware_hash/weak-keys', ({ params }) => { throw new Error('Not implemented') }, {
    params: FirmwareModel.get_weak_keysParams,
    response: { 200: FirmwareModel.get_weak_keysResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['firmware'],
      summary: 'Get weak crypto keys with short length',
      operationId: 'get_weak_keys',
      security: [{ 'api-key-header': [] }],
    },
  })
