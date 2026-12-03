import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(CreditNotesPaginatedSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          external_customer_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
            }),
          ),
          issuing_date_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-07-08'] }),
          ),
          issuing_date_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-09'] }),
          ),
          search_term: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Jane'] })),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          reason: Schema.optionalKey(
            Schema.Literals([
              'product_unsatisfactory',
              'order_change',
              'order_cancellation',
              'fraudulent_charge',
              'duplicated_charge',
              'other',
            ]),
          ),
          credit_status: Schema.optionalKey(Schema.Literals(['available', 'consumed', 'voided'])),
          refund_status: Schema.optionalKey(Schema.Literals(['pending', 'succeeded', 'failed'])),
          invoice_number: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['INV-001-002'] }),
          ),
          purchase_order_number: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PO-123'] }),
          ),
          amount_from: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [9000] }),
          ),
          amount_to: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [100000] }),
          ),
          'types[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['credit', 'refund', 'offset']))),
            ).annotate({ jsonSchemaExamples: [['credit', 'refund']] }),
          ),
          self_billed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          'billing_entity_codes[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              jsonSchemaExamples: [['billing_entity_code_1', 'billing_entity_code_2']],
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreditNoteExtendedSchema)),
            },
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
    validator('json', Schema.toStandardSchemaV1(CreditNoteCreateInputSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreditNoteExtendedSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreditNoteExtendedSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreditNoteUpdateInputSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CreditNoteSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CreditNoteSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreditNoteEstimatedSchema)),
            },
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
    validator('json', Schema.toStandardSchemaV1(CreditNoteEstimateInputSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreditNoteExtendedSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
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
              schema: resolver(Schema.toStandardSchemaV1(CreditNoteMetadataResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1f615414-ceb0-11f0-94bf-0f2d5b311aba'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreditNoteMetadataRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(CreditNoteMetadataResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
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
              schema: resolver(Schema.toStandardSchemaV1(CreditNoteMetadataResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreditNoteMetadataRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(CreditNoteMetadataResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          key: Schema.String.annotate({ jsonSchemaExamples: ['external_id'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
