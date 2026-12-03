import { Elysia, t } from 'elysia'
import { PastWebinarsModel } from './model'

export const pastWebinars = new Elysia()
  .get('/past_webinars/:WebinarUUID/absentees', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PastWebinarsModel.webinarAbsenteesParams,
    query: PastWebinarsModel.webinarAbsenteesQuery,
    response: {
      200: PastWebinarsModel.webinarAbsenteesResponse200,
      300: t.Void(),
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webinars'],
      summary: 'Get webinar absentees',
      description:
        'List absentees of a webinar.<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
      operationId: 'webinarAbsentees',
      security: [{ OAuth: [] }],
    },
  })
  .get('/past_webinars/:WebinarUUID/files', ({ params }) => { throw new Error('Not implemented') }, {
    params: PastWebinarsModel.listPastWebinarFilesParams,
    response: {
      200: PastWebinarsModel.listPastWebinarFilesResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Deprecated API Endpoints'],
      summary: 'List past webinar files',
      description:
        '**Note: This API has been deprecated and is no longer supported due to GCM encryption updates for security purposes.**\n\nList files sent via in-meeting chat during a meeting. The in-meeting files are deleted after 24 hours of the meeting completion time. \n<br><br>\n**Scope:** `webinar:read`, `webinar:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n',
      operationId: 'listPastWebinarFiles',
      security: [{ OAuth: [] }],
    },
  })
  .get('/past_webinars/:WebinarUUID/instances', ({ params }) => { throw new Error('Not implemented') }, {
    params: PastWebinarsModel.pastWebinarsParams,
    response: { 200: PastWebinarsModel.pastWebinarsResponse200, 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'List past webinar instances',
      description:
        'List past webinar instances.<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'pastWebinars',
      security: [{ OAuth: [] }],
    },
  })
  .get('/past_webinars/:WebinarUUID/participants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PastWebinarsModel.listWebinarParticipantsParams,
    query: PastWebinarsModel.listWebinarParticipantsQuery,
    response: {
      200: PastWebinarsModel.listWebinarParticipantsResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webinars'],
      summary: 'List webinar participants',
      description:
        'Use this API to list all the participants who attended a webinar hosted in the past. <br>\n\n**Prerequisites:**\n* Pro or higher plan with a Webinar Add-on.<br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br> \n<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n\n',
      operationId: 'listWebinarParticipants',
    },
  })
  .get('/past_webinars/:WebinarUUID/polls', ({ params }) => { throw new Error('Not implemented') }, {
    params: PastWebinarsModel.listPastWebinarPollResultsParams,
    response: {
      200: PastWebinarsModel.listPastWebinarPollResultsResponse200,
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webinars'],
      summary: 'List past webinar poll results',
      description:
        'The polling feature for webinar allows you to create single choice or multiple choice polling questions for your webinars. Use this API to retrieve the results for Webinar Polls of a specific Webinar.\n\n**Prerequisites:**<br>\n* [Webinar license](https://zoom.us/webinar)<br>\n**Scopes**: `webinar:read:admin`, `webinar:read`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n',
      operationId: 'listPastWebinarPollResults',
      security: [{ OAuth: [] }],
    },
  })
  .get('/past_webinars/:WebinarUUID/qa', ({ params }) => { throw new Error('Not implemented') }, {
    params: PastWebinarsModel.listPastWebinarQAParams,
    response: { 200: PastWebinarsModel.listPastWebinarQAResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'List Q&A of past webinar',
      description:
        'The [Question & Answer (Q&A)](https://support.zoom.us/hc/en-us/articles/203686015-Getting-Started-with-Question-Answer) feature for Webinars allows attendees to ask questions during the Webinar and for the panelists, co-hosts and host to answer their questions.<br>\nUse this API to list Q&A of a specific Webinar.\n\n**Prerequisites:**<br>\n* [Webinar license](https://zoom.us/webinar)<br>\n**Scopes**: `webinar:read:admin`, `webinar:read`<br>\n <br>\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listPastWebinarQA',
      security: [{ OAuth: [] }],
    },
  })
