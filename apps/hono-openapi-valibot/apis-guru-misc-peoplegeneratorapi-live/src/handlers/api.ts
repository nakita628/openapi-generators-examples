import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AddressSchema, LifestorySchema, PersonSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/address',
    describeRoute({
      operationId: 'generateAddress',
      responses: {
        '200': { content: { '*/*': { schema: resolver(AddressSchema) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/address/',
    describeRoute({
      operationId: 'generateAddress_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(AddressSchema) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lifestory',
    describeRoute({
      operationId: 'generateLifeStory_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(LifestorySchema) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lifestory/',
    describeRoute({
      operationId: 'generateLifeStory',
      responses: {
        '200': { content: { '*/*': { schema: resolver(LifestorySchema) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person',
    describeRoute({
      operationId: 'getPerson_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(PersonSchema) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/',
    describeRoute({
      operationId: 'getPerson',
      responses: {
        '200': { content: { '*/*': { schema: resolver(PersonSchema) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/age',
    describeRoute({
      operationId: 'age_1',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/age/',
    describeRoute({
      operationId: 'age',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/bloodtype',
    describeRoute({
      operationId: 'bloodtype_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/bloodtype/',
    describeRoute({
      operationId: 'bloodtype',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/creditcardnumber',
    describeRoute({
      operationId: 'creditcardnumber',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/creditcardnumber/',
    describeRoute({
      operationId: 'creditcardnumber_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/creditscore',
    describeRoute({
      operationId: 'creditscore_1',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/creditscore/',
    describeRoute({
      operationId: 'creditscore',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/email',
    describeRoute({
      operationId: 'email',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/email/',
    describeRoute({
      operationId: 'email_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/eyecolor',
    describeRoute({
      operationId: 'eyecolor_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/eyecolor/',
    describeRoute({
      operationId: 'eyecolor',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/gender',
    describeRoute({
      operationId: 'gender',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/gender/',
    describeRoute({
      operationId: 'gender_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/gpa',
    describeRoute({
      operationId: 'gpa',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.number()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/gpa/',
    describeRoute({
      operationId: 'gpa_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.number()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/haschildren',
    describeRoute({
      operationId: 'haschildren_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.boolean()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/haschildren/',
    describeRoute({
      operationId: 'haschildren',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.boolean()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/hasdegree',
    describeRoute({
      operationId: 'hasdegree',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.boolean()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/hasdegree/',
    describeRoute({
      operationId: 'hasdegree_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.boolean()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/height',
    describeRoute({
      operationId: 'height',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.number()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/height/',
    describeRoute({
      operationId: 'height_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.number()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/income',
    describeRoute({
      operationId: 'income',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/income/',
    describeRoute({
      operationId: 'income_1',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/job',
    describeRoute({
      operationId: 'job',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/job/',
    describeRoute({
      operationId: 'job_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/maritalstatus',
    describeRoute({
      operationId: 'maritalstatus_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.boolean()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/maritalstatus/',
    describeRoute({
      operationId: 'maritalstatus',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.boolean()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/name',
    describeRoute({
      operationId: 'name_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/name/',
    describeRoute({
      operationId: 'name',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/politicalleaning',
    describeRoute({
      operationId: 'politicalLeaning',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.number()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/politicalleaning/',
    describeRoute({
      operationId: 'politicalLeaning_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.number()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/religion',
    describeRoute({
      operationId: 'religion_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/religion/',
    describeRoute({
      operationId: 'religion',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/username',
    describeRoute({
      operationId: 'username_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/username/',
    describeRoute({
      operationId: 'username',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/weight',
    describeRoute({
      operationId: 'weight',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.number()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/weight/',
    describeRoute({
      operationId: 'weight_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(v.number()) } }, description: 'OK' },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/:number',
    describeRoute({
      operationId: 'getCompressedPerson_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'OK',
        },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    validator(
      'param',
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/:number/',
    describeRoute({
      operationId: 'getCompressedPerson',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'OK',
        },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    validator(
      'param',
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
