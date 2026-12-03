import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserCompanySchema,
  UserCompanyNameListingSchema,
  UserCompanyReadSchema,
  UserCompanyUpdateSchema,
  GenericErrorResponse,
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

export const userCompanyHandler = new Hono()
  .get(
    '/user-company/:itemId',
    describeRoute({
      description: 'Get a specific company.',
      operationId: 'READ_UserCompany',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserCompanyReadSchema)) },
          },
          description:
            'With UserCompany you can retrieve information regarding the authenticated UserCompany and update specific fields.<br/><br/>Notification filters can be set on a UserCompany level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['user-company'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          itemId: Codec(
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'cache-control': Type.Optional(Type.String()),
          'user-agent': Type.String(),
          'x-bunq-language': Type.Optional(Type.String()),
          'x-bunq-region': Type.Optional(Type.String()),
          'x-bunq-client-request-id': Type.Optional(Type.String()),
          'x-bunq-geolocation': Type.Optional(Type.String()),
          'x-bunq-client-authentication': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user-company/:itemId',
    describeRoute({
      description: "Modify a specific company's data.",
      operationId: 'UPDATE_UserCompany',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserCompanyUpdateSchema)) },
          },
          description:
            'With UserCompany you can retrieve information regarding the authenticated UserCompany and update specific fields.<br/><br/>Notification filters can be set on a UserCompany level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['user-company'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          itemId: Codec(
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'cache-control': Type.Optional(Type.String()),
          'user-agent': Type.String(),
          'x-bunq-language': Type.Optional(Type.String()),
          'x-bunq-region': Type.Optional(Type.String()),
          'x-bunq-client-request-id': Type.Optional(Type.String()),
          'x-bunq-geolocation': Type.Optional(Type.String()),
          'x-bunq-client-authentication': Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserCompanySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user-company/:user-companyID/name',
    describeRoute({
      description: 'Return all the known (trade) names for a specific user company.',
      operationId: 'List_all_Name_for_UserCompany',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserCompanyNameListingSchema))),
            },
          },
          description:
            'Endpoint for getting all the known (trade) names for a user company. This is needed for updating the user name, as we only accept legal or trade names.',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['name'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'user-companyID': Codec(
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'cache-control': Type.Optional(Type.String()),
          'user-agent': Type.String(),
          'x-bunq-language': Type.Optional(Type.String()),
          'x-bunq-region': Type.Optional(Type.String()),
          'x-bunq-client-request-id': Type.Optional(Type.String()),
          'x-bunq-geolocation': Type.Optional(Type.String()),
          'x-bunq-client-authentication': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
