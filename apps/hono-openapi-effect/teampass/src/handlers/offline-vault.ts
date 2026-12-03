import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OfflineVaultPolicySchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  MethodNotAllowedResponse,
  InternalErrorResponse,
  ApiDisabledResponse,
  RateLimitedResponse,
} from '../components'

export const offlineVaultHandler = new Hono().get(
  '/offlineVault/policy',
  describeRoute({
    operationId: 'offlineVaultPolicy',
    summary: 'Offline vault policy for the browser extension',
    description:
      'Whether the caller may keep an encrypted copy of their items on their computer, and within which limits. Always 200. A client erases its copy when allowed is false, and when retention_days.max elapses without a successful contact. The copy itself is read through item/inFolders and item/changes. Not counted as user activity.',
    responses: {
      '200': {
        description: 'Policy',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OfflineVaultPolicySchema)),
          },
        },
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '405': MethodNotAllowedResponse,
      '429': RateLimitedResponse,
      '500': InternalErrorResponse,
      '503': ApiDisabledResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
