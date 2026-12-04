import { Elysia, t } from 'elysia'
import {
  BatchInputPublicObjectIdSchema,
  BatchResponseDealToDealSplitsSchema,
  BatchResponseDealToDealSplitsWithErrorsSchema,
  DealToDealSplitsSchema,
  ErrorDetailSchema,
  PublicDealSplitInputSchema,
  PublicDealSplitsBatchCreateRequestSchema,
  PublicDealSplitsCreateRequestSchema,
  PublicObjectIdSchema,
  SimplePublicObjectSchema,
  StandardErrorSchema,
  ValueWithTimestampSchema,
} from '../../components/schemas'
import { DealSplitsModel } from './model'

export const dealSplits = new Elysia()
  .model({
    BatchInputPublicObjectId: BatchInputPublicObjectIdSchema,
    BatchResponseDealToDealSplits: BatchResponseDealToDealSplitsSchema,
    BatchResponseDealToDealSplitsWithErrors: BatchResponseDealToDealSplitsWithErrorsSchema,
    DealToDealSplits: DealToDealSplitsSchema,
    ErrorDetail: ErrorDetailSchema,
    PublicDealSplitInput: PublicDealSplitInputSchema,
    PublicDealSplitsBatchCreateRequest: PublicDealSplitsBatchCreateRequestSchema,
    PublicDealSplitsCreateRequest: PublicDealSplitsCreateRequestSchema,
    PublicObjectId: PublicObjectIdSchema,
    SimplePublicObject: SimplePublicObjectSchema,
    StandardError: StandardErrorSchema,
    ValueWithTimestamp: ValueWithTimestampSchema,
  })
  .post('/deal-splits/2026-09/batch/read', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputPublicObjectId',
    response: {
      200: 'BatchResponseDealToDealSplits',
      207: 'BatchResponseDealToDealSplitsWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Read a batch of deal split objects by their associated deal object internal ID',
      description: 'Read a batch of deal split objects by their associated deal object internal ID',
      operationId: 'post-/deal-splits/2026-09/batch/read_/crm/objects/v3/deals/splits/batch/read',
      security: [
        { oauth2: ['crm.objects.deal_splits.read'] },
        { oauth2: ['crm.objects.deal_splits.write'] },
      ],
    },
  })
  .post('/deal-splits/2026-09/batch/upsert', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PublicDealSplitsBatchCreateRequest',
    response: {
      200: 'BatchResponseDealToDealSplits',
      207: 'BatchResponseDealToDealSplitsWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary:
        'Create or replace deal splits for deals with the provided IDs. Deal split percentages for each deal must sum up to 1.0 (100%) and may have up to 8 decimal places',
      description:
        'Create or replace deal splits for deals with the provided IDs. Deal split percentages for each deal must sum up to 1.0 (100%) and may have up to 8 decimal places',
      operationId:
        'post-/deal-splits/2026-09/batch/upsert_/crm/objects/v3/deals/splits/batch/upsert',
      security: [
        { oauth2: ['crm.objects.deal_splits.read'] },
        { oauth2: ['crm.objects.deal_splits.write'] },
      ],
    },
  })
