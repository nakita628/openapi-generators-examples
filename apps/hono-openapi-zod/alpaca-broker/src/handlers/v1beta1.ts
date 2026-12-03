import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AcatsDtccStatusSchema,
  AcatsDtccTransferTypeSchema,
  AcatsErrorSchema,
  AcatsInitiateTransferRequestSchema,
  AcatsInitiateTransferResponseSchema,
  AcatsListAssetsResponseSchema,
  AcatsListContraBrokersResponseSchema,
  AcatsListTransfersResponseSchema,
  AcatsPageTokenSchema,
  AcatsSortDirectionSchema,
  AcatsTimestampSchema,
  AcatsTransferSchema,
  AcatsTransferDirectionSchema,
  AcatsTransferStatusSchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/acats',
    describeRoute({
      description:
        'List all incoming and outgoing transfers, for all accounts. The list may include transfers not initiated using this API. The list is paginated: use the `page_token` query parameter with the value returned in the response to continue listing transfers.',
      operationId: 'listACATSTransfers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AcatsListTransfersResponseSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description: 'Bad Request',
        },
        '403': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description: 'Forbidden',
        },
        '500': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'List transfers',
      tags: ['ACATS'],
    }),
    validator(
      'query',
      z.object({
        account_number: z.string().exactOptional(),
        transfer_type: AcatsDtccTransferTypeSchema.exactOptional(),
        transfer_direction: AcatsTransferDirectionSchema.exactOptional(),
        transfer_status: AcatsTransferStatusSchema.exactOptional(),
        dtcc_status: AcatsDtccStatusSchema.exactOptional(),
        contra_broker_number: z.string().exactOptional(),
        since: AcatsTimestampSchema.exactOptional(),
        until: AcatsTimestampSchema.exactOptional(),
        sort_direction: AcatsSortDirectionSchema.exactOptional(),
        sort_by: z
          .enum([
            'account_number',
            'total_transfer_value',
            'created_at',
            'contra_account_number',
            'contra_broker_number',
            'external_transfer_id',
            'settled_at',
            'status',
            'transfer_type',
            'updated_at',
          ])
          .default('created_at')
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        page_token: AcatsPageTokenSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/:account_id',
    describeRoute({
      description:
        'List all incoming and outgoing transfers where the account was one of the parties. The list may include transfers not initiated using this API. By default, the response includes all transfers for the account for backwards compatibility. To paginate results, provide the `limit` query parameter and use the `page_token` value returned in the response to continue listing transfers.',
      operationId: 'listACATSTransfersByAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AcatsListTransfersResponseSchema) } },
          description: 'OK',
        },
        '403': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description: 'Forbidden',
        },
        '500': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'List transfers for an account',
      tags: ['ACATS'],
    }),
    validator('param', z.object({ account_id: z.uuid() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        page_token: AcatsPageTokenSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/acats/:account_id',
    describeRoute({
      description:
        'This endpoint allows you to create new incoming ACATS requests. We currently support full and partial transfer types, for US equities and cash. Note that after submitting a request, it might take some time for the transfer to show up on the other endpoints. Transfers are not immediately sent to DTCC, and will appear in the `PENDING` state initially.',
      operationId: 'requestACATSTransfer',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(AcatsInitiateTransferResponseSchema) },
          },
          description: 'Accepted',
        },
        '400': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description: 'Bad Request',
        },
        '403': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description: 'Forbidden',
        },
        '422': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description:
            "Unprocessable Entity. Returned when:\n- the cleansed contra account number contains no digit at all;\n- `validate_account_number` is `true` and the contra account number matches none of the contra broker's enabled format rules;\n- the calling correspondent is pending migration, in which case the account is treated as being in distribution.\n",
        },
        '500': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Initiate an incoming transfer',
      tags: ['ACATS'],
    }),
    validator('param', z.object({ account_id: z.uuid() })),
    validator('json', AcatsInitiateTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/:account_id/:acats_id',
    describeRoute({
      description:
        'Includes the same information returned by the list transfers endpoints, but for just one transfer.',
      operationId: 'getACATSTransfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AcatsTransferSchema) } },
          description: 'OK',
        },
        '403': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description:
            'Not Found. No transfer with this `acats_id` exists for the given `account_id`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get transfer details',
      tags: ['ACATS'],
    }),
    validator('param', z.object({ account_id: z.uuid(), acats_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/:account_id/:acats_id/assets',
    describeRoute({
      description:
        'Assets are only available for partial transfers and for transfers where the deliverer has already responded with the list of assets. The asset list may change as the transfer is updated by the deliverer, all the way up until the transfer settles.',
      operationId: 'listACATSAssets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AcatsListAssetsResponseSchema) } },
          description: 'OK',
        },
        '403': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description:
            'Not Found. No transfer with this `acats_id` exists for the given `account_id`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'List assets for a transfer',
      tags: ['ACATS'],
    }),
    validator('param', z.object({ account_id: z.uuid(), acats_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/contrabrokers',
    describeRoute({
      description:
        'This information is provided based on the latest ACATS Participant Master File, and contains the DTCC account numbers of valid contra brokers. Only participants that are either brokers or banks are returned. These numbers are the valid values for the `broker_number` property that is required for initiating transfers.',
      operationId: 'listACATSContraBrokers',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                brokers: [
                  { name: 'Example Brokerage Inc.', number: '0001', type: 'BROKER' },
                  { name: 'Example Bank, N.A.', number: '0002', type: 'BANK' },
                ],
              },
              schema: resolver(AcatsListContraBrokersResponseSchema),
            },
          },
          description: 'OK',
        },
        '403': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description: 'Forbidden',
        },
        '500': {
          content: { 'application/json': { schema: resolver(AcatsErrorSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'List contra brokers',
      tags: ['ACATS'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/logos/:symbol',
    describeRoute({
      description:
        "Alpaca's Logo API serves uniform logo images for select stock and crypto symbols.\n\nNote: For Logo API pricing details, reach out to sales@alpaca.markets\n\nThe API response will return the raw image as a binary",
      operationId: 'get-v1beta1-logos-symbol',
      responses: {
        '200': { description: 'The API response will return the raw image as a binary' },
      },
      summary: 'Get Logo',
      tags: ['Logos'],
    }),
    validator('param', z.object({ symbol: z.string() })),
    validator('query', z.object({ placeholder: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
