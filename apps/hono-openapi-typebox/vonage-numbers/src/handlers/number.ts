import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountUnauthorizedSchema,
  AvailableNumbersSchema,
  CountrySchema,
  NumberDetailsSchema,
  NumberDetailsUpdateSchema,
  ResponseSchema,
  Response420Schema,
  UnauthorizedSchema,
} from '../components'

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

export const numberHandler = new Hono()
  .post(
    '/number/buy',
    describeRoute({
      description: 'Request to purchase a specific inbound number.',
      operationId: 'buyANumber',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ResponseSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(UnauthorizedSchema)) },
          },
          description: 'Unauthorized',
        },
        '420': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Response420Schema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Response420Schema)) },
          },
          description: 'Action failed',
        },
      },
      summary: 'Buy a number',
    }),
    validator('form', toStandardSchemaV1(NumberDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/number/cancel',
    describeRoute({
      description: 'Cancel your subscription for a specific inbound number.',
      operationId: 'cancelANumber',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ResponseSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(UnauthorizedSchema)) },
          },
          description: 'Unauthorized',
        },
      },
      summary: 'Cancel a number',
    }),
    validator('form', toStandardSchemaV1(NumberDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/number/search',
    describeRoute({
      description: 'Retrieve inbound numbers that are available for the specified country.',
      operationId: 'getAvailableNumbers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AvailableNumbersSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(AvailableNumbersSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountUnauthorizedSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(AccountUnauthorizedSchema)) },
          },
          description: 'Unauthorized',
        },
      },
      summary: 'Search available numbers',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          country: CountrySchema,
          type: Type.Optional(
            Type.Union([
              Type.Literal('landline'),
              Type.Literal('mobile-lvn'),
              Type.Literal('landline-toll-free'),
            ]),
          ),
          pattern: Type.Optional(Type.String()),
          search_pattern: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], { default: 0 }),
          ),
          features: Type.Optional(
            Type.Union([
              Type.Literal('SMS'),
              Type.Literal('VOICE'),
              Type.Literal('SMS,VOICE'),
              Type.Literal('MMS'),
              Type.Literal('SMS,MMS'),
              Type.Literal('VOICE,MMS'),
              Type.Literal('SMS,MMS,VOICE'),
            ]),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/number/update',
    describeRoute({
      description: 'Change the behaviour of a number that you own.',
      operationId: 'updateANumber',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ResponseSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(UnauthorizedSchema)) },
          },
          description: 'Unauthorized',
        },
      },
      summary: 'Update a number',
    }),
    validator('form', toStandardSchemaV1(NumberDetailsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
