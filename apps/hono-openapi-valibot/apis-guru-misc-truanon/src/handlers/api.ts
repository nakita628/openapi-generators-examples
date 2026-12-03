import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/get_profile',
    describeRoute({
      description:
        'get_profile Private API: Request confirmed profile data for your unique member ID',
      operationId: 'getProfile',
      responses: { '200': { description: '' } },
      summary: 'Get Profile',
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['{{your-member-id}}'] })),
          service: v.pipe(v.string(), v.metadata({ examples: ['{{service-identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/request_token',
    describeRoute({
      description:
        'request_token Private API: Request a Proof token to let the member confirm in a popup interface\n\n        {"id":"qjgblv72bzzio","type":"Proof","active":true,"name":"New Proof"}\n\nStep 2. Create a verifyProfile Public Web link: Use the Proof token id as the token argument in your public URL used to open a new target popup. This activity is where members may confirm immediately.\n    \n        https://staging.truanon.com/verifyProfile?id=john_doe&service=securecannabisalliance&token=qjgblv72bzzio',
      operationId: 'getToken',
      responses: { '200': { description: '' } },
      summary: 'Get Token',
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['{{your-member-id}}'] })),
          service: v.pipe(v.string(), v.metadata({ examples: ['{{service-identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
