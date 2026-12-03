import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreditNotesPaginatedSchema,
  CreditNoteCreateInputSchema,
  CreditNoteExtendedSchema,
  CreditNoteUpdateInputSchema,
  CreditNoteSchema,
  CreditNoteEstimateInputSchema,
  CreditNoteEstimatedSchema,
  CreditNoteMetadataRequestSchema,
  CreditNoteMetadataResponseSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
  NotAllowedResponse,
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

export const creditNotesHandler = new Hono()
  .get(
    '/credit_notes',
    describeRoute({
      tags: ['credit_notes'],
      summary: 'List all credit notes',
      description: 'This endpoint lists all existing credit notes.',
      operationId: 'findAllCreditNotes',
      responses: {
        '200': {
          description: 'Credit notes',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditNotesPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          external_customer_id: Type.Optional(
            Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          issuing_date_from: Type.Optional(
            Type.String({ format: 'date', examples: ['2022-07-08'] }),
          ),
          issuing_date_to: Type.Optional(Type.String({ format: 'date', examples: ['2022-08-09'] })),
          search_term: Type.Optional(Type.String({ examples: ['Jane'] })),
          currency: Type.Optional(Type.String({ examples: ['EUR'] })),
          reason: Type.Optional(
            Type.Union([
              Type.Literal('product_unsatisfactory'),
              Type.Literal('order_change'),
              Type.Literal('order_cancellation'),
              Type.Literal('fraudulent_charge'),
              Type.Literal('duplicated_charge'),
              Type.Literal('other'),
            ]),
          ),
          credit_status: Type.Optional(
            Type.Union([
              Type.Literal('available'),
              Type.Literal('consumed'),
              Type.Literal('voided'),
            ]),
          ),
          refund_status: Type.Optional(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('succeeded'),
              Type.Literal('failed'),
            ]),
          ),
          invoice_number: Type.Optional(Type.String({ examples: ['INV-001-002'] })),
          purchase_order_number: Type.Optional(Type.String({ examples: ['PO-123'] })),
          amount_from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          amount_to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'types[]': Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('credit'), Type.Literal('refund'), Type.Literal('offset')]),
              { examples: [['credit', 'refund']] },
            ),
          ),
          self_billed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'billing_entity_codes[]': Type.Optional(
            Type.Array(Type.String(), {
              examples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_notes',
    describeRoute({
      tags: ['credit_notes'],
      summary: 'Create a credit note',
      description:
        'This endpoint creates a new credit note.\nThis is a premium feature.\nA credit note cannot be issued on an invoice in a `pending` or `failed` status. In that case the endpoint returns a `405` error with the `invalid_type_or_status` code.',
      operationId: 'createCreditNote',
      responses: {
        '200': {
          description: 'Credit note created',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreditNoteExtendedSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(CreditNoteCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/credit_notes/:lago_id',
    describeRoute({
      tags: ['credit_notes'],
      summary: 'Retrieve a credit note',
      description: 'This endpoint retrieves an existing credit note.',
      operationId: 'findCreditNote',
      responses: {
        '200': {
          description: 'Credit note',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreditNoteExtendedSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/credit_notes/:lago_id',
    describeRoute({
      tags: ['credit_notes'],
      summary: 'Update a credit note',
      description: 'This endpoint updates an existing credit note.',
      operationId: 'updateCreditNote',
      responses: {
        '200': {
          description: 'Credit note updated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreditNoteExtendedSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreditNoteUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_notes/:lago_id/download',
    describeRoute({
      tags: ['credit_notes'],
      summary: 'Download a credit note PDF',
      description:
        'This endpoint downloads the PDF of an existing credit note. Only `finalized` credit notes can be downloaded; any other credit note returns a `404` error.\nWhen the PDF has already been generated, the credit note object is returned and its `file_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the credit note object with its `file_url`.',
      operationId: 'downloadCreditNote',
      responses: {
        '200': {
          description: 'Credit note PDF',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreditNoteSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_notes/:lago_id/download_xml',
    describeRoute({
      tags: ['credit_notes'],
      summary: 'Download a credit note XML',
      description:
        'This endpoint downloads the e-invoicing XML document of an existing credit note. Only `finalized` credit notes can be downloaded; any other credit note returns a `404` error.\nWhen the XML has already been generated, the credit note object is returned and its `xml_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the credit note object with its `xml_url`.',
      operationId: 'downloadCreditNoteXml',
      responses: {
        '200': {
          description: 'Credit note XML',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreditNoteSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_notes/estimate',
    describeRoute({
      tags: ['credit_notes'],
      summary: 'Estimate amounts for a new credit note',
      description:
        'This endpoint allows you to retrieve amounts for a new credit note creation.\nThis is a premium feature.\nAmounts cannot be estimated on an invoice in a `pending` or `failed` status. In that case the endpoint returns a `405` error with the `invalid_type_or_status` code.',
      operationId: 'estimateCreditNote',
      responses: {
        '200': {
          description: 'Credit note amounts',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreditNoteEstimatedSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(CreditNoteEstimateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/credit_notes/:lago_id/void',
    describeRoute({
      tags: ['credit_notes'],
      summary: 'Void available credit',
      description: 'This endpoint voids the available credit linked to a specific credit note.',
      operationId: 'voidCreditNote',
      responses: {
        '200': {
          description: 'Credit note voided',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreditNoteExtendedSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_notes/:lago_id/metadata',
    describeRoute({
      tags: ['credit_notes'],
      summary: 'Replace credit note metadata',
      description:
        'This endpoint replaces all existing metadata on a credit note with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
      operationId: 'replaceCreditNoteMetadata',
      responses: {
        '200': {
          description: 'Credit note metadata replaced',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditNoteMetadataResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1f615414-ceb0-11f0-94bf-0f2d5b311aba'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreditNoteMetadataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/credit_notes/:lago_id/metadata',
    describeRoute({
      tags: ['credit_notes'],
      summary: 'Delete all credit note metadata',
      description: 'This endpoint removes all metadata from a credit note.',
      operationId: 'deleteAllCreditNoteMetadata',
      responses: {
        '200': {
          description: 'Credit note metadata deleted',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditNoteMetadataResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/credit_notes/:lago_id/metadata',
    describeRoute({
      tags: ['credit_notes'],
      summary: 'Merge credit note metadata',
      description:
        'This endpoint merges the provided metadata with existing metadata on the credit note.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
      operationId: 'mergeCreditNoteMetadata',
      responses: {
        '200': {
          description: 'Credit note metadata merged',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditNoteMetadataResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreditNoteMetadataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/credit_notes/:lago_id/metadata/:key',
    describeRoute({
      tags: ['credit_notes'],
      summary: 'Delete a metadata key',
      description: 'This endpoint removes a single metadata key from a credit note.',
      operationId: 'deleteCreditNoteMetadataKey',
      responses: {
        '200': {
          description: 'Metadata key deleted',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditNoteMetadataResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          lago_id: Type.String({
            format: 'uuid',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          key: Type.String({ examples: ['external_id'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
