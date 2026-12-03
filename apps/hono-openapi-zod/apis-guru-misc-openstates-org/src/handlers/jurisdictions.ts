import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        classification: JurisdictionClassificationSchema.meta({
          description: 'Filter returned jurisdictions by type.',
        }).exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(JurisdictionIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional information to include in response.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(52)
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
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
    validator('param', z.object({ jurisdiction_id: z.string() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(JurisdictionIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional includes for the Jurisdiction response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
