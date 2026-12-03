import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
        currentMember: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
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
    validator('param', v.object({ bioguideId: v.string() })),
    validator('query', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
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
    validator('param', v.object({ bioguideId: v.string() })),
    validator(
      'query',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
    validator('param', v.object({ bioguideId: v.string() })),
    validator(
      'query',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        currentMember: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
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
    validator('param', v.object({ stateCode: v.string() })),
    validator(
      'query',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        currentMember: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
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
      v.object({
        stateCode: v.string(),
        district: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        currentMember: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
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
      v.object({
        stateCode: v.string(),
        district: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        currentMember: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
