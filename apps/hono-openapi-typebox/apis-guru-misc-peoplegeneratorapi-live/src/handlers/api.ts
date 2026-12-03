import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AddressSchema, LifestorySchema, PersonSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apiHandler = new Hono()
  .get(
    '/api/address',
    describeRoute({
      operationId: 'generateAddress',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AddressSchema)) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AddressSchema)) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(LifestorySchema)) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(LifestorySchema)) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PersonSchema)) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PersonSchema)) } },
          description: 'OK',
        },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Number())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Number())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Number())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Number())) } },
          description: 'OK',
        },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Number())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Number())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Number())) } },
          description: 'OK',
        },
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
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Number())) } },
          description: 'OK',
        },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'OK',
        },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          number: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/:number/',
    describeRoute({
      operationId: 'getCompressedPerson',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'OK',
        },
      },
      tags: ['peoplegeneratorapi-application'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          number: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
