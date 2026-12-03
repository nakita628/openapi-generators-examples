import { Elysia, t } from 'elysia'
import { TspModel } from './model'

export const tsp = new Elysia()
  .get('/tsp', () => { throw new Error('Not implemented') }, {
    response: { 200: TspModel.tspResponse200 },
    detail: {
      tags: ['TSP'],
      summary: "Get account's TSP information",
      description:
        'Get information on Telephony Service Provider on an account level.<br><br>\n**Scopes:** `tsp:read:admin` <br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n**Prerequisites:**<br>\n* A Pro or a higher plan.',
      operationId: 'tsp',
    },
  })
  .patch('/tsp', ({ body }) => { throw new Error('Not implemented') }, {
    body: TspModel.tspUpdateBody,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['TSP'],
      summary: "Update account's TSP information",
      description:
        'Update information of the Telephony Service Provider set up on an account.<br>\n**Prerequisites**:<br>\nTSP account option should be enabled.<br>\n**Scopes:** `tsp:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
      operationId: 'tspUpdate',
    },
  })
