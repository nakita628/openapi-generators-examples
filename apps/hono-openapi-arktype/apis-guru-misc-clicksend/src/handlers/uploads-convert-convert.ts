import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const uploadsConvertConvertHandler = new Hono().post(
  '/uploads?convert=:convert',
  describeRoute({
    description: '',
    operationId: 'Upload a file',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  data: {
                    _url: 'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
                    date_added: 1449500640,
                    date_delete: 1450105440,
                    file_name: '161BFA93-3660-4B03-9BCB-7629166F2E91.pdf',
                    upload_id: 15,
                    user_id: 1,
                  },
                  http_code: 200,
                  response_code: 'SUCCESS',
                  response_msg: 'Your file has been uploaded.',
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Upload a file',
    tags: ['Uploads'],
  }),
  validator(
    'json',
    type(
      type({
        content: type('string').describe('Your file contents encoded in `base64`.'),
        convert: type('string').describe('Conversion type: `fax`, `mms`, `csv` or `post`'),
      }),
    ).or(
      type({
        convert: type('string').describe('Conversion type: `fax`, `mms`, `csv` or `post`'),
        file: type('string').describe('Your file.'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
