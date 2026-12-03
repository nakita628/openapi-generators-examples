import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorSchema,
  PatchRequestSchema,
  WebProfileSchema,
  WebProfileListSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/payment-experience/web-profiles',
    describeRoute({
      summary: 'List web experience profiles',
      description:
        'Lists the latest 20 web experience profiles for a merchant or subject. To show details for these or additional profiles, you can show web experience profile details by ID.',
      operationId: 'web-profile.get-list',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists the latest 20 profiles that the merchant owns, with details. To show details for these or additional profiles, you can show web experience profile details by ID.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebProfileListSchema)),
            },
          },
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/payments/payment'] },
        { Oauth2: ['https://uri.paypal.com/services/payments/realtimepayment'] },
      ],
      tags: ['web-profiles'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-experience/web-profiles',
    describeRoute({
      summary: 'Create web experience profile',
      description:
        'Creates a web experience profile. In the JSON request body, specify the profile name and details.',
      operationId: 'web-profile.create',
      responses: {
        '200': {
          description:
            'A successful request, with or without the optional <code>PayPal-Request-Id</code> request header, returns the HTTP <code>201 Created</code> status code and a JSON response body that shows the profile details and the ID of the profile. Any subsequent calls with the same <code>PayPal-Request-Id</code> request header value within a three-hour window returns the HTTP <code>200 OK</code> status code and a JSON response body that shows the profile details and the ID of the profile.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebProfileSchema)) },
          },
        },
        '201': {
          description:
            'A successful request, with or without the optional <code>PayPal-Request-Id</code> request header, returns the HTTP <code>201 Created</code> status code and a JSON response body that shows the profile details and the ID of the profile. Any subsequent calls with the same <code>PayPal-Request-Id</code> request header value within a three-hour window returns the HTTP <code>200 OK</code> status code and a JSON response body that shows the profile details and the ID of the profile.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebProfileSchema)) },
          },
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/payments/payment'] },
        { Oauth2: ['https://uri.paypal.com/services/payments/realtimepayment'] },
      ],
      tags: ['web-profiles'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'paypal-request-id': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(WebProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-experience/web-profiles/:id',
    describeRoute({
      summary: 'Show web experience profile details by ID',
      description: 'Shows details for a web experience profile, by ID.',
      operationId: 'web-profile.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows the profile details.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebProfileSchema)) },
          },
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/payments/payment'] },
        { Oauth2: ['https://uri.paypal.com/services/payments/realtimepayment'] },
      ],
      tags: ['web-profiles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-experience/web-profiles/:id',
    describeRoute({
      summary: 'Update web experience profile',
      description:
        'Updates a web experience profile, by ID. In the JSON request body, specify the profile details. If your request omits any profile parameters, any previously set values for those parameters are removed.',
      operationId: 'web-profile.update',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/payments/payment'] },
        { Oauth2: ['https://uri.paypal.com/services/payments/realtimepayment'] },
      ],
      tags: ['web-profiles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(WebProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payment-experience/web-profiles/:id',
    describeRoute({
      summary: 'Delete web experience profile',
      description: 'Deletes a web experience profile, by ID.',
      operationId: 'web-profile.delete',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/payments/payment'] },
        { Oauth2: ['https://uri.paypal.com/services/payments/realtimepayment'] },
      ],
      tags: ['web-profiles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/payment-experience/web-profiles/:id',
    describeRoute({
      summary: 'Partially update web experience profile',
      description:
        'Partially-updates a web experience profile, by ID. In the JSON request body, specify a patch object, the path of the profile location to update, and a new value.',
      operationId: 'web-profile.partial-update',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/payments/payment'] },
        { Oauth2: ['https://uri.paypal.com/services/payments/realtimepayment'] },
      ],
      tags: ['web-profiles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
