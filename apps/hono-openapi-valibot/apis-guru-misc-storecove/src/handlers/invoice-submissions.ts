import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(InvoiceSubmissionResultSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': {
          content: { 'application/json': { schema: resolver(v.array(ErrorModelSchema)) } },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Submit a new invoice',
      tags: ['InvoiceSubmissions'],
    }),
    validator('json', InvoiceSubmissionSchema),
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
            'application/json': { schema: resolver(PreflightInvoiceRecipientResultSchema) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': {
          content: { 'application/json': { schema: resolver(v.array(ErrorModelSchema)) } },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'DEPRECATED. Preflight an invoice recipient',
      tags: ['InvoiceSubmissions'],
    }),
    validator('json', InvoiceRecipientPreflightSchema),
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
          content: { 'application/json': { schema: resolver(InvoiceSubmissionEvidenceSchema) } },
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
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
