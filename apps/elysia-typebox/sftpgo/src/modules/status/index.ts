import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  DataProviderStatusSchema,
  FTPDBindingSchema,
  FTPPassivePortRangeSchema,
  FTPServiceStatusSchema,
  MFAStatusSchema,
  PassiveIPOverrideSchema,
  SSHAuthenticationsSchema,
  SSHBindingSchema,
  SSHHostKeySchema,
  SSHServiceStatusSchema,
  ServicesStatusSchema,
  TLSVersionsSchema,
  TOTPConfigSchema,
  TOTPHMacAlgoSchema,
  WebDAVBindingSchema,
  WebDAVServiceStatusSchema,
} from '../../components/schemas'
import { StatusModel } from './model'

export const status = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    DataProviderStatus: DataProviderStatusSchema,
    FTPDBinding: FTPDBindingSchema,
    FTPPassivePortRange: FTPPassivePortRangeSchema,
    FTPServiceStatus: FTPServiceStatusSchema,
    MFAStatus: MFAStatusSchema,
    PassiveIPOverride: PassiveIPOverrideSchema,
    SSHAuthentications: SSHAuthenticationsSchema,
    SSHBinding: SSHBindingSchema,
    SSHHostKey: SSHHostKeySchema,
    SSHServiceStatus: SSHServiceStatusSchema,
    ServicesStatus: ServicesStatusSchema,
    TLSVersions: TLSVersionsSchema,
    TOTPConfig: TOTPConfigSchema,
    TOTPHMacAlgo: TOTPHMacAlgoSchema,
    WebDAVBinding: WebDAVBindingSchema,
    WebDAVServiceStatus: WebDAVServiceStatusSchema,
  })
  .get('/status', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ServicesStatus',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['maintenance'],
      summary: 'Get status',
      description: 'Retrieves the status of the active services',
      operationId: 'get_status',
    },
  })
