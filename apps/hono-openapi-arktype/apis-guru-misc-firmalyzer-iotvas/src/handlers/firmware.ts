import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConfigIssueSchema,
  CryptoKeySchema,
  DefaultAccountSchema,
  ExpiredCertSchema,
  FirmwareRiskSchema,
  HTTPValidationErrorSchema,
  WeakCertSchema,
} from '../components'

export const firmwareHandler = new Hono()
  .get(
    '/firmware/:firmware_hash/accounts',
    describeRoute({
      operationId: 'get_accounts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(DefaultAccountSchema).array()) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      security: [{ 'api-key-header': [] }],
      summary: 'Get default accounts and password hashes of a firmware',
      tags: ['firmware'],
    }),
    validator(
      'param',
      type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/config-issues',
    describeRoute({
      operationId: 'get_config_issues',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ConfigIssueSchema).array()) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      security: [{ 'api-key-header': [] }],
      summary: 'Get default OS configuration issues of a device firmware',
      tags: ['firmware'],
    }),
    validator(
      'param',
      type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/expired-certs',
    describeRoute({
      operationId: 'get_expired_certs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ExpiredCertSchema).array()) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      security: [{ 'api-key-header': [] }],
      summary: 'Get expired digital certificates embedded in a device firmware',
      tags: ['firmware'],
    }),
    validator(
      'param',
      type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/private-keys',
    describeRoute({
      operationId: 'get_private_keys',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(CryptoKeySchema).array()) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      security: [{ 'api-key-header': [] }],
      summary: 'Get private crypto keys embedded in a device firmware',
      tags: ['firmware'],
    }),
    validator(
      'param',
      type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/risk',
    describeRoute({
      operationId: 'get_risk',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FirmwareRiskSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      security: [{ 'api-key-header': [] }],
      summary: 'Get iot device firmware risk analysis',
      tags: ['firmware'],
    }),
    validator(
      'param',
      type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/weak-certs',
    describeRoute({
      operationId: 'get_weak_certs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(WeakCertSchema).array()) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      security: [{ 'api-key-header': [] }],
      summary:
        'Get certificates with weak fingerprinting algorithms that are mebedded in a device firmware',
      tags: ['firmware'],
    }),
    validator(
      'param',
      type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/firmware/:firmware_hash/weak-keys',
    describeRoute({
      operationId: 'get_weak_keys',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(CryptoKeySchema).array()) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      security: [{ 'api-key-header': [] }],
      summary: 'Get weak crypto keys with short length',
      tags: ['firmware'],
    }),
    validator(
      'param',
      type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
