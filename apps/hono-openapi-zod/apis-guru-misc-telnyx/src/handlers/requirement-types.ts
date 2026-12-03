import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DocReqsListRequirementTypesResponseResponse,
  DocReqsRequirementTypeResponseResponse,
  GenericErrorResponseResponse,
} from '../components'

export const requirementTypesHandler = new Hono()
  .get(
    '/requirement_types',
    describeRoute({
      description: 'List all requirement types ordered by created_at descending',
      operationId: 'docReqsListRequirementTypes',
      responses: {
        '200': DocReqsListRequirementTypesResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List all requirement types',
      tags: ['Requirement Types'],
    }),
    validator(
      'query',
      z.object({
        'filter[name][contains]': z
          .string()
          .meta({ examples: ['utility bill'] })
          .exactOptional(),
        'sort[]': z
          .enum(['created_at', 'name', 'updated_at'])
          .meta({ examples: ['country_code'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requirement_types/:id',
    describeRoute({
      description: 'Retrieve a requirement type by id',
      operationId: 'docReqsRetrieveRequirementType',
      responses: {
        '200': DocReqsRequirementTypeResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a requirement types',
      tags: ['Requirement Types'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
