import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GenericErrorResponseResponse,
  ListDocServiceDocumentLinksResponseResponse,
} from '../components'

export const documentLinksHandler = new Hono().get(
  '/document_links',
  describeRoute({
    description: 'List all documents links ordered by created_at descending.',
    operationId: 'listDocumentLinks',
    responses: {
      '200': ListDocServiceDocumentLinksResponseResponse,
      default: GenericErrorResponseResponse,
    },
    summary: 'List all document links',
    tags: ['Documents'],
  }),
  validator(
    'query',
    type({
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
      'filter[document_id]?': 'string.uuid',
      'filter[linked_record_type]?': 'string',
      'filter[linked_resource_id]?': 'string.uuid',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
