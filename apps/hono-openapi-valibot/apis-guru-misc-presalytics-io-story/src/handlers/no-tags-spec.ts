import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { BadrequestResponse } from '../components'

export const noTagsSpecHandler = new Hono().get(
  '/no_tags_spec',
  describeRoute({
    description:
      'json-formatted version of this spec with the tags removed to help with codegen processes',
    operationId: 'spec_no_tags',
    responses: { '200': { description: 'Success' }, '400': BadrequestResponse },
    summary: 'Specification: No tags',
  }),
  (c) => { throw new Error('Not implemented') },
)
