import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ProgramSchema, ProgramsSchema } from '../components'

export const programHandler = new Hono()
  .get(
    '/program/get_opted_in_programs',
    describeRoute({
      description:
        'This method gets a list of the seller programs that the seller has opted-in to.',
      operationId: 'getOptedInPrograms',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProgramsSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20404': {
                category: 'REQUEST',
                description: '{fieldName} not found.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
              '20501': {
                category: 'APPLICATION',
                description: 'Service unavailable. Please try again in next 24 hours.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
      tags: ['program'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/program/opt_in',
    describeRoute({
      description:
        'This method opts the seller in to an eBay seller program. Refer to the <a href="/api-docs/sell/account/overview.html#opt-in" target="_blank">Account API overview</a> for information about available eBay seller programs.<br /><br /><span class="tablenote"><b>Note:</b> It can take up to 24-hours for eBay to process your request to opt-in to a Seller Program. Use the <a href="/api-docs/sell/account/resources/program/methods/getOptedInPrograms" target="_blank">getOptedInPrograms</a> call to check the status of your request after the processing period has passed.</span>',
      operationId: 'optInToProgram',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20401': {
                category: 'REQUEST',
                description: 'Missing field {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '25803': {
                category: 'BUSINESS',
                description: '{fieldName} already exists.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
              '20501': {
                category: 'APPLICATION',
                description: 'Service unavailable. Please try again in next 24 hours.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
      tags: ['program'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        ProgramSchema.annotate({ description: 'Program being opted-in to.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/program/opt_out',
    describeRoute({
      description:
        'This method opts the seller out of a seller program to which you have previously opted-in to. Get a list of the seller programs you have opted-in to using the <b>getOptedInPrograms</b> call.',
      operationId: 'optOutOfProgram',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20401': {
                category: 'REQUEST',
                description: 'Missing field {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '25804': {
                category: 'REQUEST',
                description: '{fieldName} already exists',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': { description: 'Conflict' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
              '20501': {
                category: 'APPLICATION',
                description: 'Service unavailable. Please try again in next 24 hours.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
      tags: ['program'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        ProgramSchema.annotate({ description: 'Program being opted-out of.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
