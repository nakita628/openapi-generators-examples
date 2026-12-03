import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ organisationId: z.union([OrganisationIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
