import { Elysia } from 'elysia'
import { EmailActivityResponseCommonFieldsSchema } from '../../components/schemas'
import { MessagesModel } from './model'

export const messages = new Elysia()
  .model({ EmailActivityResponseCommonFields: EmailActivityResponseCommonFieldsSchema })
  .get('/messages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: MessagesModel.GETMessagesQuery,
    headers: MessagesModel.GETMessagesHeaders,
    response: {
      200: MessagesModel.GETMessagesResponse200,
      400: MessagesModel.GETMessagesResponse400,
      429: MessagesModel.GETMessagesResponse429,
    },
    detail: {
      tags: ['Query', 'Messages'],
      summary: 'Filter all messages',
      description:
        'This is **BETA** functionality. You may not have access, and we reserve the right to change functionality without notice.\n\nFilter all messages to search your Email Activity. All queries need to be [URL encoded](https://meyerweb.com/eric/tools/dencoder/), and have this format:\n\n`query={query_type}="{query_content}"`\n\nencoded, this would look like this:\n\n`query=type%3D%22query_content%22`\n\nfor example:\n\nFilter by a specific email - `query=to_email%3D%22example%40example.com%22`\n\nFilter by subject line - `query=subject%3d%22A%20Great%20Subject%22`\n\n**Full list of basic query types and examples:**\n\n\n| **Filter query**    | **Unencoded Example** (put this one into the try it out query - it\'ll automatically encode it for you) | **Encoded Example** (use this one in your code)                        |\n|-----------------|----------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------|\n| msg_id          | msg_id=“filter0307p1las1-16816-5A023E36-1.0”                                                                               | msg_id%3D%22filter0307p1las1-16816-5A023E36-1.0%22           |\n| from_email      | from_email=“testing@sendgrid.net”                                                                                          | from_email%3D%22testing%40sendgrid.net%22                    |\n| subject         | subject="This is a subject test"                                                                                      | subject%22This%20is%20a%20subject%20test%22                  |\n| to_email        | to_email="example@example.com"                                                                                       | to_email%3D%22example%40example.com%22                       |\n| status          |                                                                                                                            | status%22processed%22                                        |\n| template_id     |                                                                                                                            |                                                                    |\n| asm_group_id    |                                                                                                                            |                                                                    |\n| api_key_id      |                                                                                                                            |                                                                    |\n| events          | status="processed"                                                                                                   | status%3D%22processed%22                                     |\n| originating_ip  |                                                                                                                            |                                                                    |\n| categories      |                                                                                                                            |                                                                    |\n| unique_args     |                                                                                                                            |                                                                    |\n| outbound_ip     |                                                                                                                            |                                                                    |\n| last_event_time | last_event_time=“2017-11-07T23:13:58Z”                                                                               | last_event_time%3D%E2%80%9C2017-11-07T23%3A13%3A58Z%E2%80%9D |\n| clicks          | clicks="0"                                                                                                           | clicks%3D%220%22                                             |\n\nFor information about building compound queries, and for the full query language functionality, see the [query language reference](https://docs.google.com/a/sendgrid.com/document/d/1fWoKTFNfg5UUsB6t9KuIcSo9CetKF_T0bGfWJ_gdPCs/edit?usp=sharing).\n\nComing soon, example compound queries: limit + to email + date',
      operationId: 'GET-messages',
      security: [{ Authorization: [] }],
    },
  })
  .post('/messages/download', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: MessagesModel.POSTV3MessagesDownloadQuery,
    headers: MessagesModel.POSTV3MessagesDownloadHeaders,
    response: {
      202: MessagesModel.POSTV3MessagesDownloadResponse202,
      400: MessagesModel.POSTV3MessagesDownloadResponse400,
      429: MessagesModel.POSTV3MessagesDownloadResponse429,
      500: MessagesModel.POSTV3MessagesDownloadResponse500,
    },
    detail: {
      tags: ['CSV (UI only)', 'V3'],
      summary: 'Request CSV',
      description:
        'This is BETA functionality. You may not have access, and we reserve the right to change functionality without notice.\n\nThis request will kick off a backend process to generate a CSV file. Once generated, the worker will then send an email for the user download the file. The link will expire in 3 days.\n\nThe CSV fill contain the last 1 million messages. This endpoint will be rate limited to 1 request every 12 hours (rate limit may change).\n\nThis endpoint is similar to the GET Single Message endpoint - the only difference is that /download is added to indicate that this is a CSV download requests but the same query is used to determine what the CSV should contain.',
      operationId: 'POST_v3-messages-download',
      security: [{ Authorization: [] }],
    },
  })
  .get('/messages/download/:download_uuid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.GETV3MessagesDownloadDownloadUuidParams,
    headers: MessagesModel.GETV3MessagesDownloadDownloadUuidHeaders,
    response: {
      200: MessagesModel.GETV3MessagesDownloadDownloadUuidResponse200,
      404: MessagesModel.GETV3MessagesDownloadDownloadUuidResponse404,
      500: MessagesModel.GETV3MessagesDownloadDownloadUuidResponse500,
    },
    detail: {
      tags: ['CSV (UI only)', 'V3'],
      summary: 'Download CSV',
      description:
        '**This endpoint will return a presigned URL that can be used to download the CSV that was requested from the "Request a CSV" endpoint.**',
      operationId: 'GET_v3-messages-download-download_uuid',
      security: [{ Authorization: [] }],
    },
  })
  .get('/messages/:msg_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.GETV3MessagesMsgIdParams,
    headers: MessagesModel.GETV3MessagesMsgIdHeaders,
    response: {
      200: MessagesModel.GETV3MessagesMsgIdResponse200,
      400: MessagesModel.GETV3MessagesMsgIdResponse400,
      404: MessagesModel.GETV3MessagesMsgIdResponse404,
      429: MessagesModel.GETV3MessagesMsgIdResponse429,
    },
    detail: {
      tags: ['Query', 'Messages'],
      summary: 'Filter messages by message ID',
      description:
        'This is BETA functionality. You may not have access, and we reserve the right to change functionality without notice.\n\nGet all of the details about the specified message.',
      operationId: 'GET-v3-messages-msg_id',
      security: [{ Authorization: [] }],
    },
  })
