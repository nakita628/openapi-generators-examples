import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ZoneRulesSchema } from '../components'

export const notQuiteCircularHandler = new Hono().post(
  '/not-quite-circular',
  describeRoute({
    description:
      'This is a schema that is technically circular, but not in a way that will cause infinite recursion when processing it.',
    responses: { '200': { description: 'successful operation' } },
  }),
  validator('json', v.partial(v.object({ rules: ZoneRulesSchema }))),
  (c) => { throw new Error('Not implemented') },
)
