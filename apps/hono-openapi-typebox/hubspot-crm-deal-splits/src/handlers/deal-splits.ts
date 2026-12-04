import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BatchInputPublicObjectIdSchema,
  BatchResponseDealToDealSplitsSchema,
  BatchResponseDealToDealSplitsWithErrorsSchema,
  PublicDealSplitsBatchCreateRequestSchema,
  ErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(BatchResponseDealToDealSplitsSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseDealToDealSplitsWithErrorsSchema)),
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
    validator('json', toStandardSchemaV1(BatchInputPublicObjectIdSchema)),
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
              schema: resolver(toStandardSchemaV1(BatchResponseDealToDealSplitsSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseDealToDealSplitsWithErrorsSchema)),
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
    validator('json', toStandardSchemaV1(PublicDealSplitsBatchCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
