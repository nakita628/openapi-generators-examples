import { Elysia, t } from 'elysia'
import {
  CcBccEmailObjectSchema,
  FromEmailObjectSchema,
  GlobalErrorResponseSchemaSchema,
  MailBatchIdSchema,
  ReplyToEmailObjectSchema,
  ToEmailArraySchema,
} from '../../components/schemas'
import { MailModel } from './model'

export const mail = new Elysia()
  .model({
    CcBccEmailObject: CcBccEmailObjectSchema,
    FromEmailObject: FromEmailObjectSchema,
    GlobalErrorResponseSchema: GlobalErrorResponseSchemaSchema,
    MailBatchId: MailBatchIdSchema,
    ReplyToEmailObject: ReplyToEmailObjectSchema,
    ToEmailArray: ToEmailArraySchema,
  })
  .post('/mail/batch', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MailModel.POSTMailBatchHeaders,
    response: {
      201: 'MailBatchId',
      400: MailModel.POSTMailBatchResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: MailModel.POSTMailBatchResponse500,
    },
    detail: {
      tags: ['Cancel Scheduled Sends'],
      summary: 'Create a batch ID',
      description:
        '**This endpoint allows you to generate a new batch ID.**\n\nOnce a `batch_id` is created, you can associate it with a scheduled send using the `/mail/send` endpoint. Passing the `batch_id` as a field in the `/mail/send` request body will assign the ID to the send you are creating.\n\nOnce an ID is associated with a scheduled send, the send can be accessed and its send status can be modified using the `batch_id`.',
      operationId: 'POST_mail-batch',
      security: [{ Authorization: [] }],
    },
  })
  .get('/mail/batch/:batch_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MailModel.GETMailBatchBatchIdParams,
    headers: MailModel.GETMailBatchBatchIdHeaders,
    response: {
      200: 'MailBatchId',
      400: MailModel.GETMailBatchBatchIdResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: MailModel.GETMailBatchBatchIdResponse500,
    },
    detail: {
      tags: ['Cancel Scheduled Sends'],
      summary: 'Validate batch ID',
      description:
        '**This endpoint allows you to validate a batch ID.**\n\nWhen you pass a valid `batch_id` to this endpoint, it will return a `200` status code and the batch ID itself.\n\nIf you pass an invalid `batch_id` to the endpoint, you will receive a `400` level status code and an error message.\n\nA `batch_id` does not need to be assigned to a scheduled send to be considered valid. A successful response means only that the `batch_id` has been created, but it does not indicate that it has been associated with a send.',
      operationId: 'GET_mail-batch-batch_id',
      security: [{ Authorization: [] }],
    },
  })
  .post('/mail/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: MailModel.POSTMailSendBody,
    response: {
      202: t.Void(),
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      413: 'GlobalErrorResponseSchema',
      500: MailModel.POSTMailSendResponse500,
    },
    detail: {
      tags: ['Mail Send'],
      summary: 'v3 Mail Send',
      description:
        'The Mail Send endpoint allows you to send email over SendGrid’s v3 Web API, the most recent version of our API. If you are looking for documentation about the v2 Mail Send endpoint, see our [v2 API Reference](https://sendgrid.com/docs/API_Reference/Web_API/mail.html).\n\n## Helper Libraries\n\nTwilio SendGrid provides libraries to help you quickly and easily integrate with the v3 Web API in 7 different languages:\n\n* [C#](https://github.com/sendgrid/sendgrid-csharp) \n* [Go](https://github.com/sendgrid/sendgrid-go)\n* [Java](https://github.com/sendgrid/sendgrid-java)\n* [Node JS](https://github.com/sendgrid/sendgrid-nodejs)\n* [PHP](https://github.com/sendgrid/sendgrid-php)\n* [Python](https://github.com/sendgrid/sendgrid-python)\n* [Ruby](https://github.com/sendgrid/sendgrid-ruby)\n\n## Dynamic Transactional Templates and Handlebars\n\nIn order to send a dynamic template, specify the template ID with the `template_id` parameter. \n\nTo specify handlebar substitutions, define your substitutions in the request JSON with this syntax:\n\n```\n"dynamic_template_data": {\n      "guest": "Jane Doe",\n      "partysize": "4",\n      "english": true,\n      "date": "April 1st, 2021"\n    }\n```\n\nFor more information about Dynamic Transactional Templates and Handlebars, see our documentation and reference pages.\n\n* [How to send an email with Dynamic Transactional Templates\n](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/)\n* [Using Handlebars](https://sendgrid.com/docs/for-developers/sending-email/using-handlebars/) \n\n## Mail Body Compression\n\nMail body compression is available to some high volume accounts. Talk to your CSM if you are interested in this functionality. Mail body compression works by setting up a JSON payload as defined on this page, then compressing it with gzip (the gzip file can be no more than 30mb).\n\nTo use mail body compression:\n\n1. Add a `Content-Encoding` header, with a value of `gzip`.  \n   a. `Content-Encoding: gzip` \n2. Send the gzip as a data-binary.  \n   a. `--data-binary \'@data.json.gz\'\n`\n\n## Multiple Reply-To Emails\n\nUsing `reply_to_list` allows senders to include more than one recipient email address to receive reply and/or bounce messages from the recipient of the email.\n\n### Usage Considerations\n\n* `reply_to` is mutually exclusive with `reply_to_list`. If both are used, then the API call will be rejected. \n* The `reply_to_list` object, when used, must at least have an email parameter and may also contain a name parameter.\n* Each email address in the `reply_to_list` should be unique.\n* There is a limit of 1000 `reply_to_list` emails per mail/send request.\n* In SMTP calls, we will omit any invalid emails.\n\n### Possible 400 Error Messages\n\n* `reply_to` is mutually exclusive with `reply_to_list`.\n* The `reply_to_list` object, when used, must at least have an email parameter and may also contain a name parameter.\n* Each email address in the `reply_to_list` should be unique.\n* There is a limit of X `reply_to` emails per mail/send request.\n* The `reply_to_list` email does not contain a valid address.\n* The `reply_to_list` email exceeds the maximum total length of X characters.\n* The `reply_to_list` email parameter is required.',
      operationId: 'POST_mail-send',
      security: [{ Authorization: [] }],
    },
  })
