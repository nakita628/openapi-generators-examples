import { Elysia, t } from 'elysia'
import { H323Model } from './model'

export const h323 = new Elysia()
  .get('/h323/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: H323Model.deviceListQuery,
    response: { 200: H323Model.deviceListResponse200 },
    detail: {
      tags: ['Devices'],
      summary: 'List H.323/SIP devices',
      description:
        'A H.323 or SIP device can make a video call to a [Room Connector](https://support.zoom.us/hc/en-us/articles/201363273-Getting-Started-With-H-323-SIP-Room-Connector) to join a Zoom cloud meeting. A Room Connector can also call out to a H.323 or SIP device to join a Zoom cloud meeting. Use this API to list all H.323/SIP Devices on a Zoom account.<br><br>\n**Scopes:** `h323:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>',
      operationId: 'deviceList',
      security: [{ OAuth: [] }],
    },
  })
  .post('/h323/devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: H323Model.deviceCreateBody,
    response: { 200: t.Void(), 201: H323Model.deviceCreateResponse201, 404: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Create a H.323/SIP device',
      description:
        'A H.323 or SIP device can make a video call to a [Room Connector](https://support.zoom.us/hc/en-us/articles/201363273-Getting-Started-With-H-323-SIP-Room-Connector) to join a Zoom cloud meeting. A Room Connector can also call out to a H.323 or SIP device to join a Zoom cloud meeting. Use this API to add a H.323/SIP device to your Zoom account<br><br>\n**Scopes:** `h323:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` <br>',
      operationId: 'deviceCreate',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/h323/devices/:deviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: H323Model.deviceDeleteParams,
    response: { 200: t.Void(), 204: t.Void(), 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Delete a H.323/SIP device',
      description:
        'A H.323 or SIP device can make a video call to a [Room Connector](https://support.zoom.us/hc/en-us/articles/201363273-Getting-Started-With-H-323-SIP-Room-Connector) to join a Zoom cloud meeting. A Room Connector can also call out to a H.323 or SIP device to join a Zoom cloud meeting. Use this API to delete a H.323/SIP device from your Zoom account.<br><br>\n**Scopes:** `h323:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>',
      operationId: 'deviceDelete',
    },
  })
  .patch('/h323/devices/:deviceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: H323Model.deviceUpdateParams,
    body: H323Model.deviceUpdateBody,
    response: { 204: t.Void(), 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: 'Update a H.323/SIP device',
      description:
        'A H.323 or SIP device can make a video call to a [Room Connector](https://support.zoom.us/hc/en-us/articles/201363273-Getting-Started-With-H-323-SIP-Room-Connector) to join a Zoom cloud meeting. A Room Connector can also call out to a H.323 or SIP device to join a Zoom cloud meeting. Use this API to edit information of a H.323/SIP device from your Zoom account.<br><br>\n**Scopes:** `h323:write:admin`<br>\n <br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'deviceUpdate',
    },
  })
