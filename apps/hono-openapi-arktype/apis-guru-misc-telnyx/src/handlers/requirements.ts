import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DocReqsRequirementResponseResponse,
  GenericErrorResponseResponse,
  ListRequirementsResponseResponse,
} from '../components'

export const requirementsHandler = new Hono()
  .get(
    '/requirements',
    describeRoute({
      description: 'List all requirements with filtering, sorting, and pagination',
      operationId: 'listRequirements',
      responses: { '200': ListRequirementsResponseResponse, default: GenericErrorResponseResponse },
      summary: 'List all requirements',
      tags: ['Requirements'],
    }),
    validator(
      'query',
      type({
        'filter[country_code]?': 'string',
        'filter[phone_number_type]?': "'local' | 'national' | 'toll-free'",
        'filter[action]?': "'ordering' | 'porting'",
        'sort[]?': "'action' | 'country_code' | 'locality' | 'phone_number_type'",
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requirements/:id',
    describeRoute({
      description: 'Retrieve a document requirement record',
      operationId: 'docReqsRetrieveDocumentRequirements',
      responses: {
        '200': DocReqsRequirementResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a document requirement',
      tags: ['Requirements'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
