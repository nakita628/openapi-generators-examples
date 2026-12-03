import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { MembersSchema, MemberSchema, MemberSponsoredLegislationSchema } from '../components'

export const memberHandler = new Hono()
  .get(
    '/member',
    describeRoute({
      operationId: 'getMembers',
      tags: ['member'],
      summary: 'Returns a list of congressional members.',
      description: 'Returns a list of congressional members.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(MembersSchema) },
            'application/xml': { schema: resolver(MembersSchema) },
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
        currentMember: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/member/:bioguideId',
    describeRoute({
      operationId: 'getMemberByBioguideId',
      tags: ['member'],
      summary: 'Returns detailed information for a specified congressional member.',
      description: 'Returns detailed information for a specified congressional member.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(MemberSchema) },
            'application/xml': { schema: resolver(MemberSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator('param', z.object({ bioguideId: z.string() })),
    validator(
      'query',
      z.object({ format: z.enum(['xml', 'json']).default('xml').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/member/:bioguideId/sponsored-legislation',
    describeRoute({
      operationId: 'getMemberSponsoredLegislation',
      tags: ['member'],
      summary: 'Returns the list of legislation sponsored by a specified congressional member.',
      description: 'Returns the list of legislation sponsored by a specified congressional member.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(MemberSponsoredLegislationSchema) },
            'application/xml': { schema: resolver(MemberSponsoredLegislationSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator('param', z.object({ bioguideId: z.string() })),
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
  .get(
    '/member/:bioguideId/cosponsored-legislation',
    describeRoute({
      operationId: 'getMemberCosponsoredLegislation',
      tags: ['member'],
      summary: 'Returns the list of legislation cosponsored by a specified congressional member.',
      description:
        'Returns the list of legislation cosponsored by a specified congressional member.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(MemberSponsoredLegislationSchema) },
            'application/xml': { schema: resolver(MemberSponsoredLegislationSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator('param', z.object({ bioguideId: z.string() })),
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
  .get(
    '/member/congress/:congress',
    describeRoute({
      operationId: 'getMembersByCongressNumber',
      tags: ['member'],
      summary: 'Returns the list of members specified by Congress.',
      description: 'Returns the list of members specified by Congress.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(MembersSchema) },
            'application/xml': { schema: resolver(MembersSchema) },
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
        currentMember: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/member/:stateCode',
    describeRoute({
      operationId: 'getMembersByStateCode',
      tags: ['member'],
      summary: 'Returns a list of members filtered by state.',
      description: 'Returns a list of members filtered by state.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(MembersSchema) },
            'application/xml': { schema: resolver(MembersSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator('param', z.object({ stateCode: z.string() })),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        currentMember: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/member/:stateCode/:district',
    describeRoute({
      operationId: 'getMembersByStateAndDistrict',
      tags: ['member'],
      summary: 'Returns a list of members filtered by state and district.',
      description: 'Returns a list of members filtered by state and district.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(MembersSchema) },
            'application/xml': { schema: resolver(MembersSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      z.object({
        stateCode: z.string(),
        district: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        currentMember: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/member/congress/:congress/:stateCode/:district',
    describeRoute({
      operationId: 'getMembersByCongressStateAndDistrict',
      tags: ['member'],
      summary: 'Returns a list of members filtered by congress, state and district.',
      description: 'Returns a list of members filtered by congress, state and district.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(MembersSchema) },
            'application/xml': { schema: resolver(MembersSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      z.object({
        stateCode: z.string(),
        district: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
        currentMember: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
