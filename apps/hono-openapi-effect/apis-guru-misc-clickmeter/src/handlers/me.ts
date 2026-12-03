import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ApiCoreDtoAccountingPlanSchema, ApiCoreDtoAccountingUserSchema } from '../components'

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      deprecated: false,
      operationId: 'Me_GetMe',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingUserSchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve current account data',
      tags: ['Me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/plan',
    describeRoute({
      deprecated: false,
      operationId: 'Me_GetMePlan',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreDtoAccountingPlanSchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve current account plan',
      tags: ['Me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
