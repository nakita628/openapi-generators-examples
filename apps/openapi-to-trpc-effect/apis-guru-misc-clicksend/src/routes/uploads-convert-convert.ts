import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const uploadsConvertConvertRouter = t.router({
  postUploadsConvertConvert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            content: Schema.String.annotate({
              description: 'Your file contents encoded in `base64`.',
            }),
            convert: Schema.String.annotate({
              description: 'Conversion type: `fax`, `mms`, `csv` or `post`',
            }),
          }).annotate({
            jsonSchemaExamples: [
              {
                content:
                  'PGh0bWw+PGhlYWQ+PHN0eWxlIHR5cGU9InRleHQvY3NzIj5ib2R5IHsgZm9udC1mYW1pbHk6J0FyaWFsJzsgfTwvc3R5bGU+PHRpdGxlPkhpPC90aXRsZT48L2hlYWQ+PGJvZHk+PGgxPkhlbGxvIHRoZXJlPC9oMT48aDI+SG93IGFyZSB5b3UgdG9kYXk/PC9oMj48L2JvZHk+PC9odG1sPg==',
              },
            ],
          }),
          Schema.Struct({
            convert: Schema.String.annotate({
              description: 'Conversion type: `fax`, `mms`, `csv` or `post`',
            }),
            file: Schema.String.annotate({ description: 'Your file.' }),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
