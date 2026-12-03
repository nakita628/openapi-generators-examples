import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'filter[country_code]': z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        'filter[phone_number_type]': z
          .enum(['local', 'national', 'toll-free'])
          .meta({ examples: ['local'] })
          .exactOptional(),
        'filter[action]': z
          .enum(['ordering', 'porting'])
          .meta({ examples: ['porting'] })
          .exactOptional(),
        'sort[]': z
          .enum(['action', 'country_code', 'locality', 'phone_number_type'])
          .meta({ examples: ['country_code'] })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
