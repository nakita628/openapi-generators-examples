import { Elysia } from 'elysia'
import {
  AliasDescriptionSchema,
  CollectionsAliasesResponseSchema,
  ErrorResponseSchema,
  HardwareUsageSchema,
  InferenceUsageSchema,
  ModelUsageSchema,
  UsageSchema,
} from '../../components/schemas'
import { AliasesModel } from './model'

export const aliases = new Elysia()
  .model({
    AliasDescription: AliasDescriptionSchema,
    CollectionsAliasesResponse: CollectionsAliasesResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    HardwareUsage: HardwareUsageSchema,
    InferenceUsage: InferenceUsageSchema,
    ModelUsage: ModelUsageSchema,
    Usage: UsageSchema,
  })
  .get('/aliases', () => { throw new Error('Not implemented') }, {
    response: {
      200: AliasesModel.get_collections_aliasesResponse200,
      default: 'ErrorResponse',
      '4XX': 'ErrorResponse',
    },
    detail: {
      tags: ['Aliases'],
      summary: 'List collections aliases',
      description: 'Get list of all existing collections aliases',
      operationId: 'get_collections_aliases',
    },
  })
