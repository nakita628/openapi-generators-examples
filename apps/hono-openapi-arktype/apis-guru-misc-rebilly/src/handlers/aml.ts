import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AMLSchema, ResourceIdSchema } from '../components'

export const amlHandler = new Hono().get(
  '/aml',
  describeRoute({
    description:
      'Search multiple PEP/Sanctions/Adverse Media lists with first and last name to find any blocklisted identities.\nPerforms a fuzzy search including soundex. Not all fields are guaranteed to be filled.\n',
    operationId: 'GetAmlEntry',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(AMLSchema).array()) } },
        description: 'An array of objects representing hits, or an empty array if none are found.',
        headers: {
          'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
          'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
          'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
          'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
          'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
          'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
        },
      },
    },
    summary: 'Search PEP/Sanctions/Adverse Media lists',
    tags: ['AML'],
  }),
  validator(
    'query',
    type({ firstName: 'string', lastName: 'string', 'dob?': 'string', 'country?': 'string' }),
  ),
  validator('header', type({ 'organization-id?': ResourceIdSchema })),
  (c) => { throw new Error('Not implemented') },
)
