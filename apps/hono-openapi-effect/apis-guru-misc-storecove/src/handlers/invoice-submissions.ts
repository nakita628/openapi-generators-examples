import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorModelSchema,
  InvoiceRecipientPreflightSchema,
  InvoiceSubmissionSchema,
  InvoiceSubmissionEvidenceSchema,
  InvoiceSubmissionResultSchema,
  PreflightInvoiceRecipientResultSchema,
} from '../components'

export const invoiceSubmissionsHandler = new Hono()
  .post(
    '/invoice_submissions',
    describeRoute({
      description:
        'DEPRECATED. Use the new /document_submissions endpoint. Submit an invoice for delivery.',
      operationId: 'create_invoice_submission',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceSubmissionResultSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorModelSchema))),
            },
          },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Submit a new invoice',
      tags: ['InvoiceSubmissions'],
    }),
    validator('json', Schema.toStandardSchemaV1(InvoiceSubmissionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_submissions/preflight',
    describeRoute({
      description:
        'Deprecated. Use the new /discovery endpoint. Check whether Storecove can deliver an invoice for a list of ids.',
      operationId: 'preflight_invoice_recipient',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreflightInvoiceRecipientResultSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorModelSchema))),
            },
          },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'DEPRECATED. Preflight an invoice recipient',
      tags: ['InvoiceSubmissions'],
    }),
    validator('json', Schema.toStandardSchemaV1(InvoiceRecipientPreflightSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoice_submissions/:guid/evidence',
    describeRoute({
      description:
        'Deprecated. Use the new /document_submissions/{guid}/evidence endpoint. Get evidence for an InvoiceSubmission by GUID with corresponding status',
      operationId: 'show_invoice_submission_evidence',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceSubmissionEvidenceSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'DEPRECATED. Get InvoiceSubmission Evidence',
      tags: ['InvoiceSubmissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
