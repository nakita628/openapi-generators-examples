import { Elysia, t } from 'elysia'
import { WebinarsModel } from './model'

export const webinars = new Elysia()
  .get('/webinars/:webinarId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarParams,
    query: WebinarsModel.webinarQuery,
    response: {
      200: WebinarsModel.webinarResponse200,
      300: t.Void(),
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webinars'],
      summary: 'Get a webinar',
      description:
        'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees.<br>Use this API to get details of a scheduled webinar.<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>**Prerequisites:**\n* Pro or higher plan with a Webinar Add-on.',
      operationId: 'webinar',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/webinars/:webinarId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarDeleteParams,
    query: WebinarsModel.webinarDeleteQuery,
    response: { 200: t.Void(), 204: t.Void(), 300: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'Delete a webinar',
      description:
        'Delete a Webinar.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* Pro or higher plan with a Webinar Add-on.',
      operationId: 'webinarDelete',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/webinars/:webinarId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarUpdateParams,
    query: WebinarsModel.webinarUpdateQuery,
    body: WebinarsModel.webinarUpdateBody,
    response: { 200: t.Void(), 204: t.Void(), 300: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'Update a webinar',
      description:
        'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees.<br>\nUse this API to make updates to a scheduled Webinar.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* Pro or higher plan with a Webinar Add-on.',
      operationId: 'webinarUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .post('/webinars/:webinarId/batch_registrants', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.addBatchWebinarRegistrantsParams,
    body: WebinarsModel.addBatchWebinarRegistrantsBody,
    response: {
      200: WebinarsModel.addBatchWebinarRegistrantsResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webinars'],
      summary: 'Perform batch registration',
      description:
        'Use this API to register up to 30 registrants at once for a scheduled webinar that requires [registration](https://support.zoom.us/hc/en-us/articles/204619915-Scheduling-a-webinar-with-registration). <br>\n\n**Prerequisites:**<br>\n* The webinar host must be a Licensed user.\n* The webinar should be of type `5`, i.e., it should be a scheduled webinar. Other types of webinars are not supported by this API.<br><br>\n**Scope:** `webinar:write`, `webinar:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n\n\n\n\n\n\n\n',
      operationId: 'addBatchWebinarRegistrants',
      security: [{ OAuth: [] }, { Bearer: [] }],
    },
  })
  .get('/webinars/:webinarId/panelists', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarPanelistsParams,
    response: {
      200: WebinarsModel.webinarPanelistsResponse200,
      300: t.Void(),
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webinars'],
      summary: 'List panelists',
      description:
        'Panelists in a Webinar can view and send video, screen share, annotate, etc and do much more compared to attendees in a Webinar. \n\nUse this API to list all the panelists of a Webinar.<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan with [Webinar Add-on](https://zoom.us/webinar).<br> ',
      operationId: 'webinarPanelists',
      security: [{ OAuth: [] }],
    },
  })
  .post('/webinars/:webinarId/panelists', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarPanelistCreateParams,
    body: WebinarsModel.webinarPanelistCreateBody,
    response: {
      200: t.Void(),
      201: WebinarsModel.webinarPanelistCreateResponse201,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webinars'],
      summary: 'Add panelists',
      description:
        'Panelists in a Webinar can view and send video, screen share, annotate, etc and do much more compared to attendees in a webinar.<br>Use this API to [add panelists](https://support.zoom.us/hc/en-us/articles/115005657826-Inviting-Panelists-to-a-Webinar#h_7550d59e-23f5-4703-9e22-e76bded1ed70) to a scheduled webinar.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n**Prerequisites:**\n* Pro or a higher plan with [Webinar Add-on](https://zoom.us/webinar).<br> ',
      operationId: 'webinarPanelistCreate',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/webinars/:webinarId/panelists', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarPanelistsDeleteParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'Remove panelists',
      description:
        'Remove all the panelists from a Webinar.<br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan with [Webinar Add-on](https://zoom.us/webinar).<br> ',
      operationId: 'webinarPanelistsDelete',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/webinars/:webinarId/panelists/:panelistId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarPanelistDeleteParams,
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'Remove a panelist',
      description:
        '[Remove](https://support.zoom.us/hc/en-us/articles/115005657826-Inviting-Panelists-to-a-Webinar#h_de31f237-a91c-4fb2-912b-ecfba8ec5ffb) a single panelist from a webinar.<br> You can retrieve the `panelistId` by calling **List Panelists API**.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n**Prerequisites:**<br>\n* Pro or a higher plan with [Webinar Add-on](https://zoom.us/webinar).<br> ',
      operationId: 'webinarPanelistDelete',
      security: [{ OAuth: [] }],
    },
  })
  .get('/webinars/:webinarId/polls', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarPollsParams,
    response: { 200: WebinarsModel.webinarPollsResponse200, 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: "List a webinar's polls ",
      description:
        'List all the [polls](https://support.zoom.us/hc/en-us/articles/203749865-Polling-for-Webinars) of a Webinar.<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'webinarPolls',
      security: [{ OAuth: [] }],
    },
  })
  .post('/webinars/:webinarId/polls', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarPollCreateParams,
    body: WebinarsModel.webinarPollCreateBody,
    response: { 201: WebinarsModel.webinarPollCreateResponse201, 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: "Create a webinar's poll",
      description:
        'Create a [poll](https://support.zoom.us/hc/en-us/articles/203749865-Polling-for-Webinars) for a webinar.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'webinarPollCreate',
      security: [{ OAuth: [] }],
    },
  })
  .get('/webinars/:webinarId/polls/:pollId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarPollGetParams,
    response: { 200: WebinarsModel.webinarPollGetResponse200, 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'Get a webinar poll',
      description:
        "Get a webinar's [poll](https://support.zoom.us/hc/en-us/articles/203749865-Polling-for-Webinars) details.<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n",
      operationId: 'webinarPollGet',
      security: [{ OAuth: [] }],
    },
  })
  .put('/webinars/:webinarId/polls/:pollId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarPollUpdateParams,
    body: WebinarsModel.webinarPollUpdateBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'Update a webinar poll',
      description:
        "Update a webinar's [poll](https://support.zoom.us/hc/en-us/articles/203749865-Polling-for-Webinars).<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n",
      operationId: 'webinarPollUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/webinars/:webinarId/polls/:pollId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarPollDeleteParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'Delete a webinar poll',
      description:
        "Delete a webinar's [poll](https://support.zoom.us/hc/en-us/articles/203749865-Polling-for-Webinars).<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n",
      operationId: 'webinarPollDelete',
      security: [{ OAuth: [] }],
    },
  })
  .get('/webinars/:webinarId/registrants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarRegistrantsParams,
    query: WebinarsModel.webinarRegistrantsQuery,
    response: {
      200: WebinarsModel.webinarRegistrantsResponse200,
      300: t.Void(),
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webinars'],
      summary: 'List webinar registrants',
      description:
        'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees. Scheduling a [Webinar with registration](https://support.zoom.us/hc/en-us/articles/204619915-Scheduling-a-Webinar-with-Registration) requires your registrants to complete a brief form before receiving the link to join the Webinar.<br>\nUse this API to list all the users that have registered for a webinar.<br><br>\n**Prerequisites:**\n* Pro or higher plan with a Webinar Add-on.<br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n',
      operationId: 'webinarRegistrants',
      security: [{ OAuth: [] }],
    },
  })
  .post('/webinars/:webinarId/registrants', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarRegistrantCreateParams,
    query: WebinarsModel.webinarRegistrantCreateQuery,
    body: WebinarsModel.webinarRegistrantCreateBody,
    response: {
      201: WebinarsModel.webinarRegistrantCreateResponse201,
      300: t.Void(),
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webinars'],
      summary: 'Add a webinar registrant',
      description:
        'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees. Scheduling a [Webinar with registration](https://support.zoom.us/hc/en-us/articles/204619915-Scheduling-a-Webinar-with-Registration) requires your registrants to complete a brief form before receiving the link to join the Webinar.<br>Use this API to create and submit the registration of a user for a webinar.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Pro or higher plan with a Webinar Add-on.',
      operationId: 'webinarRegistrantCreate',
      security: [{ OAuth: [] }],
    },
  })
  .get('/webinars/:webinarId/registrants/questions', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarRegistrantsQuestionsGetParams,
    response: { 200: WebinarsModel.webinarRegistrantsQuestionsGetResponse200, 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'List registration questions',
      description:
        'Scheduling a [Webinar with registration](https://support.zoom.us/hc/en-us/articles/204619915-Scheduling-a-Webinar-with-Registration) requires your registrants to complete a brief form with fields and questions before they can receive the link to join the Webinar.<br>Use this API to list registration questions and fields that are to be answered by users while registering for a Webinar.<br>\n**Prerequisites:**<br>  \n* Pro or higher plan with a Webinar Add-on.\n**Scopes:** `webinar:read:admin` `webinar:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'webinarRegistrantsQuestionsGet',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/webinars/:webinarId/registrants/questions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarRegistrantQuestionUpdateParams,
    body: WebinarsModel.webinarRegistrantQuestionUpdateBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'Update registration questions',
      description:
        'Scheduling a [Webinar with registration](https://support.zoom.us/hc/en-us/articles/204619915-Scheduling-a-Webinar-with-Registration) requires your registrants to complete a brief form with fields and questions before they can receive the link to join the Webinar.<br>Use this API to update registration questions and fields of a scheduled Webinar that are to be answered by users while registering for a Webinar.<br><br>\n**Prerequisites:**<br>  \n* Pro or higher plan with a Webinar Add-on.\n* Registration option for Webinar should be set as required to use this API. \n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'webinarRegistrantQuestionUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .put('/webinars/:webinarId/registrants/status', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarRegistrantStatusParams,
    query: WebinarsModel.webinarRegistrantStatusQuery,
    body: WebinarsModel.webinarRegistrantStatusBody,
    response: { 200: t.Void(), 300: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: "Update registrant's status",
      description:
        "Update a webinar registrant's status. Using this API, you can specify whether you want to approve a registration, deny a registration or cancel a previously approved registration.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n",
      operationId: 'webinarRegistrantStatus',
      security: [{ OAuth: [] }],
    },
  })
  .get('/webinars/:webinarId/registrants/:registrantId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarRegistrantGetParams,
    query: WebinarsModel.webinarRegistrantGetQuery,
    response: {
      200: WebinarsModel.webinarRegistrantGetResponse200,
      300: t.Void(),
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webinars'],
      summary: 'Get a webinar registrant',
      description:
        'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees. Scheduling a [Webinar with registration](https://support.zoom.us/hc/en-us/articles/204619915-Scheduling-a-Webinar-with-Registration) requires your registrants to complete a brief form before receiving the link to join the Webinar.<br>Use this API to get details on a specific user who has registered for the Webinar.<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* The account must have a Webinar plan.',
      operationId: 'webinarRegistrantGet',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/webinars/:webinarId/registrants/:registrantId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.deleteWebinarRegistrantParams,
    query: WebinarsModel.deleteWebinarRegistrantQuery,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'Delete a webinar registrant',
      description:
        'Delete a webinar registrant.<br><br>\n**Scopes**: `webinar:write:admin` `webinar:write`<br>\n <br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'deleteWebinarRegistrant',
    },
  })
  .put('/webinars/:webinarId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.webinarStatusParams,
    body: WebinarsModel.webinarStatusBody,
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webinars'],
      summary: 'Update webinar status',
      description:
        "Update a webinar's status. Use this API to end an ongoing webinar.<br><br>\n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* The account must hold a valid [Webinar plan](https://zoom.us/webinar).",
      operationId: 'webinarStatus',
      security: [{ OAuth: [] }],
    },
  })
  .get('/webinars/:webinarId/tracking_sources', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebinarsModel.getTrackingSourcesParams,
    response: { 200: WebinarsModel.getTrackingSourcesResponse200 },
    detail: {
      tags: ['Webinars'],
      summary: 'Get webinar tracking sources',
      description:
        '[Webinar Registration Tracking Sources](https://support.zoom.us/hc/en-us/articles/360000315683-Webinar-Registration-Source-Tracking) allow you to see where your registrants are coming from if you share the webinar registration page in multiple platforms. You can then use the source tracking to see the number of registrants generated from each platform.<br> Use this API to list information on all the tracking sources of a Webinar.<br>\n**Scopes:** `webinar:read:admin`, `webinar:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites**:<br>\n* [Webinar license](https://zoom.us/webinar).\n* Registration must be required for the Webinar.\n',
      operationId: 'getTrackingSources',
      security: [{ OAuth: [] }],
    },
  })
