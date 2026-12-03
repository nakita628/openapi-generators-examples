import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorSchema,
  SetupStateSchema,
  SetupSchema,
  CredentialsWithSecretSchema,
  ServerErrorResponse,
  BadRequestResponse,
} from '../components'

export const setupLakefsHandler = new Hono()
  .get(
    '/setup_lakefs',
    describeRoute({
      tags: ['internal'],
      operationId: 'getSetupState',
      summary: 'check if the lakeFS installation is already set up',
      security: [],
      responses: {
        '200': {
          description: 'lakeFS setup state',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SetupStateSchema)) },
          },
        },
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup_lakefs',
    describeRoute({
      tags: ['internal'],
      operationId: 'setup',
      summary: 'setup lakeFS and create a first user',
      security: [],
      responses: {
        '200': {
          description: 'user created successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CredentialsWithSecretSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '409': {
          description: 'setup was already called',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
