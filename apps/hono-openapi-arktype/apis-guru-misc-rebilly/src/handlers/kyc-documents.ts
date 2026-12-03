import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AddressMatchesSchema,
  IdentityMatchesSchema,
  KycDocument2Schema,
  KycDocumentRejectionSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const kycDocumentsHandler = new Hono()
  .get(
    '/kyc-documents',
    describeRoute({
      description: 'Retrieve a list of KYC documents.\n',
      operationId: 'GetKycDocumentCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(KycDocument2Schema).array()) } },
          description: 'A list of KYC documents was retrieved successfully.',
          headers: {
            'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
            'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
            'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve a list of KYC documents',
      tags: ['KYC Documents'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kyc-documents',
    describeRoute({
      description: 'Create a KYC Document.\n',
      operationId: 'PostKycDocument',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(KycDocument2Schema) } },
          description: 'Kyc document was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create a KYC Document',
      tags: ['KYC Documents'],
    }),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    validator('json', KycDocument2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kyc-documents/:id',
    describeRoute({
      description: 'Retrieve a KYC document with specified identifier string.',
      operationId: 'GetKycDocument',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KycDocument2Schema) } },
          description: 'KYC document was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a KYC Document',
      tags: ['KYC Documents'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kyc-documents/:id',
    describeRoute({
      description: 'Create or update a KYC document with predefined identifier string.',
      operationId: 'PutKycDocument',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KycDocument2Schema) } },
          description: 'KYC document was updated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '201': {
          content: { 'application/json': { schema: resolver(KycDocument2Schema) } },
          description: 'KYC document was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create or update a KYC document with predefined ID',
      tags: ['KYC Documents'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    validator('json', KycDocument2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kyc-documents/:id/acceptance',
    describeRoute({
      description:
        'Marks that status of the document as `accepted`. Updates the review time and reviewer information. Intended to be used for manual overrides.\n',
      operationId: 'PostKycDocumentAcceptance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(KycDocument2Schema) } },
          description: 'KYC document acceptance was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Accept a KYC document',
      tags: ['KYC Documents'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kyc-documents/:id/matches',
    describeRoute({
      description:
        "Updates a KYC document's documentMatches. Intended to be used for manual overrides.\n",
      operationId: 'PostKycDocumentMatches',
      responses: {
        '204': {
          description: "KYC document's documentMatches were updated.",
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: "Update a KYC document's documentMatches",
      tags: ['KYC Documents'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    validator('json', type(IdentityMatchesSchema).or(AddressMatchesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kyc-documents/:id/rejection',
    describeRoute({
      description:
        'Marks that status of the document as `rejected`. Updates the review time and reviewer information. Intended to be used for manual overrides.\n',
      operationId: 'PostKycDocumentRejection',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(KycDocument2Schema) } },
          description: 'KYC document rejection was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Reject a KYC document',
      tags: ['KYC Documents'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    validator('json', KycDocumentRejectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kyc-documents/:id/review',
    describeRoute({
      description:
        'Mark the KYC document as reviewed. Updates the review time and reviewer. information.',
      operationId: 'PostKycDocumentReview',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(KycDocument2Schema) } },
          description: 'KYC document was reviewed.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Review a KYC document',
      tags: ['KYC Documents'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
