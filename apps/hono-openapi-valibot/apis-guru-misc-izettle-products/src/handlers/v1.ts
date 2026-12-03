import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorResponseSchema,
  TaxRateSchema,
  TaxRateProductCountResponseSchema,
  TaxRateUpdateRequestSchema,
  TaxRatesCreateRequestSchema,
  TaxRatesResponseSchema,
  TaxSettingsResponseSchema,
  TaxSettingsUpdateRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/taxes',
    describeRoute({
      operationId: 'getTaxRates',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TaxRatesResponseSchema)) } },
          description: 'List of tax rates',
        },
        '403': { description: 'Not a sales tax user' },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Get all available tax rates',
      tags: ['taxes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/taxes',
    describeRoute({
      operationId: 'createTaxRates',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TaxRatesResponseSchema) } },
          description: 'Tax rates created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Invalid request body',
        },
        '403': { description: 'Not a sales tax user' },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Create new tax rates',
      tags: ['taxes'],
    }),
    validator('json', TaxRatesCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/taxes/count',
    describeRoute({
      operationId: 'getProductCountForAllTaxes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaxRateProductCountResponseSchema) } },
          description: 'Count of products for each tax rate',
        },
        '403': { description: 'Not a sales tax user' },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Get all tax rates and a count of products associated with each',
      tags: ['taxes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/taxes/settings',
    describeRoute({
      operationId: 'getTaxSettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaxSettingsResponseSchema) } },
          description: 'Tax settings',
        },
        '403': { description: 'Not a sales tax user' },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Get the organization tax settings ',
      tags: ['taxes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/taxes/settings',
    describeRoute({
      operationId: 'setTaxationMode',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaxSettingsResponseSchema) } },
          description: 'Updated tax settings',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Invalid request body',
        },
        '403': { description: 'Not a sales tax user' },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Update the organization tax settings',
      tags: ['taxes'],
    }),
    validator('json', TaxSettingsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/taxes/:taxRateUuid',
    describeRoute({
      operationId: 'getTaxRate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaxRateSchema) } },
          description: 'Single tax rate',
        },
        '403': { description: 'Not a sales tax user' },
        '404': { description: 'Tax rate not found' },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Get a single tax rate',
      tags: ['taxes'],
    }),
    validator(
      'param',
      v.object({
        taxRateUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/taxes/:taxRateUuid',
    describeRoute({
      operationId: 'updateTaxRate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaxRateSchema) } },
          description: 'Updated tax rate',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Invalid request body',
        },
        '403': { description: 'Not a sales tax user' },
        '404': { description: 'Tax rate not found' },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Update a single tax rate',
      tags: ['taxes'],
    }),
    validator(
      'param',
      v.object({
        taxRateUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', TaxRateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/taxes/:taxRateUuid',
    describeRoute({
      operationId: 'deleteTaxRate',
      responses: {
        '204': { description: 'Tax rate deleted' },
        '403': { description: 'Not a sales tax user' },
        '404': { description: 'Tax rate not found' },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Delete a single tax rate',
      tags: ['taxes'],
    }),
    validator(
      'param',
      v.object({
        taxRateUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
