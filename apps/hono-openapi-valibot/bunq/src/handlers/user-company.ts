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
            'application/json': { schema: resolver(v.array(UserCompanyNameListingSchema)) },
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
          content: { 'application/json': { schema: resolver(UserCompanyReadSchema) } },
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
      tags: ['user-company'],
      summary: '',
      operationId: 'UPDATE_UserCompany',
      description: "Modify a specific company's data.",
      responses: {
        '200': {
          description:
            'With UserCompany you can retrieve information regarding the authenticated UserCompany and update specific fields.<br/><br/>Notification filters can be set on a UserCompany level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
          content: { 'application/json': { schema: resolver(UserCompanyUpdateSchema) } },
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
