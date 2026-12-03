import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'filter[name][contains]': v.pipe(v.string(), v.metadata({ examples: ['utility bill'] })),
          'sort[]': v.pipe(
            v.picklist(['created_at', 'name', 'updated_at']),
            v.metadata({ examples: ['country_code'] }),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
