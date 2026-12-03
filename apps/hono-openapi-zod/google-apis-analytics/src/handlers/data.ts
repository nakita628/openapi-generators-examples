import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GaDataSchema, McfDataSchema, RealtimeDataSchema } from '../components'

export const dataHandler = new Hono()
  .get(
    '/data/ga',
    describeRoute({
      description: 'Returns Analytics data for a view (profile).',
      operationId: 'analytics.data.ga.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GaDataSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['data'],
    }),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ids: z.string(),
        'start-date': z.string(),
        'end-date': z.string(),
        metrics: z.string(),
        dimensions: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        'include-empty-rows': z.stringbool().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        output: z.enum(['dataTable', 'json']).exactOptional(),
        samplingLevel: z.enum(['DEFAULT', 'FASTER', 'HIGHER_PRECISION']).exactOptional(),
        segment: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/mcf',
    describeRoute({
      description: 'Returns Analytics Multi-Channel Funnels data for a view (profile).',
      operationId: 'analytics.data.mcf.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(McfDataSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['data'],
    }),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ids: z.string(),
        'start-date': z.string(),
        'end-date': z.string(),
        metrics: z.string(),
        dimensions: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        samplingLevel: z.enum(['DEFAULT', 'FASTER', 'HIGHER_PRECISION']).exactOptional(),
        sort: z.string().exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/realtime',
    describeRoute({
      description: 'Returns real time data for a view (profile).',
      operationId: 'analytics.data.realtime.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RealtimeDataSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['data'],
    }),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ids: z.string(),
        metrics: z.string(),
        dimensions: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
