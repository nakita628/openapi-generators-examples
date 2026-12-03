import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        classification: v.optional(
          v.pipe(
            JurisdictionClassificationSchema,
            v.description('Filter returned jurisdictions by type.'),
          ),
        ),
        include: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(JurisdictionIncludeSchema),
            ),
            [],
          ),
          v.description('Additional information to include in response.'),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '52',
          ),
          v.metadata({ default: 52 }),
        ),
        apikey: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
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
    validator('param', v.object({ jurisdiction_id: v.string() })),
    validator(
      'query',
      v.object({
        include: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(JurisdictionIncludeSchema),
            ),
            [],
          ),
          v.description('Additional includes for the Jurisdiction response.'),
        ),
        apikey: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
