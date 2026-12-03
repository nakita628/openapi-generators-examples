import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'filter[name][contains]?': 'string',
        'sort[]?': "'created_at' | 'name' | 'updated_at'",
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
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
