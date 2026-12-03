import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.union([
      v.pipe(
        v.object({
          content: v.pipe(v.string(), v.description('Your file contents encoded in `base64`.')),
          convert: v.pipe(
            v.string(),
            v.description('Conversion type: `fax`, `mms`, `csv` or `post`'),
          ),
        }),
        v.metadata({
          examples: [
            {
              content:
                'PGh0bWw+PGhlYWQ+PHN0eWxlIHR5cGU9InRleHQvY3NzIj5ib2R5IHsgZm9udC1mYW1pbHk6J0FyaWFsJzsgfTwvc3R5bGU+PHRpdGxlPkhpPC90aXRsZT48L2hlYWQ+PGJvZHk+PGgxPkhlbGxvIHRoZXJlPC9oMT48aDI+SG93IGFyZSB5b3UgdG9kYXk/PC9oMj48L2JvZHk+PC9odG1sPg==',
            },
          ],
        }),
      ),
      v.object({
        convert: v.pipe(
          v.string(),
          v.description('Conversion type: `fax`, `mms`, `csv` or `post`'),
        ),
        file: v.pipe(v.string(), v.description('Your file.')),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
