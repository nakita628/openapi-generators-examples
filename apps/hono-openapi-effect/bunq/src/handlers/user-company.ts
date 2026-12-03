import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  UserCompanySchema,
  UserCompanyNameListingSchema,
  UserCompanyReadSchema,
  UserCompanyUpdateSchema,
  GenericErrorResponse,
} from '../components'

export const userCompanyHandler = new Hono()
  .get(
    '/user-company/:user-companyID/name',
    describeRoute({
      tags: ['name'],
      summary: '',
      operationId: 'List_all_Name_for_UserCompany',
      description: 'Return all the known (trade) names for a specific user company.',
      responses: {
        '200': {
          description:
            'Endpoint for getting all the known (trade) names for a user company. This is needed for updating the user name, as we only accept legal or trade names.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UserCompanyNameListingSchema)),
              ),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-companyID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user-company/:itemId',
    describeRoute({
      tags: ['user-company'],
      summary: '',
      operationId: 'READ_UserCompany',
      description: 'Get a specific company.',
      responses: {
        '200': {
          description:
            'With UserCompany you can retrieve information regarding the authenticated UserCompany and update specific fields.<br/><br/>Notification filters can be set on a UserCompany level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserCompanyReadSchema)),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user-company/:itemId',
    describeRoute({
      tags: ['user-company'],
      summary: '',
      operationId: 'UPDATE_UserCompany',
      description: "Modify a specific company's data.",
      responses: {
        '200': {
          description:
            'With UserCompany you can retrieve information regarding the authenticated UserCompany and update specific fields.<br/><br/>Notification filters can be set on a UserCompany level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserCompanyUpdateSchema)),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserCompanySchema)),
    (c) => { throw new Error('Not implemented') },
  )
