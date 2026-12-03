import { Elysia, t } from 'elysia'
import { TrackingFieldsModel } from './model'

export const trackingFields = new Elysia()
  .get('/tracking_fields', () => { throw new Error('Not implemented') }, {
    response: { 200: TrackingFieldsModel.trackingfieldListResponse200 },
    detail: {
      tags: ['TrackingField'],
      summary: 'List tracking fields',
      description:
        '[Tracking fields](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) allow you to analyze usage by various fields within an organization.<br> Use this API to list all the tracking fields on your Zoom account.<br><br>\n**Scopes:** `trackingfield:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites:**\n* Business, Education, API or higher plan',
      operationId: 'trackingfieldList',
      security: [{ OAuth: [] }],
    },
  })
  .post('/tracking_fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: TrackingFieldsModel.trackingfieldCreateBody,
    response: { 201: TrackingFieldsModel.trackingfieldCreateResponse201 },
    detail: {
      tags: ['TrackingField'],
      summary: 'Create a tracking field',
      description:
        '[Tracking fields](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) allow you to analyze usage by various fields within an organization.<br> Use this API to create a new tracking field.<br><br>\n**Scope:** `trackingfield:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Business, Education, API or higher plan',
      operationId: 'trackingfieldCreate',
      security: [{ OAuth: [] }],
    },
  })
  .get('/tracking_fields/:fieldId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TrackingFieldsModel.trackingfieldGetParams,
    response: { 200: TrackingFieldsModel.trackingfieldGetResponse200, 404: t.Void() },
    detail: {
      tags: ['TrackingField'],
      summary: 'Get a tracking field',
      description:
        '[Tracking fields](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) allow you to analyze usage by various fields within an organization.<br><br> When scheduling a meeting, the tracking field will be included in the meeting options.<br>Use this API to get information on a tracking field.<br><br>\n**Scopes:** `trackingfield:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Business, Education, API or higher plan\n',
      operationId: 'trackingfieldGet',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/tracking_fields/:fieldId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TrackingFieldsModel.trackingfieldDeleteParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['TrackingField'],
      summary: 'Delete a tracking field',
      description:
        '[Tracking fields](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) allow you to analyze usage by various fields within an organization.<br> Use this API to delete a tracking field.<br><br>\n**Scope:** `trackingfield:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Business, Education, API or higher plan',
      operationId: 'trackingfieldDelete',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/tracking_fields/:fieldId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TrackingFieldsModel.trackingfieldUpdateParams,
    body: TrackingFieldsModel.trackingfieldUpdateBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['TrackingField'],
      summary: 'Update a tracking field',
      description:
        '[Tracking fields](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) allow you to analyze usage by various fields within an organization.<br> Use this API to update a tracking field.<br><br>\n**Scope:** `trackingfield:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Business, Education, API or higher plan',
      operationId: 'trackingfieldUpdate',
      security: [{ OAuth: [] }],
    },
  })
