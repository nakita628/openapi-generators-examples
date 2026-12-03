import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommitteePrintSchema,
  CommitteePrintDetailSchema,
  CommitteePrintDetailTextSchema,
} from '../components'

export const committeePrintHandler = new Hono()
  .get(
    '/committee-print',
    describeRoute({
      operationId: 'getCommitteePrints',
      tags: ['committee-print'],
      summary: 'Returns a list of committee prints.',
      description: 'Returns a list of committee prints.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteePrintSchema) },
            'application/xml': { schema: resolver(CommitteePrintSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee-print/:congress',
    describeRoute({
      operationId: 'getCommitteePrintsByCongress',
      tags: ['committee-print'],
      summary: 'Returns a list of committee prints filtered by the specified congress.',
      description: 'Returns a list of committee prints filtered by the specified congress.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteePrintSchema) },
            'application/xml': { schema: resolver(CommitteePrintSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      z.object({
        congress: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(119),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee-print/:congress/:chamber',
    describeRoute({
      operationId: 'getCommitteePrintsByCongressAndChamber',
      tags: ['committee-print'],
      summary: 'Returns a list of committee prints filtered by the specified congress and chamber.',
      description:
        'Returns a list of committee prints filtered by the specified congress and chamber.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteePrintSchema) },
            'application/xml': { schema: resolver(CommitteePrintSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      z.object({
        congress: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(119),
        ),
        chamber: z.enum(['house', 'senate', 'joint']),
      }),
    ),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee-print/:congress/:chamber/:jacketNumber',
    describeRoute({
      operationId: 'getCommitteePrintByCongressChamberAndJacketNumber',
      tags: ['committee-print'],
      summary: 'Returns detailed information for a specified committee print.',
      description: 'Returns detailed information for a specified committee print.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteePrintDetailSchema) },
            'application/xml': { schema: resolver(CommitteePrintDetailSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      z.object({
        congress: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(119),
        ),
        chamber: z.enum(['house', 'senate', 'joint']),
        jacketNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ format: z.enum(['xml', 'json']).default('xml').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee-print/:congress/:chamber/:jacketNumber/text',
    describeRoute({
      operationId: 'getCommitteePrintText',
      tags: ['committee-print'],
      summary: 'Returns the list of texts for a specified committee print.',
      description: 'Returns the list of texts for a specified committee print.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteePrintDetailTextSchema) },
            'application/xml': { schema: resolver(CommitteePrintDetailTextSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      z.object({
        congress: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(119),
        ),
        chamber: z.enum(['house', 'senate', 'joint']),
        jacketNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
