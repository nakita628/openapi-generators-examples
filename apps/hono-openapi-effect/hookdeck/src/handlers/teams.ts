import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AddCustomHostnameSchema,
  DeleteCustomDomainSchemaSchema,
  ListCustomDomainSchemaSchema,
} from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams/current/custom_domains',
    describeRoute({
      operationId: 'listCustomDomains',
      summary: 'List all custom domains and their verification statuses for the project',
      description: '',
      tags: ['Notifications'],
      responses: {
        '200': {
          description: 'List of custom domains',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCustomDomainSchemaSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/current/custom_domains',
    describeRoute({
      operationId: 'addCustomDomain',
      summary: 'Add a custom domain to the project',
      description: '',
      tags: ['Notifications'],
      responses: {
        '200': {
          description: 'Custom domain successfuly added',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddCustomHostnameSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AddCustomHostnameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/current/custom_domains/:domain_id',
    describeRoute({
      operationId: 'deleteCustomDomain',
      summary: 'Removes a custom domain from the project',
      description: '',
      tags: ['Notifications'],
      responses: {
        '200': {
          description: 'Custom domain successfuly removed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteCustomDomainSchemaSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
