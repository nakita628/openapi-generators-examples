import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const updatePathwayHandler = new Hono().get(
  '/updatePathway',
  describeRoute({
    description:
      'updatePathwayUpdate a pathway on the wiki with the given GPML code.<br>Note: To create/modify pathways via the web service, you need to have an account with web service write permissions. Please contact us to request write access for the web service.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Write (create/update/delete)', 'All functions'],
  }),
  validator(
    'query',
    type({
      pwId: 'string',
      description: 'string',
      gpml: 'string',
      revision: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      auth: 'string',
      username: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
