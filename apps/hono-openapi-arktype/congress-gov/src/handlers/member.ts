import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'format?': "'xml' | 'json'",
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
        'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    validator('param', type({ bioguideId: 'string' })),
    validator('query', type({ 'format?': "'xml' | 'json'" })),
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
    validator('param', type({ bioguideId: 'string' })),
    validator(
      'query',
      type({
        'format?': "'xml' | 'json'",
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator('param', type({ bioguideId: 'string' })),
    validator(
      'query',
      type({
        'format?': "'xml' | 'json'",
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        congress: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
          ),
      }),
    ),
    validator(
      'query',
      type({
        'format?': "'xml' | 'json'",
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    validator('param', type({ stateCode: 'string' })),
    validator(
      'query',
      type({
        'format?': "'xml' | 'json'",
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        stateCode: 'string',
        district: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'format?': "'xml' | 'json'",
        'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        stateCode: 'string',
        district: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        congress: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
          ),
      }),
    ),
    validator(
      'query',
      type({
        'format?': "'xml' | 'json'",
        'currentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
