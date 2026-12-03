import { t } from 'elysia'
import {
  APIKeyRequestSchema,
  ConnectionModelPostSchema,
  DictionarySchema,
  DocumentIdsSchema,
  IntegrationModelGetSchema,
  ReportModelPostSchema,
  TokenModelBaseSchema,
} from './schemas'

export const APIKeyRequestRequestBodySchema = APIKeyRequestSchema

export const ConnectionModelPostRequestBodySchema = ConnectionModelPostSchema

export const DocumentIdsRequestBodySchema = DocumentIdsSchema

export const IntegrationModelGetRequestBodySchema = IntegrationModelGetSchema

export const ReportModelPostRequestBodySchema = ReportModelPostSchema

export const TokenModelBaseRequestBodySchema = TokenModelBaseSchema

export const DictionaryRequestBodySchema = DictionarySchema

export const PostStyleSheetResourceRequestBodySchema = t.Unknown()
