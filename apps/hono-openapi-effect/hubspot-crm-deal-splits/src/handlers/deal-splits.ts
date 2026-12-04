import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BatchInputPublicObjectIdSchema,
  BatchResponseDealToDealSplitsSchema,
  BatchResponseDealToDealSplitsWithErrorsSchema,
  PublicDealSplitsBatchCreateRequestSchema,
  ErrorResponse,
} from '../components'

export const dealSplitsHandler = new Hono()
  .post(
    '/deal-splits/2026-09/batch/read',
    describeRoute({
      tags: ['Batch'],
      summary: 'Read a batch of deal split objects by their associated deal object internal ID',
      description: 'Read a batch of deal split objects by their associated deal object internal ID',
      operationId: 'post-/deal-splits/2026-09/batch/read_/crm/objects/v3/deals/splits/batch/read',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchResponseDealToDealSplitsSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchResponseDealToDealSplitsWithErrorsSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.deal_splits.read'] },
        { oauth2: ['crm.objects.deal_splits.write'] },
      ],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchInputPublicObjectIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deal-splits/2026-09/batch/upsert',
    describeRoute({
      tags: ['Batch'],
      summary:
        'Create or replace deal splits for deals with the provided IDs. Deal split percentages for each deal must sum up to 1.0 (100%) and may have up to 8 decimal places',
      description:
        'Create or replace deal splits for deals with the provided IDs. Deal split percentages for each deal must sum up to 1.0 (100%) and may have up to 8 decimal places',
      operationId:
        'post-/deal-splits/2026-09/batch/upsert_/crm/objects/v3/deals/splits/batch/upsert',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchResponseDealToDealSplitsSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchResponseDealToDealSplitsWithErrorsSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.deal_splits.read'] },
        { oauth2: ['crm.objects.deal_splits.write'] },
      ],
    }),
    validator('json', Schema.toStandardSchemaV1(PublicDealSplitsBatchCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
