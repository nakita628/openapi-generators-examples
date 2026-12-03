import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OrganisationIdSchema,
  UUIDSchema,
  OrganisationResponseResponse,
  OrganisationListResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

export const organisationsHandler = new Hono()
  .get(
    '/organisations',
    describeRoute({
      summary: 'Get organisations',
      operationId: 'getOrganisations',
      tags: ['Organisations'],
      responses: {
        '200': OrganisationListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/view/:organisationId',
    describeRoute({
      summary: 'Get organisation by ID',
      operationId: 'getOrganisationById',
      tags: ['Organisations'],
      responses: {
        '200': OrganisationResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
