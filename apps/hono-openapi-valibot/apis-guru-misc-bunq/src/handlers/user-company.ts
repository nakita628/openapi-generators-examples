import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UserCompanySchema,
  UserCompanyNameListingSchema,
  UserCompanyReadSchema,
  UserCompanyUpdateSchema,
  GenericErrorResponse,
} from '../components'

export const userCompanyHandler = new Hono()
  .get(
    '/user-company/:itemId',
    describeRoute({
      description: 'Get a specific company.',
      operationId: 'READ_UserCompany',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserCompanyReadSchema) } },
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
      v.object({
        itemId: v.pipe(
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
      'header',
      v.object({
        'cache-control': v.optional(v.string()),
        'user-agent': v.string(),
        'x-bunq-language': v.optional(v.string()),
        'x-bunq-region': v.optional(v.string()),
        'x-bunq-client-request-id': v.optional(v.string()),
        'x-bunq-geolocation': v.optional(v.string()),
        'x-bunq-client-authentication': v.string(),
      }),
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
          content: { 'application/json': { schema: resolver(UserCompanyUpdateSchema) } },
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
      v.object({
        itemId: v.pipe(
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
      'header',
      v.object({
        'cache-control': v.optional(v.string()),
        'user-agent': v.string(),
        'x-bunq-language': v.optional(v.string()),
        'x-bunq-region': v.optional(v.string()),
        'x-bunq-client-request-id': v.optional(v.string()),
        'x-bunq-geolocation': v.optional(v.string()),
        'x-bunq-client-authentication': v.string(),
      }),
    ),
    validator('json', UserCompanySchema),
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
            'application/json': { schema: resolver(v.array(UserCompanyNameListingSchema)) },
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
      v.object({
        'user-companyID': v.pipe(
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
      'header',
      v.object({
        'cache-control': v.optional(v.string()),
        'user-agent': v.string(),
        'x-bunq-language': v.optional(v.string()),
        'x-bunq-region': v.optional(v.string()),
        'x-bunq-client-request-id': v.optional(v.string()),
        'x-bunq-geolocation': v.optional(v.string()),
        'x-bunq-client-authentication': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
