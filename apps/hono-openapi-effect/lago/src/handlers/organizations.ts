import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OrganizationSchema,
  OrganizationUpdateInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    describeRoute({
      tags: ['organizations'],
      summary: 'Retrieve your organization',
      description: "This endpoint retrieves your own organization's settings.",
      operationId: 'findOrganization',
      responses: {
        '200': {
          description: 'Organization',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations',
    describeRoute({
      tags: ['organizations'],
      summary: 'Update your organization',
      description:
        "This endpoint is used to update your own organization's settings. The same payload is also applied to the default billing entity of your organization.",
      operationId: 'updateOrganization',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
