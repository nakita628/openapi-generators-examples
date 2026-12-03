import { t, type UnwrapSchema } from 'elysia'

export const UploadsConvertConvertModel = {
  UploadAFileBody: t.Union([
    t.Object(
      {
        content: t.String({ description: 'Your file contents encoded in `base64`.' }),
        convert: t.String({ description: 'Conversion type: `fax`, `mms`, `csv` or `post`' }),
      },
      {
        example: {
          content:
            'PGh0bWw+PGhlYWQ+PHN0eWxlIHR5cGU9InRleHQvY3NzIj5ib2R5IHsgZm9udC1mYW1pbHk6J0FyaWFsJzsgfTwvc3R5bGU+PHRpdGxlPkhpPC90aXRsZT48L2hlYWQ+PGJvZHk+PGgxPkhlbGxvIHRoZXJlPC9oMT48aDI+SG93IGFyZSB5b3UgdG9kYXk/PC9oMj48L2JvZHk+PC9odG1sPg==',
        },
      },
    ),
    t.Object({
      convert: t.String({ description: 'Conversion type: `fax`, `mms`, `csv` or `post`' }),
      file: t.String({ description: 'Your file.' }),
    }),
  ]),
} as const

export type UploadsConvertConvertModel = {
  [k in keyof typeof UploadsConvertConvertModel]: UnwrapSchema<
    (typeof UploadsConvertConvertModel)[k]
  >
}
