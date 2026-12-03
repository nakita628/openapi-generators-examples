import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  HTTPValidationErrorSchema,
  JurisdictionSchema,
  JurisdictionClassificationSchema,
  JurisdictionIncludeSchema,
  JurisdictionListSchema,
} from '../components'

export const jurisdictionsHandler = new Hono()
  .get(
    '/jurisdictions',
    describeRoute({
      description:
        'Get list of supported Jurisdictions, a Jurisdiction is a state or municipality.',
      operationId: 'jurisdiction_list_jurisdictions_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JurisdictionListSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Jurisdiction List',
      tags: ['jurisdictions'],
    }),
    validator(
      'query',
      type({
        'classification?': JurisdictionClassificationSchema.describe(
          'Filter returned jurisdictions by type.',
        ),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(JurisdictionIncludeSchema).array(),
          )
          .describe('Additional information to include in response.'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apikey?': 'string',
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jurisdictions/:jurisdiction_id',
    describeRoute({
      description: 'Get details on a single Jurisdiction (e.g. state or municipality).',
      operationId: 'jurisdiction_detail_jurisdictions__jurisdiction_id__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JurisdictionSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Jurisdiction Detail',
      tags: ['jurisdictions'],
    }),
    validator('param', type({ jurisdiction_id: 'string' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(JurisdictionIncludeSchema).array(),
          )
          .describe('Additional includes for the Jurisdiction response.'),
        'apikey?': 'string',
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
